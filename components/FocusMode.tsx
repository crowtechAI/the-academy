
import React, { useState, useRef } from 'react';
import { LessonPlan, StudentLedger } from '../types';
import { ArrowLeft, Check, Sparkles, AlertTriangle, Printer, Volume2, Mic, X, User, CheckSquare, Square, FileText, Loader2, RefreshCw, ExternalLink, Camera, Upload, MessageCircle, Eye, MousePointer2 } from 'lucide-react';
import { generateWorksheetHTML, generateSpeech, analyzeSessionEvidence } from '../services/geminiService';
import { uploadFile } from '../services/blobService';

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

  // Evidence Upload State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [sessionAnalysis, setSessionAnalysis] = useState<string | null>(null);

  // Audio Cache Refs
  const audioCache = useRef<Map<string, AudioBuffer>>(new Map());
  const audioContextRef = useRef<AudioContext | null>(null);

  // Determine current progress
  const progressKey = `${date}-${type}`;
  const currentProgress = ledger.progressData[progressKey] || [];
  
  // Existing Session Evidence
  const existingEvidence = ledger.dailyEvidence?.[progressKey];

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

  // EVIDENCE HANDLER: Upload & Analyze
  const handleEvidenceUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (files && files.length > 0) {
          setIsUploading(true);
          setSessionAnalysis(null);
          
          try {
              // 1. Upload to Blob
              const uploadedUrls: string[] = [];
              for (let i = 0; i < files.length; i++) {
                  const url = await uploadFile(files[i]);
                  if (url) uploadedUrls.push(url);
              }

              if (uploadedUrls.length > 0) {
                  // 2. Trigger Micro-Analysis
                  const analysis = await analyzeSessionEvidence(lesson.title, lesson.objective, uploadedUrls, ledger);
                  
                  // 3. Save to Ledger (dailyEvidence)
                  const newEvidenceEntry = {
                      images: uploadedUrls,
                      analysis: analysis,
                      grade: "Reviewed",
                      timestamp: Date.now()
                  };

                  onComplete({
                      ...ledger,
                      dailyEvidence: {
                          ...ledger.dailyEvidence,
                          [progressKey]: newEvidenceEntry
                      },
                      // Also add to global gallery for backup
                      gallery: [...uploadedUrls, ...ledger.gallery],
                      portfolioEntries: ledger.portfolioEntries + uploadedUrls.length
                  });

                  setSessionAnalysis(analysis);
              }
          } catch (e) {
              console.error("Upload error", e);
              alert("Failed to upload/analyze evidence.");
          } finally {
              setIsUploading(false);
          }
      }
      if (event.target) event.target.value = '';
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

  // SCRIPT PARSER: Renders distinct UI for Parent Actions vs Dialogue
  const renderScriptStep = (text: string, isChecked: boolean) => {
      // Regex to detect prefixes like "SAY:", "DO:", "CHECK:", "ASK:"
      // Supports optional numbering like "1. SAY:"
      const sayMatch = text.match(/^(?:\d+\.\s*)?(SAY|ASK|SPEAK):\s*(.*)/i);
      const doMatch = text.match(/^(?:\d+\.\s*)?(DO|ACTION|CONCRETE|PICTORIAL|ABSTRACT|STEP):\s*(.*)/i);
      const checkMatch = text.match(/^(?:\d+\.\s*)?(CHECK|LOOK FOR|WATCH|TIP|NOTE):\s*(.*)/i);

      if (sayMatch) {
          const type = sayMatch[1].toUpperCase();
          const content = sayMatch[2];
          return (
              <div className={`flex flex-col gap-1 w-full ${isChecked ? 'opacity-50' : ''}`}>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-500 uppercase tracking-wider">
                      <MessageCircle size={10} /> {type === 'ASK' ? 'Ask Her' : 'Say to Her'}
                  </div>
                  <div className="font-serif text-lg text-indigo-900 dark:text-indigo-100 italic bg-indigo-50 dark:bg-indigo-900/30 p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl border-l-4 border-indigo-400">
                      "{content}"
                  </div>
              </div>
          );
      }

      if (doMatch) {
          const type = doMatch[1].toUpperCase();
          const content = doMatch[2];
          return (
              <div className={`flex flex-col gap-1 w-full ${isChecked ? 'opacity-50' : ''}`}>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      <MousePointer2 size={10} /> {type === 'DO' ? 'Action' : type}
                  </div>
                  <div className="font-medium text-slate-800 dark:text-slate-200">
                      {content}
                  </div>
              </div>
          );
      }

      if (checkMatch) {
          const type = checkMatch[1].toUpperCase();
          const content = checkMatch[2];
          return (
              <div className={`flex flex-col gap-1 w-full ${isChecked ? 'opacity-50' : ''}`}>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                      <Eye size={10} /> {type === 'CHECK' ? 'Observe' : type}
                  </div>
                  <div className="text-sm bg-amber-50 dark:bg-amber-900/20 p-2 rounded text-slate-700 dark:text-slate-300 border border-amber-100 dark:border-amber-800/50">
                      {content}
                  </div>
              </div>
          );
      }

      // Fallback for plain text
      return <span className={`text-base leading-relaxed ${isChecked ? 'text-slate-500 line-through' : 'text-slate-800 dark:text-slate-200'}`}>{text}</span>;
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

            {/* THE SCRIPT (Improved Visual Parsing) */}
            <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 pl-1">Action Plan</h3>
                <div className="space-y-4">
                    {lesson.script.map((stepText, idx) => {
                        const isChecked = currentProgress.includes(idx);
                        return (
                            <div 
                                key={idx}
                                onClick={() => toggleStep(idx)}
                                className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer group ${
                                    isChecked 
                                        ? 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800' 
                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 shadow-sm'
                                }`}
                            >
                                <div className={`mt-1 shrink-0 transition-colors ${isChecked ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600 group-hover:text-indigo-400'}`}>
                                    {isChecked ? <CheckSquare size={24} /> : <Square size={24} />}
                                </div>
                                
                                {/* RENDER PARSED SCRIPT */}
                                <div className="flex-1">
                                    {renderScriptStep(stepText, isChecked)}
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

            {/* EVIDENCE UPLOAD SECTION (NEW) */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                        <Camera size={14} /> Verify Work
                    </h3>
                    {existingEvidence && (
                        <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 px-2 py-1 rounded-full font-bold">
                            Verified
                        </span>
                    )}
                </div>

                <div className="flex flex-col gap-4">
                    {/* ANALYSIS DISPLAY */}
                    {(sessionAnalysis || existingEvidence?.analysis) && (
                        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 rounded-xl mb-2 animate-in fade-in zoom-in">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/50 rounded-full text-emerald-600 dark:text-emerald-400 shrink-0">
                                    <Check size={16} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-200 mb-1">Director's Analysis</h4>
                                    <p className="text-sm text-emerald-700 dark:text-emerald-300 leading-relaxed">
                                        {sessionAnalysis || existingEvidence?.analysis}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* IMAGE PREVIEW */}
                    {existingEvidence?.images && existingEvidence.images.length > 0 && (
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {existingEvidence.images.map((img, idx) => (
                                <img key={idx} src={img} className="h-20 w-20 object-cover rounded-lg border border-slate-200 dark:border-slate-700" alt="Work" />
                            ))}
                        </div>
                    )}

                    {/* UPLOAD BUTTON */}
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        multiple 
                        onChange={handleEvidenceUpload} 
                    />
                    
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isUploading}
                        className="w-full border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:border-indigo-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-slate-400"
                    >
                        {isUploading ? (
                            <>
                                <Loader2 size={24} className="animate-spin text-indigo-500" />
                                <span className="text-xs font-bold text-indigo-500">Analyzing...</span>
                            </>
                        ) : (
                            <>
                                <Upload size={24} />
                                <span className="text-xs font-bold">Upload & Check Work</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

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
