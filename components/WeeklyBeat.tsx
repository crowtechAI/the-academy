import React, { useState, useEffect, useRef } from 'react';
import { getScheduleForWeek } from '../scheduleData';
import { DailyScheduleEntry, LessonPlan, Tab, StudentLedger } from '../types';
import { generateLearningResource, generateWorksheetHTML, generateSpeech, sendMessageToGemini } from '../services/geminiService';
import { TeacherTrainingModal } from './TeacherTrainingModal';
import { 
  Calendar, ChevronLeft, ChevronRight, BookOpen, Calculator, Globe, 
  PenTool, CheckCircle, Clock, Mic, MessageSquare, X, Printer, 
  Sparkles, PlayCircle, CheckSquare, Square, ArrowRight, Volume2, Loader2, Download, AlertTriangle, RefreshCw, Tent, Flame, GraduationCap, UserCog, Lightbulb, FileText, Image as ImageIcon, FlaskConical, Palette
} from 'lucide-react';

interface WeeklyBeatProps {
  onNavigate: (tab: Tab) => void;
  ledger: StudentLedger;
  onUpdateLedger: (ledger: StudentLedger) => void;
  currentWeekStart: string;
  setCurrentWeekStart: (date: string) => void;
}

export const WeeklyBeat: React.FC<WeeklyBeatProps> = ({ 
  onNavigate, 
  ledger, 
  onUpdateLedger, 
  currentWeekStart, 
  setCurrentWeekStart 
}) => {
  // Initialize with the prop, but keep local state for day selection
  const [selectedDate, setSelectedDate] = useState<string>(currentWeekStart);
  const [schedule, setSchedule] = useState<DailyScheduleEntry[]>([]);
  const [showTraining, setShowTraining] = useState(false);
  
  // Lesson Modal State
  const [activeLesson, setActiveLesson] = useState<{plan: LessonPlan, type: string} | null>(null);
  
  // Generator State within Lesson
  const [generating, setGenerating] = useState(false);
  const [generatedResource, setGeneratedResource] = useState<string | null>(null); // Image URL
  const [generatedHTML, setGeneratedHTML] = useState<string | null>(null); // HTML String
  const [genError, setGenError] = useState<string | null>(null);
  
  // Creative Studio State
  const [customTheme, setCustomTheme] = useState<string>("");
  
  // Parent Help AI State
  const [aiTipLoading, setAiTipLoading] = useState(false);
  const [aiTip, setAiTip] = useState<string | null>(null);

  // Audio State & Cache
  const [audioLoading, setAudioLoading] = useState<string | null>(null); // Stores the text currently loading
  const audioCache = useRef<Map<string, AudioBuffer>>(new Map());
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const weekData = getScheduleForWeek(currentWeekStart);
    setSchedule(weekData);
    // When week changes from outside (Bootcamp jump), reset selection to start of that week
    setSelectedDate(currentWeekStart);
  }, [currentWeekStart]);

  // Check if we are in Bootcamp Mode based on lesson titles
  const isBootcamp = schedule.some(day => 
    day.maths?.title?.includes("Bootcamp") || 
    day.literacy?.title?.includes("Bootcamp")
  );

  // Initialize AudioContext on first user interaction to comply with browser autoplay policies
  const getAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
    }
    return audioContextRef.current;
  };

  const currentDay = schedule.find(d => d.date === selectedDate) || schedule[0];

  const handleNextDay = () => {
    const curr = new Date(selectedDate);
    curr.setDate(curr.getDate() + 1);
    const nextDate = curr.toISOString().split('T')[0];
    
    // Check if we need to load next week
    if (!schedule.find(d => d.date === nextDate)) {
        const nextWeek = new Date(currentWeekStart);
        nextWeek.setDate(nextWeek.getDate() + 7);
        setCurrentWeekStart(nextWeek.toISOString().split('T')[0]);
        // setSelectedDate will be handled by the useEffect above when prop changes
    } else {
        setSelectedDate(nextDate);
    }
  };

  const handlePrevDay = () => {
    const curr = new Date(selectedDate);
    curr.setDate(curr.getDate() - 1);
    const prevDate = curr.toISOString().split('T')[0];
    
    if (!schedule.find(d => d.date === prevDate)) {
        const prevWeek = new Date(currentWeekStart);
        prevWeek.setDate(prevWeek.getDate() - 7);
        setCurrentWeekStart(prevWeek.toISOString().split('T')[0]);
    } else {
        setSelectedDate(prevDate);
    }
  };

  const openLesson = (plan: LessonPlan, type: string) => {
    setActiveLesson({ plan, type });
    setGeneratedResource(null);
    setGeneratedHTML(null);
    setGenError(null);
    setAiTip(null);
    setCustomTheme(""); // Reset theme on new lesson
  };

  // PERSISTENT TOGGLE STEP
  const toggleStep = (idx: number) => {
    if (!activeLesson) return;
    
    const key = `${selectedDate}-${activeLesson.type}`;
    const currentChecked = ledger.progressData[key] || [];
    
    let newChecked;
    if (currentChecked.includes(idx)) {
      newChecked = currentChecked.filter(i => i !== idx);
    } else {
      newChecked = [...currentChecked, idx];
    }

    onUpdateLedger({
      ...ledger,
      progressData: {
        ...ledger.progressData,
        [key]: newChecked
      }
    });
  };

  const handleGetAiTip = async () => {
    if (!activeLesson) return;
    setAiTipLoading(true);
    const prompt = `I am a parent homeschooling my 5-year-old. I need to teach '${activeLesson.plan.title}'. 
    Objective: ${activeLesson.plan.objective}.
    Explain the core concept to ME (the adult) in 2 simple sentences so I understand WHY we are doing it. 
    Then give me one simple analogy to explain it to the child.`;
    
    try {
        const response = await sendMessageToGemini(prompt, ledger);
        setAiTip(response);
    } catch (e) {
        setAiTip("Could not load tip. Trust your instincts, you're doing great!");
    } finally {
        setAiTipLoading(false);
    }
  };

  // PRINT WEEKLY PACKET (Offline Prep)
  const handlePrintWeek = () => {
    const win = window.open('', '_blank');
    if (win) {
        let contentHtml = schedule.map(day => `
            <div class="day-section" style="margin-bottom: 40px; page-break-inside: avoid;">
                <h2 style="border-bottom: 2px solid #ccc; padding-bottom: 5px;">${day.day} (${day.date})</h2>
                ${day.isRestDay ? '<p>Rest Day</p>' : ''}
                ${['maths', 'literacy', 'handwriting', 'science', 'spanish', 'portfolio'].map(subject => {
                    const plan = day[subject as keyof DailyScheduleEntry] as LessonPlan | undefined;
                    if (!plan) return '';
                    return `
                        <div class="subject-block" style="margin-bottom: 15px;">
                            <h3 style="margin-bottom: 4px; color: #333;">${subject.toUpperCase()}: ${plan.title}</h3>
                            <p style="font-style: italic; margin-top: 0; color: #555;">${plan.objective}</p>
                            ${plan.parentTip ? `<p style="background:#eee; padding:5px; border-left:3px solid #666; font-size: 0.9em;"><strong>Tip:</strong> ${plan.parentTip}</p>` : ''}
                            <ul style="padding-left: 20px;">
                                ${plan.script.map(s => `<li>${s}</li>`).join('')}
                            </ul>
                        </div>
                    `;
                }).join('')}
            </div>
        `).join('');

        win.document.write(`
            <html>
                <head>
                    <title>Academy Weekly Packet - ${currentWeekStart}</title>
                    <style>
                        body { font-family: sans-serif; padding: 40px; line-height: 1.4; color: #111; }
                        h2 { color: #000; }
                        ul { margin-top: 5px; }
                        li { margin-bottom: 5px; }
                        @media print {
                            body { padding: 0; }
                        }
                    </style>
                </head>
                <body>
                    <h1 style="text-align: center; margin-bottom: 40px;">Academy Weekly Packet</h1>
                    ${contentHtml}
                    <script>window.onload = () => { window.print(); }</script>
                </body>
            </html>
        `);
        win.document.close();
    }
  };

  // CALCULATE DAILY PROGRESS
  const calculateDailyProgress = () => {
    if (!currentDay || currentDay.isRestDay) return 0;
    
    const subjects = ['maths', 'literacy', 'handwriting', 'science', 'spanish', 'portfolio'] as const;
    let total = 0;
    let completed = 0;

    subjects.forEach(sub => {
      const plan = currentDay[sub as keyof DailyScheduleEntry] as LessonPlan | undefined;
      if (plan) {
        total += plan.script.length;
        const key = `${currentDay.date}-${sub}`;
        completed += (ledger.progressData[key] || []).length;
      }
    });

    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const dailyPercentage = calculateDailyProgress();

  // Helper function to decode raw PCM data from Gemini
  const pcmToAudioBuffer = (
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number = 24000,
    numChannels: number = 1
  ): AudioBuffer => {
    // Convert Uint8Array to Int16Array (assuming 16-bit PCM little-endian)
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        // Normalize 16-bit integer (-32768 to 32767) to float (-1.0 to 1.0)
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  // GEMINI TTS HANDLER WITH CACHING
  const handleSpeak = async (e: React.MouseEvent | null, text: string) => {
    if (e) e.stopPropagation();
    if (audioLoading) return;

    const ctx = getAudioContext();

    // 1. Check Cache
    if (audioCache.current.has(text)) {
        const buffer = audioCache.current.get(text)!;
        playBuffer(buffer, ctx);
        return;
    }

    // 2. Fetch if not in cache
    setAudioLoading(text); // Track specific text loading

    try {
        const base64Audio = await generateSpeech(text);
        if (!base64Audio) {
            alert("Could not generate audio. Please check your connection.");
            setAudioLoading(null);
            return;
        }

        // Decode Base64 string to Uint8Array
        const binaryString = atob(base64Audio);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            bytes[i] = binaryString.charCodeAt(i);
        }

        // Decode Raw PCM Data (Gemini 2.5 TTS returns raw 24kHz Mono PCM)
        // Do NOT use ctx.decodeAudioData() as it expects WAV/MP3 headers
        const audioBuffer = pcmToAudioBuffer(bytes, ctx, 24000, 1);
        
        audioCache.current.set(text, audioBuffer);
        playBuffer(audioBuffer, ctx);

    } catch (err) {
        console.error("Playback error", err);
    } finally {
        setAudioLoading(null);
    }
  };

  const playBuffer = (buffer: AudioBuffer, ctx: AudioContext) => {
    // Disconnect any previous source if tracking them, but here we fire-and-forget
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  };

  const handleQuickGenerate = async (topic: string, type: 'worksheet' | 'coloring') => {
    setGenerating(true);
    setGeneratedResource(null);
    setGeneratedHTML(null);
    setGenError(null);
    
    // Inject curriculum context based on lesson type
    const subject = activeLesson?.type || 'enrichment';
    
    // INTEGRATE CUSTOM THEME IF PROVIDED
    let finalTopic = topic;
    if (customTheme.trim() !== "") {
        finalTopic = `${topic} represented by or featuring ${customTheme}`;
    }
    
    if (type === 'worksheet') {
        // Use New HTML Generator
        // activeLesson is available in scope here.
        // We need to inject the script here if available.
        let scriptContext = "";
        if (activeLesson && activeLesson.plan && activeLesson.plan.script) {
             scriptContext = `
             FULL LESSON SCRIPT:
             ${activeLesson.plan.script.join('\n')}
             `;
        }

        const fullContext = `
        TOPIC/THEME: ${finalTopic}
        ${scriptContext}
        `;

        const { html, error } = await generateWorksheetHTML(fullContext, subject);
        if (error) setGenError(error);
        else setGeneratedHTML(html);
    } else {
        // Use Image Generator (for Coloring Pages)
        const { imageUrl, error } = await generateLearningResource(finalTopic, type, subject);
        if (error) setGenError(error);
        else setGeneratedResource(imageUrl);
    }
    
    setGenerating(false);
  };

  // NEW HELPER: Scale HTML for Preview
  const getScaledHTML = (html: string) => {
    // Inject styles to scale the body down to fit the preview window
    // 0.55 scale fits a 210mm wide A4 page (~793px) into roughly 440px
    return html.replace('</head>', `
    <style>
        body { 
            transform: scale(0.55); 
            transform-origin: top left; 
            width: 181%; /* Compensate for scale (1 / 0.55) */
            height: 181%; 
            overflow-x: hidden;
            background-color: #f8fafc;
        }
        .a4-page {
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important;
            margin: 20px auto !important;
        }
    </style>
    </head>`);
  };

  const SubjectCard = ({ plan, type }: { plan?: LessonPlan, type: string }) => {
    if (!plan) return null;
    
    // Completion Check for this specific card
    const key = `${selectedDate}-${type}`;
    const checkedCount = (ledger.progressData[key] || []).length;
    const totalCount = plan.script.length;
    const isComplete = totalCount > 0 && checkedCount === totalCount;

    const getTheme = () => {
      // Light Mode & Dark Mode classes
      switch(type) {
        case 'maths': return { 
            bg: 'bg-indigo-50 dark:bg-indigo-950/30', 
            text: 'text-indigo-700 dark:text-indigo-300', 
            border: 'border-indigo-100 dark:border-indigo-900', 
            icon: <Calculator /> 
        };
        case 'literacy': return { 
            bg: 'bg-emerald-50 dark:bg-emerald-950/30', 
            text: 'text-emerald-700 dark:text-emerald-300', 
            border: 'border-emerald-100 dark:border-emerald-900', 
            icon: <BookOpen /> 
        };
        case 'handwriting': return { 
            bg: 'bg-amber-50 dark:bg-amber-950/30', 
            text: 'text-amber-700 dark:text-amber-300', 
            border: 'border-amber-100 dark:border-amber-900', 
            icon: <PenTool /> 
        };
        case 'science': return { 
            bg: 'bg-cyan-50 dark:bg-cyan-950/30', 
            text: 'text-cyan-700 dark:text-cyan-300', 
            border: 'border-cyan-100 dark:border-cyan-900', 
            icon: <FlaskConical /> 
        };
        case 'spanish': return { 
            bg: 'bg-rose-50 dark:bg-rose-950/30', 
            text: 'text-rose-700 dark:text-rose-300', 
            border: 'border-rose-100 dark:border-rose-900', 
            icon: <Globe /> 
        };
        case 'portfolio': return { 
            bg: 'bg-purple-50 dark:bg-purple-950/30', 
            text: 'text-purple-700 dark:text-purple-300', 
            border: 'border-purple-100 dark:border-purple-900', 
            icon: <PenTool /> 
        };
        default: return { 
            bg: 'bg-slate-50 dark:bg-slate-800', 
            text: 'text-slate-700 dark:text-slate-300', 
            border: 'border-slate-100 dark:border-slate-700', 
            icon: <BookOpen /> 
        };
      }
    };

    const theme = getTheme();
    const subjectLabel = type.charAt(0).toUpperCase() + type.slice(1);
    
    // BOOTCAMP CARD OVERRIDE
    // If it's bootcamp, we apply a subtle visual indicator to the cards too
    const isBootcampCard = isBootcamp;
    const bootcampBorder = isBootcampCard ? 'border-amber-200 dark:border-amber-800' : '';

    return (
      <div 
        onClick={() => openLesson(plan, type)}
        className={`relative overflow-hidden rounded-2xl border ${isComplete ? 'border-emerald-200 dark:border-emerald-800 ring-1 ring-emerald-100 dark:ring-emerald-900' : (isBootcampCard ? bootcampBorder : theme.border)} bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer group h-full flex flex-col`}
      >
        <div className={`absolute top-0 left-0 w-1.5 h-full ${isComplete ? 'bg-emerald-500' : (isBootcampCard ? 'bg-amber-400' : theme.text.replace('text-', 'bg-'))}`}></div>
        <div className="p-5 pl-7 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${isComplete ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300' : theme.bg + ' ' + theme.text}`}>
                  {isComplete ? <CheckCircle size={20} /> : React.cloneElement(theme.icon as React.ReactElement<any>, { size: 20 })}
                </div>
                <span className={`text-xs font-bold uppercase tracking-widest ${isComplete ? 'text-emerald-600 dark:text-emerald-400' : theme.text}`}>
                    {subjectLabel}
                </span>
            </div>
            
            <div className="flex items-center gap-2">
                {/* Spanish Pronunciation Buttons */}
                {plan.pronunciation?.map((word, idx) => (
                    <button 
                        key={idx}
                        onClick={(e) => handleSpeak(e, word)}
                        className="bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 px-2 py-1 rounded-md text-[10px] font-bold hover:bg-amber-200 dark:hover:bg-amber-800 transition-colors shadow-sm flex items-center gap-1 z-10"
                        title={`Listen to "${word}"`}
                    >
                        {audioLoading === word ? <Loader2 size={10} className="animate-spin" /> : <Volume2 size={10} />}
                        {word}
                    </button>
                ))}
                
                <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-full">
                   <Clock size={12} />
                   {plan.duration}
                </div>
            </div>
          </div>
          <h3 className={`text-lg font-bold leading-tight mb-2 ${isComplete ? 'text-emerald-900 dark:text-emerald-100' : 'text-slate-900 dark:text-slate-100'}`}>{plan.title}</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 mb-4 flex-1">{plan.objective}</p>
          
          <div className="flex items-center justify-between mt-auto">
             <div className="flex items-center text-xs font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                {isComplete ? 'Review' : 'Start'} <ChevronRight size={14} className="ml-1" />
             </div>
             {checkedCount > 0 && !isComplete && (
                 <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                    {Math.round((checkedCount / totalCount) * 100)}%
                 </div>
             )}
          </div>
        </div>
      </div>
    );
  };

  // Add guard clause to prevent rendering before data is loaded
  if (!currentDay) {
    return (
      <div className="flex h-[50vh] w-full items-center justify-center">
        <div className="text-center text-slate-400">
           <div className="mb-2 animate-bounce">
             <Globe size={32} className="mx-auto opacity-50" />
           </div>
           <p className="text-sm font-medium">Loading Academy Schedule...</p>
        </div>
      </div>
    );
  }

  // Helper to get checked steps for modal
  const getCheckedStepsForModal = () => {
    if (!activeLesson) return [];
    const key = `${selectedDate}-${activeLesson.type}`;
    return ledger.progressData[key] || [];
  };

  const checkedSteps = getCheckedStepsForModal();

  return (
    <div className="pb-24 md:pb-8">
      {/* TRAINING MODAL */}
      <TeacherTrainingModal isOpen={showTraining} onClose={() => setShowTraining(false)} />

      {/* Teacher's Modal (Full Screen Overlay) */}
      {activeLesson && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800">
            
            {/* Modal Header */}
            <div className={`sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b p-4 sm:p-6 flex items-center justify-between z-10 ${isBootcamp ? 'border-amber-200 dark:border-amber-800' : 'border-slate-100 dark:border-slate-800'}`}>
              <div>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${isBootcamp ? 'text-amber-600 dark:text-amber-500' : 'text-slate-400 dark:text-slate-500'}`}>{activeLesson.type} Lesson {isBootcamp && "(Bootcamp)"}</h4>
                <div className="flex flex-col items-start">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-none">{activeLesson.plan.title}</h2>
                    
                    {activeLesson.plan.pronunciation && (
                        <div className="flex gap-2 mt-2">
                             {activeLesson.plan.pronunciation.map((word, i) => (
                                <button 
                                    key={i}
                                    onClick={(e) => handleSpeak(e, word)}
                                    className="bg-amber-100 dark:bg-amber-900/40 hover:bg-amber-200 dark:hover:bg-amber-800 text-amber-700 dark:text-amber-300 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors"
                                >
                                    {audioLoading === word ? <Loader2 size={14} className="animate-spin" /> : <Volume2 size={14} />}
                                    {word}
                                </button>
                             ))}
                        </div>
                    )}
                </div>
              </div>
              <button 
                onClick={() => setActiveLesson(null)}
                className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              
              {/* PARENT COACH TIP (NEW FEATURE) */}
              <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-2xl border border-blue-100 dark:border-blue-800 shadow-sm relative overflow-hidden">
                   {/* Background decoration */}
                   <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/10 rounded-full blur-xl"></div>

                   <div className="flex items-start gap-4 relative z-10">
                      <div className="bg-blue-100 dark:bg-blue-800 p-2.5 rounded-xl text-blue-600 dark:text-blue-300 shrink-0 shadow-sm">
                          <UserCog size={24} />
                      </div>
                      <div className="flex-1">
                          <h3 className="text-sm font-bold text-blue-900 dark:text-blue-200 mb-1 flex items-center justify-between">
                              <span>Parent's Cheat Sheet</span>
                              {activeLesson.plan.parentTip && (
                                <span className="text-[10px] bg-blue-200 dark:bg-blue-800 px-2 py-0.5 rounded-full text-blue-800 dark:text-blue-200">EXPERT TIP</span>
                              )}
                          </h3>
                          <div className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">
                             {activeLesson.plan.parentTip ? (
                                activeLesson.plan.parentTip
                             ) : (
                                aiTip ? (
                                   <div className="animate-in fade-in duration-300">
                                      <span className="font-bold">Coach's Advice:</span> {aiTip}
                                   </div>
                                ) : (
                                   <div className="flex flex-col gap-2">
                                       <p>You are the coach. Keep your voice calm. If she struggles, stop and take a breath.</p>
                                       <button 
                                          onClick={handleGetAiTip}
                                          disabled={aiTipLoading}
                                          className="text-xs font-bold flex items-center gap-2 bg-white dark:bg-slate-800 px-3 py-2 rounded-lg w-fit mt-1 shadow-sm border border-blue-100 dark:border-blue-900 text-indigo-600 dark:text-indigo-400 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
                                       >
                                          {aiTipLoading ? <Loader2 size={14} className="animate-spin" /> : <Lightbulb size={14} />}
                                          <span>How do I explain this to a 5-year-old?</span>
                                       </button>
                                   </div>
                                )
                             )}
                          </div>
                      </div>
                   </div>
              </div>

              {/* Objective Card */}
              <div className={`p-6 rounded-2xl border ${isBootcamp ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900' : 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-100 dark:border-indigo-900'}`}>
                <h3 className={`text-sm font-bold uppercase tracking-wide mb-2 flex items-center gap-2 ${isBootcamp ? 'text-amber-800 dark:text-amber-300' : 'text-indigo-800 dark:text-indigo-300'}`}>
                  {isBootcamp ? <Tent size={16} /> : <CheckCircle size={16} />} 
                  {isBootcamp ? "Bootcamp Objective" : "Mission Objective"}
                </h3>
                <p className={`text-lg font-medium leading-relaxed ${isBootcamp ? 'text-amber-900 dark:text-amber-100' : 'text-indigo-900 dark:text-indigo-100'}`}>
                  {activeLesson.plan.objective}
                </p>
              </div>

               {/* Magic Tools (Prep Station) */}
               <div className="bg-amber-50 dark:bg-amber-950/20 rounded-2xl p-6 border border-amber-100 dark:border-amber-900/50">
                   <div className="flex justify-between items-start mb-4">
                       <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide flex items-center gap-2">
                          <Sparkles size={16} className="text-amber-500" /> Prep Station
                       </h3>
                       <div className="bg-amber-100 dark:bg-amber-900/40 text-[10px] font-bold text-amber-800 dark:text-amber-300 px-2 py-1 rounded border border-amber-200 dark:border-amber-800">
                          AI Generator
                       </div>
                   </div>
                   
                   <div className="mb-4 text-xs text-amber-800/60 dark:text-amber-300/60 font-medium px-1">
                      {activeLesson.type === 'maths' && "Generating Singapore Maths compatible resources (Ten-frames, Bonds)."}
                      {(activeLesson.type === 'literacy' || activeLesson.type === 'handwriting') && "Generating Orton-Gillingham compatible resources (Hollow letters, Phonics)."}
                      {(activeLesson.type === 'science' || activeLesson.type === 'spanish') && "Creating enrichment materials (Science diagrams, Spanish flashcards)."}
                   </div>

                   {/* CREATIVE STUDIO INPUT */}
                   <div className="mb-4 bg-white dark:bg-slate-900 p-2 rounded-xl border border-amber-200 dark:border-amber-800/50 flex items-center gap-2 shadow-sm">
                       <Palette size={16} className="text-amber-500 ml-2 shrink-0" />
                       <input 
                          type="text" 
                          placeholder="Creative Theme (e.g. Unicorns, Space, Bluey)..." 
                          value={customTheme}
                          onChange={(e) => setCustomTheme(e.target.value)}
                          className="w-full text-sm p-1 bg-transparent border-none focus:outline-none placeholder:text-slate-400 text-slate-800 dark:text-slate-200"
                       />
                   </div>

                   {genError && (
                      <div className="bg-rose-100 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 p-3 rounded-lg text-xs font-bold mb-4 flex items-center gap-2">
                          <AlertTriangle size={16} />
                          {genError}
                      </div>
                   )}
                   
                   {!generatedResource && !generatedHTML ? (
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button 
                          onClick={() => handleQuickGenerate(`${activeLesson.plan.title}. Objective: ${activeLesson.plan.objective}`, 'worksheet')}
                          disabled={generating}
                          className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800 hover:border-amber-400 hover:shadow-md text-amber-800 dark:text-amber-200 transition-all font-semibold disabled:opacity-50 h-24"
                        >
                          {generating ? <Sparkles className="animate-spin text-amber-500" /> : <FileText size={24} className="text-amber-500" />}
                          <span className="text-sm">Create Worksheet (HTML)</span>
                          <span className="text-[10px] opacity-70">Best for Writing & Math</span>
                        </button>
                        
                        <button 
                          onClick={() => handleQuickGenerate(`${activeLesson.plan.title}. Objective: ${activeLesson.plan.objective}`, 'coloring')}
                          disabled={generating}
                          className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800 hover:border-amber-400 hover:shadow-md text-amber-800 dark:text-amber-200 transition-all font-semibold disabled:opacity-50 h-24"
                        >
                          {generating ? <Sparkles className="animate-spin text-amber-500" /> : <ImageIcon size={24} className="text-amber-500" />}
                          <span className="text-sm">
                            {customTheme ? `Create ${customTheme} Page` : "Create Coloring Page"}
                          </span>
                          <span className="text-[10px] opacity-70">Best for Art & Science</span>
                        </button>
                     </div>
                   ) : (
                     <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                        {/* Generated Content Display */}
                        {generatedResource && (
                            <div className="bg-white p-2 rounded-xl border border-amber-200 shadow-sm printable-content max-w-sm mx-auto">
                                <img src={generatedResource} alt="Generated Resource" className="w-full h-auto rounded-lg" />
                            </div>
                        )}
                        
                        {generatedHTML && (
                             <div className="bg-slate-100 rounded-xl border border-amber-200 shadow-sm overflow-hidden h-[400px] w-full flex justify-center">
                                <iframe 
                                    srcDoc={getScaledHTML(generatedHTML)} 
                                    title="Worksheet Preview" 
                                    className="w-full h-full border-none"
                                />
                             </div>
                        )}

                        <div className="flex gap-3 justify-center">
                            <button 
                              onClick={() => {
                                const win = window.open('', '_blank');
                                if (win) {
                                  if (generatedResource) {
                                      win.document.write(`<html><head><title>Print</title></head><body style="margin:0; display:flex; justify-content:center; align-items:center; height:100vh;"><img src="${generatedResource}" style="max-width:100%; max-height:100%;" onload="window.print();window.close()" /></body></html>`);
                                  } else if (generatedHTML) {
                                      win.document.write(generatedHTML);
                                      // Add a small script to trigger print automatically
                                      win.document.write(`<script>window.onload = function() { setTimeout(function(){ window.print(); window.close(); }, 500); }</script>`);
                                  }
                                  win.document.close();
                                }
                              }}
                              className="px-6 py-2 bg-slate-900 text-white rounded-lg font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
                            >
                              <Printer size={18} /> Print Now
                            </button>
                            <button 
                              onClick={() => { setGeneratedResource(null); setGeneratedHTML(null); }}
                              className="px-4 py-2 bg-white text-slate-600 border border-slate-200 rounded-lg font-bold hover:bg-slate-50 flex items-center gap-2"
                            >
                              <RefreshCw size={14} /> Discard & Regenerate
                            </button>
                        </div>
                     </div>
                   )}
                </div>

              {/* Interactive Script */}
              <div>
                <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-4 pl-1">Teacher's Script</h3>
                <div className="space-y-3">
                  {activeLesson.plan.script.map((step, idx) => (
                    <div 
                      key={idx}
                      onClick={() => toggleStep(idx)}
                      className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                        checkedSteps.includes(idx) 
                          ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50' 
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm hover:border-indigo-300'
                      }`}
                    >
                      <div className={`mt-1 shrink-0 transition-colors ${checkedSteps.includes(idx) ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'}`}>
                        {checkedSteps.includes(idx) ? <CheckSquare size={24} /> : <Square size={24} />}
                      </div>
                      <p className={`text-base leading-relaxed ${checkedSteps.includes(idx) ? 'text-slate-500 dark:text-slate-500 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Check for Understanding */}
              {activeLesson.plan.check && (
                <div className="bg-emerald-50 dark:bg-emerald-950/30 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-900">
                  <div className="flex gap-3">
                    <div className="bg-emerald-100 dark:bg-emerald-900/50 p-2 rounded-full h-fit text-emerald-600 dark:text-emerald-400">
                      <MessageSquare size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 uppercase mb-1">Pop Quiz</h3>
                      <p className="text-emerald-900 dark:text-emerald-100 text-sm">{activeLesson.plan.check}</p>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Date Navigator - Responsive */}
      <div className={`sticky top-0 z-20 backdrop-blur-sm pt-0 pb-6 border-b shadow-sm mb-6 -mx-4 md:-mx-8 lg:-mx-10 px-4 md:px-8 lg:px-10 transition-colors duration-300 ${
        isBootcamp 
          ? 'bg-amber-100/95 dark:bg-amber-950/95 border-amber-200 dark:border-amber-800' 
          : 'bg-slate-50/95 dark:bg-slate-950/95 border-slate-200 dark:border-slate-800'
      }`}>
        {/* BOOTCAMP BANNER */}
        {isBootcamp && (
            <div className="bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest text-center py-1 absolute top-0 left-0 w-full flex items-center justify-center gap-2">
                <Flame size={12} fill="currentColor" /> BOOTCAMP PROTOCOL ACTIVE <Flame size={12} fill="currentColor" />
            </div>
        )}

        <div className={`flex items-center justify-between max-w-4xl mx-auto ${isBootcamp ? 'pt-8' : 'pt-4'}`}>
          <button onClick={handlePrevDay} className={`w-12 h-12 flex items-center justify-center rounded-full shadow-sm border active:scale-95 transition-all ${
             isBootcamp 
                ? 'bg-white/50 dark:bg-slate-900/50 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100 hover:bg-white dark:hover:bg-slate-900' 
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-300'
          }`}>
            <ChevronLeft size={24} />
          </button>
          
          <div className="text-center">
            <h2 className={`text-xs font-bold uppercase tracking-widest mb-1 ${isBootcamp ? 'text-amber-700 dark:text-amber-400' : 'text-slate-400 dark:text-slate-500'}`}>
                {isBootcamp ? 'Training Day' : 'Current Mission'}
            </h2>
            <div className={`flex items-center gap-3 font-bold text-xl md:text-2xl ${isBootcamp ? 'text-amber-900 dark:text-amber-100' : 'text-indigo-900 dark:text-indigo-100'}`}>
              {isBootcamp ? <Tent size={24} className="text-amber-600 dark:text-amber-400" /> : <Calendar size={24} className="text-indigo-500 dark:text-indigo-400" />}
              <span>{new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>

          <div className="flex gap-2">
             {/* TEACHER TRAINING BUTTON */}
             <button
                onClick={() => setShowTraining(true)}
                title="Teacher Training & Cheat Sheets"
                className={`w-12 h-12 flex items-center justify-center rounded-full shadow-sm border active:scale-95 transition-all ${
                    isBootcamp 
                        ? 'bg-amber-500 text-white border-amber-600 hover:bg-amber-600'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'
                }`}
             >
                <GraduationCap size={20} />
             </button>

             {/* Print Weekly Packet Button (Offline Prep) */}
             <button 
                onClick={handlePrintWeek}
                title="Sunday Prep: Download/Print Weekly Scripts"
                className={`w-12 h-12 flex items-center justify-center rounded-full shadow-sm border active:scale-95 transition-all hidden sm:flex ${
                    isBootcamp 
                       ? 'bg-amber-500 text-white border-amber-600 hover:bg-amber-600'
                       : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'
                 }`}
             >
                <Download size={20} />
             </button>
             <button onClick={handleNextDay} className={`w-12 h-12 flex items-center justify-center rounded-full shadow-sm border active:scale-95 transition-all ${
                isBootcamp 
                    ? 'bg-white/50 dark:bg-slate-900/50 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100 hover:bg-white dark:hover:bg-slate-900' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-300'
             }`}>
               <ChevronRight size={24} />
             </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto space-y-8">
        
        {currentDay?.isRestDay ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-60">
             <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
               <Globe size={40} className="text-slate-400 dark:text-slate-500" />
             </div>
             <h3 className="text-xl font-bold text-slate-600 dark:text-slate-300">Rest & Recovery</h3>
             <p className="text-slate-400 dark:text-slate-500">No scheduled lessons for today.</p>
          </div>
        ) : (
          <>
            {/* Friday Special Board Meeting */}
            {currentDay?.fridayMeeting && (
              <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group border border-slate-800">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
                 <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <Mic size={24} className="text-amber-400" />
                            <h4 className="font-bold text-amber-400 uppercase tracking-wider text-sm">Board Meeting Protocol</h4>
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-white">The Weekly Review</h3>
                        <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 backdrop-blur-sm">
                           <div className="text-xs font-bold text-slate-400 uppercase mb-2">The Debate Topic</div>
                           <p className="text-xl font-medium text-white italic">"{currentDay.fridayMeeting.debateTopic}"</p>
                        </div>
                        
                        {/* INTERTWINED ACTION: Link to Assessment */}
                        <button 
                            onClick={() => onNavigate(Tab.COACH)}
                            className="mt-6 bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition-colors shadow-lg active:scale-95"
                        >
                            Launch Assessment Protocol <ArrowRight size={18} />
                        </button>
                    </div>
                    <div className="grid gap-4">
                       <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                          <div className="text-xs uppercase text-slate-500 font-bold mb-1">Maths Check</div>
                          <div className="text-base text-slate-200">{currentDay.fridayMeeting.mathsCheck[0]}</div>
                       </div>
                       <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                          <div className="text-xs uppercase text-slate-500 font-bold mb-1">Literacy Check</div>
                          <div className="text-base text-slate-200">{currentDay.fridayMeeting.literacyCheck[0]}</div>
                       </div>
                    </div>
                 </div>
              </div>
            )}

            {/* Lesson Grid - Responsive Columns */}
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                <SubjectCard plan={currentDay.maths} type="maths" />
                <SubjectCard plan={currentDay.literacy} type="literacy" />
                <SubjectCard plan={currentDay.handwriting} type="handwriting" />
                <SubjectCard plan={currentDay.science} type="science" />
                <SubjectCard plan={currentDay.spanish} type="spanish" />
                <SubjectCard plan={currentDay.portfolio} type="portfolio" />
              </div>
            </div>

            {/* Quick Progress Bar */}
            <div className={`p-4 rounded-xl border shadow-sm transition-colors ${dailyPercentage === 100 ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'}`}>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest mb-2 px-1">
                  <span className={dailyPercentage === 100 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}>
                    {dailyPercentage === 100 ? 'Mission Complete' : 'Daily Completion'}
                  </span>
                  <span className={dailyPercentage === 100 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'}>{dailyPercentage}%</span>
                </div>
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                   <div 
                      className={`h-full transition-all duration-500 ${dailyPercentage === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`} 
                      style={{ width: `${dailyPercentage}%` }}
                   ></div>
                </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};