
import React, { useRef, useState, useMemo } from 'react';
import { Camera, Send, Award, PenTool, Brain, Ear, Mic, Upload, Plus, CheckCircle2, Loader2, Info, ChevronRight, AlertCircle, Video, FileText, ScrollText, Printer, Sparkles, GraduationCap, AlertTriangle, MessageSquare } from 'lucide-react';
import { StudentLedger, AssessmentRecord } from '../types';
import { generateAssessmentHTML, evaluateEvidence } from '../services/geminiService';
import { uploadFile } from '../services/blobService';
import { RICH_RUBRIC_DEFINITIONS } from '../constants'; 

interface PortfolioProps {
  ledger: StudentLedger;
  onUpdateLedger: (ledger: StudentLedger) => void;
}

// PLAIN ENGLISH TRANSLATION LAYER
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

export const Portfolio: React.FC<PortfolioProps> = ({ ledger, onUpdateLedger }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showPhilosophy, setShowPhilosophy] = useState(false);
  
  // Upload State
  const [isUploading, setIsUploading] = useState(false);

  // New: Parent Note State
  const [parentNote, setParentNote] = useState("");

  // Assessment Generation State (Now stores HTML string)
  const [assessmentSheet, setAssessmentSheet] = useState<string | null>(null);
  const [assessmentScript, setAssessmentScript] = useState<string | null>(null);
  const [assessLoading, setAssessLoading] = useState(false);
  const [assessError, setAssessError] = useState<string | null>(null);

  // Parse Phase ID (1-4)
  const currentPhaseId = useMemo(() => {
    const match = ledger.phase.match(/\d+/);
    const id = match ? parseInt(match[0]) : 1;
    return Math.min(Math.max(id, 1), 4) as keyof typeof RICH_RUBRIC_DEFINITIONS;
  }, [ledger.phase]);

  const activeRubric = RICH_RUBRIC_DEFINITIONS[currentPhaseId];

  const updatePillar = (pillar: keyof StudentLedger, value: string) => {
    onUpdateLedger({
      ...ledger,
      [pillar]: value
    });
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsUploading(true);
      const url = await uploadFile(file);
      
      if (url) {
        onUpdateLedger({
            ...ledger,
            gallery: [url, ...ledger.gallery],
            portfolioEntries: ledger.portfolioEntries + 1
        });
      } else {
        alert("Upload failed. Please check your connection.");
      }
      setIsUploading(false);
    }
    // Reset input so same file can be selected again
    if (event.target) {
        event.target.value = '';
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleSubmitAssessment = async () => {
    setIsSubmitting(true);
    setFeedback(null);

    // 1. Construct the Report Prompt
    const reportPrompt = `
      **FRIDAY REPORT SUBMISSION (JSON MODE)**
      
      **Student:** ${ledger.studentName}
      **Phase:** ${ledger.phase} (Phase ID: ${currentPhaseId})
      
      **PARENT'S CLAIMED RUBRIC STATUS:**
      1. Symbolic Fluency: ${ledger.symbolicFluency}
      2. Conceptual Logic: ${ledger.conceptualLogic}
      3. Linguistic Precision: ${ledger.linguisticPrecision}
      4. Cognitive Maturity: ${ledger.cognitiveMaturity}
      
      **PARENT'S CONTEXT / NOTES:**
      "${parentNote || "No notes provided."}"
      
      **EVIDENCE REVIEW:**
      I have attached the latest work samples (up to 40) from the Evidence Locker.
      
      **GRADING PROTOCOL (STRICT VISUAL AUDIT):**
      You are the Director. Do not trust the parent's rubric claims blindly. **You must verify them against the attached images.**
      Also consider the parent's notes.
      
      1. **VISUAL CHECK:** 
         - Look at the handwriting in the images. Is it actually "Automatic" (neat, on the line) or is it "Static" (messy, floating)?
         - Look at any maths work. Is the formation correct?
      
      2. **GRADING RULES:**
         - **NO IMAGES ATTACHED:** Grade = **C- (Incomplete)**.
         - **IMAGES CONTRADICT RUBRIC:** If parent says "Green/Automatic" but image shows messy scribbles -> **Grade C**.
         - **IMAGES SUPPORT RUBRIC:** If work is high quality and matches claims -> **Grade A**.
      
      **OUTPUT FORMAT:**
      Return a RAW JSON object (no markdown formatting, no code blocks) with the following structure:
      {
        "grade": "e.g. A, B-",
        "summary": "One sentence summary.",
        "report": "A detailed forensic breakdown in Markdown format."
      }
    `;

    // 2. Send to Director (AI) - NOW WITH EVIDENCE
    try {
        const response = await evaluateEvidence(reportPrompt, ledger);
        
        let grade = "Pending";
        let summary = response;
        let report = response;

        // 3. Parse JSON Response
        try {
            const jsonStr = response.replace(/```json/g, '').replace(/```/g, '').trim();
            const data = JSON.parse(jsonStr);
            grade = data.grade || "Pending";
            summary = data.summary || "No summary provided";
            report = data.report || summary;
        } catch (jsonError) {
            // Fallback
            const cleanResponse = response.replace(/\*\*/g, '').replace(/##/g, '');
            const gradeMatch = cleanResponse.match(/GRADE:\s*(.*)/i);
            const statementMatch = cleanResponse.match(/STATEMENT:\s*(.*)/i);
            grade = gradeMatch ? gradeMatch[1].trim() : "Pending";
            report = statementMatch ? statementMatch[1].trim() : response;
            summary = report.slice(0, 100) + "...";
        }

        // 4. Create History Record
        const newRecord: AssessmentRecord = {
          id: Date.now().toString(),
          date: new Date().toLocaleDateString(),
          grade: grade,
          statement: report, // Save detailed report
          parentNote: parentNote, // Persist the note
          pillars: {
            symbolicFluency: ledger.symbolicFluency,
            conceptualLogic: ledger.conceptualLogic,
            linguisticPrecision: ledger.linguisticPrecision,
            cognitiveMaturity: ledger.cognitiveMaturity
          }
        };

        // 5. Update Ledger with History
        onUpdateLedger({
            ...ledger,
            directorGrade: `${grade} ${summary}`,
            history: [newRecord, ...ledger.history] // Add to start of history array
        });
        
        setFeedback(summary); // Just show summary on this screen
        setParentNote(""); // Clear note after submission
    } catch (error) {
        console.error("Grading failed", error);
        setFeedback("Network error. Could not contact the Director.");
    } finally {
        setIsSubmitting(false);
    }
  };

  const generateAssessment = async () => {
    setAssessLoading(true);
    setAssessmentSheet(null);
    setAssessmentScript(null);
    setAssessError(null);

    // 1. Generate Teacher Script (HTML) - The "Lead"
    // Context is generic here ("Weekly Assessment")
    const { html: scriptHtml, error: scriptError } = await generateAssessmentHTML("Weekly Assessment", 'teacher', ledger);
    
    if (scriptError || !scriptHtml) {
        setAssessError("Failed to generate script.");
        setAssessLoading(false);
        return;
    }
    setAssessmentScript(scriptHtml);

    // 2. Generate Student Sheet (HTML) - The "Follower"
    // Context is the Script we just generated so the sheet matches 1:1
    const { html: sheetHtml, error: sheetError } = await generateAssessmentHTML(scriptHtml, 'student', ledger);
    
    if (sheetError || !sheetHtml) {
        setAssessError("Failed to generate worksheet.");
    } else {
        setAssessmentSheet(sheetHtml);
    }
    setAssessLoading(false);
  };

  const handlePrintHTML = (htmlContent: string) => {
    const win = window.open('', '_blank');
    if (win) {
        win.document.write(htmlContent);
        win.document.write(`<script>window.onload = function() { setTimeout(function(){ window.print(); window.close(); }, 500); }</script>`);
        win.document.close();
    }
  };

  const PillarCard = ({ pillarKey, status, icon: Icon, scale }: any) => {
    // USE PLAIN ENGLISH MAP
    const friendlyData = RUBRIC_DISPLAY_MAP[pillarKey];
    
    // Determine active index based on status matching the scale
    // Scale comes from RICH_RUBRIC_DEFINITIONS (technical)
    // We map technical status to 0, 1, 2 index to find the friendly level
    const getActiveIndex = (s: string) => {
        if (scale[2].label === s) return 2; // Green
        if (scale[1].label === s) return 1; // Yellow
        return 0; // Red
    };

    const activeIdx = getActiveIndex(status);
    const activeLevelKey = scale[activeIdx].label; // e.g. "Abstract"
    const activeFriendly = friendlyData.levels[activeLevelKey]; // e.g. "Used Brain"

    return (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:shadow-md flex flex-col h-full">
            <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${
                    activeIdx === 2 ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400' :
                    activeIdx === 1 ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400' :
                    'bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400'
                }`}>
                    <Icon size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800 dark:text-white text-sm">{friendlyData.title}</h3>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{friendlyData.question}</p>
                </div>
            </div>

            {/* Interactive Rubric Scale Visualizer */}
            <div className="relative pt-4 pb-2">
                <div className="flex gap-2">
                    {scale.map((level: any, idx: number) => {
                        // Look up friendly label for this level
                        const fLevel = friendlyData.levels[level.label];
                        const isActive = idx === activeIdx;
                        
                        // Theme colors
                        const theme = fLevel.color === 'emerald' 
                            ? (isActive ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20')
                            : fLevel.color === 'amber'
                            ? (isActive ? 'bg-amber-500 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-amber-50 dark:hover:bg-amber-900/20')
                            : (isActive ? 'bg-rose-500 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-900/20');

                        return (
                            <button 
                                key={idx} 
                                onClick={() => updatePillar(pillarKey, level.label)}
                                className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 ${theme}`}
                            >
                                <span>{fLevel.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
            
            {/* Plain English Criteria Box */}
            <div className={`mt-3 p-3 rounded-xl border text-center transition-colors duration-300 ${
                 activeFriendly.color === 'emerald' ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-100 border-emerald-100 dark:border-emerald-900/50' :
                 activeFriendly.color === 'amber' ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-100 border-amber-100 dark:border-amber-900/50' :
                 'bg-rose-50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-100 border-rose-100 dark:border-rose-900/50'
            }`}>
                <div className="text-xs font-medium opacity-90 leading-relaxed">
                    "{activeFriendly.desc}"
                </div>
            </div>
        </div>
    );
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileUpload} 
      />

      {/* Philosophy Card - The "Why" */}
      <div className="bg-slate-900 dark:bg-slate-950 text-slate-300 p-8 rounded-2xl shadow-sm border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
              <button onClick={() => setShowPhilosophy(!showPhilosophy)} className="text-slate-500 hover:text-white transition-colors flex items-center gap-1 text-xs font-bold uppercase tracking-wide">
                  {showPhilosophy ? 'Close' : 'View Mission'} <ChevronRight size={14} className={`transition-transform ${showPhilosophy ? 'rotate-90' : ''}`} />
              </button>
          </div>
          
          <div className="flex gap-6 items-start">
              <div className="bg-amber-500/10 p-4 rounded-xl h-fit shrink-0">
                  <Info className="text-amber-400" size={24} />
              </div>
              <div>
                  <h3 className="text-white font-bold text-xl mb-2">Grading Protocol: Phase {currentPhaseId}</h3>
                  <p className="text-base leading-relaxed mb-4 max-w-2xl">
                    You are currently grading against <strong>Phase {currentPhaseId}</strong> standards. 
                  </p>
                  
                  {showPhilosophy && (
                      <div className="animate-in fade-in slide-in-from-top-2 mt-4 pt-4 border-t border-slate-800">
                          <p className="mb-3">
                              Standardized tests only measure <strong>what a child knows</strong>. 
                              As the Proctor, you measure <strong>how a child thinks</strong> (Executive Function).
                          </p>
                          <div className="text-sm bg-slate-800/50 p-4 rounded-lg border border-slate-700 inline-block">
                              <strong className="text-indigo-400 block mb-1">ELITE CRITERIA:</strong>
                              Elite schools look for teachability and logic, not just math facts. 
                              An iPad cannot see pencil grip or eye contact. You can.
                          </div>
                      </div>
                  )}
              </div>
          </div>
      </div>

      {/* NEW: FRIDAY ASSESSMENT GENERATOR SECTION */}
      <div className="bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/50 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-indigo-100 dark:border-indigo-900/50 bg-white dark:bg-slate-900/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
                 <h3 className="text-lg font-bold text-indigo-900 dark:text-white flex items-center gap-2">
                    <GraduationCap size={20} className="text-indigo-600 dark:text-indigo-400" />
                    Friday Assessment Protocol
                 </h3>
                 <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                     Generate a bespoke 1-page assessment based on the current rubric status.
                 </p>
             </div>
             <button 
                onClick={generateAssessment}
                disabled={assessLoading}
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
             >
                {assessLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                Generate Assessment
             </button>
        </div>
        
        {/* Generated Content Area */}
        {(assessmentSheet || assessmentScript || assessLoading || assessError) && (
            <div className="p-6 grid md:grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-950/30">
                {/* 1. Student Sheet */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[500px]">
                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                        <span className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                            <FileText size={14} /> Student Action Sheet
                        </span>
                        {assessmentSheet && (
                            <button onClick={() => handlePrintHTML(assessmentSheet)} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                                <Printer size={12} /> Print
                            </button>
                        )}
                    </div>
                    <div className="flex-1 overflow-hidden bg-white">
                        {assessLoading ? (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
                                <Loader2 size={24} className="animate-spin text-indigo-300" />
                                <span className="text-xs">Drafting Worksheet...</span>
                            </div>
                        ) : assessError ? (
                            <div className="flex flex-col items-center justify-center h-full text-rose-400 gap-2">
                                <AlertTriangle size={24} />
                                <span className="text-xs font-bold">{assessError}</span>
                            </div>
                        ) : assessmentSheet ? (
                            <iframe 
                                srcDoc={assessmentSheet} 
                                title="Student Sheet" 
                                className="w-full h-full border-none"
                            />
                        ) : null}
                    </div>
                </div>

                {/* 2. Teacher Script */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[500px]">
                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                        <span className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                            <ScrollText size={14} /> Director's Script
                        </span>
                        {assessmentScript && (
                            <button onClick={() => handlePrintHTML(assessmentScript)} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                                <Printer size={12} /> Print
                            </button>
                        )}
                    </div>
                    <div className="flex-1 overflow-hidden bg-white">
                        {assessLoading ? (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
                                <div className="space-y-2 w-3/4">
                                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-full animate-pulse"></div>
                                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-2/3 animate-pulse"></div>
                                </div>
                                <span className="text-xs">Writing Script...</span>
                            </div>
                        ) : assessmentScript ? (
                            <iframe 
                                srcDoc={assessmentScript} 
                                title="Teacher Script" 
                                className="w-full h-full border-none"
                            />
                        ) : null}
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* EVIDENCE GUIDE - High Value vs Low Value */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <h3 className="font-bold text-slate-900 dark:text-slate-200 mb-4 flex items-center gap-2">
            <Camera size={20} className="text-indigo-500" /> What Evidence Should I Upload?
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase text-xs mb-3">
                    <CheckCircle2 size={16} /> High Value Evidence
                </div>
                <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                    <li className="flex gap-2">
                        <PenTool size={16} className="shrink-0 text-slate-400" />
                        <span><strong>Pencil Grip:</strong> A close-up photo of her hand holding the pencil while writing (checks for fist vs tripod).</span>
                    </li>
                    <li className="flex gap-2">
                        <Video size={16} className="shrink-0 text-slate-400" />
                        <span><strong>Tapping:</strong> A short video of her tapping her fingers to sound out "C-A-T".</span>
                    </li>
                    <li className="flex gap-2">
                        <Brain size={16} className="shrink-0 text-slate-400" />
                        <span><strong>Logic Proof:</strong> A photo of the pasta/counters arranged in groups (e.g. 5 split into 3 and 2).</span>
                    </li>
                </ul>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 opacity-70">
                 <div className="flex items-center gap-2 text-rose-500 font-bold uppercase text-xs mb-3">
                    <AlertCircle size={16} /> Low Value Evidence
                </div>
                <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                    <li>• A completed worksheet (Result only, shows no process).</li>
                    <li>• A blurry photo of the whole desk.</li>
                    <li>• Art projects without labels or handwriting.</li>
                </ul>
            </div>
        </div>
      </div>

      {/* The Academy Rubric Performance */}
      <div>
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">The Academy Rubric</h2>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tap to Grade</span>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <PillarCard 
                pillarKey="symbolicFluency"
                status={ledger.symbolicFluency}
                icon={PenTool}
                scale={activeRubric.symbolicFluency}
            />
            <PillarCard 
                pillarKey="conceptualLogic"
                status={ledger.conceptualLogic}
                icon={Brain}
                scale={activeRubric.conceptualLogic}
            />
            <PillarCard 
                pillarKey="linguisticPrecision"
                status={ledger.linguisticPrecision}
                icon={Ear}
                scale={activeRubric.linguisticPrecision}
            />
            <PillarCard 
                pillarKey="cognitiveMaturity"
                status={ledger.cognitiveMaturity}
                icon={Mic}
                scale={activeRubric.cognitiveMaturity}
            />
        </div>
      </div>

      {/* Parent Notes Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-slate-900 dark:text-slate-200 mb-2 flex items-center gap-2">
              <MessageSquare size={20} className="text-indigo-500" /> Context & Observations
          </h3>
          <textarea
              value={parentNote}
              onChange={(e) => setParentNote(e.target.value)}
              placeholder="e.g. 'She was tired today', 'She self-corrected the 5', or 'This is her first attempt at cursive'..."
              className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[100px] text-slate-800 dark:text-slate-200 placeholder-slate-400"
          />
      </div>

      {/* Grading Action Section */}
      <div className="bg-indigo-900 dark:bg-indigo-950 p-8 rounded-2xl shadow-lg border border-indigo-800 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-[100px] opacity-20"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Director's Report</h2>
                        <p className="text-indigo-200">1. Upload Evidence. 2. Verify Rubric. 3. Submit.</p>
                    </div>
                    <div className="bg-indigo-800 p-3 rounded-xl hidden md:block">
                        <Award size={32} className="text-amber-400" />
                    </div>
                </div>
                
                {feedback && (
                    <div className="bg-emerald-500/20 border border-emerald-500/30 p-4 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2">
                        <CheckCircle2 size={20} className="text-emerald-400 mt-0.5" />
                        <div>
                            <div className="text-xs font-bold text-emerald-200 uppercase">Assessment Complete</div>
                            <p className="text-lg font-medium text-white leading-snug">{feedback}</p>
                        </div>
                    </div>
                )}
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto md:min-w-[300px]">
                <button 
                    onClick={triggerUpload}
                    disabled={isUploading}
                    className="bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center transition-colors group h-32 disabled:opacity-50"
                >
                    {isUploading ? (
                        <Loader2 size={32} className="mb-2 animate-spin text-indigo-300" />
                    ) : (
                        <Camera size={32} className="mb-2 text-indigo-300 group-hover:text-white transition-colors" />
                    )}
                    <span className="text-sm font-bold">{isUploading ? "Uploading..." : "Upload Evidence"}</span>
                </button>
                <button 
                    onClick={handleSubmitAssessment}
                    disabled={isSubmitting}
                    className="bg-white text-indigo-900 hover:bg-indigo-50 border-none rounded-xl p-6 flex flex-col items-center justify-center transition-colors shadow-md disabled:opacity-70 h-32"
                >
                    {isSubmitting ? <Loader2 size={32} className="mb-2 animate-spin text-indigo-600" /> : <Send size={32} className="mb-2 text-indigo-600" />}
                    <span className="text-sm font-bold">{isSubmitting ? "Reviewing..." : "Submit Report"}</span>
                </button>
            </div>
        </div>
      </div>

      {/* Portfolio Gallery */}
      <div>
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4 uppercase tracking-wider">Evidence Gallery</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <button 
             onClick={triggerUpload}
             disabled={isUploading}
             className="aspect-square bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 border-dashed transition-colors"
          >
            {isUploading ? <Loader2 className="animate-spin mb-2" /> : <Plus size={32} className="mb-2" />}
            <span className="text-xs font-medium">{isUploading ? "Saving..." : "Add Evidence"}</span>
          </button>

          {ledger.gallery && ledger.gallery.length > 0 ? (
             ledger.gallery.map((imgSrc, idx) => (
                <div key={idx} className="relative group aspect-square">
                    <img src={imgSrc} alt={`Evidence ${idx + 1}`} className="rounded-xl object-cover w-full h-full shadow-sm border border-slate-100 dark:border-slate-800" />
                    <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-sm">
                        {new Date().toLocaleDateString()}
                    </div>
                </div>
             ))
          ) : (
            <div className="aspect-square bg-slate-50 dark:bg-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 border-dashed col-span-1 md:col-span-1">
                <Camera size={24} className="mb-2 opacity-20" />
                <span className="text-xs font-medium">No uploads yet</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
