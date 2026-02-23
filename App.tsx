
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { DailyPath } from './components/DailyPath';
import { FocusMode } from './components/FocusMode';
import { Dashboard } from './components/Dashboard'; // The Full Map
import { AICoach } from './components/AICoach'; // The Assessment Engine
import { SettingsView } from './components/Settings'; // New Settings Component
import { Procurement } from './components/Procurement'; // Logistics
import { OfficialRecords } from './components/OfficialRecords'; // NEW COMPONENT
import { CreativeStudio } from './components/CreativeStudio'; // NEW COMPONENT
import { SystemGuide } from './components/SystemGuide'; // NEW COMPONENT
import { StudentLedger, DailyScheduleEntry, LessonPlan, Tab } from './types';
import { INITIAL_LEDGER } from './constants';
import { getScheduleForWeek } from './scheduleData';
import { Map, Settings, Moon, Sun, Loader2, Home, GraduationCap, Menu, Package, FileText, Palette, ChevronLeft, ChevronRight, Layout, List, HelpCircle } from 'lucide-react';

const App: React.FC = () => {
  // STATE
  const [ledger, setLedger] = useState<StudentLedger>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('academyLedger');
      if (saved) return { ...INITIAL_LEDGER, ...JSON.parse(saved) };
    }
    return INITIAL_LEDGER;
  });

  // NAVIGATION STATE
  const [view, setView] = useState<'home' | 'map' | 'coach' | 'procurement' | 'records' | 'settings' | 'studio' | 'guide'>('home');
  // Lifted ViewMode State for DailyPath
  const [viewMode, setViewMode] = useState<'daily' | 'weekly'>('daily');
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Persist Ledger
  useEffect(() => {
    localStorage.setItem('academyLedger', JSON.stringify(ledger));
  }, [ledger]);

  // Scroll to top on view change
  useEffect(() => {
    if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [view]);

  // SMART LEDGER UPDATER (Attaches Timestamp)
  const updateLedger = (newLedger: StudentLedger) => {
      setLedger({
          ...newLedger,
          lastModified: Date.now()
      });
  };

  // DYNAMIC DATE INITIALIZATION
  // Shifted to Feb 23, 2026 - The Monday following the 2-week Bootcamp conclusion.
  const [currentDate, setCurrentDate] = useState(() => {
     return "2026-02-23";
  });
  
  const [activeLesson, setActiveLesson] = useState<{plan: LessonPlan, type: string} | null>(null);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  
  // DYNAMIC SCHEDULE GENERATION
  // Re-calculates the week whenever currentDate changes to ensure we always have data
  const schedule = useMemo(() => {
      const current = new Date(currentDate);
      const day = current.getDay(); // 0 is Sunday
      // Calculate Monday of the specific week containing currentDate
      const diff = current.getDate() - day + (day === 0 ? -6 : 1); 
      const monday = new Date(current.setDate(diff));
      return getScheduleForWeek(monday.toISOString().split('T')[0]);
  }, [currentDate]);

  // Date Navigation Handlers
  const handleNextDay = () => {
      const next = new Date(currentDate);
      next.setDate(next.getDate() + 1);
      setCurrentDate(next.toISOString().split('T')[0]);
  };

  const handlePrevDay = () => {
      const prev = new Date(currentDate);
      prev.setDate(prev.getDate() - 1);
      setCurrentDate(prev.toISOString().split('T')[0]);
  };

  // DARK MODE TOGGLE
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // GET TODAY'S DATA
  const todayData = schedule.find(d => d.date === currentDate) || schedule[0];

  // Loading / Error Guard
  if (!todayData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-400">
        <Loader2 className="animate-spin mr-2" /> Loading Schedule...
      </div>
    );
  }

  // SIDEBAR NAV ITEM
  const NavItem = ({ id, icon: Icon, label }: { id: typeof view, icon: any, label: string }) => (
    <button 
        onClick={() => setView(id)}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
            view === id 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 dark:shadow-none' 
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
    >
        <Icon size={20} className={view === id ? 'text-white' : 'text-slate-400 group-hover:text-indigo-500'} />
        <span className="font-bold text-sm">{label}</span>
        {id === 'home' && view !== 'home' && (
            <div className="ml-auto w-2 h-2 rounded-full bg-emerald-500"></div>
        )}
    </button>
  );

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 overflow-hidden">
      
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 z-20">
          <div className="mb-8 px-2">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">The Academy</div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Master Planner</h1>
          </div>
          
          <nav className="flex-1 space-y-2">
             <NavItem id="home" icon={Home} label="Daily Path" />
             <NavItem id="map" icon={Map} label="The Roadmap" />
             <NavItem id="coach" icon={GraduationCap} label="The Director" />
             <NavItem id="studio" icon={Palette} label="Creative Studio" />
             <NavItem id="records" icon={FileText} label="Official Records" />
             <NavItem id="procurement" icon={Package} label="Logistics" />
          </nav>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-2">
             <NavItem id="guide" icon={HelpCircle} label="System Manual" />
             <NavItem id="settings" icon={Settings} label="System Config" />
             <button onClick={() => setDarkMode(!darkMode)} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                <span className="font-bold text-sm">{darkMode ? "Light Mode" : "Dark Mode"}</span>
             </button>
          </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col relative overflow-hidden h-full">
        
        {/* HEADER */}
        {!activeLesson && (
            <header className="shrink-0 px-6 py-6 md:px-10 md:py-8 flex flex-col md:flex-row md:justify-between md:items-end gap-4 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-sm z-10 border-b border-slate-100 dark:border-slate-800/50 md:border-none">
                <div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                        {view === 'home' && "Phase 1 • Dimensions 1A"}
                        {view === 'map' && "Academic Trajectory"}
                        {view === 'coach' && "AI Assessment Engine"}
                        {view === 'records' && "Compliance & Transcripts"}
                        {view === 'procurement' && "Supply Chain"}
                        {view === 'settings' && "Configuration"}
                        {view === 'studio' && "Art & Activities"}
                        {view === 'guide' && "Documentation"}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight animate-in fade-in duration-300 key={view}">
                        {view === 'home' && "Daily Schedule"}
                        {view === 'map' && "The Master Roadmap"}
                        {view === 'coach' && "The Director"}
                        {view === 'records' && "Official Records"}
                        {view === 'procurement' && "Procurement & Logistics"}
                        {view === 'settings' && "Device Sync & Settings"}
                        {view === 'studio' && "Mia's Creative Studio"}
                        {view === 'guide' && "System Manual"}
                    </h1>
                </div>

                <div className="flex gap-4 items-center">
                    
                    {/* INLINE DATE NAVIGATOR (Only on Home/Daily Schedule View) */}
                    {view === 'home' && (
                        <div className="flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-500">
                            {/* Date Controls */}
                            <div className="flex items-center bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                                <button onClick={handlePrevDay} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors">
                                    <ChevronLeft size={18} />
                                </button>
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300 w-28 text-center hidden sm:block">
                                    {new Date(currentDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                                </span>
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300 w-20 text-center block sm:hidden">
                                    {new Date(currentDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </span>
                                <button onClick={handleNextDay} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors">
                                    <ChevronRight size={18} />
                                </button>
                            </div>

                            {/* View Toggle */}
                            <div className="flex bg-slate-200 dark:bg-slate-800 p-1 rounded-xl">
                                <button 
                                    onClick={() => setViewMode('daily')}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                        viewMode === 'daily' 
                                            ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-white shadow-sm' 
                                            : 'text-slate-500 dark:text-slate-400'
                                    }`}
                                >
                                    <Layout size={14} /> <span className="hidden sm:inline">Daily</span>
                                </button>
                                <button 
                                    onClick={() => setViewMode('weekly')}
                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                        viewMode === 'weekly' 
                                            ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-white shadow-sm' 
                                            : 'text-slate-500 dark:text-slate-400'
                                    }`}
                                >
                                    <List size={14} /> <span className="hidden sm:inline">Weekly</span>
                                </button>
                            </div>
                        </div>
                    )}
                    
                    {/* Mobile Dark Mode Toggle */}
                    <button onClick={() => setDarkMode(!darkMode)} className="md:hidden p-2 rounded-full bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                         {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                </div>
            </header>
        )}

        {/* VIEW CONTAINER */}
        <div 
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-10 no-scrollbar relative"
        >
            <div className="max-w-7xl mx-auto min-h-full">
                {activeLesson ? (
                <FocusMode 
                    lesson={activeLesson.plan}
                    type={activeLesson.type}
                    date={currentDate}
                    ledger={ledger}
                    onComplete={updateLedger}
                    onExit={() => setActiveLesson(null)}
                />
                ) : (
                <div className="pb-24 md:pb-0 min-h-full">
                    {view === 'home' && (
                    <DailyPath 
                        dayData={todayData} 
                        fullSchedule={schedule}
                        currentDate={currentDate}
                        viewMode={viewMode}
                        onDateChange={setCurrentDate}
                        ledger={ledger}
                        onUpdateLedger={updateLedger}
                        onSelectLesson={(plan, type) => setActiveLesson({ plan, type })}
                    />
                    )}
                    {view === 'map' && (
                        <Dashboard 
                            ledger={ledger} 
                            onNavigate={(tab) => { 
                                if (tab === Tab.WEEKLY) {
                                    setView('home');
                                    setViewMode('weekly'); // Switch to weekly view
                                }
                            }}
                            onSetWeek={(date) => { setCurrentDate(date); setView('home'); }}
                        />
                    )}
                    {view === 'coach' && (
                        <AICoach ledger={ledger} />
                    )}
                    {view === 'records' && (
                        <OfficialRecords ledger={ledger} />
                    )}
                    {view === 'procurement' && (
                        <Procurement ledger={ledger} onUpdateLedger={updateLedger} currentDate={currentDate} />
                    )}
                    {view === 'studio' && (
                        <CreativeStudio />
                    )}
                    {view === 'settings' && (
                        <SettingsView ledger={ledger} onUpdate={(l) => setLedger(l)} />
                    )}
                    {view === 'guide' && (
                        <SystemGuide />
                    )}
                </div>
                )}
            </div>
        </div>
      </main>

      {/* MOBILE MENU OVERLAY (Slide Up) */}
      {mobileMenuOpen && !activeLesson && (
        <div 
            className="md:hidden fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
        >
            <div 
                className="absolute bottom-24 right-4 left-4 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 flex flex-col gap-1 animate-in slide-in-from-bottom-10 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 mb-1">
                    Management
                </div>
                <button 
                    onClick={() => { setView('studio'); setMobileMenuOpen(false); }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${view === 'studio' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <Palette size={20} />
                    <span className="font-bold text-sm">Creative Studio</span>
                </button>
                <button 
                    onClick={() => { setView('records'); setMobileMenuOpen(false); }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${view === 'records' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <FileText size={20} />
                    <span className="font-bold text-sm">Official Records</span>
                </button>
                <button 
                    onClick={() => { setView('procurement'); setMobileMenuOpen(false); }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${view === 'procurement' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <Package size={20} />
                    <span className="font-bold text-sm">Logistics & Supply</span>
                </button>
                <button 
                    onClick={() => { setView('guide'); setMobileMenuOpen(false); }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${view === 'guide' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <HelpCircle size={20} />
                    <span className="font-bold text-sm">System Manual</span>
                </button>
                <button 
                    onClick={() => { setView('settings'); setMobileMenuOpen(false); }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${view === 'settings' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                    <Settings size={20} />
                    <span className="font-bold text-sm">Device Sync & Settings</span>
                </button>
            </div>
        </div>
      )}

      {/* MOBILE FOOTER (HIDDEN ON DESKTOP) */}
      {!activeLesson && (
        <footer className="md:hidden fixed bottom-0 w-full bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 p-2 pb-6 flex justify-around text-slate-400 z-40">
           <button 
             onClick={() => { setView('home'); setMobileMenuOpen(false); }}
             className={`p-2 flex flex-col items-center gap-1 transition-colors rounded-xl ${view === 'home' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'hover:text-slate-600 dark:hover:text-slate-200'}`}
           >
             <Home size={20} />
             <span className="text-[10px] font-bold">Today</span>
           </button>

           <button 
             onClick={() => { setView('map'); setMobileMenuOpen(false); }}
             className={`p-2 flex flex-col items-center gap-1 transition-colors rounded-xl ${view === 'map' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'hover:text-slate-600 dark:hover:text-slate-200'}`}
           >
             <Map size={20} />
             <span className="text-[10px] font-bold">Map</span>
           </button>

           <button 
             onClick={() => { setView('coach'); setMobileMenuOpen(false); }}
             className={`p-2 flex flex-col items-center gap-1 transition-colors rounded-xl ${view === 'coach' ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'hover:text-slate-600 dark:hover:text-slate-200'}`}
           >
             <GraduationCap size={20} />
             <span className="text-[10px] font-bold">Director</span>
           </button>

           <button 
             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
             className={`p-2 flex flex-col items-center gap-1 transition-colors rounded-xl ${mobileMenuOpen || ['records', 'procurement', 'settings', 'studio', 'guide'].includes(view) ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : 'hover:text-slate-600 dark:hover:text-slate-200'}`}
           >
             <Menu size={20} />
             <span className="text-[10px] font-bold">Menu</span>
           </button>
        </footer>
      )}

    </div>
  );
};

export default App;
