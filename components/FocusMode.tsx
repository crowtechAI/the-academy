
import React, { useState, useEffect } from 'react';
import { LessonPlan, StudentLedger } from '../types';
import { ArrowLeft, Check, Sparkles, AlertTriangle, Printer, Volume2, Mic, X, User } from 'lucide-react';
import { generateLearningResource, generateWorksheetHTML, generateSpeech } from '../services/geminiService';

interface FocusModeProps {
  lesson: LessonPlan;
  type: string;
  date: string;
  ledger: StudentLedger;
  onComplete: (ledger: StudentLedger) => void;
  onExit: () => void;
}

export const FocusMode: React.FC<FocusModeProps> = ({ lesson, type, date, ledger, onComplete, onExit }) => {
  const [step, setStep] = useState(0);
  const [resource, setResource] = useState<string | null>(null);
  const [generatedHTML, setGeneratedHTML] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState<string | null>(null);

  // Determine current progress
  const progressKey = `${date}-${type}`;
  const currentProgress = ledger.progressData[progressKey] || [];
  
  // Determine Instructor based on Subject (Dad=STEM, Mum=Humanities)
  // UPDATED: Now uses specific granular assignment from ledger.faculty
  const getInstructor = () => {
      const faculty = ledger.faculty;
      // Safety check if faculty object is missing (migration)
      if (!faculty) return "The Director";

      // Match type to key
      if (type === 'maths') return faculty.maths;
      if (type === 'literacy') return faculty.literacy;
      if (type === 'handwriting') return faculty.handwriting;
      if (type === 'science') return faculty.science;
      if (type === 'spanish') return faculty.spanish;
      if (type === 'portfolio') return faculty.portfolio;
      
      return "The Director"; 
  };
  const instructor = getInstructor();

  // Auto-advance if returning to a lesson
  useEffect(() => {
    if (currentProgress.length > 0) {
      setStep(currentProgress.length); // Jump to next unfinished step
    }
  }, []);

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
    
    // Use HTML Generator for Worksheets (Focus Mode defaults to text/maths based work)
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
    const buffer = ctx.createBuffer(1, dataInt16.length, 24000); // 24kHz is standard for Gemini Flash 2.5 TTS
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < dataInt16.length; i++) {
      channelData[i] = dataInt16[i] / 32768.0;
    }
    return buffer;
  };

  // AI HANDLER: TTS (Fixed for Mobile/PCM)
  const handleSpeak = async (text: string) => {
    if (isPlaying) return; // Prevent double click
    setIsPlaying(text);
    
    try {
        const audioData = await generateSpeech(text);
        
        if (audioData) {
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            const ctx = new AudioContextClass({ sampleRate: 24000 });
            
            // Decode base64 to binary
            const binaryString = atob(audioData);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }
            
            // Convert PCM to AudioBuffer
            const buffer = pcmToAudioBuffer(bytes, ctx);
            
            // Play
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.onended = () => setIsPlaying(null);
            source.start(0);
        } else {
            setIsPlaying(null);
        }
    } catch (e) {
        console.error("Audio Playback Error:", e);
        setIsPlaying(null);
    }
  };

  // STEP COMPLETION
  const nextStep = () => {
    // Save progress
    const newProgress = [...currentProgress, step];
    // De-dupe
    const uniqueProgress = Array.from(new Set(newProgress));
    
    onComplete({
        ...ledger,
        progressData: {
            ...ledger.progressData,
            [progressKey]: uniqueProgress
        }
    });

    if (step < lesson.script.length - 1) {
      setStep(step + 1);
    } else {
      // Lesson Finished
      onExit();
    }
  };

  const isLastStep = step === lesson.script.length - 1;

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

  return (
    <div className="fixed inset-0 bg-white dark:bg-slate-950 z-50 flex flex-col">
      
      {/* Top Bar */}
      <div className="px-6 py-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-900">
        <div className="flex items-center gap-3">
            <button onClick={onExit} className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 transition-colors">
              <ArrowLeft size={24} />
            </button>
            
            {/* INSTRUCTOR BADGE */}
            <div className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-800">
                <User size={14} className="text-indigo-600 dark:text-indigo-400" />
                <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide">
                    Lead: {instructor}
                </span>
            </div>
        </div>

        <div className="flex gap-1">
          {lesson.script.map((_, idx) => (
            <div key={idx} className={`h-1.5 w-6 rounded-full transition-colors ${
                idx <= step ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-800'
            }`}></div>
          ))}
        </div>
      </div>

      {/* Main Content: Centered & Focused */}
      <div className="flex-1 px-8 flex flex-col justify-center max-w-2xl mx-auto w-full">
        
        {/* Dynamic Resource Area (If applicable) */}
        {/* Only show "Generate" button if it's the beginning AND it's a worksheet-heavy subject */}
        {step === 0 && (type === 'maths' || type === 'literacy' || type === 'handwriting') && !resource && !generatedHTML && (
           <div className="mb-8 p-6 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-800 flex items-center justify-between">
              <div>
                 <h4 className="font-bold text-amber-900 dark:text-amber-100">Needs Materials?</h4>
                 <p className="text-xs text-amber-700 dark:text-amber-300">Generate a worksheet for "{lesson.title}"</p>
              </div>
              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="bg-amber-500 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 shadow-sm hover:bg-amber-600 transition-colors disabled:opacity-50"
              >
                {loading ? <Sparkles className="animate-spin" size={16} /> : <Printer size={16} />}
                Generate Worksheet
              </button>
           </div>
        )}

        {/* The Generated Resource Display */}
        {(resource || generatedHTML) && (
            <div className="mb-6 relative group border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white shadow-sm">
                <div className="absolute top-2 right-2 flex gap-2 z-10">
                     <button 
                        onClick={() => {
                            const win = window.open('', '_blank');
                            if (win) {
                                if (resource) {
                                   win.document.write(`<html><head><title>Print</title></head><body style="margin:0; display:flex; justify-content:center; align-items:center; height:100vh;"><img src="${resource}" style="max-width:100%; max-height:100%;" onload="window.print();window.close()" /></body></html>`);
                                } else if (generatedHTML) {
                                   win.document.write(generatedHTML);
                                   win.document.write(`<script>window.onload = function() { setTimeout(function(){ window.print(); window.close(); }, 500); }</script>`);
                                }
                                win.document.close();
                            }
                        }}
                        className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 shadow-sm"
                        title="Print"
                     >
                        <Printer size={16} />
                     </button>
                     <button 
                        onClick={() => { setResource(null); setGeneratedHTML(null); }} 
                        className="bg-slate-900/50 text-white p-2 rounded-full hover:bg-slate-900"
                    >
                        <X size={16} />
                    </button>
                </div>
                
                {resource && <img src={resource} alt="Generated" className="w-full" />}
                {generatedHTML && (
                     <div className="bg-slate-100 h-[500px] w-full flex justify-center overflow-hidden relative">
                         <iframe 
                            srcDoc={getScaledHTML(generatedHTML)} 
                            title="Worksheet" 
                            className="w-full h-full border-none"
                         />
                     </div>
                )}
            </div>
        )}

        {/* The Script (Big Typography) */}
        <div className="animate-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Step {step + 1}</h2>
            
            {/* Pronunciation Buttons (If Spanish/Vocab) */}
            {lesson.pronunciation && (
                <div className="flex gap-2 mb-6">
                    {lesson.pronunciation.map((word, i) => (
                        <button 
                            key={i} 
                            onClick={() => handleSpeak(word)}
                            className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-full font-bold flex items-center gap-2 border border-indigo-100 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
                        >
                            {isPlaying === word ? <Volume2 className="animate-pulse" size={18} /> : <Volume2 size={18} />}
                            {word}
                        </button>
                    ))}
                </div>
            )}

            <p className="text-3xl md:text-4xl font-bold leading-tight text-slate-900 dark:text-white mb-6">
                {lesson.script[step]}
            </p>
            
            {/* Parent Tip (Collapsible/Small) */}
            {lesson.parentTip && (
                <div className="flex gap-3 items-start text-slate-500 bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                    <Mic size={20} className="shrink-0 mt-0.5 text-indigo-500" />
                    <p className="text-sm italic">{lesson.parentTip}</p>
                </div>
            )}
        </div>

      </div>

      {/* Bottom Action Bar */}
      <div className="p-6 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 max-w-2xl mx-auto w-full">
         <button 
           onClick={nextStep}
           className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
             isLastStep 
               ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-200 dark:shadow-none' 
               : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 dark:shadow-none'
           }`}
         >
           {isLastStep ? (
             <>Finish Lesson <Check size={24} /></>
           ) : (
             <>Next Step <ArrowLeft size={24} className="rotate-180" /></>
           )}
         </button>
      </div>

    </div>
  );
};
