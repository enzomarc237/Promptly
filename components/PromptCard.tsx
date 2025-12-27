
import React from 'react';
import { Prompt } from '../types';

interface PromptCardProps {
  prompt: Prompt;
  onClick: () => void;
}

const PromptCard: React.FC<PromptCardProps> = ({ prompt, onClick }) => {
  const averageRating = prompt.ratings.length > 0 
    ? prompt.ratings.reduce((acc, curr) => acc + curr.rating, 0) / prompt.ratings.length 
    : 0;

  return (
    <div 
      onClick={onClick}
      className="group bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300 relative overflow-hidden flex flex-col cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold px-2 py-0.5 bg-indigo-500/10 rounded border border-indigo-500/20">
          {prompt.category}
        </span>
        {averageRating > 0 && (
          <div className="flex items-center gap-1 text-amber-400 text-xs">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            <span className="font-bold">{averageRating.toFixed(1)}</span>
            <span className="text-gray-500">({prompt.ratings.length})</span>
          </div>
        )}
      </div>

      <h3 className="text-lg font-semibold text-gray-100 mb-2 line-clamp-1">{prompt.title}</h3>
      <p className="text-sm text-gray-400 line-clamp-3 mb-6 flex-1 leading-relaxed italic">
        "{prompt.content}"
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {prompt.tags.map(tag => (
          <span key={tag} className="text-[11px] text-gray-500 bg-black/30 px-2 py-0.5 rounded border border-white/5">#{tag}</span>
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-gray-600 border-t border-white/5 pt-4 mt-auto">
        <span>by {prompt.author}</span>
        <span>{new Date(prompt.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default PromptCard;
