
import React, { useState, useRef, useMemo } from 'react';
import { StudentLedger, AssessmentRecord, DailyScheduleEntry, LessonPlan, SessionEvidence } from '../types';
import { generateAssessmentHTML, evaluateEvidence } from '../services/geminiService';
import { uploadFile } from '../services/blobService';
import { getScheduleForWeek } from '../scheduleData';
import { RICH_RUBRIC_DEFINITIONS } from '../constants'; 
import { X, Sparkles, Upload, Camera, Send, Loader2, CheckCircle2, FileText, Printer, AlertTriangle, ChevronRight, GraduationCap, Scale, Brain, Video, PenTool, AlertCircle, Files, Info, Ear, Mic } from 'lucide-react';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  ledger: StudentLedger;
  onUpdateLedger: (ledger: StudentLedger) => void;
  currentDate?: string; 
}

// DUPLICATE OF DISPLAY MAP FOR CONSISTENCY (Ideally shared, but ensuring encapsulation here)
const RUBRIC_DISPLAY_MAP: Record<string, { title: string; question: string; levels: Record<string, { label: string; desc: string; color: string }> }> = {
  symbolicFluency: {
    title: "The Pencil (Handwriting)",
    question: "How much help did she need?",
    levels: {
      'Static': { label: "Heavy Help", desc: "Guided hand • Fist grip • Reversals", color: "rose" },
      'Developing': { label: "Getting There", desc: "Shaky • Self-corrects • Grip check", color: "amber" },
      'Automatic': { label: "Pro", desc: "Fluid • Perfect grip • On the line", color: "emerald" }
    }
  },
  conceptualLogic: {
    title: "The Brain (Maths)",
    question: "How did she solve it?",
    levels: {
      'Concrete': { label: "Used Stuff", desc: "Needed pasta, Lego, or fingers", color: "rose" },
      'Pictorial': { label: "Used Pictures", desc: "Drew dots • Used Ten-Frame", color: "amber" },
      'Abstract': { label: "Used Brain", desc: "Instant Mental Math", color: "emerald" }
    }
  },
  linguisticPrecision: {
    title: "The Reading",
    question: "How did she read?",
    levels: {
      'Guessing': { label: "Guessing", desc: "Guessed from picture • Needed help", color: "rose" },
      'Decoding': { label: "Sounding Out", desc: "Tapped sounds slowly • Got it eventually", color: "amber" },
      'Fluent': { label: "Instant", desc: "Read immediately without tapping", color: "emerald" }
    }
  },
  cognitiveMaturity: {
    title: "The Behavior",
    question: "How was her focus?",
    levels: {
      'Passive': { label: "Distracted", desc: "Needed prompts • Wiggling", color: "rose" },
      'Responsive': { label: "Engaged", desc: "Followed instructions • Full sentences", color: "amber" },
      'Articulate': { label: "Leader", desc: "Asked questions • Eye contact", color: "emerald" }
    }
  }
};

export const AssessmentModal: React.FC<AssessmentModalProps> = ({ isOpen, onClose, ledger, onUpdateLedger, currentDate }) => {
  const [step, setStep] = useState<'generate' | 'evidence' | 'submit'>('generate');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Generation State
  const [loading, setLoading] = useState(false);
  const [scriptHTML, setScriptHTML] = useState<string | null>(null);
  const [sheetHTML, setSheetHTML] = useState<string | null>(null);
  
  // Upload State
  const [isUploading, setIsUploading] = useState(false);

  // Evidence State
  const [parentNote, setParentNote] = useState("");
  
  // Submission State
  const [submitting, setSubmitting] = useState(false);
  const [resultGrade, setResultGrade] = useState<string | null>(null);
  const [resultReport, setResultReport] = useState<string | null>(null);

  const currentPhaseId = useMemo(() => {
    const match = ledger.phase.match(/\d+/);
    const id = match ? parseInt(match[0]) : 1;
    return Math.min(Math.max(id, 1), 4) as keyof typeof RICH_RUBRIC_DEFINITIONS;
  }, [ledger.phase]);

  const rubric = RICH_RUBRIC_DEFINITIONS[currentPhaseId];

  if (!isOpen) return null;

  // Helper to extract clean topics from schedule
  const extractTopics = (schedule: DailyScheduleEntry[]) => {
      const topics: string[] = [];
      schedule.forEach(day => {
          if (day.isRestDay) return;
          ['maths', 'literacy', 'handwriting'].forEach(sub => {
              const plan = day[sub as keyof DailyScheduleEntry] as LessonPlan | undefined;
              if (plan) topics.push(`${sub.toUpperCase()}: ${plan.title} (${plan.objective})`);
          });
      });
      return topics;
  };

  // 1. GENERATE ASSETS (With Golden Review)
  const handleGenerate = async () => {
    setLoading(true);
    
    // Default context if date missing
    let contextPrompt = "Weekly Assessment";

    if (currentDate) {
        // 1. Get Current Week Topics
        const currentSchedule = getScheduleForWeek(currentDate);
        const currentTopics = extractTopics(currentSchedule);

        // 2. Get Review Week Topics (4 Weeks Ago) - The "Golden Review"
        const reviewDate = new Date(currentDate);
        reviewDate.setDate(reviewDate.getDate() - 28); // Go back 4 weeks
        const reviewSchedule = getScheduleForWeek(reviewDate.toISOString().split('T')[0]);
        const reviewTopics = extractTopics(reviewSchedule);

        contextPrompt = `
        **GOLDEN REVIEW PROTOCOL ACTIVE**
        
        **Current Week Topics (Tasks 1-4 must test these):**
        ${JSON.stringify(currentTopics.slice(0, 10))}
        
        **Retention Review Topics (4 Weeks Ago) (Task 5 MUST test one of these):**
        ${JSON.stringify(reviewTopics.length > 0 ? reviewTopics.slice(0, 5) : "No review data available - test current week again.")}
        `;
    }

    const { html: script, error: sErr } = await generateAssessmentHTML(contextPrompt, 'teacher', ledger);
    if (script) {
        setScriptHTML(script);
        const { html: sheet, error: shErr } = await generateAssessmentHTML(script, 'student', ledger);
        if (sheet) setSheetHTML(sheet);
    }
    setLoading(false);
  };

  // 2. UPLOAD EVIDENCE (MULTIPLE SUPPORT)
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setIsUploading(true);
      const newUrls: string[] = [];
      let successCount = 0;

      // Upload sequentially to ensure reliability
      for (let i = 0; i < files.length; i++) {
          const url = await uploadFile(files[i]);
          if (url) {
              newUrls.push(url);
              successCount++;
          }
      }
      
      if (newUrls.length > 0) {
        onUpdateLedger({
            ...ledger,
            gallery: [...newUrls, ...ledger.gallery],
            portfolioEntries: ledger.portfolioEntries + newUrls.length
        });
      }
      
      if (successCount === 0) {
        alert("Evidence Upload Failed. Please try again.");
      } else if (successCount < files.length) {
         // Partial success
         console.warn(`Only uploaded ${successCount} of ${files.length} files.`);
      }

      setIsUploading(false);
    }
    // Reset input to allow re-selection
    if (event.target) event.target.value = '';
  };

  // 3. SUBMIT TO DIRECTOR (AGGREGATE MODE)
  const handleSubmit = async () => {
    setSubmitting(true);

    // GATHER DAILY EVIDENCE TEXTS (Monday-Thursday)
    const relevantEvidence: string[] = [];
    if (ledger.dailyEvidence) {
        const entries = Object.entries(ledger.dailyEvidence);
        const recentEntries = entries.slice(-15);
        
        recentEntries.forEach(([key, val]) => {
            const evidence = val as SessionEvidence;
            relevantEvidence.push(`[${key}] Teacher Analysis: ${evidence.analysis}`);
        });
    }

    const prompt = `
      **FRIDAY REPORT SUBMISSION (AGGREGATE MODE)**
      Student: ${ledger.studentName} | Phase: ${ledger.phase}
      Note: "${parentNote}"
      
      **DAILY SESSION REPORTS (MONDAY-THURSDAY):**
      ${relevantEvidence.length > 0 ? relevantEvidence.join('\n') : "No daily evidence uploaded this week."}
      
      **FRIDAY TEST EVIDENCE:**
      I have also attached images of the specific Friday Assessment Test.
      
      TASK: Synthesize the daily reports AND the Friday test to create the Weekly Report.
      Current Status: 
      - Fluency: ${ledger.symbolicFluency}
      - Logic: ${ledger.conceptualLogic}
      - Precision: ${ledger.linguisticPrecision}
      
      OUTPUT FORMAT:
      Return a RAW JSON object (no markdown formatting, no code blocks) with the following structure:
      {
        "grade": "e.g. A, B-",
        "summary": "One sentence summary.",
        "report": "A detailed forensic breakdown using Markdown formatting (headers, bullet points)."
      }
    `;

    try {
        const response = await evaluateEvidence(prompt, ledger);
        
        let grade = "Pending";
        let summary = response;
        let report = response;

        try {
            const jsonStr = response.replace(/```json/g, '').replace(/```/g, '').trim();
            const data = JSON.parse(jsonStr);
            grade = data.grade || "Pending";
            summary = data.summary || "No summary provided";
            report = data.report || summary;
        } catch (jsonError) {
            const cleanResponse = response.replace(/\*\*/g, '').replace(/##/g, '');
            const gradeMatch = cleanResponse.match(/GRADE:\s*(.*)/i);
            const statementMatch = cleanResponse.match(/STATEMENT:\s*(.*)/i);
            
            grade = gradeMatch ? gradeMatch[1].trim() : "Pending";
            report = statementMatch ? statementMatch[1].trim() : response;
            summary = report.slice(0, 100) + "...";
        }

        const record: AssessmentRecord = {
            id: Date.now().toString(),
            date: new Date().toLocaleDateString(),
            grade: grade,
            statement: report, 
            parentNote,
            pillars: {
                symbolicFluency: ledger.symbolicFluency,
                conceptualLogic: ledger.conceptualLogic,
                linguisticPrecision: ledger.linguisticPrecision,
                cognitiveMaturity: ledger.cognitiveMaturity
            }
        };

        onUpdateLedger({
            ...ledger,
            directorGrade: `${grade} ${summary}`,
            history: [record, ...ledger.history]
        });
        setResultGrade(grade);
        setResultReport(report);
    } catch (e) {
        setResultReport("Error submitting report. Please try again.");
    } finally {
        setSubmitting(false);
    }
  };

  const printHTML = (html: string) => {
      const win = window.open('', '_blank');
      if (win) {
          win.document.write(html);
          win.document.write(`<script>window.onload = function() { setTimeout(function(){ window.print(); window.close(); }, 500); }</script>`);
          win.document.close();
      }
  };

  const updatePillar = (key: keyof StudentLedger, val: string) => {
      onUpdateLedger({ ...ledger, [key]: val });
  };

  // Reusable Pillar Card for Modal
  const PillarCard = ({ pillarKey, status, icon: Icon, scale }: any) => {
    const friendlyData = RUBRIC_DISPLAY_MAP[pillarKey];
    
    const getActiveIndex = (s: string) => {
        if (scale[2].label === s) return 2;
        if (scale[1].label === s) return 1; 
        return 0;
    };

    const activeIdx = getActiveIndex(status);
    const activeLevelKey = scale[activeIdx].label; 
    const activeFriendly = friendlyData.levels[activeLevelKey];

    return (
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-full">
            <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${
                    activeIdx === 2 ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400' :
                    activeIdx === 1 ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400' :
                    'bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400'
                }`}>
                    <Icon size={18} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800 dark:text-white text-xs">{friendlyData.title}</h3>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{friendlyData.question}</p>
                </div>
            </div>

            <div className="relative pt-2 pb-2">
                <div className="flex gap-1">
                    {scale.map((level: any, idx: number) => {
                        const fLevel = friendlyData.levels[level.label];
                        const isActive = idx === activeIdx;
                        const theme = fLevel.color === 'emerald' 
                            ? (isActive ? 'bg-emerald-500 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20')
                            : fLevel.color === 'amber'
                            ? (isActive ? 'bg-amber-500 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-amber-50 dark:hover:bg-amber-900/20')
                            : (isActive ? 'bg-rose-500 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-900/20');

                        return (
                            <button 
                                key={idx} 
                                onClick={() => updatePillar(pillarKey, level.label)}
                                className={`flex-1 py-2 rounded-lg text-[10px] font-bold transition-all ${theme}`}
                            >
                                {fLevel.label}
                            </button>
                        );
                    })}
                </div>
            </div>
            
            <div className={`mt-2 p-2 rounded-lg border text-center transition-colors duration-300 ${
                 activeFriendly.color === 'emerald' ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-100 border-emerald-100 dark:border-emerald-900/50' :
                 activeFriendly.color === 'amber' ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-100 border-amber-100 dark:border-amber-900/50' :
                 'bg-rose-50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-100 border-rose-100 dark:border-rose-900/50'
            }`}>
                <div className="text-[10px] font-medium opacity-90 leading-snug">
                    "{activeFriendly.desc}"
                </div>
            </div>
        </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-5xl h-[85vh] rounded-2xl shadow-2xl flex overflow-hidden border border-slate-200 dark:border-slate-800">
        
        {/* SIDEBAR NAVIGATION */}
        <div className="w-64 bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 flex flex-col">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <GraduationCap className="text-indigo-500" /> Assessment
                </h2>
                <p className="text-xs text-slate-500 mt-1">Friday Protocol</p>
            </div>
            
            <div className="p-4 space-y-2 flex-1">
                <button 
                    onClick={() => setStep('generate')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${step === 'generate' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <Printer size={18} />
                    <span className="font-bold text-sm">1. Materials</span>
                </button>
                <button 
                    onClick={() => setStep('evidence')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${step === 'evidence' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <Upload size={18} />
                    <span className="font-bold text-sm">2. Friday Test</span>
                </button>
                <button 
                    onClick={() => setStep('submit')}
                    className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${step === 'submit' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <Send size={18} />
                    <span className="font-bold text-sm">3. Submit</span>
                </button>
            </div>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                <button onClick={onClose} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors text-sm font-bold">
                    <X size={18} /> Close
                </button>
            </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 bg-white dark:bg-slate-900 overflow-y-auto">
            
            {/* STEP 1: GENERATE */}
            {step === 'generate' && (
                <div className="p-8 max-w-3xl mx-auto">
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Generate Assessment Materials</h1>
                        <p className="text-slate-500">The Director will create a bespoke test based on {ledger.studentName}'s current ledger status.</p>
                    </div>

                    {!scriptHTML ? (
                        <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded-2xl p-8 text-center">
                            <Sparkles size={48} className="mx-auto mb-4 text-indigo-500" />
                            <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-200 mb-2">Ready to Generate</h3>
                            <p className="text-sm text-indigo-700 dark:text-indigo-300 mb-6 max-w-md mx-auto">
                                This will create a "Teacher Script" for you and a "Student Sheet" for {ledger.studentName}.
                            </p>
                            <button 
                                onClick={handleGenerate} 
                                disabled={loading}
                                className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center gap-2 mx-auto"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                                {loading ? "Director is writing..." : "Generate Test Pack"}
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4">
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center">
                                <FileText size={32} className="text-slate-400 mb-4" />
                                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Director's Script</h3>
                                <p className="text-xs text-slate-500 mb-4">Read this aloud.</p>
                                <button onClick={() => scriptHTML && printHTML(scriptHTML)} className="mt-auto px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-bold text-sm flex items-center gap-2">
                                    <Printer size={16} /> Print Script
                                </button>
                            </div>
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col items-center text-center">
                                <FileText size={32} className="text-slate-400 mb-4" />
                                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Student Sheet</h3>
                                <p className="text-xs text-slate-500 mb-4">Give this to {ledger.studentName}.</p>
                                <button onClick={() => sheetHTML && printHTML(sheetHTML)} className="mt-auto px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-bold text-sm flex items-center gap-2">
                                    <Printer size={16} /> Print Sheet
                                </button>
                            </div>
                        </div>
                    )}
                    
                    {scriptHTML && (
                        <div className="mt-8 flex justify-end">
                            <button onClick={() => setStep('evidence')} className="flex items-center gap-2 text-indigo-600 font-bold hover:underline">
                                Next: Upload Evidence <ChevronRight size={16} />
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* STEP 2: EVIDENCE & RUBRIC */}
            {step === 'evidence' && (
                <div className="p-8 max-w-4xl mx-auto">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Test Evidence</h1>
                            <p className="text-slate-500">Upload photos of the <strong>Friday Test Sheet</strong> only. Daily work is already logged.</p>
                        </div>
                        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" multiple onChange={handleFileUpload} />
                        <button 
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isUploading}
                            className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-lg font-bold flex items-center gap-2 border border-indigo-100 dark:border-indigo-800 hover:bg-indigo-100 transition-colors disabled:opacity-50"
                        >
                            {isUploading ? <Loader2 size={18} className="animate-spin" /> : <Files size={18} />}
                            {isUploading ? "Uploading..." : "Upload Photos"}
                        </button>
                    </div>

                    {/* Evidence Guide */}
                    <div className="grid md:grid-cols-2 gap-4 mb-8">
                        <div className="bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase text-xs mb-3">
                                <CheckCircle2 size={16} /> High Value Evidence
                            </div>
                            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                                <li className="flex gap-2"><PenTool size={14} className="shrink-0 text-slate-400" /> Close-up of pencil grip.</li>
                                <li className="flex gap-2"><Video size={14} className="shrink-0 text-slate-400" /> Video of 'tapping' sounds.</li>
                                <li className="flex gap-2"><Brain size={14} className="shrink-0 text-slate-400" /> Photo of math counters/process.</li>
                            </ul>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 opacity-70">
                             <div className="flex items-center gap-2 text-rose-500 font-bold uppercase text-xs mb-3">
                                <AlertCircle size={16} /> Low Value Evidence
                            </div>
                            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                                <li>• Completed worksheet (Result only).</li>
                                <li>• Blurry desk photos.</li>
                                <li>• Art without labels.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Gallery Grid */}
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Recent Uploads</h3>
                    <div className="grid grid-cols-4 md:grid-cols-5 gap-3 mb-8 overflow-y-auto max-h-48 p-1">
                        {ledger.gallery.slice(0, 10).map((img, i) => (
                            <div key={i} className="aspect-square relative group">
                                <img src={img} className="w-full h-full rounded-lg object-cover border border-slate-200 dark:border-slate-700 shadow-sm" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                    <span className="text-[10px] text-white font-bold">#{i+1}</span>
                                </div>
                            </div>
                        ))}
                        {ledger.gallery.length === 0 && (
                            <div className="col-span-full py-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-slate-400 text-sm">
                                No evidence uploaded yet.
                            </div>
                        )}
                    </div>

                    {/* Quick Rubric Check - PLAIN ENGLISH VERSION */}
                    <div className="bg-slate-50 dark:bg-slate-950/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-800">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <Scale size={18} className="text-indigo-500" /> Rubric Verification
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <PillarCard 
                                pillarKey="symbolicFluency"
                                status={ledger.symbolicFluency}
                                icon={PenTool}
                                scale={rubric.symbolicFluency}
                            />
                            <PillarCard 
                                pillarKey="conceptualLogic"
                                status={ledger.conceptualLogic}
                                icon={Brain}
                                scale={rubric.conceptualLogic}
                            />
                            <PillarCard 
                                pillarKey="linguisticPrecision"
                                status={ledger.linguisticPrecision}
                                icon={Ear}
                                scale={rubric.linguisticPrecision}
                            />
                            <PillarCard 
                                pillarKey="cognitiveMaturity"
                                status={ledger.cognitiveMaturity}
                                icon={Mic}
                                scale={rubric.cognitiveMaturity}
                            />
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end">
                        <button onClick={() => setStep('submit')} className="flex items-center gap-2 text-indigo-600 font-bold hover:underline">
                            Next: Submit Report <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            )}

            {/* STEP 3: SUBMIT */}
            {step === 'submit' && (
                <div className="p-8 max-w-2xl mx-auto h-full flex flex-col justify-center">
                    {!resultReport ? (
                        <>
                            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 text-center">Final Submission</h1>
                            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 mb-6">
                                <textarea
                                    value={parentNote}
                                    onChange={(e) => setParentNote(e.target.value)}
                                    placeholder="Add context for the Director (e.g. 'She was tired today', 'Handwriting improved')..."
                                    className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder-slate-400 resize-none h-32"
                                />
                            </div>
                            <button 
                                onClick={handleSubmit}
                                disabled={submitting}
                                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                            >
                                {submitting ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                                {submitting ? "Director is Grading..." : "Submit to Director"}
                            </button>
                        </>
                    ) : (
                        <div className="text-center animate-in fade-in zoom-in">
                            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 size={40} />
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{resultGrade}</h2>
                            <div className="text-left text-sm text-slate-600 dark:text-slate-300 mb-8 px-4 leading-relaxed bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 max-h-[40vh] overflow-y-auto whitespace-pre-wrap">
                                {resultReport}
                            </div>
                            <button 
                                onClick={onClose}
                                className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform"
                            >
                                Return to Schedule
                            </button>
                        </div>
                    )}
                </div>
            )}

        </div>
      </div>
    </div>
  );
};
