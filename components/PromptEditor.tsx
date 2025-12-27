
import React, { useState, useEffect } from 'react';
import { Category, Prompt } from '../types';
import { gemini } from '../services/geminiService';

interface PromptEditorProps {
  onSave: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'authorId' | 'ratings'>) => void;
  initialData?: Partial<Prompt> | null;
}

const PromptEditor: React.FC<PromptEditorProps> = ({ onSave, initialData }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>(Category.CREATIVE);
  const [tags, setTags] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setContent(initialData.content || '');
      setCategory(initialData.category as Category || Category.CREATIVE);
      setTags(initialData.tags?.join(', ') || '');
    } else {
      setTitle('');
      setContent('');
      setCategory(Category.CREATIVE);
      setTags('');
    }
  }, [initialData]);

  const handleAIImprove = async () => {
    if (!content) return;
    setIsOptimizing(true);
    try {
      const optimized = await gemini.optimizePrompt(content, 'fast');
      if (optimized) setContent(optimized);
      
      const analysis = await gemini.quickAnalyze(optimized || content);
      if (analysis.tags) setTags(analysis.tags.join(', '));
    } catch (error) {
      console.error(error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleSave = () => {
    if (!title || !content) return;
    onSave({
      title,
      content,
      category,
      tags: tags.split(',').map(t => t.trim()).filter(t => t),
      author: 'You'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-white">{initialData ? 'Refine Selection' : 'Creation Studio'}</h2>
        <p className="text-gray-500">{initialData ? 'Modify this prompt to create a new unique version.' : 'Draft, refine and categorize your prompt engineering assets.'}</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Asset Title</label>
          <input 
            type="text"
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            placeholder="e.g. Next.js API Optimizer"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Prompt Content</label>
          <div className="relative">
            <textarea 
              rows={8}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-mono text-sm leading-relaxed"
              placeholder="Write your prompt here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
            <button 
              onClick={handleAIImprove}
              disabled={isOptimizing}
              className="absolute bottom-4 right-4 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-400 px-3 py-1.5 rounded-lg text-xs font-semibold border border-indigo-500/30 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {isOptimizing ? (
                <>
                  <svg className="animate-spin h-3 w-3 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Thinking...
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd"></path></svg>
                  Optimize with Gemini
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
            <select 
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Tags (comma separated)</label>
            <input 
              type="text"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
              placeholder="react, api, performance"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-4">
          <button onClick={() => { setTitle(''); setContent(''); }} className="px-6 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white transition-colors">Clear</button>
          <button 
            onClick={handleSave}
            className="px-8 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all"
          >
            {initialData ? 'Save as New Prompt' : 'Save to Database'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptEditor;
