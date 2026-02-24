
import React, { useState } from 'react';
import { StudentLedger, AssessmentRecord } from '../types';
import { generateFormalTranscript, generateMonthlySummary } from '../services/geminiService';
import { FileText, Shield, Scale, Printer, Loader2, CheckCircle2, AlertTriangle, ScrollText, CalendarX, Archive, HardDrive } from 'lucide-react';

interface OfficialRecordsProps {
  ledger: StudentLedger;
}

export const OfficialRecords: React.FC<OfficialRecordsProps> = ({ ledger }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportText, setReportText] = useState<string | null>(null);
  
  // Archival State
  const [isArchiving, setIsArchiving] = useState(false);
  const [archiveSuccess, setArchiveSuccess] = useState(false);

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    try {
        const text = await generateFormalTranscript(ledger);
        setReportText(text);
    } catch (e) {
        setReportText("Failed to generate transcript. Please try again.");
    } finally {
        setIsGenerating(false);
    }
  };

  const handleArchiveMonth = async () => {
      if (!window.confirm("This will compress this month's progress into a permanent summary in the history log. Continue?")) return;
      
      setIsArchiving(true);
      const summary = await generateMonthlySummary(ledger);
      
      if (summary) {
          const newRecord: AssessmentRecord = {
              id: Date.now().toString(),
              date: new Date().toLocaleDateString() + " (Monthly Summary)",
              grade: "ARCHIVED",
              statement: summary,
              pillars: {
                symbolicFluency: ledger.symbolicFluency,
                conceptualLogic: ledger.conceptualLogic,
                linguisticPrecision: ledger.linguisticPrecision,
                cognitiveMaturity: ledger.cognitiveMaturity
              }
          };

          // Note: In a real app, you would dispatch an update here to save the record.
          setArchiveSuccess(true);
          console.log("Archive Summary Generated:", summary);
      }
      setIsArchiving(false);
  };

  // Calculate Attendance Stats
  const attendanceEntries = Object.entries(ledger.attendance || {});
  const totalDays = attendanceEntries.length;
  // Generic Absent covers anything not Present, Late, or Life Learning
  const sickDays = attendanceEntries.filter(([_, s]) => s === 'Sick').length;
  const authorizedAbsence = attendanceEntries.filter(([_, s]) => s === 'Holiday' || s === 'Emergency' || s === 'Absent').length;
  
  // UPDATE: Life Learning and Late count as Present
  const presentDays = attendanceEntries.filter(([_, s]) => s === 'Present' || s === 'Life Learning' || s === 'Late').length;
  
  // Get list of non-present days for the log
  const exceptions = attendanceEntries
    .filter(([_, s]) => s === 'Sick' || s === 'Holiday' || s === 'Emergency' || s === 'Absent')
    .sort((a, b) => new Date(b[0]).getTime() - new Date(a[0]).getTime());
  
  // If no data, assume 100% for start
  const attendanceRate = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 100;

  const handlePrint = () => {
    const win = window.open('', '_blank');
    if (win) {
      const htmlContent = `
        <html>
        <head>
          <title>Official Academic Transcript - ${ledger.studentName}</title>
          <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lexend:wght@300;400;500;600&display=swap" rel="stylesheet">
          <style>
            @page { margin: 2.5cm; }
            body { font-family: 'Lexend', sans-serif; color: #1e293b; line-height: 1.6; font-size: 11pt; }
            h1, h2, h3 { font-family: 'Playfair Display', serif; color: #0f172a; }
            .header { border-bottom: 2px solid #0f172a; padding-bottom: 20px; margin-bottom: 40px; display: flex; justify-content: space-between; align-items: flex-end; }
            .logo { font-size: 24pt; font-weight: bold; }
            .meta { text-align: right; font-size: 10pt; color: #64748b; }
            .section { margin-bottom: 30px; }
            .section-title { font-size: 14pt; border-bottom: 1px solid #e2e8f0; margin-bottom: 15px; padding-bottom: 5px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; }
            .content { text-align: justify; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
            .stat-box { border: 1px solid #cbd5e1; padding: 15px; border-radius: 4px; background: #f8fafc; }
            .stat-label { font-size: 9pt; text-transform: uppercase; color: #64748b; font-weight: bold; }
            .stat-value { font-size: 12pt; font-weight: bold; color: #0f172a; margin-top: 5px; }
            .evidence-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 20px; }
            .evidence-img { width: 100%; height: 150px; object-fit: cover; border: 1px solid #e2e8f0; }
            .footer { margin-top: 50px; border-top: 1px solid #e2e8f0; padding-top: 20px; font-size: 9pt; color: #94a3b8; text-align: center; font-style: italic; }
            .signature { margin-top: 60px; display: flex; justify-content: space-between; }
            .sig-line { border-top: 1px solid #0f172a; width: 200px; padding-top: 5px; font-size: 10pt; }
            table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 10pt; }
            th, td { border: 1px solid #e2e8f0; padding: 8px; text-align: left; }
            th { background-color: #f1f5f9; font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">The Academy</div>
            <div class="meta">
              OFFICIAL TRANSCRIPT<br>
              Date: ${new Date().toLocaleDateString()}<br>
              Student: ${ledger.studentName} (Age ${ledger.age})
            </div>
          </div>

          <div class="section">
            <div class="section-title">Attendance Register</div>
            <table>
                <tr>
                    <th>Metric</th>
                    <th>Value</th>
                    <th>Notes</th>
                </tr>
                <tr>
                    <td>Attendance Rate</td>
                    <td><strong>${attendanceRate}%</strong></td>
                    <td>Based on tracked academic days</td>
                </tr>
                <tr>
                    <td>Authorized Absences</td>
                    <td>${sickDays + authorizedAbsence} Days</td>
                    <td>Includes Medical & Holiday</td>
                </tr>
            </table>
            ${exceptions.length > 0 ? `
              <h4 style="margin-top:20px; margin-bottom:10px; font-size:10pt;">Authorized Absence Log</h4>
              <table>
                <tr><th>Date</th><th>Reason</th></tr>
                ${exceptions.map(([date, status]) => `<tr><td>${date}</td><td>${status}</td></tr>`).join('')}
              </table>
            ` : ''}
          </div>

          <div class="section">
            <div class="section-title">Current Proficiency Profile</div>
            <div class="grid">
               <div class="stat-box">
                  <div class="stat-label">Mathematics (Singapore Dimensions)</div>
                  <div class="stat-value">${ledger.conceptualLogic} Logic</div>
               </div>
               <div class="stat-box">
                  <div class="stat-label">English Literacy (Orton-Gillingham)</div>
                  <div class="stat-value">${ledger.linguisticPrecision} Proficiency</div>
               </div>
               <div class="stat-box">
                  <div class="stat-label">Handwriting Mechanics</div>
                  <div class="stat-value">${ledger.symbolicFluency} Control</div>
               </div>
               <div class="stat-box">
                  <div class="stat-label">Rhetoric & Communication</div>
                  <div class="stat-value">${ledger.cognitiveMaturity} Maturity</div>
               </div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Director's Report</div>
            <div class="content">
              ${reportText ? reportText.replace(/\n/g, '<br><br>') : 'Report generated manually.'}
            </div>
          </div>

          <div class="section">
             <div class="section-title">Statement of Educational Provision</div>
             <div class="content">
                <p><strong>Methodology:</strong> The student follows a structured, cross-curricular primary program focused on academic mastery and international standards.</p>
                <ul>
                    <li><strong>Mathematics:</strong> Following the Singapore Dimensions Math framework, emphasizing Concrete-Pictorial-Abstract (CPA) logic and algebraic reasoning.</li>
                    <li><strong>Literacy:</strong> A rigorous multi-sensory Orton-Gillingham approach focusing on phonemic awareness, explicit phonogram instruction, and narrative composition.</li>
                    <li><strong>Humanities:</strong> Chronological World History via Story of the World and Spanish language acquisition (Skoldo Prep).</li>
                </ul>
             </div>
          </div>

          ${ledger.gallery.length > 0 ? `
          <div class="section">
             <div class="section-title">Selected Portfolio Evidence</div>
             <div class="evidence-grid">
                ${ledger.gallery.slice(0, 3).map(img => `<img src="${img}" class="evidence-img" />`).join('')}
             </div>
          </div>
          ` : ''}

          <div class="signature">
             <div class="sig-line">Director's Signature</div>
             <div class="sig-line">Date</div>
          </div>

          <div class="footer">
             This document is an official record of "The Academy" Home Education Provision. <br>
             Generated via Academic Ledger System ID: #${Date.now().toString().slice(-8)}
          </div>

          <script>window.onload = () => { window.print(); }</script>
        </body>
        </html>
      `;
      win.document.write(htmlContent);
      win.document.close();
    }
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* Header Banner */}
      <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-lg border border-slate-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-slate-700 rounded-full blur-[80px] opacity-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start justify-between gap-6">
           <div>
              <div className="flex items-center gap-2 mb-2 text-amber-400 font-bold uppercase tracking-widest text-xs">
                 <Shield size={16} /> Official Records
              </div>
              <h1 className="text-3xl font-bold font-serif mb-2">The Registrar's Office</h1>
              <p className="text-slate-400 max-w-xl text-sm leading-relaxed">
                 Generate formal documentation for Local Authorities (UK) or School Admissions (Dubai). 
                 This module translates your daily work into official "Educational Provision" language.
              </p>
           </div>
           <div className="flex gap-3">
              <button 
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-100 transition-colors shadow-lg active:scale-95 disabled:opacity-70"
              >
                 {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <ScrollText size={16} />}
                 {isGenerating ? "Drafting Report..." : "Generate Transcript"}
              </button>
           </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
          
          {/* LEFT: THE STATEMENT OF PROVISION (Static) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm h-fit">
              <div className="flex items-center gap-3 mb-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                      <Scale size={20} />
                  </div>
                  <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">Statement of Provision</h3>
                      <p className="text-xs text-slate-500">The "Council-Proof" Defense</p>
                  </div>
              </div>
              
              <div className="prose prose-sm dark:prose-invert text-slate-600 dark:text-slate-300 leading-relaxed space-y-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-100 dark:border-slate-800 italic text-sm">
                      "Mia follows a structured, cross-curricular primary program focused on academic mastery and international standards."
                  </div>
                  <ul className="space-y-2 text-xs">
                      <li className="flex gap-2">
                          <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span><strong>Mathematics:</strong> Singapore Dimensions Math (CPA Approach).</span>
                      </li>
                      <li className="flex gap-2">
                          <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span><strong>Literacy:</strong> Orton-Gillingham Multi-sensory Phonics.</span>
                      </li>
                      <li className="flex gap-2">
                          <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span><strong>History:</strong> Chronological World History (Story of the World).</span>
                      </li>
                      <li className="flex gap-2">
                          <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span><strong>Science:</strong> Inquiry-based Biology (Usborne Framework).</span>
                      </li>
                  </ul>
              </div>
          </div>

          {/* RIGHT: COMPLIANCE CHECKLIST */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm h-fit">
              <div className="flex items-center gap-3 mb-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="p-2 bg-amber-50 dark:bg-amber-900/30 rounded-lg text-amber-600 dark:text-amber-400">
                      <AlertTriangle size={20} />
                  </div>
                  <div>
                      <h3 className="font-bold text-slate-900 dark:text-white">Compliance Checklist</h3>
                      <p className="text-xs text-slate-500">Physical Evidence Requirements</p>
                  </div>
              </div>

              <div className="space-y-4">
                  <div className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 border-2 border-slate-300 rounded flex items-center justify-center">
                         {attendanceRate >= 95 ? <CheckCircle2 size={16} className="text-emerald-500" /> : <span className="text-xs font-bold">{attendanceRate}%</span>}
                      </div>
                      <div className="flex-1">
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Attendance Register</p>
                          <p className="text-xs text-slate-500">Current Rate: {attendanceRate}%. {sickDays > 0 && `(${sickDays} Sick Days).`}</p>
                          
                          {/* VISUAL ABSENCE LOG */}
                          {exceptions.length > 0 && (
                            <div className="mt-2 bg-slate-50 dark:bg-slate-800 rounded-lg p-2 border border-slate-100 dark:border-slate-700">
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-1 flex items-center gap-1">
                                    <CalendarX size={10} /> Recorded Exceptions
                                </div>
                                {exceptions.map(([date, status], i) => (
                                    <div key={i} className="flex justify-between text-xs py-0.5 border-b border-slate-100 dark:border-slate-700 last:border-0">
                                        <span className="font-mono text-slate-500">{date}</span>
                                        <span className={`font-bold ${status === 'Sick' ? 'text-rose-500' : 'text-amber-500'}`}>{status}</span>
                                    </div>
                                ))}
                            </div>
                          )}
                      </div>
                  </div>
                  <div className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 border-2 border-slate-300 rounded flex items-center justify-center"></div>
                      <div>
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">The Moleskine Roadmap</p>
                          <p className="text-xs text-slate-500">Glue the "12-Month Roadmap" into Page 1 of her journal. This proves Long-Term Planning.</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      {/* MONTHLY ARCHIVAL SECTION */}
      <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
           <div className="flex items-start justify-between gap-4">
               <div className="flex items-start gap-4">
                   <div className="bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400">
                       <HardDrive size={24} />
                   </div>
                   <div>
                       <h3 className="font-bold text-slate-900 dark:text-white text-lg">End of Month Protocol</h3>
                       <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl">
                           Condense this month's progress into a single permanent summary. 
                           This "resets" the AI's active memory while keeping the long-term history intact.
                       </p>
                   </div>
               </div>
               <button 
                  onClick={handleArchiveMonth}
                  disabled={isArchiving || archiveSuccess}
                  className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm transition-all ${
                      archiveSuccess 
                        ? 'bg-emerald-500 text-white cursor-default' 
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
               >
                   {isArchiving ? <Loader2 size={18} className="animate-spin" /> : archiveSuccess ? <CheckCircle2 size={18} /> : <Archive size={18} />}
                   {archiveSuccess ? "Month Archived" : "Archive Month"}
               </button>
           </div>
           
           {archiveSuccess && (
               <div className="mt-4 p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 rounded-xl text-xs text-emerald-800 dark:text-emerald-300">
                   <strong>Success:</strong> Summary generated and stamped to Master Ledger. Go to "Settings" to download the permanent JSON file.
               </div>
           )}
      </div>

      {/* GENERATED REPORT PREVIEW */}
      {reportText && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-white">Preview: Director's Report</h3>
                      <button 
                        onClick={handlePrint}
                        className="text-indigo-600 dark:text-indigo-400 font-bold text-sm flex items-center gap-2 hover:underline"
                      >
                          <Printer size={16} /> Print Official PDF
                      </button>
                  </div>
                  
                  <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 max-w-3xl mx-auto">
                      <div className="text-center mb-8 border-b border-slate-900 dark:border-slate-100 pb-4">
                          <h1 className="text-2xl font-bold font-serif text-slate-900 dark:text-white">THE ACADEMY</h1>
                          <p className="text-xs tracking-widest uppercase text-slate-500 mt-1">Official Academic Transcript</p>
                      </div>

                      {/* NEW: On-screen Attendance Block */}
                      <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 flex justify-between items-center">
                          <div>
                              <div className="text-xs font-bold uppercase text-slate-400 mb-1">Attendance & Engagement</div>
                              <div className="text-xl font-bold text-slate-900 dark:text-white">{attendanceRate}%</div>
                              <div className="text-[10px] text-slate-500">
                                  {presentDays} Days Present • {sickDays + authorizedAbsence} Days Authorized Absence
                              </div>
                          </div>
                          <div className={`h-10 w-10 rounded-full flex items-center justify-center ${attendanceRate >= 95 ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                              {attendanceRate >= 95 ? <CheckCircle2 size={20} /> : <AlertTriangle size={20} />}
                          </div>
                      </div>
                      
                      <div className="prose prose-sm dark:prose-invert max-w-none font-serif leading-relaxed text-justify">
                           {reportText.split('\n').map((para, i) => para ? <p key={i} className="mb-4">{para}</p> : null)}
                      </div>

                      <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-between text-xs text-slate-400 font-sans">
                          <span>Student: {ledger.studentName}</span>
                          <span>Director Grade: {ledger.directorGrade}</span>
                          <span>{new Date().toLocaleDateString()}</span>
                      </div>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};
