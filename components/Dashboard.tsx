
import React, { useState } from 'react';
import { ROADMAP_DATA } from '../constants';
import { BookOpen, GraduationCap, Calculator, Globe, ChevronDown, ChevronUp, Lock, CheckCircle2, MapPin, Calendar, ArrowRight, Tent, BatteryCharging, Flame } from 'lucide-react';
import { AssessmentLedger } from './AssessmentLedger';
import { StudentLedger, Tab } from '../types';

interface DashboardProps {
  ledger: StudentLedger;
  onNavigate: (tab: Tab) => void;
  onSetWeek: (date: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ ledger, onNavigate, onSetWeek }) => {
  // Determine active phase from ledger (simple string parsing or default to 1)
  const activePhaseId = parseInt(ledger.phase.match(/\d+/)?.[0] || '1');
  
  // State for expanded phases (default to active phase)
  const [expandedPhase, setExpandedPhase] = useState<number>(activePhaseId);

  // Dynamic Week Calculation (Base Date: Feb 23, 2026 - Post Bootcamp)
  const calculateCurrentWeek = () => {
    const startDate = new Date("2026-02-23");
    const today = new Date();
    
    // If we are before the start date (Prep Mode), default to Week 1
    if (today < startDate) return 1;

    const diffTime = Math.abs(today.getTime() - startDate.getTime());
    // Use Math.floor + 1 for standard 1-based week counting (Days 0-6 = Week 1, Day 7 = Week 2)
    const diffWeeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7)) + 1; 
    return diffWeeks > 52 ? 52 : diffWeeks;
  };

  const currentWeek = calculateCurrentWeek();
  const totalWeeks = 52;
  const progressPercent = Math.round((currentWeek / totalWeeks) * 100);

  const togglePhase = (id: number) => {
    if (expandedPhase === id) {
      setExpandedPhase(0); // Collapse if clicking active
    } else {
      setExpandedPhase(id);
    }
  };

  return (
    <div className="space-y-8 pb-24">
      
      {/* 1. The Master Ledger - The Memory */}
      <AssessmentLedger ledger={ledger} />

      {/* 2. Roadmap Header Section */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden transition-colors duration-300">
        
        {/* TOP TOGGLE: Term 1 Start - HIGHLIGHTED */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Academic Roadmap</h2>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm mt-1">
                   <Calendar size={14} />
                   <span>Year 1: 2026</span>
                   <span className="text-slate-300 dark:text-slate-600">|</span>
                   <span className="text-indigo-600 dark:text-indigo-400 font-bold">Week {currentWeek} in Progress</span>
                </div>
            </div>

            <button 
                onClick={() => { onSetWeek("2026-02-23"); onNavigate(Tab.WEEKLY); }}
                className="group relative flex items-center justify-between gap-4 bg-indigo-100 dark:bg-indigo-900/40 p-1.5 pr-4 rounded-full border-2 border-indigo-400 dark:border-indigo-600 hover:bg-indigo-200 dark:hover:bg-indigo-900/60 transition-all cursor-pointer w-full md:w-auto shadow-md"
            >
                {/* Pulse Animation for visibility */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full"></div>

                <div className="bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider group-hover:text-indigo-700 transition-colors">
                    Start Here
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-800 dark:text-indigo-200 uppercase tracking-wider transition-colors">
                    <BookOpen size={14} />
                    <span>Begin Term 1</span>
                    <ArrowRight size={14} />
                </div>
            </button>
        </div>

        <div className="relative z-10">
          
          {/* Year Progress Bar */}
          <div className="mt-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
              <span>Start</span>
              <span>{progressPercent}% Complete</span>
              <span>Goal</span>
            </div>
            <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
              <div 
                className="absolute top-0 left-0 h-full bg-indigo-500 dark:bg-indigo-600 rounded-full transition-all duration-1000" 
                style={{ width: `${progressPercent}%` }}
              ></div>
              {/* Milestones markers */}
              <div className="absolute top-0 left-1/4 h-full w-0.5 bg-white/50 dark:bg-slate-900/50"></div>
              <div className="absolute top-0 left-2/4 h-full w-0.5 bg-white/50 dark:bg-slate-900/50"></div>
              <div className="absolute top-0 left-3/4 h-full w-0.5 bg-white/50 dark:bg-slate-900/50"></div>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 mt-2 font-medium">
              <div>Phase 1</div>
              <div>Phase 2</div>
              <div>Phase 3</div>
              <div>Phase 4</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. The Interactive Phases */}
      <div className="space-y-4">
        {ROADMAP_DATA.map((phase) => {
          const isActive = phase.id === activePhaseId;
          const isPast = phase.id < activePhaseId;
          const isFuture = phase.id > activePhaseId;
          const isExpanded = expandedPhase === phase.id;

          return (
            <div 
              key={phase.id} 
              className={`
                rounded-2xl transition-all duration-300 border 
                ${isActive 
                    ? 'bg-white dark:bg-slate-900 shadow-lg border-indigo-100 dark:border-indigo-900 ring-1 ring-indigo-50 dark:ring-indigo-900' 
                    : 'bg-white dark:bg-slate-900 shadow-sm border-slate-200 dark:border-slate-800 opacity-90 hover:opacity-100'
                }
                ${isPast ? 'bg-slate-50 dark:bg-slate-900' : ''}
              `}
            >
              {/* Card Header - Clickable */}
              <button 
                onClick={() => togglePhase(phase.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className={`
                    w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0
                    ${isActive ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none' : ''}
                    ${isPast ? 'bg-emerald-500 text-white' : ''}
                    ${isFuture ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500' : ''}
                  `}>
                    {isPast ? <CheckCircle2 size={20} /> : isFuture ? <Lock size={18} /> : phase.id}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                        <h3 className={`text-base font-bold ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                        {phase.title}
                        </h3>
                        {isActive && <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Current</span>}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{phase.months}</p>
                  </div>
                </div>
                <div className="text-slate-400">
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>
              
              {/* Card Body - Collapsible */}
              {isExpanded && (
                <div className="px-5 pb-6 animate-in slide-in-from-top-2 duration-200">
                  <div className="h-px w-full bg-slate-100 dark:bg-slate-800 mb-5"></div>
                  
                  {/* Plain English Mission Statement */}
                  <div className="mb-6 bg-slate-50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Phase Mission</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                          {phase.mission}
                      </p>
                  </div>

                  <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                    
                    {/* Maths Column */}
                    <div className="bg-indigo-50/50 dark:bg-indigo-900/20 p-4 rounded-xl border border-indigo-50 dark:border-indigo-900/50">
                      <div className="flex items-center gap-2 mb-3 text-indigo-700 dark:text-indigo-300">
                        <div className="p-1.5 bg-indigo-100 dark:bg-indigo-800/50 rounded-lg"><Calculator size={16} /></div>
                        <h4 className="font-bold text-sm">Maths Focus</h4>
                      </div>
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-3 bg-white dark:bg-slate-800 p-2 rounded border border-indigo-100 dark:border-indigo-800 inline-block">
                        Target: {phase.mathsTarget}
                      </p>
                      <ul className="space-y-2">
                        {phase.details.maths.map((item, idx) => (
                          <li key={idx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                            <span className="text-indigo-300 dark:text-indigo-500 mt-0.5">•</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Literacy Column */}
                    <div className="bg-emerald-50/50 dark:bg-emerald-900/20 p-4 rounded-xl border border-emerald-50 dark:border-emerald-900/50">
                      <div className="flex items-center gap-2 mb-3 text-emerald-700 dark:text-emerald-300">
                        <div className="p-1.5 bg-emerald-100 dark:bg-emerald-800/50 rounded-lg"><BookOpen size={16} /></div>
                        <h4 className="font-bold text-sm">Literacy Focus</h4>
                      </div>
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-3 bg-white dark:bg-slate-800 p-2 rounded border border-emerald-100 dark:border-emerald-800 inline-block">
                        Target: {phase.literacyTarget}
                      </p>
                      <ul className="space-y-2">
                        {phase.details.literacy.map((item, idx) => (
                          <li key={idx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                            <span className="text-emerald-300 dark:text-emerald-500 mt-0.5">•</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Enrichment Column */}
                    <div className="bg-rose-50/50 dark:bg-rose-900/20 p-4 rounded-xl border border-rose-50 dark:border-rose-900/50">
                      <div className="flex items-center gap-2 mb-3 text-rose-700 dark:text-rose-300">
                        <div className="p-1.5 bg-rose-100 dark:bg-rose-800/50 rounded-lg"><Globe size={16} /></div>
                        <h4 className="font-bold text-sm">Enrichment</h4>
                      </div>
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-3 bg-white dark:bg-slate-800 p-2 rounded border border-rose-100 dark:border-rose-800 inline-block">
                        Themes: {phase.enrichment}
                      </p>
                      <ul className="space-y-2">
                        {phase.details.rotation.map((item, idx) => (
                          <li key={idx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                            <span className="text-rose-300 dark:text-rose-500 mt-0.5">•</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Shipment Reminder for Bridge Phase or later */}
                  {phase.id === 2 && (
                    <div className="mt-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/50 p-3 rounded-lg flex items-start gap-3">
                        <div className="mt-0.5 text-amber-600 dark:text-amber-500"><GraduationCap size={16} /></div>
                        <div>
                            <span className="text-xs font-bold text-amber-800 dark:text-amber-400 uppercase block mb-1">Crucial Checkpoint</span>
                            <p className="text-xs text-amber-700 dark:text-amber-300">Order 'Dimensions 1B' and 'Skoldo Book 1' at the end of this phase.</p>
                        </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
