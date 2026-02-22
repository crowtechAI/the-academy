
import React from 'react';
import { 
  BookOpen, Map, GraduationCap, FileText, Palette, Package, CheckSquare, 
  Brain, Sparkles, MessageCircle, Calendar, Bookmark, PlayCircle, 
  Camera, ShieldCheck, Settings, PenTool, LayoutDashboard, Target,
  Volume2, Car, Award, ChevronRight, Mic, Search
} from 'lucide-react';

export const SystemGuide: React.FC = () => {
  const GuideSection = ({ title, icon: Icon, children, colorClass }: any) => (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm mb-8 overflow-hidden">
      <div className={`px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/30`}>
        <div className={`p-2.5 rounded-xl text-white shadow-sm ${colorClass}`}>
          <Icon size={24} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
      </div>
      <div className="p-6 md:p-8 space-y-8">
        {children}
      </div>
    </div>
  );

  const SubFeature = ({ title, icon: Icon, children, colorClass = "text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 border-indigo-100 dark:border-indigo-800/50" }: any) => (
    <div className="flex items-start gap-4">
      <div className={`p-2 rounded-lg border shrink-0 mt-0.5 ${colorClass}`}>
        <Icon size={18} />
      </div>
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">{title}</h3>
        <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-2">
          {children}
        </div>
      </div>
    </div>
  );

  const ProTip = ({ children }: any) => (
    <div className="mt-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 flex items-start gap-3">
        <Sparkles className="text-amber-500 shrink-0 mt-0.5" size={18} />
        <div className="text-sm text-amber-800 dark:text-amber-300 leading-relaxed">
            <strong className="uppercase text-[10px] tracking-widest block mb-1">Pro Tip</strong>
            {children}
        </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-24 pt-4 max-w-4xl mx-auto animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="bg-slate-900 dark:bg-slate-950 text-white p-8 md:p-10 rounded-3xl shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4 text-indigo-400 font-bold uppercase tracking-widest text-xs">
             <BookOpen size={16} /> Academy Operations Manual
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 font-serif">How the System Works</h1>
          <p className="text-slate-300 max-w-2xl leading-relaxed text-lg">
            This platform is not a standard to-do list. It is an end-to-end <strong>Home Education Operating System</strong>. 
            It tracks the macro-roadmap (years/months) all the way down to the micro-level (daily scripts and AI analysis). 
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-0">

        {/* SECTION 1: THE DAILY PATH */}
        <GuideSection title="1. The Daily Path (Your Dashboard)" icon={Calendar} colorClass="bg-indigo-500">
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
            The <strong>Daily Path</strong> is the main screen you see when you open the app. It automatically calculates what day it is, what week of the curriculum you are in, and lines up your tasks.
          </p>
          
          <div className="space-y-6">
              <SubFeature title="The Curriculum Bookmark" icon={Bookmark} colorClass="text-purple-500 bg-purple-50 dark:bg-purple-900/30 border-purple-100 dark:border-purple-800/50">
                <p>Located at the very top. This is the system's "Save Point." Because life happens, you might skip a math lesson on Tuesday. The Bookmark actively scans your progress ledger and tells you exactly which lesson is next, ensuring you never skip a foundational concept.</p>
              </SubFeature>

              <SubFeature title="The Morning Register" icon={CheckSquare} colorClass="text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 border-emerald-100 dark:border-emerald-800/50">
                <p>Compliance is critical for home education. Every morning, tap the register to mark attendance. You can mark <strong>Present</strong>, <strong>Late</strong>, <strong>Absent</strong>, or click "Options" for specialized statuses like <strong>Life Learning</strong> (field trips) or <strong>Sick</strong>. This feeds directly into the Official Records module.</p>
              </SubFeature>

              <SubFeature title="The Subject Cards" icon={LayoutDashboard} colorClass="text-blue-500 bg-blue-50 dark:bg-blue-900/30 border-blue-100 dark:border-blue-800/50">
                <p>The core daily rhythm. Usually consists of Maths, Literacy, Handwriting, and an Enrichment rotation (Science/Spanish). Tapping a card opens the actual <strong>Focus Mode (Lesson Session)</strong>.</p>
                <p>If you see a <Car size={14} className="inline mx-1" /> <strong>Car School</strong> section, these are audio-only lessons (like History) designed to be played in the car or during lunch.</p>
              </SubFeature>
              
              <ProTip>
                  The progress bar at the bottom targets the "Elite Standard" (80%). If your child completes 80% of the daily cards, the day is considered a massive success. Do not push for 100% if they are burning out.
              </ProTip>
          </div>
        </GuideSection>

        {/* SECTION 2: FOCUS MODE (THE SESSIONS) */}
        <GuideSection title="2. Focus Mode (Inside a Lesson)" icon={Target} colorClass="bg-emerald-500">
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
            When you click a Subject Card, you enter <strong>Focus Mode</strong>. This removes all distractions and gives you the exact script to teach the concept.
          </p>

          <div className="space-y-6">
              <SubFeature title="The Action Plan (Scripts)" icon={MessageCircle} colorClass="text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 border-indigo-100 dark:border-indigo-800/50">
                <p>You do not need to be a teacher. The script tells you exactly what to do. Tap a step to cross it off.</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong className="text-indigo-600 dark:text-indigo-400">SAY/ASK:</strong> Exact dialogue to read aloud.</li>
                    <li><strong className="text-emerald-600 dark:text-emerald-400">DO/ACTION:</strong> Physical steps (e.g., "Place 5 pasta shells on the table").</li>
                    <li><strong className="text-amber-600 dark:text-amber-400">CHECK:</strong> Things to watch out for (e.g., "Did she reverse the number 5?").</li>
                </ul>
              </SubFeature>

              <SubFeature title="Audio Assistant (Gemini TTS)" icon={Volume2} colorClass="text-rose-500 bg-rose-50 dark:bg-rose-900/30 border-rose-100 dark:border-rose-800/50">
                <p>If the lesson contains Spanish vocabulary or difficult phonics, you will see audio buttons. Tapping these sends the text to Google's Gemini Text-to-Speech model, which will pronounce the word perfectly for your child to copy.</p>
              </SubFeature>

              <SubFeature title="The Prep Station (Generative AI)" icon={Sparkles} colorClass="text-amber-500 bg-amber-50 dark:bg-amber-900/30 border-amber-100 dark:border-amber-800/50">
                <p>Forgot to print a worksheet? The Prep Station reads the current lesson's objective and generates a custom HTML worksheet or a themed coloring page on the fly. You can type in a theme (e.g., "Bluey") and hit generate, then print it instantly.</p>
              </SubFeature>

              <SubFeature title="Verify Work (AI Image Analysis)" icon={Camera} colorClass="text-cyan-500 bg-cyan-50 dark:bg-cyan-900/30 border-cyan-100 dark:border-cyan-800/50">
                <p>At the bottom of the session, you can upload a photo of the completed work. The AI Director will instantly analyze the photo against the lesson objective (e.g., checking handwriting grip or math logic) and provide a 2-sentence micro-assessment.</p>
              </SubFeature>
          </div>
        </GuideSection>

        {/* SECTION 3: THE FRIDAY PROTOCOL */}
        <GuideSection title="3. The Friday Protocol (Assessment)" icon={Award} colorClass="bg-amber-500">
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
            Every Friday, the Daily Path will show a large <strong>Weekly Review (Board Meeting)</strong> card. This replaces standard lessons with a structured assessment protocol.
          </p>

          <div className="space-y-6">
              <SubFeature title="Golden Review Assessment" icon={FileText} colorClass="text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 border-indigo-100 dark:border-indigo-800/50">
                <p>Clicking the Board Meeting opens the Assessment Modal. The AI looks at what you learned <em>this week</em>, and what you learned <em>4 weeks ago</em>. It generates a bespoke, printable 1-page test to check retention.</p>
              </SubFeature>

              <SubFeature title="Director's Report Generation" icon={Brain} colorClass="text-purple-500 bg-purple-50 dark:bg-purple-900/30 border-purple-100 dark:border-purple-800/50">
                <p>Once the child completes the test, you upload a photo of it. The AI analyzes all daily evidence from the week + the Friday test, compares it against the Master Rubric, and generates an official Grade and forensic report for your records.</p>
              </SubFeature>
          </div>
        </GuideSection>

        {/* SECTION 4: THE ROADMAP & RUBRIC */}
        <GuideSection title="4. The Roadmap & The Rubric" icon={Map} colorClass="bg-rose-500">
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
            The <strong>Roadmap View</strong> (Map Icon) holds the long-term vision. It stops you from getting lost in the daily weeds.
          </p>

          <div className="space-y-6">
              <SubFeature title="Live Report Card" icon={LayoutDashboard} colorClass="text-blue-500 bg-blue-50 dark:bg-blue-900/30 border-blue-100 dark:border-blue-800/50">
                <p>At the top of the Roadmap, you will see the 4 Pillars of The Academy Rubric. This updates automatically when the Director grades a Friday assessment.</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>Handwriting (Symbolic Fluency):</strong> Moves from "Static" (fist grip) to "Automatic" (perfect flow).</li>
                    <li><strong>Maths (Conceptual Logic):</strong> Moves from "Concrete" (using pasta) to "Abstract" (mental math).</li>
                    <li><strong>Reading (Linguistic Precision):</strong> Moves from "Guessing" to "Fluent".</li>
                    <li><strong>Behavior (Cognitive Maturity):</strong> Moves from "Passive" to "Articulate".</li>
                </ul>
              </SubFeature>

              <SubFeature title="Phase Tracking" icon={Search} colorClass="text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 border-emerald-100 dark:border-emerald-800/50">
                <p>The year is broken into 4 Phases (Foundations, Bridge, Acceleration, Dubai Prep). Expanding a phase shows you the macro goals for that 3-month period.</p>
              </SubFeature>
          </div>
        </GuideSection>

        {/* SECTION 5: OFFICIAL RECORDS */}
        <GuideSection title="5. Official Records & Compliance" icon={ShieldCheck} colorClass="bg-blue-500">
          <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
            This module (File Icon) is your legal and administrative shield. Local authorities and future schools require proof of structured education.
          </p>

          <div className="space-y-6">
              <SubFeature title="The Compliance Checklist" icon={CheckSquare} colorClass="text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 border-emerald-100 dark:border-emerald-800/50">
                <p>A dashboard showing your exact Attendance Rate based on your Daily Register usage. It calculates authorized absences vs sick days, giving you instant data to hand to an inspector.</p>
              </SubFeature>

              <SubFeature title="Generate Transcript" icon={FileText} colorClass="text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 border-indigo-100 dark:border-indigo-800/50">
                <p>Clicking "Generate Transcript" tasks the AI to write a highly formal, professional PDF summarizing the child's attendance, current rubric proficiency, and the methodology used. This is designed to be printed and handed directly to admissions officers.</p>
              </SubFeature>

              <SubFeature title="End of Month Archival" icon={Package} colorClass="text-amber-500 bg-amber-50 dark:bg-amber-900/30 border-amber-100 dark:border-amber-800/50">
                <p>To keep the system fast, you should click "Archive Month" every 4 weeks. This asks the AI to read all daily logs, compress them into one master summary, and save it to the permanent history log.</p>
              </SubFeature>
          </div>
        </GuideSection>

        {/* SECTION 6: SUPPORTING MODULES */}
        <GuideSection title="6. Supporting Modules" icon={Settings} colorClass="bg-slate-700">
          <div className="space-y-6">
              <SubFeature title="Mia's Creative Studio" icon={Palette} colorClass="text-purple-500 bg-purple-50 dark:bg-purple-900/30 border-purple-100 dark:border-purple-800/50">
                <p>A standalone tool for "Stealth Learning". If your child loves Dinosaurs today, type "Dinosaurs", select "Sneak in Maths", and the AI will generate a coloring page with hidden numbers, or a dinosaur-themed addition worksheet.</p>
              </SubFeature>

              <SubFeature title="Logistics & Supply" icon={Package} colorClass="text-amber-500 bg-amber-50 dark:bg-amber-900/30 border-amber-100 dark:border-amber-800/50">
                <p>The <strong>Next Week's Prep</strong> tab automatically scans the upcoming 7 days of scripts and tells you exactly what materials to pull out of the cupboard on Sunday night. The <strong>Master Logistics</strong> tab tracks your massive purchases (e.g., ordering Book 1B).</p>
              </SubFeature>

              <SubFeature title="Device Sync & Settings" icon={Settings} colorClass="text-slate-500 bg-slate-50 dark:bg-slate-900/30 border-slate-100 dark:border-slate-800/50">
                <p>Because the app runs locally in your browser for privacy, you must manually <strong>Download Archive</strong> to save a backup of your data. You can then AirDrop that file to your partner's iPad and hit <strong>Restore Archive</strong> so both parents are completely synced.</p>
                <p className="mt-2">You also configure the "Faculty" here (assigning Mum/Dad to specific subjects) so the system knows who is teaching what.</p>
              </SubFeature>
          </div>
        </GuideSection>

      </div>
    </div>
  );
};
