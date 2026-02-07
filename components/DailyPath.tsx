
import React, { useState } from 'react';
import { DailyScheduleEntry, LessonPlan, StudentLedger, AttendanceStatus } from '../types';
import { Calculator, BookOpen, PenTool, Globe, CheckCircle2, Play, ArrowRight, Mic, Thermometer, Plane, Stethoscope, Tv, Headphones, Briefcase, Map, Sunset, BatteryCharging } from 'lucide-react';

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

  // ----------------------------------------------------------------------
  // REST DAY VIEW
  // ----------------------------------------------------------------------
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

  // ----------------------------------------------------------------------
  // ALTERNATIVE MODES (Life Learning / Sick / Travel)
  // ----------------------------------------------------------------------
  if (todayStatus !== 'Present') {
      const isLifeLearning = todayStatus === 'Life Learning';
      const isSick = todayStatus === 'Sick';
      
      return (
          <div className="flex flex-col gap-6 h-full">
              {/* Status Header */}
              <div className={`border rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 ${
                  isLifeLearning 
                    ? 'bg-sky-50 dark:bg-sky-950/30 border-sky-100 dark:border-sky-900'
                    : 'bg-rose-50 dark:bg-rose-950/30 border-rose-100 dark:border-rose-900'
              }`}>
                  <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          isLifeLearning 
                            ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400'
                            : 'bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400'
                      }`}>
                          {isSick ? <Thermometer size={24} /> : isLifeLearning ? <Map size={24} /> : <Plane size={24} />}
                      </div>
                      <div>
                          <h2 className={`text-lg font-bold ${
                              isLifeLearning ? 'text-sky-900 dark:text-sky-200' : 'text-rose-800 dark:text-rose-200'
                          }`}>
                              {isLifeLearning ? 'Real World Protocol' : isSick ? 'Medical Exemption' : 'Authorized Absence'}
                          </h2>
                          <p className={`text-sm ${
                              isLifeLearning ? 'text-sky-700 dark:text-sky-300' : 'text-rose-600 dark:text-rose-300'
                          }`}>
                              {isLifeLearning ? 'Valid academic day. Learning happens everywhere.' : 'No rigorous academics required today.'}
                          </p>
                      </div>
                  </div>
                  <button 
                    onClick={() => handleStatusChange('Present')}
                    className="px-4 py-2 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 text-sm font-bold rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                      Resume Lesson Plan
                  </button>
              </div>

              {/* LIFE LEARNING LOG */}
              {isLifeLearning && (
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

              {/* RECOVERY TASKS (SICK) */}
              {isSick && (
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
      );
  }

  // ----------------------------------------------------------------------
  // STANDARD VIEW
  // ----------------------------------------------------------------------

  // Calculate Progress with "80% Rule" Logic
  const calculateDailyProgress = () => {
    if (!dayData || dayData.isRestDay) return 0;
    
    const subjects = ['maths', 'literacy', 'handwriting', 'rotation', 'portfolio'] as const;
    let total = 0;
    let completed = 0;

    subjects.forEach(sub => {
      const plan = dayData[sub];
      if (plan) {
        total += plan.script.length;
        const key = `${dayData.date}-${sub}`;
        completed += (ledger.progressData[key] || []).length;
      }
    });

    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const dailyPercentage = calculateDailyProgress();
  // The "80% Win" Logic
  const isWinning = dailyPercentage >= 80;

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

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Block plan={dayData.maths} type="maths" icon={Calculator} time="20m" />
        <Block plan={dayData.literacy} type="literacy" icon={BookOpen} time="20m" />
        <Block plan={dayData.handwriting} type="handwriting" icon={PenTool} time="10m" />
        <Block plan={dayData.rotation} type="rotation" icon={Globe} time="15m" />
      </div>

      {/* Friday Board Meeting Card */}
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
                            
                            {/* Board Meeting Checks Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 w-full max-w-2xl">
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

      {/* Progress Bar with 80% Logic */}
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
             {/* The 80% Marker */}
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

    </div>
  );
};
