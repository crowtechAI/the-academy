
import React, { useState } from 'react';
import { DailyScheduleEntry, LessonPlan, StudentLedger, AttendanceStatus } from '../types';
import { Calculator, BookOpen, PenTool, Globe, CheckCircle2, Play, ArrowRight, Mic, Thermometer, Plane, Stethoscope, Tv, Headphones } from 'lucide-react';

interface DailyPathProps {
  dayData: DailyScheduleEntry;
  ledger: StudentLedger;
  onUpdateLedger: (ledger: StudentLedger) => void;
  onSelectLesson: (plan: LessonPlan, type: string) => void;
  onLaunchAssessment?: () => void;
}

export const DailyPath: React.FC<DailyPathProps> = ({ dayData, ledger, onUpdateLedger, onSelectLesson, onLaunchAssessment }) => {
  
  // Get current attendance status (Default to 'Present' if undefined)
  const todayStatus: AttendanceStatus = ledger.attendance[dayData.date] || 'Present';
  const [showAttendanceMenu, setShowAttendanceMenu] = useState(false);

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

  const Block = ({ plan, type, icon: Icon, time }: { plan?: LessonPlan, type: string, icon: any, time: string }) => {
    if (!plan) return null;

    const isComplete = ledger.progressData[`${dayData.date}-${type}`]?.length === plan.script.length; // Simple completion check
    const isNext = !isComplete && (type === 'maths' || ledger.progressData[`${dayData.date}-maths`]); // Naive linear logic for visual pop

    return (
      <button 
        onClick={() => onSelectLesson(plan, type)}
        className={`w-full text-left relative group transition-all duration-300 h-full flex flex-col ${
          isComplete ? 'opacity-70 grayscale' : 'opacity-100'
        }`}
      >
        {/* Connector Line - Hidden on Grid View */}
        <div className="absolute left-6 top-12 bottom-[-24px] w-0.5 bg-slate-200 dark:bg-slate-800 z-0 group-last:hidden md:hidden"></div>

        <div className="flex md:flex-col items-center md:items-start gap-5 relative z-10 py-4 md:py-0 md:h-full">
          
          {/* Status Icon */}
          <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border-4 transition-colors md:mb-4 ${
            isComplete 
              ? 'bg-emerald-500 border-emerald-100 text-white' 
              : isNext 
                ? 'bg-white dark:bg-slate-900 border-indigo-600 text-indigo-600 shadow-lg shadow-indigo-200 dark:shadow-none' 
                : 'bg-slate-100 dark:bg-slate-800 border-slate-50 dark:border-slate-900 text-slate-400'
          }`}>
            {isComplete ? <CheckCircle2 size={24} /> : isNext ? <Play size={20} fill="currentColor" /> : <Icon size={20} />}
          </div>

          {/* Card Content */}
          <div className={`flex-1 p-5 rounded-2xl border transition-all w-full md:h-full flex flex-col ${
             isNext 
               ? 'bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-800 shadow-md transform md:scale-100 md:ring-2 md:ring-indigo-100 dark:md:ring-indigo-900' 
               : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800'
          }`}>
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-bold uppercase tracking-widest ${
                isNext ? 'text-indigo-600' : 'text-slate-400'
              }`}>{type} • {time}</span>
              {isComplete && <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">DONE</span>}
            </div>
            <h3 className={`text-lg font-bold leading-tight text-slate-900 dark:text-slate-100 mb-2 ${isComplete ? 'line-through text-slate-400' : ''}`}>
              {plan.title}
            </h3>
            <p className="text-sm text-slate-500 line-clamp-2 mt-auto">{plan.objective}</p>
          </div>

        </div>
      </button>
    );
  };

  if (dayData.isRestDay) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-20 h-full">
        <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
          <Globe size={40} className="text-slate-400 dark:text-slate-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300">Rest Day</h2>
        <p>No lessons scheduled. Go explore.</p>
      </div>
    );
  }

  // RECOVERY MODE (Alternative View for SICK/ABSENT days)
  if (todayStatus !== 'Present') {
      return (
          <div className="flex flex-col gap-6 h-full">
              {/* Status Header */}
              <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 rounded-full flex items-center justify-center">
                          {todayStatus === 'Sick' ? <Thermometer size={24} /> : <Plane size={24} />}
                      </div>
                      <div>
                          <h2 className="text-lg font-bold text-rose-800 dark:text-rose-200">
                              {todayStatus === 'Sick' ? 'Medical Exemption Active' : 'Authorized Absence'}
                          </h2>
                          <p className="text-sm text-rose-600 dark:text-rose-300">
                              Official records marked as "{todayStatus}". No rigorous academics required today.
                          </p>
                      </div>
                  </div>
                  <button 
                    onClick={() => handleStatusChange('Present')}
                    className="px-4 py-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 text-sm font-bold rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                      Resume Normal Schedule
                  </button>
              </div>

              {/* Recovery Tasks */}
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
                          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center text-sm font-bold text-slate-600 dark:text-slate-400">
                              Recommended: SOTW Vol 1
                          </div>
                      </div>

                      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <div className="flex items-center gap-3 mb-4">
                              <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
                                  <Tv size={20} />
                              </div>
                              <h3 className="font-bold text-slate-800 dark:text-white">Visual Learning</h3>
                          </div>
                          <p className="text-sm text-slate-500 mb-4">High-quality educational documentary. No cartoons.</p>
                          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center text-sm font-bold text-slate-600 dark:text-slate-400">
                              Recommended: Blue Planet II
                          </div>
                      </div>
                  </div>
              )}
          </div>
      );
  }

  return (
    <div className="flex flex-col gap-8 h-full relative">
      
      {/* Attendance Toggle (Subtle) */}
      <div className="flex justify-end">
          <div className="relative">
              <button 
                 onClick={() => setShowAttendanceMenu(!showAttendanceMenu)}
                 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-slate-600 flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full"
              >
                 Status: <span className="text-emerald-500">Present</span> <CheckCircle2 size={12} />
              </button>

              {showAttendanceMenu && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 z-30 p-2 animate-in fade-in zoom-in-95 duration-200">
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 mb-1">Mark Absence</div>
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

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Block plan={dayData.maths} type="maths" icon={Calculator} time="20m" />
        <Block plan={dayData.literacy} type="literacy" icon={BookOpen} time="20m" />
        <Block plan={dayData.handwriting} type="handwriting" icon={PenTool} time="10m" />
        <Block plan={dayData.rotation} type="rotation" icon={Globe} time="15m" />
      </div>

      {/* Friday Board Meeting Card (Assessment Link) - Spans Full Width on Desktop */}
      {dayData.fridayMeeting && (
        <div className="mt-4">
            <div className="relative group">
                {/* Connector from previous item - mobile only */}
                <div className="absolute left-6 -top-8 h-8 w-0.5 bg-slate-200 dark:bg-slate-800 z-0 md:hidden"></div>
                
                <button 
                    onClick={onLaunchAssessment}
                    className="w-full bg-slate-900 dark:bg-slate-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden text-left border border-slate-700 active:scale-[0.98] transition-all group"
                >
                     <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 rounded-full blur-[100px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
                     
                     <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-4">
                                <Mic size={20} className="text-amber-400" />
                                <h4 className="font-bold text-amber-400 uppercase tracking-wider text-xs">Director's Protocol</h4>
                            </div>
                            <h3 className="text-3xl font-bold mb-3 text-white">The Weekly Assessment</h3>
                            <p className="text-slate-400 text-sm mb-6 max-w-lg">
                                Generate the "One-Page" test script and student sheet based on this week's progress.
                            </p>
                            
                            <div className="flex items-center gap-2 text-sm font-bold text-white bg-indigo-600 w-fit px-6 py-3 rounded-xl hover:bg-indigo-500 transition-colors">
                                Launch Assessment Mode <ArrowRight size={16} />
                            </div>
                        </div>

                        <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10 w-full md:w-80 shrink-0">
                           <div className="text-[10px] font-bold text-slate-400 uppercase mb-2">Debate Topic</div>
                           <p className="text-xl font-medium text-white italic leading-snug">"{dayData.fridayMeeting.debateTopic}"</p>
                        </div>
                     </div>
                </button>
            </div>
        </div>
      )}
    </div>
  );
};
