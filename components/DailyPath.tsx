
import React, { useState, useMemo } from 'react';
import { DailyScheduleEntry, LessonPlan, StudentLedger, AttendanceStatus } from '../types';
import { INITIAL_LEDGER } from '../constants';
import { Calculator, BookOpen, PenTool, Globe, CheckCircle2, Play, ArrowRight, Mic, Thermometer, Plane, Stethoscope, Tv, Headphones, Briefcase, Map, Sunset, BatteryCharging, User, Users, Image as ImageIcon, FlaskConical, Coffee, Timer, ChevronLeft, ChevronRight, CalendarDays, List, Layout, Sparkles, Check, X, Circle, Clock } from 'lucide-react';
import { AssessmentModal } from './AssessmentModal';

interface DailyPathProps {
  dayData: DailyScheduleEntry;
  fullSchedule: DailyScheduleEntry[];
  currentDate: string;
  onDateChange: (date: string) => void;
  ledger: StudentLedger;
  onUpdateLedger: (ledger: StudentLedger) => void;
  onSelectLesson: (plan: LessonPlan, type: string) => void;
  onLaunchAssessment?: () => void;
  viewMode: 'daily' | 'weekly'; // Received from Parent
}

const SUBJECT_ICONS: Record<string, any> = {
    maths: Calculator,
    literacy: BookOpen,
    handwriting: PenTool,
    science: FlaskConical,
    spanish: Globe,
    portfolio: ImageIcon
};

export const DailyPath: React.FC<DailyPathProps> = ({ dayData, fullSchedule, currentDate, onDateChange, ledger, onUpdateLedger, onSelectLesson, onLaunchAssessment, viewMode }) => {
  
  const [showAttendanceMenu, setShowAttendanceMenu] = useState(false);
  
  // NEW: Local State for Assessment Modal
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);

  // Get current attendance status (Default to 'Present' if undefined)
  const todayStatus: AttendanceStatus = ledger.attendance[dayData.date] || 'Present';

  const handleStatusChange = (status: AttendanceStatus) => {
    onUpdateLedger({
        ...ledger,
        attendance: {
            ...ledger.attendance,
            [dayData.date]: status
        }
    });
    setShowAttendanceMenu(false);
  };

  // --- LESSON SEQUENCING LOGIC (THE BREAK PROTOCOL) ---
  const scheduleSequence = useMemo(() => {
      if (!dayData || dayData.isRestDay) return [];

      const sequence: any[] = [];
      const order = ['maths', 'literacy', 'BREAK', 'handwriting', 'science', 'spanish', 'portfolio'];
      
      let currentSession: { teacher: string, lessons: any[], duration: number } | null = null;

      order.forEach(key => {
          if (key === 'BREAK') {
              if (currentSession) {
                  sequence.push({ type: 'session', ...currentSession });
                  currentSession = null;
              }
              if (sequence.length > 0) sequence.push({ type: 'break' });
              return;
          }

          const plan = dayData[key as keyof DailyScheduleEntry] as LessonPlan | undefined;
          if (!plan) return;

          // Determine Teacher: Check Ledger -> Check Initial Defaults -> Fallback to Director
          const subjectKey = key as keyof typeof ledger.faculty;
          const teacher = ledger.faculty?.[subjectKey] || INITIAL_LEDGER.faculty?.[subjectKey] || "The Director";
          const durationInt = parseInt(plan.duration) || 15;

          if (currentSession && currentSession.teacher === teacher) {
              currentSession.lessons.push({ subject: key, plan, icon: SUBJECT_ICONS[key] });
              currentSession.duration += durationInt;
          } else {
              if (currentSession) sequence.push({ type: 'session', ...currentSession });
              currentSession = { 
                  teacher, 
                  lessons: [{ subject: key, plan, icon: SUBJECT_ICONS[key] }], 
                  duration: durationInt 
              };
          }
      });

      if (currentSession) sequence.push({ type: 'session', ...currentSession });
      if (sequence.length > 0 && sequence[sequence.length - 1].type === 'break') sequence.pop();

      return sequence;
  }, [dayData, ledger.faculty]);

  // Card Component for individual lessons
  const LessonCard: React.FC<{ plan: LessonPlan, type: string, icon: any, time: string }> = ({ plan, type, icon: Icon, time }) => {
    const isComplete = ledger.progressData[`${dayData.date}-${type}`]?.length === plan.script.length; 
    
    return (
      <button 
        onClick={() => onSelectLesson(plan, type)}
        className={`w-full text-left relative group transition-all duration-300 flex items-center gap-4 p-4 rounded-xl border ${
          isComplete 
            ? 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-60' 
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-300 hover:shadow-md'
        }`}
      >
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
            isComplete 
              ? 'bg-emerald-100 border-emerald-200 text-emerald-600' 
              : 'bg-indigo-50 border-indigo-100 text-indigo-600 dark:bg-slate-800 dark:border-slate-700 dark:text-indigo-400'
        }`}>
            {isComplete ? <CheckCircle2 size={20} /> : <Icon size={20} />}
        </div>
        
        <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{type} • {time}</span>
                {!isComplete && <Play size={12} className="text-indigo-400" fill="currentColor" />}
            </div>
            <h4 className={`text-sm font-bold text-slate-900 dark:text-white leading-tight ${isComplete ? 'line-through text-slate-500' : ''}`}>
                {plan.title}
            </h4>
        </div>
      </button>
    );
  };

  // ----------------------------------------------------------------------
  // WEEKLY OVERVIEW RENDER
  // ----------------------------------------------------------------------
  if (viewMode === 'weekly') {
      return (
          <div className="pb-10">
              <div className="space-y-4">
                  {fullSchedule.map((day, idx) => {
                      const isToday = day.date === currentDate;
                      return (
                          <div 
                            key={idx} 
                            onClick={() => { onDateChange(day.date); }}
                            className={`p-5 rounded-2xl border transition-all cursor-pointer group ${
                                isToday 
                                    ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800 ring-1 ring-indigo-100 dark:ring-indigo-900' 
                                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                            }`}
                          >
                              <div className="flex justify-between items-start mb-3">
                                  <div>
                                      <h3 className={`text-lg font-bold ${isToday ? 'text-indigo-900 dark:text-indigo-100' : 'text-slate-900 dark:text-white'}`}>
                                          {day.day}
                                      </h3>
                                      <p className="text-xs text-slate-500 font-mono">{day.date}</p>
                                  </div>
                                  {day.isRestDay ? (
                                      <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 uppercase">Rest Day</span>
                                  ) : (
                                      <div className="bg-white dark:bg-slate-800 p-2 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                                          <ArrowRight size={16} className="text-indigo-500" />
                                      </div>
                                  )}
                              </div>

                              {!day.isRestDay && (
                                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                                      {['maths', 'literacy', 'handwriting', 'science', 'spanish', 'portfolio'].map(subj => {
                                          const plan = day[subj as keyof DailyScheduleEntry] as LessonPlan | undefined;
                                          if (!plan) return null;
                                          const isComplete = ledger.progressData[`${day.date}-${subj}`]?.length === plan.script.length;
                                          
                                          return (
                                              <div key={subj} className={`p-2 rounded-lg border flex flex-col justify-between h-full ${
                                                  isComplete 
                                                    ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800' 
                                                    : 'bg-white/60 dark:bg-slate-950/50 border-slate-100 dark:border-slate-800/50'
                                              }`}>
                                                  <div className="text-[9px] font-bold uppercase text-slate-400 mb-1 flex items-center justify-between">
                                                      <span>{subj}</span>
                                                      {isComplete && <CheckCircle2 size={10} className="text-emerald-500" />}
                                                  </div>
                                                  <div className={`text-xs font-medium truncate ${isComplete ? 'text-emerald-800 dark:text-emerald-200 line-through decoration-emerald-500/50' : 'text-slate-700 dark:text-slate-300'}`}>
                                                      {plan.title}
                                                  </div>
                                              </div>
                                          );
                                      })}
                                      {day.fridayMeeting && (
                                          <div className="col-span-2 md:col-span-3 lg:col-span-6 bg-amber-50 dark:bg-amber-900/10 p-2 rounded-lg border border-amber-100 dark:border-amber-900/50 flex items-center justify-center mt-1">
                                              <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase flex items-center gap-1">
                                                  <Mic size={12} /> Board Meeting: "{day.fridayMeeting.debateTopic}"
                                              </span>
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
  }

  // ----------------------------------------------------------------------
  // DAILY FOCUS RENDER (REST DAY)
  // ----------------------------------------------------------------------
  if (dayData.isRestDay) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-10 opacity-70">
            <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
            <Globe size={40} className="text-slate-400 dark:text-slate-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300">Rest Day</h2>
            <p>No lessons scheduled. Go explore.</p>
        </div>
      </div>
    );
  }

  // Determine if we should show the standard academic schedule
  const isAcademicDay = todayStatus === 'Present' || todayStatus === 'Late';

  // ----------------------------------------------------------------------
  // STANDARD DAILY VIEW (SEQUENCED BY THE PROTOCOL)
  // ----------------------------------------------------------------------

  // Calculate Progress with "80% Rule" Logic
  const calculateDailyProgress = () => {
    if (!dayData || dayData.isRestDay) return 0;
    
    const subjects = ['maths', 'literacy', 'handwriting', 'science', 'spanish', 'portfolio'] as const;
    let total = 0;
    let completed = 0;

    subjects.forEach(sub => {
      const plan = dayData[sub as keyof DailyScheduleEntry] as LessonPlan | undefined;
      if (plan) {
        total += plan.script.length;
        const key = `${dayData.date}-${sub}`;
        completed += (ledger.progressData[key] || []).length;
      }
    });

    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const dailyPercentage = calculateDailyProgress();
  const isWinning = dailyPercentage >= 80;

  return (
    <div className="flex flex-col gap-8 h-full relative pb-12 pt-4">
      
      {/* --- INJECTED ASSESSMENT MODAL --- */}
      <AssessmentModal 
        isOpen={showAssessmentModal}
        onClose={() => setShowAssessmentModal(false)}
        ledger={ledger}
        onUpdateLedger={onUpdateLedger}
        currentDate={dayData.date}
      />

      {/* --- MORNING REGISTER (Kid Friendly) --- */}
      <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2 hidden sm:inline-block">Morning Register</span>
              
              {/* HERE (Tick) */}
              <button 
                onClick={() => handleStatusChange('Present')}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    todayStatus === 'Present' 
                        ? 'bg-emerald-500 text-white shadow-md scale-110' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600 hover:bg-emerald-100 dark:hover:bg-emerald-900/30'
                }`}
                title="Here"
              >
                  <Check size={20} strokeWidth={3} />
              </button>

              {/* LATE (Circle) */}
              <button 
                onClick={() => handleStatusChange('Late')}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    todayStatus === 'Late' 
                        ? 'bg-amber-500 text-white shadow-md scale-110' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600 hover:bg-amber-100 dark:hover:bg-amber-900/30'
                }`}
                title="Late"
              >
                  <Circle size={18} strokeWidth={3} />
              </button>

              {/* ABSENT (Cross) */}
              <button 
                onClick={() => handleStatusChange('Absent')}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    ['Absent', 'Sick', 'Holiday', 'Emergency'].includes(todayStatus)
                        ? 'bg-rose-500 text-white shadow-md scale-110' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600 hover:bg-rose-100 dark:hover:bg-rose-900/30'
                }`}
                title="Absent"
              >
                  <X size={20} strokeWidth={3} />
              </button>
          </div>

          {/* ADVANCED STATUS MENU (Parent Override) */}
          <div className="relative">
              <button 
                 onClick={() => setShowAttendanceMenu(!showAttendanceMenu)}
                 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 px-3 py-1.5"
              >
                 More Options
              </button>

              {showAttendanceMenu && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 z-30 p-2 animate-in fade-in zoom-in-95 duration-200">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 mb-1">Override Status</div>
                      
                      <button onClick={() => handleStatusChange('Life Learning')} className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-sky-900/20 hover:text-sky-600 rounded-lg flex items-center gap-2">
                          <Map size={16} /> Life Learning (Travel)
                      </button>
                      
                      <div className="h-px bg-slate-100 dark:bg-slate-800 my-1"></div>

                      <button onClick={() => handleStatusChange('Sick')} className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-600 rounded-lg flex items-center gap-2">
                          <Thermometer size={16} /> Sick Day
                      </button>
                      <button onClick={() => handleStatusChange('Holiday')} className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 rounded-lg flex items-center gap-2">
                          <Plane size={16} /> Holiday
                      </button>
                      <button onClick={() => handleStatusChange('Emergency')} className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-600 rounded-lg flex items-center gap-2">
                          <Stethoscope size={16} /> Emergency
                      </button>
                  </div>
              )}
          </div>
      </div>

      {/* --- CONDITIONAL VIEWS BASED ON STATUS --- */}

      {/* 1. ACADEMIC VIEW (Present or Late) */}
      {isAcademicDay && (
        <>
            {/* Late Banner */}
            {todayStatus === 'Late' && (
                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900 p-3 rounded-xl flex items-center gap-3 text-amber-800 dark:text-amber-300 text-sm">
                    <Clock size={18} />
                    <span><strong>Better late than never!</strong> Let's get started.</span>
                </div>
            )}

            {/* SCHEDULE SEQUENCE (With Breaks and Baton Passes) */}
            <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
                {scheduleSequence.map((item, idx) => {
                    
                    // RENDER BREAK CARD
                    if (item.type === 'break') {
                        return (
                            <div key={`break-${idx}`} className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 flex items-center justify-between relative overflow-hidden shadow-sm">
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className="bg-amber-100 dark:bg-amber-800 p-3 rounded-full text-amber-600 dark:text-amber-200">
                                        <Coffee size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-amber-900 dark:text-amber-100 text-lg">The 20-Minute Reset</h3>
                                        <p className="text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wide">
                                            Protocol: Sugar • Water • Movement
                                        </p>
                                    </div>
                                </div>
                                <div className="text-amber-900/10 dark:text-amber-100/10 absolute -right-4 -bottom-4">
                                    <Timer size={100} />
                                </div>
                            </div>
                        );
                    }

                    // RENDER SESSION
                    const prev = scheduleSequence[idx-1];
                    const isBatonPass = prev && prev.type === 'session' && prev.teacher !== item.teacher;
                    const lessons = item.lessons as { subject: string, plan: LessonPlan, icon: any }[];

                    return (
                        <div key={`session-${idx}`} className="space-y-4">
                        
                        {isBatonPass && (
                            <div className="flex justify-center relative z-10">
                                <div className="bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white dark:border-slate-900 shadow-sm flex items-center gap-2">
                                    <Users size={12} /> The Handoff
                                </div>
                            </div>
                        )}

                        <div className="bg-slate-50 dark:bg-slate-950/30 rounded-2xl border border-slate-100 dark:border-slate-800 p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-white dark:bg-slate-800 p-2 rounded-full shadow-sm">
                                    <User size={20} className="text-indigo-500" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    {item.teacher}'s Session
                                </h3>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-white dark:bg-slate-900 px-2 py-1 rounded border border-slate-100 dark:border-slate-800">
                                    {item.duration} mins est.
                                </span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {lessons.map((lessonData, i) => (
                                    <LessonCard 
                                        key={i}
                                        plan={lessonData.plan} 
                                        type={lessonData.subject} 
                                        icon={lessonData.icon} 
                                        time={lessonData.plan.duration} 
                                    />
                                ))}
                            </div>
                        </div>
                        </div>
                    );
                })}
            </div>

            {/* Friday Board Meeting */}
            {dayData.fridayMeeting && (
                <div className="mt-4">
                    <div className="relative group">
                        <button 
                            onClick={() => setShowAssessmentModal(true)}
                            className="w-full bg-slate-900 dark:bg-slate-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden text-left border border-slate-700 active:scale-[0.98] transition-all group"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
                            
                            <div className="relative z-10 flex flex-col gap-8">
                                <div className="flex-1 w-full">
                                    <div className="flex items-center gap-2 mb-4">
                                        <Mic size={20} className="text-amber-400" />
                                        <h4 className="font-bold text-amber-400 uppercase tracking-wider text-xs">Director's Protocol</h4>
                                    </div>
                                    <h3 className="text-3xl font-bold mb-3 text-white">The Weekly Assessment</h3>
                                    <p className="text-slate-400 text-sm mb-6 max-w-lg">
                                        Generate the "One-Page" test script and student sheet based on this week's progress.
                                    </p>
                                    
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 w-full">
                                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                        <div className="text-[10px] uppercase text-slate-500 font-bold mb-1 flex items-center gap-1"><Calculator size={10} /> Maths Check</div>
                                        <div className="text-sm font-bold text-slate-200">{dayData.fridayMeeting.mathsCheck[0]}</div>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                        <div className="text-[10px] uppercase text-slate-500 font-bold mb-1 flex items-center gap-1"><BookOpen size={10} /> Literacy Check</div>
                                        <div className="text-sm font-bold text-slate-200">{dayData.fridayMeeting.literacyCheck[0]}</div>
                                    </div>
                                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                        <div className="text-[10px] uppercase text-emerald-500 font-bold mb-1 flex items-center gap-1"><Briefcase size={10} /> Life Skills (EF)</div>
                                        <div className="text-sm font-bold text-white">{dayData.fridayMeeting.lifeSkillsCheck?.[0] || "Pack Bag"}</div>
                                    </div>
                                    </div>

                                    <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10 w-full mb-6">
                                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-2">Debate Topic</div>
                                    <p className="text-xl font-medium text-white italic leading-snug">"{dayData.fridayMeeting.debateTopic}"</p>
                                    </div>
                                    
                                    <div className="flex items-center gap-2 text-sm font-bold text-white bg-indigo-600 w-fit px-6 py-3 rounded-xl hover:bg-indigo-500 transition-colors">
                                        <Sparkles size={16} /> Open Assessment Command Center <ArrowRight size={16} />
                                    </div>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            )}

            {/* Progress Bar */}
            <div className={`p-4 rounded-xl border shadow-sm transition-colors duration-500 ${
                isWinning 
                    ? 'bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest mb-2 px-1">
                    <div className="flex items-center gap-2">
                        <span className={isWinning ? 'text-amber-700 dark:text-amber-400' : 'text-slate-400 dark:text-slate-500'}>
                        {isWinning ? 'Elite Standard Achieved (80% Rule)' : 'Daily Completion'}
                        </span>
                        {isWinning && <Sunset size={14} className="text-amber-500" />}
                    </div>
                    <span className={isWinning ? 'text-amber-700 dark:text-amber-400' : 'text-slate-600 dark:text-slate-400'}>{dailyPercentage}%</span>
                </div>
                
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-[80%] h-full w-0.5 bg-slate-300 dark:bg-slate-600 z-10" title="The 80% Goal"></div>
                    
                    <div 
                        className={`h-full transition-all duration-700 ease-out ${
                            isWinning ? 'bg-gradient-to-r from-amber-400 to-amber-600' : 'bg-indigo-500'
                        }`} 
                        style={{ width: `${dailyPercentage}%` }}
                    ></div>
                </div>
                {isWinning && (
                    <p className="text-[10px] text-amber-600 dark:text-amber-500 mt-2 font-medium text-center">
                        Burnout Prevention Active: You have done enough to win today. Rest is productive.
                    </p>
                )}
            </div>
        </>
      )}

      {/* 2. ALTERNATIVE MODES (Absent/Sick/Life Learning) */}
      {!isAcademicDay && (
          <div className="flex flex-col gap-6 h-full">
              {/* Status Header */}
              <div className={`border rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 ${
                  todayStatus === 'Life Learning'
                    ? 'bg-sky-50 dark:bg-sky-950/30 border-sky-100 dark:border-sky-900'
                    : todayStatus === 'Absent' || todayStatus === 'Sick'
                    ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900'
                    : 'bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900'
              }`}>
                  <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          todayStatus === 'Life Learning'
                            ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400'
                            : 'bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400'
                      }`}>
                          {todayStatus === 'Sick' ? <Thermometer size={24} /> 
                           : todayStatus === 'Life Learning' ? <Map size={24} /> 
                           : todayStatus === 'Holiday' ? <Plane size={24} /> 
                           : <X size={24} />}
                      </div>
                      <div>
                          <h2 className={`text-lg font-bold ${
                              todayStatus === 'Life Learning' ? 'text-sky-900 dark:text-sky-200' : 'text-rose-800 dark:text-rose-200'
                          }`}>
                              {todayStatus === 'Life Learning' ? 'Real World Protocol' 
                               : todayStatus === 'Absent' ? 'Day Off'
                               : todayStatus}
                          </h2>
                          <p className={`text-sm ${
                              todayStatus === 'Life Learning' ? 'text-sky-700 dark:text-sky-300' : 'text-rose-600 dark:text-rose-300'
                          }`}>
                              {todayStatus === 'Life Learning' ? 'Valid academic day. Learning happens everywhere.' : 'No rigorous academics required today.'}
                          </p>
                      </div>
                  </div>
              </div>

              {/* LIFE LEARNING LOG */}
              {todayStatus === 'Life Learning' && (
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center">
                      <div className="w-20 h-20 bg-sky-100 dark:bg-sky-900/30 rounded-full flex items-center justify-center text-sky-600 dark:text-sky-400 mb-6">
                          <Globe size={40} />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Log Real World Learning</h3>
                      <p className="text-slate-500 max-w-lg mb-8">
                          Did she calculate currency exchange? Read airport gate signs? Navigate a map? 
                          <strong> That counts.</strong> Enter it below to validate this day in the Ledger.
                      </p>
                      
                      <div className="w-full max-w-xl">
                          <textarea 
                             className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none h-32"
                             placeholder="e.g. Navigated to Gate B42 by reading signs. Counted coins for a snack."
                          ></textarea>
                          <button className="mt-4 w-full bg-sky-600 text-white font-bold py-3 rounded-xl hover:bg-sky-700 transition-colors shadow-lg active:scale-95">
                              Log & Complete Day
                          </button>
                      </div>
                  </div>
              )}

              {/* SICK DAY RECOVERY */}
              {todayStatus === 'Sick' && (
                  <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <div className="flex items-center gap-3 mb-4">
                              <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg">
                                  <Headphones size={20} />
                              </div>
                              <h3 className="font-bold text-slate-800 dark:text-white">Audio Learning</h3>
                          </div>
                          <p className="text-sm text-slate-500 mb-4">Keep the mind active without eye strain. Listen to a chapter of Story of the World.</p>
                      </div>

                      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <div className="flex items-center gap-3 mb-4">
                              <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
                                  <Tv size={20} />
                              </div>
                              <h3 className="font-bold text-slate-800 dark:text-white">Visual Learning</h3>
                          </div>
                          <p className="text-sm text-slate-500 mb-4">High-quality educational documentary. No cartoons.</p>
                      </div>
                  </div>
              )}
          </div>
      )}

    </div>
  );
};
