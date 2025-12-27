
import React, { useState } from 'react';
import { gemini } from '../services/geminiService';

const SearchDiscovery: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<{ text: string; links: any[] } | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!query) return;
    setIsSearching(true);
    try {
      const response = await gemini.searchGrounding(query);
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/30 rounded text-[10px] text-blue-500 font-bold tracking-widest uppercase">Search Grounding</div>
          <h2 className="text-2xl font-bold text-white">Live Intelligence</h2>
        </div>
        <p className="text-gray-500">Query the real-time web using Google Search to ground your prompts in factual reality.</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-2 flex gap-2 shadow-2xl">
        <input 
          type="text"
          className="flex-1 bg-transparent border-none rounded-xl px-4 py-3 focus:outline-none text-white placeholder-gray-600"
          placeholder="What are the current trending AI models in March 2025?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button 
          onClick={handleSearch}
          disabled={isSearching || !query}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
        >
          {isSearching ? 'Grounding...' : 'Search'}
        </button>
      </div>

      {result && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Analysis</h3>
            <div className="text-gray-200 text-sm leading-loose whitespace-pre-wrap">
              {result.text}
            </div>
          </div>

          <div className="space-y-3">
             <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
               <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-2.033 16.01c.564-1.189 1.632-2.104 3.021-2.4l1.378-2.61c-1.353-.339-2.454-1.282-3.031-2.495l-1.368 2.615c1.353.339 2.454 1.282 3.031 2.495l-1.368 2.615zm2.033-11.01c4.411 0 8 3.589 8 8s-3.589 8-8 8-8-3.589-8-8 3.589-8 8-8z"/></svg>
               Source Citations
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
               {result.links.map((link, idx) => (
                 <a 
                   key={idx} 
                   href={link.uri} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 hover:bg-white/10 hover:border-blue-500/30 transition-all flex items-center justify-between group"
                 >
                   <span className="text-sm text-gray-300 group-hover:text-blue-400 truncate max-w-[80%]">{link.title || link.uri}</span>
                   <svg className="w-4 h-4 text-gray-600 group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                 </a>
               ))}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchDiscovery;
