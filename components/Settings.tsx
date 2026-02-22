
import React, { useRef, useMemo } from 'react';
import { StudentLedger } from '../types';
import { INITIAL_LEDGER } from '../constants';
import { User, GraduationCap, Save, Download, Upload, Users, Calculator, BookOpen, PenTool, Globe, Image as ImageIcon, FlaskConical, Database, HardDrive, FileJson, ShieldCheck } from 'lucide-react';

interface SettingsProps {
  ledger: StudentLedger;
  onUpdate: (ledger: StudentLedger) => void;
}

export const SettingsView: React.FC<SettingsProps> = ({ ledger, onUpdate }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const headStem = ledger.heads?.stem || "Dad";
  const headHumanities = ledger.heads?.humanities || "Mum";

  // Calculate Data Stats for Transparency
  const dataStats = useMemo(() => {
      const dailyLogs = Object.keys(ledger.dailyEvidence || {}).length;
      const reports = ledger.history?.length || 0;
      const photos = ledger.gallery?.length || 0;
      const settingsConfigured = ledger.studentName !== "Mia" || ledger.phase !== "Phase 1: Foundations";
      
      // Calculate roughly the size
      const sizeBytes = new Blob([JSON.stringify(ledger)]).size;
      const sizeKB = Math.round(sizeBytes / 1024);
      
      return { dailyLogs, reports, photos, sizeKB, settingsConfigured };
  }, [ledger]);

  const handleChange = (key: keyof StudentLedger, value: string) => {
    onUpdate({
        ...ledger,
        [key]: value
    });
  };

  const handleHeadChange = (head: keyof StudentLedger['heads'], value: string) => {
      onUpdate({
          ...ledger,
          heads: {
              ...ledger.heads,
              [head]: value
          }
      });
  };

  const handleFacultyChange = (subject: keyof StudentLedger['faculty'], name: string) => {
    onUpdate({
        ...ledger,
        faculty: {
            ...ledger.faculty,
            [subject]: name
        }
    });
  };

  // Manual Export - Robust Blob Implementation
  const handleExport = () => {
      // Use Blob to handle large amounts of image data (Daily Evidence & Portfolio)
      // Pretty print (null, 2) for human readability if needed
      const dataStr = JSON.stringify(ledger, null, 2);
      const blob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", url);
      
      // Granular Timestamp for version control
      const date = new Date();
      const timestamp = date.toISOString().replace(/[:.]/g, '-');
      downloadAnchorNode.setAttribute("download", `academy_FULL_backup_${timestamp}.json`);
      
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      document.body.removeChild(downloadAnchorNode);
      URL.revokeObjectURL(url);
  };

  // Manual Import - Merges with Schema
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = (e) => {
          try {
              const content = e.target?.result as string;
              const importedData = JSON.parse(content);
              
              if (importedData.studentName && importedData.phase) {
                  const confirmMsg = `Restore data for ${importedData.studentName}?\n\nIncludes:\n- ${importedData.history?.length || 0} Reports\n- ${Object.keys(importedData.dailyEvidence || {}).length} Daily Analyses\n- ${importedData.gallery?.length || 0} Portfolio Items\n- Academy Settings & Faculty`;
                  
                  if(window.confirm(confirmMsg)) {
                      // Merge with INITIAL_LEDGER to ensure any new schema fields (like dailyEvidence) 
                      // are present even if the backup is older.
                      const mergedLedger: StudentLedger = {
                          ...INITIAL_LEDGER,
                          ...importedData,
                          lastModified: Date.now()
                      };
                      onUpdate(mergedLedger);
                      alert("Full system restore complete. Daily analysis and settings updated.");
                  }
              } else {
                  alert("Invalid file format. Please use an official Academy backup file.");
              }
          } catch (error) {
              alert("Error reading backup file.");
          }
      };
      reader.readAsText(file);
      if (event.target) event.target.value = '';
  };

  return (
    <div className="space-y-6 pb-20 pt-4">
        
        {/* DATA MANAGEMENT (Manual) */}
        <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl border border-slate-800 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px] opacity-10"></div>
             
             <div className="flex items-start justify-between relative z-10 mb-6">
                <div>
                    <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
                        <Database size={20} className="text-emerald-400" /> Data Management
                    </h2>
                    <p className="text-slate-400 text-sm">
                        Create a secure offline snapshot of the entire Academy ledger.
                    </p>
                </div>
                <div className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs font-mono text-emerald-400">System Healthy</span>
                </div>
             </div>

             {/* Live Data Monitor */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 relative z-10">
                 <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                     <div className="text-[10px] uppercase text-slate-500 font-bold mb-1">Reports</div>
                     <div className="text-lg font-bold text-white flex items-center gap-2">
                         <FileJson size={16} className="text-indigo-400" /> {dataStats.reports}
                     </div>
                 </div>
                 <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                     <div className="text-[10px] uppercase text-slate-500 font-bold mb-1">Daily Logs</div>
                     <div className="text-lg font-bold text-white flex items-center gap-2">
                         <HardDrive size={16} className="text-amber-400" /> {dataStats.dailyLogs}
                     </div>
                 </div>
                 <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                     <div className="text-[10px] uppercase text-slate-500 font-bold mb-1">Evidence</div>
                     <div className="text-lg font-bold text-white flex items-center gap-2">
                         <ImageIcon size={16} className="text-purple-400" /> {dataStats.photos}
                     </div>
                 </div>
                 <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                     <div className="text-[10px] uppercase text-slate-500 font-bold mb-1">Settings</div>
                     <div className="text-lg font-bold text-white flex items-center gap-2">
                         <ShieldCheck size={16} className="text-emerald-400" /> {dataStats.settingsConfigured ? "Saved" : "Default"}
                     </div>
                 </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                <button 
                   onClick={handleExport}
                   className="flex items-center justify-between p-4 bg-white text-slate-900 rounded-xl hover:bg-slate-100 transition-colors shadow-lg group active:scale-[0.98]"
                >
                    <div>
                        <div className="font-bold text-sm mb-1 flex items-center gap-2">
                            <Download size={18} /> Download Archive
                        </div>
                        <div className="text-[10px] text-slate-500">JSON • {dataStats.sizeKB} KB</div>
                    </div>
                </button>

                <div className="relative">
                    <input 
                        type="file" 
                        accept=".json"
                        ref={fileInputRef}
                        onChange={handleImport}
                        className="hidden"
                    />
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full flex items-center justify-between p-4 bg-slate-800 text-white border border-slate-700 rounded-xl hover:bg-slate-700 transition-colors shadow-md group active:scale-[0.98]"
                    >
                        <div>
                            <div className="font-bold text-sm mb-1 flex items-center gap-2">
                                <Upload size={18} /> Restore Archive
                            </div>
                            <div className="text-[10px] text-slate-400">Overwrite current ledger</div>
                        </div>
                    </button>
                </div>
             </div>
        </div>

        {/* Profile Section */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <User size={20} className="text-indigo-500" /> Student Profile
            </h2>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Student Name</label>
                    <input 
                        type="text" 
                        value={ledger.studentName}
                        onChange={(e) => handleChange('studentName', e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Age</label>
                    <input 
                        type="text" 
                        value={ledger.age}
                        onChange={(e) => handleChange('age', e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
            </div>
        </div>

        {/* FACULTY DEFINITIONS */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <Users size={20} className="text-amber-500" /> The Board
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Define the Academy's leadership. You will assign them to subjects below.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Head of STEM</label>
                    <input 
                        type="text" 
                        value={headStem}
                        onChange={(e) => handleHeadChange('stem', e.target.value)}
                        className="w-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded-xl px-4 py-3 font-bold text-indigo-900 dark:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="e.g. Dad"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Head of Humanities</label>
                    <input 
                        type="text" 
                        value={headHumanities}
                        onChange={(e) => handleHeadChange('humanities', e.target.value)}
                        className="w-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 rounded-xl px-4 py-3 font-bold text-emerald-900 dark:text-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="e.g. Mum"
                    />
                </div>
            </div>

            <div className="h-px bg-slate-100 dark:bg-slate-800 mb-6"></div>

            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                Subject Allocation
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Select which Head leads which subject to enable batched scheduling.
            </p>
            
            <div className="space-y-4">
                {/* Maths */}
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-lg text-indigo-600 dark:text-indigo-400 shrink-0">
                        <Calculator size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Mathematics</label>
                        <select 
                            value={ledger.faculty?.maths}
                            onChange={(e) => handleFacultyChange('maths', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value={headStem}>{headStem}</option>
                            <option value={headHumanities}>{headHumanities}</option>
                        </select>
                    </div>
                </div>

                {/* Literacy */}
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg text-emerald-600 dark:text-emerald-400 shrink-0">
                        <BookOpen size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Literacy (Phonics)</label>
                        <select 
                            value={ledger.faculty?.literacy}
                            onChange={(e) => handleFacultyChange('literacy', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                            <option value={headStem}>{headStem}</option>
                            <option value={headHumanities}>{headHumanities}</option>
                        </select>
                    </div>
                </div>

                {/* Handwriting */}
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-amber-100 dark:bg-amber-900/30 p-2 rounded-lg text-amber-600 dark:text-amber-400 shrink-0">
                        <PenTool size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Handwriting</label>
                        <select 
                            value={ledger.faculty?.handwriting}
                            onChange={(e) => handleFacultyChange('handwriting', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                        >
                            <option value={headStem}>{headStem}</option>
                            <option value={headHumanities}>{headHumanities}</option>
                        </select>
                    </div>
                </div>

                {/* Science */}
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-cyan-100 dark:bg-cyan-900/30 p-2 rounded-lg text-cyan-600 dark:text-cyan-400 shrink-0">
                        <FlaskConical size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Science</label>
                        <select 
                            value={ledger.faculty?.science}
                            onChange={(e) => handleFacultyChange('science', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        >
                            <option value={headStem}>{headStem}</option>
                            <option value={headHumanities}>{headHumanities}</option>
                        </select>
                    </div>
                </div>

                {/* Spanish */}
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-rose-100 dark:bg-rose-900/30 p-2 rounded-lg text-rose-600 dark:text-rose-400 shrink-0">
                        <Globe size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Spanish (Language)</label>
                        <select 
                            value={ledger.faculty?.spanish}
                            onChange={(e) => handleFacultyChange('spanish', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
                        >
                            <option value={headStem}>{headStem}</option>
                            <option value={headHumanities}>{headHumanities}</option>
                        </select>
                    </div>
                </div>

                {/* Portfolio */}
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-950/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600 dark:text-purple-400 shrink-0">
                        <ImageIcon size={20} />
                    </div>
                    <div className="flex-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Portfolio (Journaling)</label>
                        <select 
                            value={ledger.faculty?.portfolio}
                            onChange={(e) => handleFacultyChange('portfolio', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        >
                            <option value={headStem}>{headStem}</option>
                            <option value={headHumanities}>{headHumanities}</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>

        {/* Academic Config */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <GraduationCap size={20} className="text-emerald-500" /> Academic Config
            </h2>
            
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Current Phase</label>
                <select 
                    value={ledger.phase}
                    onChange={(e) => handleChange('phase', e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
                >
                    <option value="Phase 1: Foundations">Phase 1: Foundations (Months 1-3)</option>
                    <option value="Phase 2: The Bridge">Phase 2: The Bridge (Months 4-6)</option>
                    <option value="Phase 3: Acceleration">Phase 3: Acceleration (Months 7-9)</option>
                    <option value="Phase 4: Dubai Prep">Phase 4: Dubai Prep (Months 10-12)</option>
                </select>
                <p className="text-xs text-slate-400 mt-2">
                    Changing this updates the AI context for the Director.
                </p>
            </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 flex flex-col items-center justify-center text-center p-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs mb-1">
                    <Save size={14} /> Auto-Save Enabled
            </div>
            <p className="text-[10px] text-slate-400">
                Your progress is saved locally. Create a backup to avoid data loss.
            </p>
        </div>

    </div>
  );
};
