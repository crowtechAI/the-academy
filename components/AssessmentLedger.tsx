
import React from 'react';
import { Scroll, PenTool, Brain, Ear, Mic, History, Calendar, TrendingUp } from 'lucide-react';
import { StudentLedger } from '../types';

interface AssessmentLedgerProps {
  ledger: StudentLedger;
}

export const AssessmentLedger: React.FC<AssessmentLedgerProps> = ({ ledger }) => {
  const getStatusColor = (status: string) => {
    // Green (Elite)
    if (['Automatic', 'Abstract', 'Fluent', 'Articulate'].includes(status)) return 'text-emerald-400 border-emerald-500/30';
    // Yellow (Developing)
    if (['Developing', 'Pictorial', 'Decoding', 'Responsive'].includes(status)) return 'text-amber-400 border-amber-500/30';
    // Red (Baseline)
    return 'text-rose-400 border-rose-500/30';
  };

  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg border border-slate-700 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500 rounded-full blur-[80px] opacity-15"></div>
      
      {/* Header */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={18} className="text-amber-400" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-amber-400">Live Report Card</h2>
          </div>
          <div className="flex items-baseline gap-3">
             <h1 className="text-3xl font-bold">{ledger.studentName}</h1>
             <span className="bg-slate-800 px-2 py-1 rounded text-xs font-mono text-slate-400 border border-slate-700">{ledger.age}</span>
          </div>
          <p className="text-slate-400 text-sm mt-1">{ledger.phase}</p>
        </div>
        <div className="text-right">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Current Grade</div>
            <div className="text-3xl font-bold font-serif text-white">{ledger.directorGrade.split(' ')[0]}</div>
            <div className="text-[10px] text-slate-500 font-medium">{ledger.directorGrade.split(' ').slice(1).join(' ')}</div>
        </div>
      </div>

      {/* The 4 Pillars Grid (Current Status) */}
      <div className="grid grid-cols-2 gap-4 relative z-10 mb-8">
        
        {/* Pillar 1: Symbolic Fluency -> Handwriting */}
        <div className={`bg-slate-800/40 p-4 rounded-xl border backdrop-blur-sm ${getStatusColor(ledger.symbolicFluency)}`}>
          <div className="flex items-center gap-2 mb-2 opacity-90">
            <PenTool size={16} />
            <span className="text-xs font-bold uppercase tracking-wide text-white">Handwriting</span>
          </div>
          <div className="text-sm font-semibold text-white">{ledger.symbolicFluency}</div>
          <div className="text-[10px] text-slate-400 mt-1">Pencil Grip & Letter Formation</div>
        </div>

        {/* Pillar 2: Conceptual Logic -> Maths */}
        <div className={`bg-slate-800/40 p-4 rounded-xl border backdrop-blur-sm ${getStatusColor(ledger.conceptualLogic)}`}>
          <div className="flex items-center gap-2 mb-2 opacity-90">
            <Brain size={16} />
            <span className="text-xs font-bold uppercase tracking-wide text-white">Maths & Logic</span>
          </div>
          <div className="text-sm font-semibold text-white">{ledger.conceptualLogic}</div>
          <div className="text-[10px] text-slate-400 mt-1">Number Sense & Visualizing</div>
        </div>

        {/* Pillar 3: Linguistic Precision -> Reading */}
        <div className={`bg-slate-800/40 p-4 rounded-xl border backdrop-blur-sm ${getStatusColor(ledger.linguisticPrecision)}`}>
          <div className="flex items-center gap-2 mb-2 opacity-90">
            <Ear size={16} />
            <span className="text-xs font-bold uppercase tracking-wide text-white">Reading & Phonics</span>
          </div>
          <div className="text-sm font-semibold text-white">{ledger.linguisticPrecision}</div>
          <div className="text-[10px] text-slate-400 mt-1">Decoding Sounds & Fluency</div>
        </div>

        {/* Pillar 4: Cognitive Maturity -> Communication */}
        <div className={`bg-slate-800/40 p-4 rounded-xl border backdrop-blur-sm ${getStatusColor(ledger.cognitiveMaturity)}`}>
          <div className="flex items-center gap-2 mb-2 opacity-90">
            <Mic size={16} />
            <span className="text-xs font-bold uppercase tracking-wide text-white">Communication</span>
          </div>
          <div className="text-sm font-semibold text-white">{ledger.cognitiveMaturity}</div>
          <div className="text-[10px] text-slate-400 mt-1">Focus, Speech & confidence</div>
        </div>

      </div>

      {/* History Section */}
      {ledger.history && ledger.history.length > 0 && (
        <div className="relative z-10 border-t border-slate-700 pt-4">
             <div className="flex items-center gap-2 mb-3">
                <History size={14} className="text-slate-500" />
                <h3 className="text-xs font-bold uppercase text-slate-500">Previous Reports</h3>
             </div>
             <div className="space-y-3">
                {ledger.history.slice(0, 3).map((record, idx) => (
                    <div key={idx} className="bg-slate-800/50 rounded-lg p-3 flex items-center justify-between border border-slate-700/50">
                        <div className="flex items-center gap-3">
                            <div className="text-xs font-mono text-slate-400 flex items-center gap-1">
                                <Calendar size={12} />
                                {record.date}
                            </div>
                            <div className="text-sm text-slate-300 line-clamp-1">{record.statement}</div>
                        </div>
                        <div className="font-serif font-bold text-amber-400">{record.grade}</div>
                    </div>
                ))}
             </div>
        </div>
      )}
    </div>
  );
};
