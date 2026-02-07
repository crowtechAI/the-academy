
import React, { useState } from 'react';
import { X, Calculator, BookOpen, UserCog, MessageCircle, AlertCircle, CheckCircle2, XCircle, Brain, GraduationCap } from 'lucide-react';

interface TeacherTrainingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeacherTrainingModal: React.FC<TeacherTrainingModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'maths' | 'literacy' | 'psychology' | 'scripts'>('scripts');

  if (!isOpen) return null;

  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all font-bold text-xs sm:text-sm ${
        activeTab === id
          ? 'bg-indigo-600 text-white shadow-md'
          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
      }`}
    >
      <Icon size={16} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 shrink-0">
          <div className="flex items-center gap-2">
            <div className="bg-amber-100 dark:bg-amber-900/30 p-2 rounded-lg text-amber-600 dark:text-amber-400">
              <GraduationCap size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Teacher Training</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">The Academy Methodology</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-400 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 flex gap-2 overflow-x-auto shrink-0">
          <TabButton id="maths" label="Singapore Maths" icon={Calculator} />
          <TabButton id="literacy" label="OG Literacy" icon={BookOpen} />
          <TabButton id="psychology" label="Parent vs Coach" icon={UserCog} />
          <TabButton id="scripts" label="Cheat Sheet" icon={MessageCircle} />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50 dark:bg-slate-950">
          
          {/* MODULE 1: MATHS */}
          {activeTab === 'maths' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-indigo-900 dark:text-indigo-200 mb-2">The Shift: Pictures, Not Answers</h3>
                <p className="text-slate-700 dark:text-slate-300">
                  Stop teaching "The Answer." Start teaching "The Picture." In traditional school, we memorized 5 - 2 = 3. 
                  In Singapore Math, we teach that numbers are physical things that can be broken apart.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-indigo-100 dark:bg-indigo-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-3 font-bold">1</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">CPA Method</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    <strong>Concrete, Pictorial, Abstract.</strong> Never write a sum until she has built it with pasta (Concrete) and drawn dots (Pictorial). Stuck? Go back to pasta immediately.
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-indigo-100 dark:bg-indigo-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-3 font-bold">2</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">Whole & Parts</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    This is the only language you need. 5 is the "Whole." 3 and 2 are the "Parts." 
                    Always ask: <em>"Is this number a Part or a Whole?"</em>
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-indigo-100 dark:bg-indigo-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-3 font-bold">3</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">Don't Count 1-by-1</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Stop the nodding head count. Group them. <em>"I see a group of 3 and a 1. That makes 4."</em> We want instant recognition (subitizing), not counting.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 2: LITERACY */}
          {activeTab === 'literacy' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-emerald-900 dark:text-emerald-200 mb-2">The Shift: Tap, Don't Guess</h3>
                <p className="text-slate-700 dark:text-slate-300">
                  English is a code. Do not let her look at the picture and guess the word. She must look at the letters. 
                  Stop saying "Sound it out." Start saying "Tap it out."
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-emerald-100 dark:bg-emerald-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3 font-bold">1</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">No Guessing</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    If the word is "CAT" and she says "Kitten" because of the picture, cover the picture. Point to 'C'. <em>"What is the first sound?"</em>
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-emerald-100 dark:bg-emerald-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3 font-bold">2</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">The Tapping Hand</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Teach her to use her non-writing hand to tap her thumb to her fingers for each sound. It physically connects the brain to the sound.
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-emerald-100 dark:bg-emerald-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3 font-bold">3</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">Sounds, NOT Names</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Never say "Ay, Bee, See." Always say "/a/, /b/, /k/." We read with sounds, we spell with names. For now, focus 100% on <strong>sounds</strong>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 3: PSYCHOLOGY */}
          {activeTab === 'psychology' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 p-6 rounded-2xl">
                <h3 className="text-xl font-bold text-amber-900 dark:text-amber-200 mb-2">The Shift: The Coach, Not The Parent</h3>
                <p className="text-slate-700 dark:text-slate-300">
                   You are not "Mum/Dad" during this 90 minutes. You are "The Coach."
                   She will try to use "emotional leverage" (whining, being cute) that works on parents. It cannot work on The Coach.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-amber-100 dark:bg-amber-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400 mb-3 font-bold">1</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">The "School Voice"</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Lower your pitch. Speak slower. Be calm and firm. Do not plead ("Please just do one more"). Command ("Finish this row, then we take a break").
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-amber-100 dark:bg-amber-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400 mb-3 font-bold">2</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">The Timer is Boss</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    If she argues, blame the clock. <em>"I know you're tired, but the timer has 4 minutes left. We can't stop until the beep."</em>
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="bg-amber-100 dark:bg-amber-900/50 w-10 h-10 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400 mb-3 font-bold">3</div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">Sit Side-by-Side</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Do not sit across from her (confrontational). Sit next to her (collaborative). You are looking at the problem together.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* MODULE 4: CHEAT SHEET */}
          {activeTab === 'scripts' && (
            <div className="max-w-3xl mx-auto">
              <div className="bg-slate-900 text-white p-6 rounded-2xl mb-8 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold">Emergency Scripts</h3>
                    <p className="text-slate-400 text-sm">Use these phrases when you (or she) get stuck.</p>
                </div>
                <AlertCircle className="text-amber-400" size={32} />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                
                {/* Script Card 1 */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">When she gets it wrong</h4>
                  <div className="space-y-3">
                    <div className="flex gap-3 text-sm">
                        <XCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                        <span className="text-slate-500 line-through decoration-rose-500">"No, that's wrong."</span>
                    </div>
                    <div className="flex gap-3 text-sm">
                        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-800 dark:text-white font-medium">"Try that again." or "Check the sound."</span>
                    </div>
                  </div>
                </div>

                {/* Script Card 2 */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">When she gets frustrated</h4>
                  <div className="space-y-3">
                    <div className="flex gap-3 text-sm">
                        <XCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                        <span className="text-slate-500 line-through decoration-rose-500">"Don't cry, it's easy."</span>
                    </div>
                    <div className="flex gap-3 text-sm">
                        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-800 dark:text-white font-medium">"This is hard. That’s why we are learning it. Take a breath. Let's use the pasta."</span>
                    </div>
                  </div>
                </div>

                {/* Script Card 3 */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">When she asks "How do I spell...?"</h4>
                  <div className="space-y-3">
                    <div className="flex gap-3 text-sm">
                        <XCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                        <span className="text-slate-500 line-through decoration-rose-500">"C-A-T."</span>
                    </div>
                    <div className="flex gap-3 text-sm">
                        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-800 dark:text-white font-medium">"Tap it out. What is the first sound? /c/. Write /c/."</span>
                    </div>
                  </div>
                </div>

                {/* Script Card 4 */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-700 pb-2">When she rushes/scribbles</h4>
                  <div className="space-y-3">
                    <div className="flex gap-3 text-sm">
                        <XCircle size={18} className="text-rose-500 shrink-0 mt-0.5" />
                        <span className="text-slate-500 line-through decoration-rose-500">"That's messy."</span>
                    </div>
                    <div className="flex gap-3 text-sm">
                        <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-800 dark:text-white font-medium">"Is that your scholar's work? Erase it and make it beautiful."</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
