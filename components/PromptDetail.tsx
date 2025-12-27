
import React, { useState, useEffect } from 'react';
import { Prompt, Review, User, Category } from '../types';

interface PromptDetailProps {
  prompt: Prompt;
  currentUser: User | null;
  onClose: () => void;
  onUpdate: (prompt: Prompt) => void;
  onClone: (prompt: Prompt) => void;
}

const PromptDetail: React.FC<PromptDetailProps> = ({ prompt, currentUser, onClose, onUpdate, onClone }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  // Edit states
  const [editTitle, setEditTitle] = useState(prompt.title);
  const [editContent, setEditContent] = useState(prompt.content);
  const [editCategory, setEditCategory] = useState<string>(prompt.category);
  const [editTags, setEditTags] = useState(prompt.tags.join(', '));

  useEffect(() => {
    setEditTitle(prompt.title);
    setEditContent(prompt.content);
    setEditCategory(prompt.category);
    setEditTags(prompt.tags.join(', '));
  }, [prompt]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || rating === 0) return;

    setIsSubmitting(true);
    const newReview: Review = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      username: currentUser.username,
      rating,
      comment,
      createdAt: Date.now()
    };

    const updatedPrompt: Prompt = {
      ...prompt,
      ratings: [newReview, ...prompt.ratings]
    };

    onUpdate(updatedPrompt);
    setRating(0);
    setComment('');
    setIsSubmitting(false);
  };

  const handleSaveChanges = () => {
    const updatedPrompt: Prompt = {
      ...prompt,
      title: editTitle,
      content: editContent,
      category: editCategory,
      tags: editTags.split(',').map(t => t.trim()).filter(t => t)
    };
    onUpdate(updatedPrompt);
    setIsEditing(false);
  };

  const isAuthor = currentUser && currentUser.id === prompt.authorId;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative bg-[#080b14] border border-white/10 w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-300">
        <header className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-4">
            {!isEditing ? (
              <>
                <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold px-2 py-0.5 bg-indigo-500/10 rounded border border-indigo-500/20">
                  {prompt.category}
                </span>
                <h2 className="text-xl font-bold text-white truncate max-w-md">{prompt.title}</h2>
              </>
            ) : (
              <h2 className="text-xl font-bold text-white">Editing Prompt</h2>
            )}
          </div>
          <div className="flex items-center gap-2">
            {!isEditing && currentUser && (
              <button 
                onClick={() => onClone(prompt)}
                className="p-2 text-gray-400 hover:text-indigo-400 transition-colors group relative"
                title="Clone this prompt"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"></path></svg>
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-[10px] text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Clone to Studio</span>
              </button>
            )}
            {isAuthor && !isEditing && (
              <button 
                onClick={() => setIsEditing(true)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
                title="Edit this prompt"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
              </button>
            )}
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {!isEditing ? (
              <>
                <div className="bg-black/40 border border-white/5 rounded-2xl p-6 font-mono text-sm leading-relaxed whitespace-pre-wrap italic text-gray-300">
                  "{prompt.content}"
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {prompt.tags.map(tag => (
                    <span key={tag} className="text-xs text-indigo-400 bg-indigo-500/5 px-3 py-1 rounded-full border border-indigo-500/10">#{tag}</span>
                  ))}
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-500 pt-4 border-t border-white/5">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs text-white font-bold">
                    {prompt.author.substring(0, 1)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-300">Curated by {prompt.author}</p>
                    <p className="text-[10px]">Released on {new Date(prompt.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Title</label>
                  <input 
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Category</label>
                  <select 
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                  >
                    {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Content</label>
                  <textarea 
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white font-mono"
                    rows={8}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Tags (Comma Separated)</label>
                  <input 
                    className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 text-white"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold text-gray-400 hover:bg-white/5 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSaveChanges}
                    className="flex-1 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg shadow-indigo-600/20"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {!isEditing && (
              <>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  Reviews & Feedback
                  <span className="text-xs text-gray-500 font-normal">({prompt.ratings.length})</span>
                </h3>

                {currentUser && !isAuthor && (
                  <form onSubmit={handleSubmitReview} className="bg-white/5 rounded-2xl p-4 border border-white/10 space-y-3">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Rate this Prompt</p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button 
                          key={star} 
                          type="button"
                          onClick={() => setRating(star)}
                          className={`p-1 transition-all ${rating >= star ? 'text-amber-400' : 'text-gray-700 hover:text-gray-500'}`}
                        >
                          <svg className="w-6 h-6 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                        </button>
                      ))}
                    </div>
                    <textarea 
                      className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      placeholder="Share your experience using this prompt..."
                      rows={2}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                    ></textarea>
                    <button 
                      disabled={rating === 0 || isSubmitting}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold py-2 rounded-lg transition-all"
                    >
                      Submit Review
                    </button>
                  </form>
                )}

                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
                  {prompt.ratings.length > 0 ? (
                    prompt.ratings.map(review => (
                      <div key={review.id} className="border-b border-white/5 pb-4 last:border-0">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-sm font-bold text-gray-200">{review.username}</span>
                          <div className="flex gap-0.5 text-amber-500">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-gray-400 italic">"{review.comment}"</p>
                        <p className="text-[9px] text-gray-600 mt-1">{new Date(review.createdAt).toLocaleDateString()}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-600 text-sm">No reviews yet. Be the first!</p>
                    </div>
                  )}
                </div>
              </>
            )}
            {isEditing && (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-indigo-500/5 rounded-3xl border border-indigo-500/10 animate-in fade-in duration-1000">
                <div className="w-16 h-16 bg-indigo-500/20 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Editor Overlay Active</h3>
                <p className="text-xs text-gray-500 max-w-xs">You are currently modifying your shared asset. Changes will be updated across the library for all users.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptDetail;
