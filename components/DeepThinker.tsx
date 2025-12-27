
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';

const DeepThinker: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleDeepReasoning = async () => {
    if (!prompt) return;
    setIsThinking(true);
    try {
      const response = await gemini.optimizePrompt(prompt, 'deep');
      setResult(response || '');
    } catch (error) {
      console.error(error);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-[10px] text-amber-500 font-bold tracking-widest uppercase">Deep Reasoning</div>
          <h2 className="text-2xl font-bold text-white">Complex Reasoning Mode</h2>
        </div>
        <p className="text-gray-500">Utilize the full 32,768 token thinking budget of Gemini 3 Pro for advanced problem solving.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
          <label className="block text-sm font-medium text-gray-400">Complex Query or Prompt Challenge</label>
          <textarea 
            rows={6}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all font-mono text-sm"
            placeholder="Describe a highly complex task or logic gate that requires deep reasoning..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          ></textarea>
          
          <button 
            onClick={handleDeepReasoning}
            disabled={isThinking || !prompt}
            className="w-full py-4 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white rounded-xl font-bold transition-all shadow-xl shadow-amber-600/10 flex items-center justify-center gap-3"
          >
            {isThinking ? (
              <>
                <div className="flex gap-1.5">
                   <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                   <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                   <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
                <span>Allocating 32k Thinking Tokens...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                Execute Deep Reasoning
              </>
            )}
          </button>
        </div>

        {result && (
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-8 space-y-4 animate-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between border-b border-amber-500/10 pb-4">
              <h3 className="text-amber-500 font-bold text-sm tracking-wider uppercase">Optimized Result</h3>
              <button 
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
              </button>
            </div>
            <div className="text-gray-200 text-sm leading-relaxed whitespace-pre-wrap font-mono">
              {result}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeepThinker;
