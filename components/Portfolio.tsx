import React, { useRef, useState, useMemo } from 'react';
import { Camera, Send, Award, PenTool, Brain, Ear, Mic, Upload, Plus, CheckCircle, CheckCircle2, Loader2, Info, ChevronRight, AlertCircle, Video, FileText, ScrollText, Printer, Sparkles, GraduationCap, AlertTriangle, MessageSquare } from 'lucide-react';
import { StudentLedger, AssessmentRecord } from '../types';
import { sendMessageToGemini, generateAssessmentText, evaluateEvidence } from '../services/geminiService';

interface PortfolioProps {
  ledger: StudentLedger;
  onUpdateLedger: (ledger: StudentLedger) => void;
}

// DYNAMIC RUBRIC DEFINITIONS
const RUBRIC_DEFINITIONS = {
  1: { // PHASE 1: FOUNDATIONS (Months 1-3)
    symbolicFluency: [
        { label: 'Static', criteria: ['Fist grip (palmar).', 'Reverses 3, 5, 7.', 'Presses too hard/soft.'] },
        { label: 'Developing', criteria: ['Tripod grip but tense.', 'Inconsistent sizing.', 'Self-corrects reversals.'] },
        { label: 'Automatic', criteria: ['Relaxed dynamic tripod.', 'Fluid "Neck-Tummy-Hat".', 'Letters sit on baseline.'] }
    ],
    conceptualLogic: [
        { label: 'Concrete', criteria: ['Needs objects to count.', 'Counts 1-by-1.', 'Cannot do 3+2 in head.'] },
        { label: 'Pictorial', criteria: ['Uses fingers or dots.', 'Recognizes 5 instantly.', 'Needs visual aid.'] },
        { label: 'Abstract', criteria: ['Knows bonds to 10.', 'Subitizes small groups.', 'Mental math simple sums.'] }
    ],
    linguisticPrecision: [
        { label: 'Guessing', criteria: ['Guesses based on picture.', 'Only reads first sound.', 'Cannot blend c-a-t.'] },
        { label: 'Decoding', criteria: ['Sounds out every letter.', 'Robotic blending.', 'Taps out sounds correctly.'] },
        { label: 'Fluent', criteria: ['Reads CVC words instantly.', 'Knows sounds of a-z.', 'Smooth blending.'] }
    ],
    cognitiveMaturity: [
        { label: 'Passive', criteria: ['One-word answers.', 'No eye contact.', 'Needs constant prompting.'] },
        { label: 'Responsive', criteria: ['Full sentences when asked.', 'Good eye contact.', 'Follows simple instruction.'] },
        { label: 'Articulate', criteria: ['Initiates conversation.', 'Asks "Why?".', 'Projects voice clearly.'] }
    ]
  },
  2: { // PHASE 2: THE BRIDGE (Months 4-6)
    symbolicFluency: [
        { label: 'Static', criteria: ['Words float off line.', 'No spaces between words.', 'Mixes Upper/Lower case.'] },
        { label: 'Developing', criteria: ['Uses finger spacing.', 'Mostly on line.', 'Some reversals remain.'] },
        { label: 'Automatic', criteria: ['Consistent spacing.', 'Punctuation used (. ?).', 'Neat "Ball & Stick" style.'] }
    ],
    conceptualLogic: [
        { label: 'Concrete', criteria: ['Relies on fingers for >10.', 'Confuses teen numbers.', 'Cannot count back.'] },
        { label: 'Pictorial', criteria: ['Draws lines to solve.', 'Knows doubles (3+3).', 'Counts on from largest.'] },
        { label: 'Abstract', criteria: ['Knows bonds to 20.', 'Mental addition to 20.', 'Understands Place Value.'] }
    ],
    linguisticPrecision: [
        { label: 'Guessing', criteria: ['Confuses b/d/p/q.', 'Guesses end of word.', 'Struggles with sh/ch/th.'] },
        { label: 'Decoding', criteria: ['Sounds out digraphs.', 'Slow with "Red Words".', 'Self-corrects errors.'] },
        { label: 'Fluent', criteria: ['Reads blends (st, bl).', 'Recognizes high-freq words.', 'Reads simple sentences.'] }
    ],
    cognitiveMaturity: [
        { label: 'Passive', criteria: ['Confused by 2-step tasks.', 'Gives up easily.', 'Low frustration tolerance.'] },
        { label: 'Responsive', criteria: ['Completes 2-step tasks.', 'Asks for help specificially.', 'Narrates own actions.'] },
        { label: 'Articulate', criteria: ['Retells story in order.', 'Explains feelings clearly.', 'Persists through hard tasks.'] }
    ]
  },
  3: { // PHASE 3: ACCELERATION (Months 7-9)
    symbolicFluency: [
        { label: 'Static', criteria: ['Slow writing speed.', 'Descenders (g,y) float.', 'Messy erasures.'] },
        { label: 'Developing', criteria: ['Good formation.', 'Learning capitalization.', 'Spelling affects neatness.'] },
        { label: 'Automatic', criteria: ['Standardized sizing.', 'Proper capitalization.', 'Writing flows with thought.'] }
    ],
    conceptualLogic: [
        { label: 'Concrete', criteria: ['Needs counters for 20+.', 'Struggles with tens/units.', 'Guesses at patterns.'] },
        { label: 'Pictorial', criteria: ['Uses 100-square.', 'Draws bar models.', 'Skip counts by 2, 5, 10.'] },
        { label: 'Abstract', criteria: ['Mental math to 40.', 'Quickly adds/subs 10.', 'Sees patterns in grid.'] }
    ],
    linguisticPrecision: [
        { label: 'Guessing', criteria: ['Stumbles on Long Vowels.', 'Ignores Magic E.', 'Guesses context.'] },
        { label: 'Decoding', criteria: ['Applies Magic E rule.', 'Decodes vowel teams (oa, ea).', 'Reads slowly aloud.'] },
        { label: 'Fluent', criteria: ['Reads with expression.', 'Self-corrects pitch.', 'Handles multi-syllable words.'] }
    ],
    cognitiveMaturity: [
        { label: 'Passive', criteria: ['Needs tasks broken down.', 'Avoids new challenges.', 'Passive listening.'] },
        { label: 'Responsive', criteria: ['Attempts logic puzzles.', 'Justifies answers ("Because...").', 'Asks clarifying questions.'] },
        { label: 'Articulate', criteria: ['Debates preferences.', 'Summarizes key points.', 'Teaches concept back to you.'] }
    ]
  },
  4: { // PHASE 4: DUBAI PREP (Months 10-12)
    symbolicFluency: [
        { label: 'Static', criteria: ['Drifts on blank paper.', 'Inconsistent paragraphing.', 'Hand tires quickly.'] },
        { label: 'Developing', criteria: ['Structure emerging.', 'Uses margins.', 'Dictation is readable.'] },
        { label: 'Automatic', criteria: ['Perfect "Exam Ready" print.', 'Intro to cursive.', 'Formatting is automatic.'] }
    ],
    conceptualLogic: [
        { label: 'Concrete', criteria: ['Cannot visualize groups.', 'Confuses +/-.', 'Time telling is guess work.'] },
        { label: 'Pictorial', criteria: ['Draws arrays for multiply.', 'Understands halves/quarters.', 'Reads hour/half-hour.'] },
        { label: 'Abstract', criteria: ['Knows 2x, 5x, 10x tables.', 'Mental math to 100.', 'Solves word problems.'] }
    ],
    linguisticPrecision: [
        { label: 'Guessing', criteria: ['Monotone reading.', 'Skips small words.', 'Fears chapter books.'] },
        { label: 'Decoding', criteria: ['Reads complex suffixes (-tion).', 'Pauses for punctuation.', 'Good comprehension.'] },
        { label: 'Fluent', criteria: ['Reads early novels.', '"Storyteller" voice.', 'Infers hidden meaning.'] }
    ],
    cognitiveMaturity: [
        { label: 'Passive', criteria: ['Shy public speaking.', 'Disorganized thoughts.', 'Relies on adult logic.'] },
        { label: 'Responsive', criteria: ['Presents to group.', 'Organizes items logically.', 'Plans own work.'] },
        { label: 'Articulate', criteria: ['Persuasive speech.', 'Critical analysis.', 'Independent scholar.'] }
    ]
  }
};

export const Portfolio: React.FC<PortfolioProps> = ({ ledger, onUpdateLedger }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showPhilosophy, setShowPhilosophy] = useState(false);
  
  // New: Parent Note State
  const [parentNote, setParentNote] = useState("");

  // Assessment Generation State
  const [assessmentSheet, setAssessmentSheet] = useState<string | null>(null);
  const [assessmentScript, setAssessmentScript] = useState<string | null>(null);
  const [assessLoading, setAssessLoading] = useState(false);
  const [assessError, setAssessError] = useState<string | null>(null);

  // Parse Phase ID (1-4)
  const currentPhaseId = useMemo(() => {
    const match = ledger.phase.match(/\d+/);
    const id = match ? parseInt(match[0]) : 1;
    return Math.min(Math.max(id, 1), 4) as keyof typeof RUBRIC_DEFINITIONS;
  }, [ledger.phase]);

  const activeRubric = RUBRIC_DEFINITIONS[currentPhaseId];

  const updatePillar = (pillar: keyof StudentLedger, value: string) => {
    onUpdateLedger({
      ...ledger,
      [pillar]: value
    });
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onUpdateLedger({
            ...ledger,
            gallery: [base64String, ...ledger.gallery],
            portfolioEntries: ledger.portfolioEntries + 1
        });
      };
      reader.readAsDataURL(file);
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

    const evidenceCount = ledger.gallery.length;

    // 1. Construct the Report Prompt
    const reportPrompt = `
      **FRIDAY REPORT SUBMISSION**
      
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
      I have attached the latest work samples from the Evidence Locker.
      
      **GRADING PROTOCOL (STRICT VISUAL AUDIT):**
      You are the Director. Do not trust the parent's rubric claims blindly. **You must verify them against the attached images.**
      Also consider the parent's notes (e.g. if they mention the child was tired, be slightly more lenient but still honest).
      
      1. **VISUAL CHECK:** 
         - Look at the handwriting in the images. Is it actually "Automatic" (neat, on the line) or is it "Static" (messy, floating)?
         - Look at any maths work. Is the formation correct?
      
      2. **GRADING RULES:**
         - **NO IMAGES ATTACHED:** Grade = **C- (Incomplete)**. Statement: "Submission rejected. No evidence provided."
         - **IMAGES CONTRADICT RUBRIC:** If parent says "Green/Automatic" but image shows messy scribbles -> **Grade C**. Statement: "Downgraded: Evidence shows handwriting is still developing/messy."
         - **IMAGES SUPPORT RUBRIC:** If work is high quality and matches claims -> **Grade A**.
      
      **OUTPUT FORMAT:**
      GRADE: [Grade]
      STATEMENT: [Specific comment on what you see in the images vs the claims vs the notes.]
    `;

    // 2. Send to Director (AI) - NOW WITH EVIDENCE
    try {
        const response = await evaluateEvidence(reportPrompt, ledger);
        
        // 3. Parse Response (Simple heuristic parsing)
        const gradeMatch = response.match(/GRADE:\s*(.*)/);
        const statementMatch = response.match(/STATEMENT:\s*(.*)/);

        const newGrade = gradeMatch ? gradeMatch[1].trim() : "Pending";
        const newStatement = statementMatch ? statementMatch[1].trim() : response;

        // 4. Create History Record
        const newRecord: AssessmentRecord = {
          id: Date.now().toString(),
          date: new Date().toLocaleDateString(),
          grade: newGrade,
          statement: newStatement,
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
            directorGrade: `${newGrade} ${newStatement}`,
            history: [newRecord, ...ledger.history] // Add to start of history array
        });
        
        setFeedback(newStatement);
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

    // 1. Generate Teacher Script (Text) FIRST
    const scriptPrompt = `Generate the 'Director's Pocket Script' for the current week's assessment. 
    Format it strictly for printing with: ## 1. Formation, ## 2. Quantity, ## 3. LoE Check, ## 4. Logic, ## 5. Composition, ## 6. Life Skills (Executive Function), ## Red Flags.
    Keep it concise.`;
    
    try {
        // Call Gemini 3 Flash for the script (it's fast)
        const scriptResult = await sendMessageToGemini(scriptPrompt, ledger);
        setAssessmentScript(scriptResult);

        // 2. Generate Student Sheet (TEXT via Gemini 3 Pro) SECOND
        // We pass the script as context so the worksheet matches the verbal questions
        const sheetResult = await generateAssessmentText(scriptResult, ledger);
        
        if (sheetResult.includes("Error")) {
            setAssessError("Could not generate student sheet.");
        } else {
            setAssessmentSheet(sheetResult);
        }
    } catch (e) {
        setAssessError("Connection error.");
    } finally {
        setAssessLoading(false);
    }
  };

  const handlePrintText = (text: string) => {
    const win = window.open('', '_blank');
    if (win) {
      // Improved Markdown parsing for professional document printing
      let formattedText = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^\s*[\-\*]\s+(.*$)/gim, '<div class="list-item"><span class="bullet">•</span> $1</div>')
        .replace(/\n\n/g, '<div class="paragraph-break"></div>')
        .replace(/\n/g, '<br>');

      const html = `
        <html>
        <head>
          <title>The Academy Document</title>
          <link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;800&display=swap" rel="stylesheet">
          <style>
            @page { margin: 2cm; }
            body { 
                font-family: 'Lexend', system-ui, sans-serif; 
                color: #0f172a; 
                line-height: 1.7; 
                max-width: 800px; 
                margin: 0 auto; 
                padding: 40px;
                background: white;
                -webkit-print-color-adjust: exact;
            }
            .header { 
                border-bottom: 4px solid #0f172a; 
                padding-bottom: 24px; 
                margin-bottom: 40px; 
                display: flex; 
                justify-content: space-between; 
                align-items: flex-end; 
            }
            .logo { font-weight: 900; font-size: 32px; display: flex; align-items: center; gap: 12px; }
            .logo-icon { width: 42px; height: 42px; background: #0f172a; color: white; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 24px; }
            h1 { font-size: 28px; font-weight: 800; border-bottom: 2px solid #e2e8f0; margin-top: 40px; margin-bottom: 20px; }
            h2 { font-size: 20px; font-weight: 700; background-color: #f1f5f9; padding: 12px 16px; border-radius: 8px; margin-top: 32px; border-left: 5px solid #6366f1; }
            .list-item { margin-left: 8px; margin-bottom: 10px; padding-left: 28px; position: relative; }
            .bullet { position: absolute; left: 0; color: #6366f1; font-weight: bold; }
            @media print { body { padding: 0; } button { display: none; } }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo"><div class="logo-icon">A</div>The Academy</div>
            <div class="meta">OFFICIAL RECORD<br>${new Date().toLocaleDateString()}</div>
          </div>
          <div class="content">${formattedText}</div>
          <script>window.onload = () => { setTimeout(() => { window.print(); window.close(); }, 800); };</script>
        </body>
        </html>
      `;
      win.document.write(html);
      win.document.close();
    }
  };

  const formatPreviewText = (text: string) => {
    let formatted = text;
    formatted = formatted.replace(/^### (.*$)/gm, '<h3 class="text-xs font-bold uppercase tracking-wider text-indigo-500 mt-2 mb-1">$1</h3>');
    formatted = formatted.replace(/^## (.*$)/gm, '<h2 class="text-sm font-bold text-slate-800 mt-3 mb-1">$1</h2>');
    formatted = formatted.replace(/^# (.*$)/gm, '<h1 class="text-base font-bold text-slate-900 mt-4 mb-2 border-b pb-1">$1</h1>');
    formatted = formatted.replace(/^\s*[\-\*]\s+(.*$)/gm, '<div class="flex items-start gap-2 mb-1 pl-1"><span class="text-indigo-400 font-bold">•</span><span>$1</span></div>');
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formatted = formatted.replace(/\n/g, '<br />');
    return formatted;
  };

  const PillarCard = ({ title, pillarKey, status, icon: Icon, description, scale }: any) => {
    // Determine active index based on status
    const getActiveIndex = (s: string) => {
        if (scale[2].label === s) return 2; // Green
        if (scale[1].label === s) return 1; // Yellow
        return 0; // Red
    };

    const activeIdx = getActiveIndex(status);

    return (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:shadow-md flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg ${
                    activeIdx === 2 ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400' :
                    activeIdx === 1 ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400' :
                    'bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400'
                }`}>
                    <Icon size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800 dark:text-white text-sm">{title}</h3>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">{description}</p>
                </div>
            </div>

            {/* Interactive Rubric Scale Visualizer */}
            <div className="relative pt-2 pb-6">
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full w-full absolute top-[14px]"></div>
                <div className="flex justify-between relative z-10">
                    {scale.map((level: any, idx: number) => (
                        <button 
                            key={idx} 
                            onClick={() => updatePillar(pillarKey, level.label)}
                            className="flex flex-col items-center gap-2 w-1/3 group focus:outline-none"
                        >
                            <div className={`w-8 h-8 rounded-full border-4 transition-all flex items-center justify-center bg-white dark:bg-slate-900 ${
                                idx === activeIdx 
                                    ? (idx === 0 ? 'border-rose-500 text-rose-500' : idx === 1 ? 'border-amber-500 text-amber-500' : 'border-emerald-500 text-emerald-500')
                                    : 'border-slate-200 dark:border-slate-700 text-transparent hover:border-slate-300'
                            }`}>
                                <div className={`w-2.5 h-2.5 rounded-full ${idx === activeIdx ? 'bg-current' : 'bg-transparent'}`}></div>
                            </div>
                            <span className={`text-[10px] font-bold text-center transition-colors ${
                                idx === activeIdx ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                            }`}>
                                {level.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            
            {/* Detailed Criteria Box */}
            <div className={`text-xs p-4 rounded-xl border mt-auto transition-colors duration-300 flex-1 ${
                 activeIdx === 2 ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-100 border-emerald-100 dark:border-emerald-900/50' :
                 activeIdx === 1 ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-900 dark:text-amber-100 border-amber-100 dark:border-amber-900/50' :
                 'bg-rose-50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-100 border-rose-100 dark:border-rose-900/50'
            }`}>
                <div className="font-bold uppercase tracking-wider mb-2 opacity-60 text-[10px] flex items-center gap-1">
                    <Info size={10} /> Witnessed Evidence:
                </div>
                <ul className="space-y-2">
                     {scale[activeIdx].criteria.map((c: string, i: number) => (
                         <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 block w-1 h-1 rounded-full bg-current opacity-60 shrink-0"></span>
                            <span className="leading-relaxed opacity-90">{c}</span>
                         </li>
                     ))}
                </ul>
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
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[400px]">
                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                        <span className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                            <FileText size={14} /> Student Action Sheet
                        </span>
                        {assessmentSheet && (
                            <button onClick={() => handlePrintText(assessmentSheet)} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                                <Printer size={12} /> Print
                            </button>
                        )}
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 bg-white dark:bg-slate-900">
                        {assessLoading ? (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
                                <Loader2 size={24} className="animate-spin text-indigo-300" />
                                <span className="text-xs">Drafting Sheet (Gemini 3 Flash)...</span>
                            </div>
                        ) : assessError ? (
                            <div className="flex flex-col items-center justify-center h-full text-rose-400 gap-2">
                                <AlertTriangle size={24} />
                                <span className="text-xs font-bold">{assessError}</span>
                            </div>
                        ) : assessmentSheet ? (
                            <div 
                                className="text-xs leading-relaxed text-slate-800 dark:text-slate-300 space-y-2"
                                dangerouslySetInnerHTML={{ __html: formatPreviewText(assessmentSheet) }}
                            />
                        ) : null}
                    </div>
                </div>

                {/* 2. Teacher Script */}
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[400px]">
                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
                        <span className="text-xs font-bold uppercase text-slate-500 flex items-center gap-2">
                            <ScrollText size={14} /> Director's Script
                        </span>
                        {assessmentScript && (
                            <button onClick={() => handlePrintText(assessmentScript)} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                                <Printer size={12} /> Print
                            </button>
                        )}
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 bg-white dark:bg-slate-900">
                        {assessLoading ? (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
                                <div className="space-y-2 w-3/4">
                                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-full animate-pulse"></div>
                                    <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded w-2/3 animate-pulse"></div>
                                </div>
                                <span className="text-xs">Writing Script...</span>
                            </div>
                        ) : assessmentScript ? (
                            <div 
                                className="text-xs leading-relaxed text-slate-800 dark:text-slate-300 space-y-2"
                                dangerouslySetInnerHTML={{ __html: formatPreviewText(assessmentScript) }}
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
                title="Symbolic Fluency" 
                description="The Pencil"
                icon={PenTool}
                pillarKey="symbolicFluency"
                status={ledger.symbolicFluency}
                scale={activeRubric.symbolicFluency}
            />
            <PillarCard 
                title="Conceptual Logic" 
                description="The Brain"
                icon={Brain}
                pillarKey="conceptualLogic"
                status={ledger.conceptualLogic}
                scale={activeRubric.conceptualLogic}
            />
            <PillarCard 
                title="Linguistic Precision" 
                description="The Ear"
                icon={Ear}
                pillarKey="linguisticPrecision"
                status={ledger.linguisticPrecision}
                scale={activeRubric.linguisticPrecision}
            />
            <PillarCard 
                title="Cognitive Maturity" 
                description="The Interview"
                icon={Mic}
                pillarKey="cognitiveMaturity"
                status={ledger.cognitiveMaturity}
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
                    className="bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center transition-colors group h-32"
                >
                    <Camera size={32} className="mb-2 text-indigo-300 group-hover:text-white transition-colors" />
                    <span className="text-sm font-bold">Upload Evidence</span>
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
             className="aspect-square bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 border-dashed transition-colors"
          >
            <Plus size={32} className="mb-2" />
            <span className="text-xs font-medium">Add Evidence</span>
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