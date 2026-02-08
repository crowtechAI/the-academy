
import React, { useState, useMemo, useCallback } from 'react';
import { PROCUREMENT_DATA } from '../constants';
import { StudentLedger, ProcurementWave, ProcurementItem } from '../types';
import { getScheduleForWeek } from '../scheduleData';
import { Package, CheckCircle2, Circle, ShoppingBag, Calendar, ArrowRight, Truck, Info, AlertCircle, Lightbulb } from 'lucide-react';

interface ProcurementProps {
  ledger: StudentLedger;
  onUpdateLedger: (ledger: StudentLedger) => void;
  currentDate: string;
}

export const Procurement: React.FC<ProcurementProps> = ({ ledger, onUpdateLedger, currentDate }) => {
  const [activeWaveId, setActiveWaveId] = useState<number>(1);
  const [view, setView] = useState<'weekly' | 'master'>('weekly');

  // Helper: Flatten Master List for Lookups
  const allMasterItems = useMemo(() => {
      return PROCUREMENT_DATA.flatMap(wave => wave.items);
  }, []);

  // Helper: Find usage metadata for a dynamic string item
  // Optimized to catch common variations and map them to master items
  const findItemMetadata = useCallback((name: string) => {
      const search = name.toLowerCase();
      
      return allMasterItems.find(i => {
          const masterName = i.name.toLowerCase();
          
          // 1. Keyword Aliases (High Priority)
          if (search.includes("journal") && i.id === "dotted_journal") return true;
          if (search.includes("moleskine") && i.id === "dotted_journal") return true;
          if (search.includes("ten-frame") && i.id === "ten_frames") return true;
          if (search.includes("counters") && i.id === "counters") return true;
          if (search.includes("pasta") && i.id === "counters") return true;
          if (search.includes("pencil") && i.id === "stabilo_pencils") return true;
          if (search.includes("whiteboard") && i.id === "whiteboard") return true;
          if (search.includes("sand") && i.id === "sand_tray") return true;
          if (search.includes("lined") && i.id === "lined_paper") return true;
          if ((search.includes("white paper") || search === "paper") && i.id === "a4_paper") return true;
          
          // 2. Dimensions Math Mapping
          // If script says "Dimensions 1A", map to Workbook 1A
          if (search.includes("dimensions") && i.id === "dim_1a_wb") return true;

          // 3. Direct Fuzzy Match
          if (masterName.includes(search)) return true;
          if (search.includes(masterName)) return true;

          return false;
      });
  }, [allMasterItems]);

  // 1. Calculate Next Week's Requirements
  const nextWeekRequirements = useMemo(() => {
    const current = new Date(currentDate);
    // Add 7 days to get start of next week
    const nextWeekStart = new Date(current);
    nextWeekStart.setDate(current.getDate() + 7);
    const nextWeekStr = nextWeekStart.toISOString().split('T')[0];
    
    const schedule = getScheduleForWeek(nextWeekStr);
    
    const rawRequirements: string[] = [];
    
    // Always needed basics
    rawRequirements.push("Sharp Pencils");
    rawRequirements.push("Dotted Journal");
    rawRequirements.push("A4 White Paper");
    rawRequirements.push("Lined Paper");
    rawRequirements.push("Whiteboard");

    schedule.forEach(day => {
      if (day.isRestDay) return;
      ['maths', 'literacy', 'handwriting', 'rotation'].forEach(subject => {
        const plan = day[subject as keyof typeof day] as any;
        if (plan && plan.script) {
          // Naive extraction: Look for "Resources:" in script or keywords
          const scriptText = plan.script.join(' ');
          
          if (scriptText.includes("Resources:")) {
             const match = scriptText.match(/Resources:([^.]*)/);
             if (match) {
                 // split by comma and clean up
                 const rawItems = match[1].split(',').map((s:string) => s.trim());
                 rawItems.forEach((i:string) => {
                     // Normalize string to improve deduplication
                     let clean = i;
                     
                     // 1. Remove Page Numbers (e.g. p.11, pp. 9-10, pages 9-10) to keep list clean
                     // Matches: p. 1, pp. 1-2, page 1, pages 1-2
                     clean = clean.replace(/\b(pp?\.?|pages?|pgs?)\s*\d+([–-]\d+)?/gi, '');
                     
                     // 2. Remove Number Ranges if standalone to consolidate (e.g. 1-5, 1–10)
                     // Keep single numbers if they are part of the name (Book 1), but remove ranges
                     clean = clean.replace(/\s\d+[–-]\d+/g, '');

                     // 3. Remove "Textbook" to consolidate with Workbook or generic ref
                     clean = clean.replace(/(Textbook|Workbook)/gi, '');
                     
                     // 4. Clean whitespace and trailing punctuation
                     clean = clean.replace(/[.;]$/, '').trim();

                     if (clean.length > 2) {
                        rawRequirements.push(clean);
                     }
                 });
             }
          }
          
          // Keyword detection for standard items if not explicitly listed
          if (subject === 'maths') {
              if (plan.title.includes("Bond") && !rawRequirements.some(r => r.includes("Pasta"))) rawRequirements.push("Pasta/Counters");
              if (plan.title.includes("Ten-Frame") && !rawRequirements.some(r => r.includes("Ten-frame"))) rawRequirements.push("Ten-frame card");
          }
          if (subject === 'literacy') {
              if (plan.title.includes("Sand") && !rawRequirements.some(r => r.includes("Sand"))) rawRequirements.push("Sand Tray");
              if (plan.title.includes("Dictation") && !rawRequirements.some(r => r.includes("Lined Paper"))) rawRequirements.push("Lined Paper");
          }
        }
      });
    });

    // STRICT FILTER: Only include items that map to a Master List item
    const validItems = Array.from(new Set(rawRequirements))
        .filter(item => findItemMetadata(item) !== undefined)
        .sort();

    return {
        startDate: nextWeekStr,
        items: validItems
    };
  }, [currentDate, findItemMetadata]);

  // Handle Inventory Toggle
  const toggleItem = (itemId: string) => {
    const currentInventory = ledger.inventory || [];
    let newInventory;
    if (currentInventory.includes(itemId)) {
        newInventory = currentInventory.filter(id => id !== itemId);
    } else {
        newInventory = [...currentInventory, itemId];
    }
    onUpdateLedger({
        ...ledger,
        inventory: newInventory
    });
  };

  const calculateWaveProgress = (wave: ProcurementWave) => {
    const total = wave.items.length;
    const acquired = wave.items.filter(i => ledger.inventory?.includes(i.id)).length;
    return Math.round((acquired / total) * 100);
  };

  return (
    <div className="space-y-6 pb-24">
       
       {/* Toggle Header */}
       <div className="flex p-1 bg-slate-200 dark:bg-slate-800 rounded-xl mx-auto max-w-md">
           <button 
             onClick={() => setView('weekly')}
             className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${view === 'weekly' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
           >
             Next Week's Prep
           </button>
           <button 
             onClick={() => setView('master')}
             className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${view === 'master' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}
           >
             Master Logistics
           </button>
       </div>

       {view === 'weekly' && (
           <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full opacity-10 blur-2xl -mr-10 -mt-10"></div>
                   <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
                       <ShoppingBag size={24} className="text-amber-300" />
                       Sunday Night Protocol
                   </h2>
                   <p className="text-indigo-100 text-sm max-w-md">
                       Pack the bag tonight. Start Monday like a professional. 
                       Here is what Mia needs for the week of <strong>{new Date(nextWeekRequirements.startDate).toLocaleDateString(undefined, {month:'short', day:'numeric'})}</strong>.
                   </p>
               </div>

               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                   <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
                       <CheckCircle2 size={16} /> Mission Critical Items
                   </h3>
                   <ul className="space-y-3">
                       {nextWeekRequirements.items.map((item, idx) => {
                           // Try to find the detailed metadata for this string
                           const meta = findItemMetadata(item);
                           // Extra safeguard: if meta is missing, don't render (though we filtered above)
                           if (!meta) return null;
                           
                           return (
                               <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800">
                                   <div className="mt-0.5 min-w-[20px]">
                                       <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600"></div>
                                   </div>
                                   <div className="flex-1">
                                       <span className="text-slate-700 dark:text-slate-300 font-medium text-sm leading-snug block">{item}</span>
                                       {meta?.usage && (
                                           <div className="mt-1.5 flex items-start gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 p-1.5 rounded border border-slate-100 dark:border-slate-800/50 w-fit">
                                              <Lightbulb size={10} className="shrink-0 text-amber-500 mt-0.5" />
                                              <span className="leading-snug"><strong>Why?</strong> {meta.usage}</span>
                                           </div>
                                       )}
                                   </div>
                               </li>
                           );
                       })}
                   </ul>
                   {nextWeekRequirements.items.length === 0 && (
                       <div className="text-center py-8 text-slate-400">
                           <Info size={32} className="mx-auto mb-2 opacity-50" />
                           <p>Standard Kit only. No special materials required.</p>
                       </div>
                   )}
               </div>

               {/* Director's Advice on Weight */}
               <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/50 p-4 rounded-xl flex gap-3">
                   <Info size={20} className="text-amber-600 dark:text-amber-400 shrink-0" />
                   <div>
                       <h4 className="font-bold text-amber-800 dark:text-amber-300 text-xs uppercase mb-1">Director's Note: Weight Management</h4>
                       <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                           "One in, one out." If you finished a workbook last week, photograph the pages and leave the physical book behind. Do not carry dead weight.
                       </p>
                   </div>
               </div>
           </div>
       )}

       {view === 'master' && (
           <div className="space-y-6 animate-in fade-in slide-in-from-right-2 duration-300">
               {PROCUREMENT_DATA.map((wave) => {
                   const progress = calculateWaveProgress(wave);
                   const isComplete = progress === 100;
                   const isActive = wave.id === activeWaveId;

                   return (
                       <div key={wave.id} className={`bg-white dark:bg-slate-900 border rounded-2xl overflow-hidden transition-all ${
                           isActive 
                             ? 'border-indigo-200 dark:border-indigo-800 ring-1 ring-indigo-50 dark:ring-indigo-900 shadow-md' 
                             : 'border-slate-200 dark:border-slate-800 opacity-90'
                       }`}>
                           {/* Wave Header */}
                           <button 
                             onClick={() => setActiveWaveId(wave.id)}
                             className="w-full text-left p-5 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/30"
                           >
                               <div className="flex items-center gap-4">
                                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${
                                       isComplete 
                                         ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400' 
                                         : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                                   }`}>
                                       {isComplete ? <CheckCircle2 size={20} /> : wave.id}
                                   </div>
                                   <div>
                                       <h3 className="font-bold text-slate-900 dark:text-white text-base">{wave.title}</h3>
                                       <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                           <Calendar size={12} />
                                           <span>{wave.timing}</span>
                                       </div>
                                   </div>
                               </div>
                               <div className="text-right">
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                                        isComplete ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-300'
                                    }`}>
                                        {progress}% Ready
                                    </span>
                               </div>
                           </button>

                           {/* Wave Items (Collapsible) */}
                           {isActive && (
                               <div className="p-5 border-t border-slate-100 dark:border-slate-800">
                                   <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic flex items-center gap-2">
                                       <Info size={14} /> {wave.description}
                                   </p>
                                   <div className="space-y-3">
                                       {wave.items.map((item) => {
                                           const isChecked = ledger.inventory?.includes(item.id);
                                           return (
                                               <div 
                                                  key={item.id}
                                                  onClick={() => toggleItem(item.id)}
                                                  className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                                                      isChecked 
                                                        ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50' 
                                                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                                                  }`}
                                               >
                                                   <div className={`mt-0.5 shrink-0 ${isChecked ? 'text-emerald-500' : 'text-slate-300'}`}>
                                                       {isChecked ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                                                   </div>
                                                   <div className="flex-1">
                                                       <div className={`text-sm font-bold ${isChecked ? 'text-emerald-900 dark:text-emerald-100 line-through opacity-70' : 'text-slate-900 dark:text-white'}`}>
                                                           {item.name}
                                                       </div>
                                                       <div className="flex flex-wrap items-center gap-2 mt-1">
                                                           <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                                                               {item.category}
                                                           </span>
                                                           {item.notes && (
                                                               <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                                                                   - {item.notes}
                                                               </span>
                                                           )}
                                                       </div>
                                                       {/* Usage Section in Master View */}
                                                       {item.usage && (
                                                          <div className="mt-2 flex items-start gap-1.5 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/50 p-2 rounded-lg border border-slate-100 dark:border-slate-800">
                                                              <Lightbulb size={12} className="shrink-0 text-amber-500 mt-0.5" />
                                                              <span className="leading-snug">{item.usage}</span>
                                                          </div>
                                                       )}
                                                   </div>
                                               </div>
                                           );
                                       })}
                                   </div>
                               </div>
                           )}
                       </div>
                   );
               })}
           </div>
       )}
    </div>
  );
};
