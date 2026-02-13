
import React, { useState, useRef } from 'react';
import { LessonPlan, StudentLedger } from '../types';
import { ArrowLeft, Check, Sparkles, AlertTriangle, Printer, Volume2, Mic, X, User, CheckSquare, Square, FileText, Loader2, RefreshCw, ExternalLink } from 'lucide-react';
import { generateWorksheetHTML, generateSpeech } from '../services/geminiService';

interface FocusModeProps {
  lesson: LessonPlan;
  type: string;
  date: string;
  ledger: StudentLedger;
  onComplete: (ledger: StudentLedger) => void;
  onExit: () => void;
}

export const FocusMode: React.FC<FocusModeProps> = ({ lesson, type, date, ledger, onComplete, onExit }) => {
  const [resource, setResource] = useState<string | null>(null);
  const [generatedHTML, setGeneratedHTML] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);

  // Audio Cache Refs
  const audioCache = useRef<Map<string, AudioBuffer>>(new Map());
  const audioContextRef = useRef<AudioContext | null>(null);

  // Determine current progress
  const progressKey = `${date}-${type}`;
  const currentProgress = ledger.progressData[progressKey] || [];
  
  // Determine Instructor
  const getInstructor = () => {
      const faculty = ledger.faculty;
      if (!faculty) return "The Director";
      if (type === 'maths') return faculty.maths;
      if (type === 'literacy') return faculty.literacy;
      if (type === 'handwriting') return faculty.handwriting;
      if (type === 'science') return faculty.science;
      if (type === 'spanish') return faculty.spanish;
      if (type === 'portfolio') return faculty.portfolio;
      return "The Director"; 
  };
  const instructor = getInstructor();

  // AI HANDLER: Resource Generation
  const handleGenerate = async () => {
    setLoading(true);
    setResource(null);
    setGeneratedHTML(null);
    
    // Inject FULL SCRIPT so extension tasks are caught
    const scriptContext = lesson.script.join('\n');
    const fullContext = `
    LESSON: ${lesson.title}
    OBJECTIVE: ${lesson.objective}
    FULL SCRIPT:
    ${scriptContext}
    `;
    
    const { html, error } = await generateWorksheetHTML(fullContext, type);
    
    if (html) {
        setGeneratedHTML(html);
    } else {
        console.error(error);
        alert("Could not generate worksheet. Please try again.");
    }
    setLoading(false);
  };

  // Helper for PCM Decoding
  const pcmToAudioBuffer = (data: Uint8Array, ctx: AudioContext) => {
    const dataInt16 = new Int16Array(data.buffer);
    const buffer = ctx.createBuffer(1, dataInt16.length, 24000); 
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < dataInt16.length; i++) {
      channelData[i] = dataInt16[i] / 32768.0;
    }
    return buffer;
  };

  // Helper to initialize audio context
  const getAudioContext = () => {
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContextClass({ sampleRate: 24000 });
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    return audioContextRef.current;
  };

  // AI HANDLER: TTS with Caching
  const handleSpeak = async (text: string) => {
    if (isPlaying) return; 
    setIsPlaying(text);
    
    try {
        const ctx = getAudioContext();

        // 1. Check Cache
        if (audioCache.current.has(text)) {
            const buffer = audioCache.current.get(text)!;
            playBuffer(buffer, ctx);
            return;
        }

        // 2. Fetch if not cached
        const audioData = await generateSpeech(text);
        if (audioData) {
            const binaryString = atob(audioData);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }
            const buffer = pcmToAudioBuffer(bytes, ctx);
            
            // 3. Save to Cache
            audioCache.current.set(text, buffer);
            
            playBuffer(buffer, ctx);
        } else {
            console.error("No audio data returned");
            setIsPlaying(null);
        }
    } catch (e) {
        console.error("Audio Playback Error:", e);
        setIsPlaying(null);
    }
  };

  const playBuffer = (buffer: AudioBuffer, ctx: AudioContext) => {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.onended = () => setIsPlaying(null);
      source.start(0);
  };

  // Toggle Step Check
  const toggleStep = (index: number) => {
    const newProgress = currentProgress.includes(index)
      ? currentProgress.filter(i => i !== index)
      : [...currentProgress, index];
    
    onComplete({
        ...ledger,
        progressData: {
            ...ledger.progressData,
            [progressKey]: newProgress
        }
    });
  };

  // NEW HELPER: Scale HTML for Preview
  const getScaledHTML = (html: string) => {
    return html.replace('</head>', `
    <style>
        body { 
            transform: scale(0.65); 
            transform-origin: top left; 
            width: 153%;
            height: 153%; 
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

  const printWorksheet = () => {
    if (!generatedHTML) return;
    const win = window.open('', '_blank');
    if (win) {
        win.document.write(generatedHTML);
        win.document.write(`<script>window.onload = function() { setTimeout(function(){ window.print(); window.close(); }, 500); }</script>`);
        win.document.close();
    } else {
        alert("Pop-up blocked. Please allow pop-ups to print.");
    }
  };

  const isAllComplete = lesson.script.length > 0 && currentProgress.length === lesson.script.length;

  return (
    <div className="fixed inset-0 bg-white dark:bg-slate-950 z-50 flex flex-col">
      
      {/* Top Bar */}
      <div className="px-4 py-4 md:px-6 md:py-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-900 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="flex items-center gap-3">
            <button onClick={onExit} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 transition-colors">
              <ArrowLeft size={24} />
            </button>
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{type} Session</span>
                    <div className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded-full border border-indigo-100 dark:border-indigo-800">
                        <User size={10} className="text-indigo-600 dark:text-indigo-400" />
                        <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 uppercase">
                            {instructor}
                        </span>
                    </div>
                </div>
                <h1 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white leading-none">{lesson.title}</h1>
            </div>
        </div>

        {/* Progress Circle */}
        <div className="flex flex-col items-end">
            <div className="text-xs font-bold text-slate-400 mb-1">{Math.round((currentProgress.length / lesson.script.length) * 100)}%</div>
            <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-emerald-500 transition-all duration-500" 
                    style={{ width: `${(currentProgress.length / lesson.script.length) * 100}%` }}
                ></div>
            </div>
        </div>
      </div>

      {/* Main Content: Scrollable List */}
      <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950">
        <div className="max-w-3xl mx-auto p-6 md:p-10 space-y-8">
            
            {/* Objective & Tips */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Session Objective</h3>
                <p className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-4">{lesson.objective}</p>
                {lesson.parentTip && (
                    <div className="flex gap-3 items-start text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 text-sm">
                        <Mic size={18} className="shrink-0 mt-0.5 text-indigo-500" />
                        <p className="italic leading-relaxed">{lesson.parentTip}</p>
                    </div>
                )}
            </div>

            {/* AI Resource Generator (If Applicable) */}
            {(type === 'maths' || type === 'literacy' || type === 'handwriting') && (
               <div className="bg-amber-50 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/30 overflow-hidden shadow-sm">
                  {!generatedHTML ? (
                      <div className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                              <div className="bg-amber-100 dark:bg-amber-800 p-2 rounded-lg text-amber-600 dark:text-amber-200">
                                  <Sparkles size={20} />
                              </div>
                              <div>
                                  <h4 className="text-sm font-bold text-amber-900 dark:text-amber-100">Prep Station</h4>
                                  <p className="text-xs text-amber-700 dark:text-amber-300">Need a worksheet for this lesson?</p>
                              </div>
                          </div>
                          <button 
                            onClick={handleGenerate}
                            disabled={loading}
                            className="bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                          >
                            {loading ? <Loader2 size={14} className="animate-spin" /> : <FileText size={14} />}
                            {loading ? "Designing..." : "Generate PDF"}
                          </button>
                      </div>
                  ) : (
                      <div className="flex flex-col">
                          {/* Top Toolbar - Ensuring Buttons are Always Visible */}
                          <div className="p-3 bg-white dark:bg-slate-900 border-b border-amber-100 dark:border-amber-900/30 flex justify-between items-center sticky top-0 z-10">
                                <div className="flex items-center gap-2">
                                    <button 
                                        onClick={printWorksheet}
                                        className="bg-amber-500 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 hover:bg-amber-600 transition-colors shadow-sm"
                                    >
                                        <Printer size={14} /> Print
                                    </button>
                                    <button 
                                        onClick={() => setGeneratedHTML(null)}
                                        className="text-xs font-bold text-slate-500 hover:text-slate-700 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center gap-2"
                                    >
                                        <RefreshCw size={14} /> New
                                    </button>
                                </div>
                                <button 
                                    onClick={() => setGeneratedHTML(null)}
                                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400"
                                >
                                    <X size={18} />
                                </button>
                          </div>
                          
                          {/* Preview Area */}
                          <div className="bg-slate-100 h-[400px] w-full flex justify-center overflow-hidden relative">
                                <iframe 
                                srcDoc={getScaledHTML(generatedHTML)} 
                                title="Worksheet" 
                                className="w-full h-full border-none"
                                />
                          </div>
                      </div>
                  )}
               </div>
            )}

            {/* THE CHECKLIST (Full View) */}
            <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 pl-1">Action Plan</h3>
                <div className="space-y-3">
                    {lesson.script.map((stepText, idx) => {
                        const isChecked = currentProgress.includes(idx);
                        return (
                            <div 
                                key={idx}
                                onClick={() => toggleStep(idx)}
                                className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer group ${
                                    isChecked 
                                        ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/50' 
                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 shadow-sm'
                                }`}
                            >
                                <div className={`mt-1 shrink-0 transition-colors ${isChecked ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600 group-hover:text-indigo-400'}`}>
                                    {isChecked ? <CheckSquare size={24} /> : <Square size={24} />}
                                </div>
                                
                                <div className="flex-1">
                                    <p className={`text-base leading-relaxed ${isChecked ? 'text-slate-500 dark:text-slate-500 line-through decoration-slate-300' : 'text-slate-800 dark:text-slate-200'}`}>
                                        {stepText}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Pronunciation / Audio Helpers */}
            {lesson.pronunciation && (
                <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-900/50">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-2">
                        <Volume2 size={14} /> Audio Assistant
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {lesson.pronunciation.map((word, i) => (
                            <button 
                                key={i} 
                                onClick={() => handleSpeak(word)}
                                disabled={isPlaying === word}
                                className="bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 border border-indigo-100 dark:border-indigo-800 hover:shadow-md transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isPlaying === word ? <Loader2 className="animate-spin" size={16} /> : <Volume2 size={16} />}
                                {word}
                            </button>
                        ))}
                    </div>
                </div>
            )}

        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="p-4 md:p-6 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 z-20">
         <div className="max-w-3xl mx-auto">
             <button 
               onClick={onExit}
               className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                 isAllComplete 
                   ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-200 dark:shadow-none' 
                   : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 dark:shadow-none'
               }`}
             >
               {isAllComplete ? (
                 <>Session Complete <Check size={24} /></>
               ) : (
                 <>Finish Session</>
               )}
             </button>
         </div>
      </div>

    </div>
  );
};
