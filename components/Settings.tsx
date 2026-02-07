
import React from 'react';
import { StudentLedger } from '../types';
import { User, Calendar, GraduationCap, Save } from 'lucide-react';

interface SettingsProps {
  ledger: StudentLedger;
  onUpdate: (ledger: StudentLedger) => void;
}

export const SettingsView: React.FC<SettingsProps> = ({ ledger, onUpdate }) => {
  
  const handleChange = (key: keyof StudentLedger, value: string) => {
    onUpdate({
        ...ledger,
        [key]: value
    });
  };

  return (
    <div className="space-y-6 pb-20 pt-4">
        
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

        <div className="bg-slate-100 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-emerald-500 mb-2 shadow-sm">
                <Save size={24} />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white">Auto-Save Enabled</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                Your progress, ledger, and settings are automatically saved to this device's local storage.
            </p>
        </div>

    </div>
  );
};
