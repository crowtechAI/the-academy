
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { ChatMessage, StudentLedger } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface AICoachProps {
  ledger: StudentLedger;
}

export const AICoach: React.FC<AICoachProps> = ({ ledger }) => {
  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { 
      role: 'model', 
      text: `Director online.

**Current Phase:** ${ledger.phase}
**Rubric Status:** ${ledger.symbolicFluency} (Fluency) | ${ledger.conceptualLogic} (Logic)
**Latest Report:** ${ledger.directorGrade.split(' ')[0]}

I am monitoring Mia's daily progress and evidence uploads in real-time. How can I assist with today's programming?` 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Pass the current ledger state to the AI so it knows the child's status
    const reply = await sendMessageToGemini(textToSend, ledger);
    
    setMessages(prev => [...prev, { role: 'model', text: reply }]);
    setLoading(false);
  };

  // Improved Chat Text Formatter (Markdown to HTML)
  const formatChatText = (text: string) => {
    let formatted = text;

    // 1. Headers (###, ##, #)
    formatted = formatted.replace(/^### (.*$)/gm, '<h3 class="text-xs font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400 mt-4 mb-2">$1</h3>');
    formatted = formatted.replace(/^## (.*$)/gm, '<h2 class="text-sm font-bold text-slate-800 dark:text-slate-200 mt-5 mb-2">$1</h2>');
    formatted = formatted.replace(/^# (.*$)/gm, '<h1 class="text-base font-bold text-slate-900 dark:text-white mt-6 mb-3 border-b border-slate-100 dark:border-slate-700 pb-2">$1</h1>');

    // 2. Lists (- or *)
    // Catches lines starting with "- " or "* "
    formatted = formatted.replace(/^\s*[\-\*]\s+(.*$)/gm, '<div class="flex items-start gap-2 mb-2 pl-1"><span class="text-indigo-400 dark:text-indigo-500 font-bold leading-relaxed">•</span><span class="flex-1 leading-relaxed">$1</span></div>');

    // 3. Bold (**text**)
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-white">$1</strong>');

    // 4. Italic (*text*)
    formatted = formatted.replace(/(?<!\*)\*(?!\*)(.*?)(?<!\*)\*(?!\*)/g, '<em class="italic text-slate-600 dark:text-slate-400">$1</em>');

    // 5. Paragraphs/Newlines
    formatted = formatted.replace(/\n/g, '<br />');

    return formatted;
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors duration-300">
      
      {/* Header */}
      <div className="bg-slate-50 dark:bg-slate-950/50 p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-indigo-600 dark:text-indigo-400" />
            <h2 className="font-semibold text-slate-800 dark:text-slate-200">The Director</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
          {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400' : 'bg-slate-800 text-amber-400 shadow-md'}`}>
              {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              <div className="flex flex-col gap-2 max-w-[85%]">
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-md' 
                      : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-tl-none shadow-sm'
                  }`}>
                      {msg.role === 'user' ? (
                          <div className="whitespace-pre-wrap">{msg.text}</div>
                      ) : (
                          <div dangerouslySetInnerHTML={{ __html: formatChatText(msg.text) }} />
                      )}
                  </div>
              </div>
          </div>
          ))}
          {loading && (
          <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
              <Bot size={20} className="text-amber-400 animate-pulse" />
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none text-sm text-slate-400 italic">
              Reviewing the Master Progress Ledger...
              </div>
          </div>
          )}
          <div ref={scrollRef} />
      </div>

      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800/50 p-2 rounded-full border border-slate-200 dark:border-slate-700 focus-within:ring-2 focus-within:ring-indigo-100 dark:focus-within:ring-indigo-900 transition-all">
          <input
              type="text"
              className="flex-1 bg-transparent border-none focus:outline-none px-4 text-sm text-slate-800 dark:text-white placeholder-slate-400"
              placeholder="Report results or ask for guidance..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={loading}
          />
          <button 
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="w-10 h-10 rounded-full bg-slate-900 dark:bg-indigo-600 text-white flex items-center justify-center hover:bg-slate-800 dark:hover:bg-indigo-500 disabled:opacity-50 transition-colors shadow-md"
          >
              <Send size={16} />
          </button>
          </div>
      </div>
    </div>
  );
};
