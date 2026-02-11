
import React, { useState } from 'react';
import { Palette, Sparkles, Printer, Image as ImageIcon, FileText, Eraser, Download, Wand2, Brain, Type, AlertCircle } from 'lucide-react';
import { generateLearningResource, generateWorksheetHTML } from '../services/geminiService';

export const CreativeStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('Cartoon');
  const [educationHook, setEducationHook] = useState<'none' | 'maths' | 'phonics'>('none');
  const [generating, setGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [resultHTML, setResultHTML] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const styles = ["Cartoon", "Realistic", "Lego", "Bluey Style", "Disney Style", "Sketch", "Watercolor"];

  const handleGenerate = async (type: 'coloring' | 'worksheet') => {
    if (!prompt.trim()) return;
    setGenerating(true);
    setResultImage(null);
    setResultHTML(null);
    setError(null);

    // Construct the prompt with the "Stealth Learning" hook
    let finalPrompt = `${prompt}`;
    
    if (educationHook === 'maths') {
        finalPrompt += `. Include hidden numbers (1-10) or simple counting elements related to the theme.`;
    } else if (educationHook === 'phonics') {
        finalPrompt += `. Include objects that start with simple letter sounds (A, B, C) and label them if possible.`;
    }

    if (type === 'coloring') {
        // Enforce style
        finalPrompt += `. Style: ${style}. Black and white outline for coloring. High contrast. Clean lines.`;
        const { imageUrl, error } = await generateLearningResource(finalPrompt, 'coloring');
        if (error) setError(error);
        else setResultImage(imageUrl);
    } else {
        // Worksheet
        const subjectContext = educationHook === 'maths' ? 'maths' : educationHook === 'phonics' ? 'literacy' : 'enrichment';
        const { html, error } = await generateWorksheetHTML(finalPrompt, subjectContext);
        if (error) setError(error);
        else setResultHTML(html);
    }

    setGenerating(false);
  };

  // NEW HELPER: Scale HTML for Preview (Shared Logic)
  const getScaledHTML = (html: string) => {
    return html.replace('</head>', `
    <style>
        body { 
            transform: scale(0.65); 
            transform-origin: top center; 
            width: 153%; 
            height: 153%; 
            overflow-x: hidden;
            background-color: #f8fafc;
        }
        .a4-page {
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important;
            margin: 20px auto !important;
        }
    </style>
    </head>`);
  };

  const printResult = () => {
    const win = window.open('', '_blank');
    if (!win) return;

    if (resultImage) {
        win.document.write(`<html><head><title>Print</title></head><body style="margin:0; display:flex; justify-content:center; align-items:center; height:100vh;"><img src="${resultImage}" style="max-width:100%; max-height:100%;" onload="window.print();window.close()" /></body></html>`);
    } else if (resultHTML) {
        win.document.write(resultHTML);
        win.document.write(`<script>window.onload = function() { setTimeout(function(){ window.print(); window.close(); }, 500); }</script>`);
    }
    win.document.close();
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-8 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-[80px] opacity-20 -mr-16 -mt-16"></div>
        <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Palette size={32} className="text-amber-300" /> Mia's Creative Studio
            </h1>
            <p className="text-purple-100 max-w-lg text-sm md:text-base">
                Turn imagination into activity. Create custom coloring pages or fun worksheets based on whatever she loves right now.
            </p>
        </div>
      </div>

      {/* Control Panel */}
      <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              
              {/* 1. The Idea */}
              <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <Sparkles size={14} className="text-amber-500" /> The Spark
                  </label>
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. A unicorn having tea with a dragon on the moon..."
                    className="w-full h-24 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-purple-500 text-slate-900 dark:text-white placeholder-slate-400 resize-none text-sm"
                  />
              </div>

              <div className="grid grid-cols-2 gap-4">
                  {/* 2. The Style */}
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                          <Wand2 size={14} className="text-purple-500" /> Art Style
                      </label>
                      <select 
                        value={style} 
                        onChange={(e) => setStyle(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-purple-500 text-slate-900 dark:text-white text-sm"
                      >
                          {styles.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                  </div>

                  {/* 3. Education Hook */}
                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                          <Brain size={14} className="text-emerald-500" /> Stealth Mode
                      </label>
                      <select 
                        value={educationHook} 
                        onChange={(e) => setEducationHook(e.target.value as any)}
                        className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-purple-500 text-slate-900 dark:text-white text-sm"
                      >
                          <option value="none">Just for Fun</option>
                          <option value="maths">Sneak in Maths</option>
                          <option value="phonics">Sneak in Phonics</option>
                      </select>
                  </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                  <button 
                    onClick={() => handleGenerate('coloring')}
                    disabled={generating || !prompt}
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-900/50 hover:bg-purple-100 dark:hover:bg-purple-900/40 text-purple-700 dark:text-purple-300 transition-all font-bold disabled:opacity-50"
                  >
                      {generating ? <Sparkles className="animate-spin" /> : <ImageIcon size={24} />}
                      <span className="text-sm">Coloring Page</span>
                  </button>
                  <button 
                    onClick={() => handleGenerate('worksheet')}
                    disabled={generating || !prompt}
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 transition-all font-bold disabled:opacity-50"
                  >
                      {generating ? <Sparkles className="animate-spin" /> : <FileText size={24} />}
                      <span className="text-sm">Activity Sheet</span>
                  </button>
              </div>
          </div>

          {/* PREVIEW AREA */}
          <div className="bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-center min-h-[400px] relative overflow-hidden">
              {!resultImage && !resultHTML && !generating && !error && (
                  <div className="text-center text-slate-400 p-8">
                      <Palette size={48} className="mx-auto mb-4 opacity-20" />
                      <p className="text-sm font-medium">Your creation will appear here.</p>
                  </div>
              )}

              {generating && (
                  <div className="text-center text-purple-500">
                      <Sparkles size={48} className="mx-auto mb-4 animate-spin" />
                      <p className="text-sm font-bold animate-pulse">Designing...</p>
                  </div>
              )}

              {error && (
                  <div className="absolute inset-0 flex items-center justify-center p-8 bg-slate-50 dark:bg-slate-900 z-20">
                      <div className="text-center text-rose-500">
                          <AlertCircle size={48} className="mx-auto mb-4" />
                          <p className="font-bold text-lg mb-2">Generation Error</p>
                          <p className="text-sm mb-4">{error}</p>
                          <button 
                            onClick={() => setError(null)} 
                            className="px-4 py-2 bg-slate-200 dark:bg-slate-800 rounded-lg text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
                          >
                            Dismiss
                          </button>
                      </div>
                  </div>
              )}

              {resultImage && (
                  <img src={resultImage} alt="Generated" className="w-full h-full object-contain p-4" />
              )}

              {resultHTML && (
                  <iframe 
                    srcDoc={getScaledHTML(resultHTML)}
                    title="Preview"
                    className="w-full h-full border-none absolute inset-0"
                  />
              )}

              {/* Action Overlay */}
              {(resultImage || resultHTML) && !error && (
                  <div className="absolute bottom-6 flex gap-3 shadow-lg z-10">
                      <button 
                        onClick={printResult}
                        className="bg-slate-900 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-xl"
                      >
                          <Printer size={18} /> Print Now
                      </button>
                      <button 
                        onClick={() => { setResultImage(null); setResultHTML(null); }}
                        className="bg-white text-slate-900 px-4 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-slate-100 transition-colors shadow-xl"
                      >
                          <Eraser size={18} /> Clear
                      </button>
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};
