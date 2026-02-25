
import React, { useState, useMemo, useRef } from 'react';
import { DailyScheduleEntry, LessonPlan, StudentLedger, AttendanceStatus } from '../types';
import { INITIAL_LEDGER } from '../constants';
import { Calculator, BookOpen, PenTool, Globe, CheckCircle2, Play, ArrowRight, Mic, Thermometer, Plane, Stethoscope, Tv, Headphones, Briefcase, Map as MapIcon, Sunset, BatteryCharging, User, Users, Image as ImageIcon, FlaskConical, Coffee, Timer, ChevronLeft, ChevronRight, CalendarDays, List, Layout, Sparkles, Check, X, Circle, Clock, Bookmark, Info, History, Car, Volume2, Loader2, ChevronDown } from 'lucide-react';
import { AssessmentModal } from './AssessmentModal';
import { generateSpeech } from '../services/geminiService';

interface DailyPathProps {
  dayData: DailyScheduleEntry;
  fullSchedule: DailyScheduleEntry[];
  currentDate: string;
  onDateChange: (date: string) => void;
  ledger: StudentLedger;
  onUpdateLedger: (ledger: StudentLedger) => void;
  onSelectLesson: (plan: LessonPlan, type: string) => void;
  onLaunchAssessment?: () => void;
  viewMode: 'daily' | 'weekly'; 
}

const SUBJECT_ICONS: Record<string, any> = {
    maths: Calculator,
    literacy: BookOpen,
    handwriting: PenTool,
    science: FlaskConical,
    history: History,
    spanish: Globe,
    portfolio: ImageIcon
};

// COGNITIVE LOAD RANKING (Lower = Harder/Earlier)
const BRAIN_STRAIN: Record<string, number> = {
    maths: 1,       // Maximum Logic Strain
    literacy: 2,    // Maximum Decoding Strain
    handwriting: 3, // High Physical Strain
    portfolio: 4,   // Medium Synthesis
    spanish: 5,     // Low/Oral
    science: 6,     // Low/Observational
    history: 7      // Passive/Audio
};

// Helper to add minutes to a time string "HH:MM"
const addMinutes = (time: string, minutes: number): string => {
    const [h, m] = time.split(':').map(Number);
    const date = new Date();
    date.setHours(h, m, 0, 0);
    date.setMinutes(date.getMinutes() + minutes);
    return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
};

// Helper to parse duration string "20 min" to number 20
const parseDuration = (dur: string): number => {
    const match = dur.match(/(\d+)/);
    return match ? parseInt(match[1]) : 15;
};

export const DailyPath: React.FC<DailyPathProps> = ({ dayData, fullSchedule, currentDate, onDateChange, ledger, onUpdateLedger, onSelectLesson, onLaunchAssessment, viewMode }) => {
  
  const [showAttendanceMenu, setShowAttendanceMenu] = useState(false);
  const [showAssessmentModal, setShowAssessmentModal] = useState(false);

  // --- AUDIO TTS STATE & REFS ---
  const [audioLoading, setAudioLoading] = useState<string | null>(null);
  const audioCache = useRef<Map<string, AudioBuffer>>(new Map());
  const audioContextRef = useRef<AudioContext | null>(null);

  const getAudioContext = () => {
    if (!audioContextRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContextClass({ sampleRate: 24000 });
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    return audioContextRef.current;
  };

  const pcmToAudioBuffer = (data: Uint8Array, ctx: AudioContext) => {
    const dataInt16 = new Int16Array(data.buffer);
    const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < dataInt16.length; i++) {
      channelData[i] = dataInt16[i] / 32768.0;
    }
    return buffer;
  };

  const playBuffer = (buffer: AudioBuffer, ctx: AudioContext) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  };

  const handleSpeak = async (text: string) => {
    if (audioLoading) return;
    try {
      const ctx = getAudioContext();
      if (audioCache.current.has(text)) {
        playBuffer(audioCache.current.get(text)!, ctx);
        return;
      }
      setAudioLoading(text);
      const audioData = await generateSpeech(text);
      if (audioData) {
        const binaryString = atob(audioData);
        const bytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        const buffer = pcmToAudioBuffer(bytes, ctx);
        audioCache.current.set(text, buffer);
        playBuffer(buffer, ctx);
      }
    } catch (err) {
      console.error("Audio generation failed", err);
    } finally {
      setAudioLoading(null);
    }
  };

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

  // --- DYNAMIC BATCHED SCHEDULING ---
  const scheduleSequence = useMemo(() => {
      if (!dayData || dayData.isRestDay) return [];

      // 1. Gather all potential lessons for today
      // Assign Priority from BRAIN_STRAIN constant to ensure hardest work is first
      const rawLessons = [
          { subject: 'maths', plan: dayData.maths, teacher: ledger.faculty.maths, priority: BRAIN_STRAIN.maths, icon: Calculator },
          { subject: 'literacy', plan: dayData.literacy, teacher: ledger.faculty.literacy, priority: BRAIN_STRAIN.literacy, icon: BookOpen },
          { subject: 'handwriting', plan: dayData.handwriting, teacher: ledger.faculty.handwriting, priority: BRAIN_STRAIN.handwriting, icon: PenTool },
          { subject: 'science', plan: dayData.science, teacher: ledger.faculty.science, priority: BRAIN_STRAIN.science, icon: FlaskConical },
          { subject: 'spanish', plan: dayData.spanish, teacher: ledger.faculty.spanish, priority: BRAIN_STRAIN.spanish, icon: Globe },
          { subject: 'portfolio', plan: dayData.portfolio, teacher: ledger.faculty.portfolio, priority: BRAIN_STRAIN.portfolio, icon: ImageIcon },
      ].filter(l => l.plan !== undefined);

      // 2. Identify Unique Teachers
      const teachers = Array.from(new Set(rawLessons.map(l => l.teacher)));
      
      // 3. Group by Teacher
      const groups: Record<string, any[]> = {};
      teachers.forEach(t => {
          // Sort lessons by "Brain Strain" (Priority 1 = First)
          groups[t] = rawLessons.filter(l => l.teacher === t).sort((a, b) => a.priority - b.priority);
      });

      // 4. Construct Sequence with Batching
      // Strategy: Teacher 1 Block -> Break -> Teacher 2 Block
      let sequence: any[] = [];
      let currentTime = "09:00";

      // Sort parents alphabetically to keep order consistent (e.g. Dad always first, or Mum always first)
      // Or determine order based on who has Maths (Priority 1). The parent with Maths goes first.
      const parentOrder = Object.keys(groups).sort((a, b) => {
          const aHasMaths = groups[a].some(l => l.subject === 'maths');
          const bHasMaths = groups[b].some(l => l.subject === 'maths');
          if (aHasMaths) return -1;
          if (bHasMaths) return 1;
          return a.localeCompare(b);
      });
      
      parentOrder.forEach((teacher, idx) => {
          // Add all lessons for this parent
          groups[teacher].forEach(lesson => {
              const durationMin = parseDuration(lesson.plan!.duration);
              sequence.push({
                  type: 'lesson',
                  time: currentTime,
                  duration: lesson.plan!.duration,
                  subject: lesson.subject,
                  plan: lesson.plan,
                  icon: lesson.icon,
                  teacher: teacher
              });
              currentTime = addMinutes(currentTime, durationMin);
          });

          // Insert Break after the first parent's block (if there is a second parent)
          if (idx < parentOrder.length - 1) {
              sequence.push({ 
                  type: 'break', 
                  time: currentTime, 
                  duration: '20 min', 
                  label: 'Parent Handoff / Break', 
                  icon: Coffee 
              });
              currentTime = addMinutes(currentTime, 20);
          }
      });

      // If only one parent is teaching today, insert a break in the middle
      if (teachers.length === 1 && sequence.length > 2) {
          const midPoint = Math.floor(sequence.length / 2);
          const breakTime = sequence[midPoint].time;
          
          // Shift times for second half
          let shiftTime = addMinutes(breakTime, 20);
          for(let i=midPoint; i<sequence.length; i++) {
              sequence[i].time = shiftTime;
              shiftTime = addMinutes(shiftTime, parseDuration(sequence[i].plan.duration));
          }

          sequence.splice(midPoint, 0, {
              type: 'break',
              time: breakTime,
              duration: '20 min',
              label: 'Movement Break',
              icon: Coffee
          });
      }

      return sequence;
  }, [dayData, ledger.faculty]);

  // --- DYNAMIC BOOKMARK LOGIC ---
  const getNextLesson = (subject: 'maths' | 'literacy') => {
      for (const day of fullSchedule) {
          if (day.isRestDay) continue;
          const plan = day[subject] as LessonPlan | undefined;
          if (!plan) continue;
          const key = `${day.date}-${subject}`;
          const progress = ledger.progressData[key] || [];
          if (progress.length < plan.script.length) {
              return { title: plan.title, objective: plan.objective, day: day.day };
          }
      }
      return null;
  };

  const nextMaths = getNextLesson('maths');
  const nextLiteracy = getNextLesson('literacy');
  
  const mathsBook = ledger.currentCurriculum?.maths?.book || "Dimensions 1A";

  const LessonRow: React.FC<{ item: any }> = ({ item }) => {
    const isComplete = ledger.progressData[`${dayData.date}-${item.subject}`]?.length === item.plan.script.length; 
    
    return (
      <div className="flex gap-4 relative group">
          {/* Time Column */}
          <div className="flex flex-col items-center">
              <div className="text-xs font-mono font-bold text-slate-400 mt-1">{item.time}</div>
              <div className="w-0.5 flex-1 bg-slate-200 dark:bg-slate-800 my-2 group-last:hidden"></div>
          </div>

          {/* Card */}
          <button 
            onClick={() => onSelectLesson(item.plan, item.subject)}
            className={`flex-1 text-left relative flex items-center gap-4 p-4 rounded-xl border mb-4 transition-all ${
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
                {isComplete ? <CheckCircle2 size={20} /> : <item.icon size={20} />}
            </div>
            
            <div className="flex-1">
                <div className="flex justify-between items-center mb-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{item.subject} • {item.teacher}</span>
                    {!isComplete && <Play size={12} className="text-indigo-400" fill="currentColor" />}
                </div>
                <h4 className={`text-sm font-bold text-slate-900 dark:text-white leading-tight ${isComplete ? 'line-through text-slate-500' : ''}`}>
                    {item.plan.title}
                </h4>
                
                {/* PRONUNCIATION BADGES */}
                {item.plan.pronunciation && item.plan.pronunciation.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {item.plan.pronunciation.map((word: string, i: number) => (
                            <div
                                key={i}
                                onClick={(e) => {
                                    e.stopPropagation(); // Prevents clicking the word from opening the lesson
                                    handleSpeak(word);
                                }}
                                className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50 px-2.5 py-1 rounded-md text-[10px] font-bold flex items-center gap-1.5 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition-colors cursor-pointer"
                            >
                                {audioLoading === word ? <Loader2 size={12} className="animate-spin" /> : <Volume2 size={12} />}
                                {word}
                            </div>
                        ))}
                    </div>
                )}
            </div>
          </button>
      </div>
    );
  };

  const BreakRow: React.FC<{ item: any }> = ({ item }) => (
      <div className="flex gap-4 relative">
          <div className="flex flex-col items-center">
              <div className="text-xs font-mono font-bold text-amber-500 mt-1">{item.time}</div>
              <div className="w-0.5 flex-1 bg-slate-200 dark:bg-slate-800 my-2"></div>
          </div>
          <div className="flex-1 p-3 mb-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30 flex items-center gap-3">
              <div className="bg-amber-100 dark:bg-amber-800/50 p-2 rounded-lg text-amber-600 dark:text-amber-400">
                  <item.icon size={16} />
              </div>
              <div>
                  <span className="text-xs font-bold uppercase text-amber-700 dark:text-amber-400 block">{item.label}</span>
                  <span className="text-[10px] text-amber-600/70 dark:text-amber-500">{item.duration} • Re-group & Reset</span>
              </div>
          </div>
      </div>
  );

  const calculateDailyProgress = () => {
    if (!dayData || dayData.isRestDay) return 0;
    const subjects = ['maths', 'literacy', 'handwriting', 'science', 'history', 'spanish', 'portfolio'] as const;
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
  const isAcademicDay = !dayData.isRestDay;

  if (viewMode === 'weekly') {
      return (
          <div className="pb-10 h-full">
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
                                  {!day.isRestDay && (
                                      <div className="bg-white dark:bg-slate-800 p-2 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                                          <ArrowRight size={16} className="text-indigo-500" />
                                      </div>
                                  )}
                              </div>
                              {!day.isRestDay && (
                                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                                      {['maths', 'literacy', 'handwriting', 'science', 'spanish', 'portfolio', 'history'].map(subj => {
                                          const plan = day[subj as keyof DailyScheduleEntry] as LessonPlan | undefined;
                                          if (!plan) return null;
                                          const isComp = ledger.progressData[`${day.date}-${subj}`]?.length === plan.script.length;
                                          return (
                                              <div key={subj} className={`p-2 rounded-lg border flex flex-col justify-between h-full ${isComp ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100' : 'bg-white/60 dark:bg-slate-950/50 border-slate-100 dark:border-slate-800'}`}>
                                                  <div className="text-[9px] font-bold uppercase text-slate-400 mb-1 flex items-center justify-between">
                                                      <span>{subj}</span>
                                                      {isComp && <CheckCircle2 size={10} className="text-emerald-500" />}
                                                  </div>
                                                  <div className={`text-xs font-medium truncate ${isComp ? 'text-emerald-800 dark:text-emerald-200 line-through' : 'text-slate-700 dark:text-slate-300'}`}>
                                                      {plan.title}
                                                  </div>
                                              </div>
                                          );
                                      })}
                                  </div>
                              )}
                          </div>
                      );
                  })}
              </div>
          </div>
      );
  }

  return (
    <div className="flex flex-col gap-8 min-h-full relative pb-12 pt-4">
      <AssessmentModal isOpen={showAssessmentModal} onClose={() => setShowAssessmentModal(false)} ledger={ledger} onUpdateLedger={onUpdateLedger} currentDate={dayData.date} />

      {/* --- DYNAMIC CURRICULUM BOOKMARK --- */}
      <div className="shrink-0 bg-indigo-900 text-white p-5 rounded-3xl shadow-xl relative overflow-hidden border border-indigo-700">
          <div className="absolute top-0 right-0 p-4 opacity-20"><Bookmark size={40} fill="currentColor" /></div>
          <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                  <div className="bg-indigo-500 p-1 rounded">
                      <Bookmark size={14} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">Curriculum Bookmark</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                      <h4 className="text-xs font-bold text-indigo-400 uppercase mb-1">
                          Mathematics ({mathsBook})
                      </h4>
                      {nextMaths ? (
                          <>
                              <p className="text-sm font-bold leading-tight pr-4">{nextMaths.title}</p>
                              <p className="text-[10px] text-indigo-200/70 mt-1 italic pr-2 leading-relaxed">{nextMaths.objective}</p>
                          </>
                      ) : (
                          <div className="flex items-center gap-2 text-emerald-300 bg-emerald-900/30 p-2 rounded-lg w-fit">
                              <CheckCircle2 size={14} /> <span className="text-xs font-bold">Week Complete</span>
                          </div>
                      )}
                  </div>
                  <div className="border-t md:border-t-0 md:border-l border-indigo-800 pt-3 md:pt-0 md:pl-4">
                      <h4 className="text-xs font-bold text-indigo-400 uppercase mb-1">
                          Literacy Focus
                      </h4>
                      {nextLiteracy ? (
                          <>
                              <p className="text-sm font-bold leading-tight pr-4">{nextLiteracy.title}</p>
                              <p className="text-[10px] text-indigo-200/70 mt-1 italic pr-2 leading-relaxed">{nextLiteracy.objective}</p>
                          </>
                      ) : (
                          <div className="flex items-center gap-2 text-emerald-300 bg-emerald-900/30 p-2 rounded-lg w-fit">
                              <CheckCircle2 size={14} /> <span className="text-xs font-bold">Week Complete</span>
                          </div>
                      )}
                  </div>
              </div>
          </div>
      </div>

      {/* Register Toggle */}
      <div className="shrink-0 relative z-20">
          <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative z-20">
              <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2 hidden sm:inline-block">Morning Register</span>
                  <button onClick={() => handleStatusChange('Present')} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${todayStatus === 'Present' ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'}`} title="Present"><Check size={20} /></button>
                  <button onClick={() => handleStatusChange('Late')} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${todayStatus === 'Late' ? 'bg-amber-500 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'}`} title="Late"><Circle size={18} /></button>
                  <button onClick={() => handleStatusChange('Absent')} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${['Absent', 'Sick', 'Holiday'].includes(todayStatus) ? 'bg-rose-500 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'}`} title="Absent/Other"><X size={20} /></button>
              </div>
              
              <button 
                  onClick={() => setShowAttendanceMenu(!showAttendanceMenu)} 
                  className={`flex items-center gap-1 text-[10px] font-bold uppercase px-3 py-2 rounded-lg transition-colors ${showAttendanceMenu ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
              >
                  {['Present', 'Late', 'Absent'].includes(todayStatus) ? 'Options' : todayStatus} 
                  <ChevronDown size={14} className={`transition-transform ${showAttendanceMenu ? 'rotate-180' : ''}`} />
              </button>
          </div>

          {/* Options Dropdown */}
          {showAttendanceMenu && (
              <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowAttendanceMenu(false)}></div>
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-950/50">
                          Other Statuses
                      </div>
                      <div className="py-1">
                          {['Life Learning', 'Sick', 'Holiday', 'Emergency'].map(status => (
                              <button 
                                  key={status} 
                                  onClick={() => handleStatusChange(status as AttendanceStatus)} 
                                  className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors flex items-center justify-between ${todayStatus === status ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                              >
                                  {status}
                                  {todayStatus === status && <Check size={14} />}
                              </button>
                          ))}
                      </div>
                  </div>
              </>
          )}
      </div>

      {isAcademicDay && (
        <div className="pl-2 flex-1">
            {scheduleSequence.map((item, idx) => (
                item.type === 'break' 
                    ? <BreakRow key={idx} item={item} />
                    : <LessonRow key={idx} item={item} />
            ))}
            
            {/* CAR SCHOOL SECTION (HISTORY) */}
            {dayData.history && (
                <div className="mt-8 border-t-2 border-dashed border-slate-200 dark:border-slate-800 pt-6">
                    <div className="flex items-center gap-2 mb-4 text-slate-400 uppercase text-xs font-bold tracking-widest">
                        <Car size={16} /> Audio & Commute
                    </div>
                    <div 
                        onClick={() => onSelectLesson(dayData.history!, 'history')}
                        className="bg-slate-100 dark:bg-slate-800/50 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                    >
                        <div className="bg-indigo-100 dark:bg-indigo-900/50 p-3 rounded-full text-indigo-600 dark:text-indigo-400">
                            <Headphones size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">History: {dayData.history.title}</h4>
                            <p className="text-xs text-slate-500">Passive Listening • No Desk Required</p>
                        </div>
                        <Play size={16} className="ml-auto text-slate-400" />
                    </div>
                </div>
            )}

            {dayData.fridayMeeting && (
                <button onClick={() => setShowAssessmentModal(true)} className="w-full mt-8 bg-slate-900 rounded-3xl p-8 text-white border border-slate-700 text-left">
                    <h3 className="text-3xl font-bold mb-3">Weekly Review</h3>
                    <p className="text-slate-400 mb-6 italic">"{dayData.fridayMeeting.debateTopic}"</p>
                    <div className="flex items-center gap-2 text-sm font-bold bg-indigo-600 w-fit px-6 py-3 rounded-xl"><Sparkles size={16} /> Open Assessment <ArrowRight size={16} /></div>
                </button>
            )}
        </div>
      )}

      {/* Progress Footer */}
      <div className={`shrink-0 p-4 rounded-xl border ${isWinning ? 'bg-amber-50 border-amber-200' : 'bg-white dark:bg-slate-900 border-slate-200'}`}>
          <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
              <span className={isWinning ? 'text-amber-700' : 'text-slate-400'}>{isWinning ? 'Elite Standard (80% Rule)' : 'Progress'}</span>
              <span>{dailyPercentage}%</span>
          </div>
          <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full transition-all duration-700 ${isWinning ? 'bg-amber-500' : 'bg-indigo-500'}`} style={{ width: `${dailyPercentage}%` }}></div>
          </div>
      </div>
    </div>
  );
};
