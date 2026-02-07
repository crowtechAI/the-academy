
import React, { useRef } from 'react';
import { StudentLedger } from '../types';
import { User, GraduationCap, Save, Download, Upload, FileJson, Users } from 'lucide-react';

interface SettingsProps {
  ledger: StudentLedger;
  onUpdate: (ledger: StudentLedger) => void;
}

export const SettingsView: React.FC<SettingsProps> = ({ ledger, onUpdate }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleChange = (key: keyof StudentLedger, value: string) => {
    onUpdate({
        ...ledger,
        [key]: value
    });
  };

  const handleFacultyChange = (role: 'stem' | 'humanities', name: string) => {
    onUpdate({
        ...ledger,
        faculty: {
            ...ledger.faculty,
            [role]: name
        }
    });
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(ledger, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `Academy_Master_Ledger_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string);
          // Basic validation to ensure it's a valid ledger
          if (imported.studentName && imported.phase) {
             onUpdate({ ...ledger, ...imported });
             alert("Master Ledger restored successfully from file.");
          } else {
             alert("Invalid ledger file. Please select a valid Academy_Ledger.json file.");
          }
        } catch (err) {
          alert("Error parsing file. Please check the format.");
        }
      };
      reader.readAsText(file);
    }
    // Reset
    if (event.target) event.target.value = '';
  };

  return (
    <div className="space-y-6 pb-20 pt-4">
        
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

        {/* FACULTY ASSIGNMENT SECTION (NEW) */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <Users size={20} className="text-amber-500" /> The Faculty
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Assign a specific parent to each domain. This prevents confusion and establishes consistent "Head of Department" standards for the child.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Head of STEM</label>
                    <p className="text-[10px] text-slate-400 mb-2">Responsible for: Maths, Science, Logic, Building.</p>
                    <input 
                        type="text" 
                        value={ledger.faculty?.stem || "Dad"}
                        onChange={(e) => handleFacultyChange('stem', e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Head of Humanities</label>
                    <p className="text-[10px] text-slate-400 mb-2">Responsible for: Literacy, Handwriting, Spanish, Art.</p>
                    <input 
                        type="text" 
                        value={ledger.faculty?.humanities || "Mum"}
                        onChange={(e) => handleFacultyChange('humanities', e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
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

        {/* Data Management Section */}
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
             <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <FileJson size={20} className="text-slate-500" /> Data Management
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button 
                   onClick={handleExport}
                   className="flex items-center justify-center gap-2 py-4 px-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
                >
                    <Download size={20} className="text-indigo-600 dark:text-indigo-400" />
                    <div className="text-left">
                        <div className="font-bold text-slate-800 dark:text-white text-sm">Download Master Ledger</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">Save JSON to permanent storage</div>
                    </div>
                </button>

                <button 
                   onClick={handleImportClick}
                   className="flex items-center justify-center gap-2 py-4 px-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
                >
                    <Upload size={20} className="text-emerald-600 dark:text-emerald-400" />
                    <div className="text-left">
                        <div className="font-bold text-slate-800 dark:text-white text-sm">Restore from Backup</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400">Overwrite current data with file</div>
                    </div>
                </button>
                {/* Hidden Input for Import */}
                <input 
                   type="file" 
                   ref={fileInputRef} 
                   className="hidden" 
                   accept=".json" 
                   onChange={handleImport}
                />
            </div>

            <div className="mt-6 flex flex-col items-center justify-center text-center p-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs mb-1">
                     <Save size={14} /> Auto-Save Enabled
                </div>
                <p className="text-[10px] text-slate-400">
                    Your progress is automatically saved to browser storage. <br/>Use the "Download" button above for permanent monthly backups.
                </p>
            </div>
        </div>

    </div>
  );
};
