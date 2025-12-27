
import React, { useState, useEffect, useMemo } from 'react';
import { Prompt, Category, User } from './types';
import { INITIAL_PROMPTS } from './constants';
import Sidebar from './components/Sidebar';
import PromptCard from './components/PromptCard';
import ChatInterface from './components/ChatInterface';
import PromptEditor from './components/PromptEditor';
import DeepThinker from './components/DeepThinker';
import SearchDiscovery from './components/SearchDiscovery';
import Auth from './components/Auth';
import Profile from './components/Profile';
import PromptDetail from './components/PromptDetail';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'library' | 'editor' | 'deep' | 'search' | 'chat' | 'auth' | 'profile'>('library');
  const [prompts, setPrompts] = useState<Prompt[]>(() => {
    const saved = localStorage.getItem('promptly_prompts');
    return saved ? JSON.parse(saved) : INITIAL_PROMPTS;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('promptly_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [editorInitialData, setEditorInitialData] = useState<Partial<Prompt> | null>(null);

  useEffect(() => {
    localStorage.setItem('promptly_prompts', JSON.stringify(prompts));
  }, [prompts]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('promptly_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('promptly_user');
    }
  }, [currentUser]);

  const filteredPrompts = useMemo(() => {
    return prompts.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [prompts, searchQuery, selectedCategory]);

  const handleAddPrompt = (newPrompt: Omit<Prompt, 'id' | 'createdAt' | 'authorId' | 'ratings'>) => {
    if (!currentUser) {
      setActiveTab('auth');
      return;
    }
    const prompt: Prompt = {
      ...newPrompt,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
      authorId: currentUser.id,
      ratings: []
    };
    setPrompts([prompt, ...prompts]);
    setEditorInitialData(null);
    setActiveTab('library');
  };

  const handleUpdatePrompt = (updated: Prompt) => {
    setPrompts(prompts.map(p => p.id === updated.id ? updated : p));
    if (selectedPrompt?.id === updated.id) setSelectedPrompt(updated);
  };

  const handleClonePrompt = (prompt: Prompt) => {
    setEditorInitialData({
      title: `Copy of ${prompt.title}`,
      content: prompt.content,
      category: prompt.category,
      tags: prompt.tags
    });
    setSelectedPrompt(null);
    setActiveTab('editor');
  };

  return (
    <div className="flex h-screen bg-[#030712] text-gray-100 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={(tab) => { setActiveTab(tab); if (tab !== 'editor') setEditorInitialData(null); }} currentUser={currentUser} onLogout={() => setCurrentUser(null)} />
      
      <main className="flex-1 flex flex-col min-w-0 bg-[#080b14] relative">
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 bg-[#030712]/50 backdrop-blur-xl sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold tracking-tight text-indigo-400 capitalize">{activeTab}</h1>
            {activeTab === 'library' && (
              <span className="text-sm text-gray-500 hidden sm:block">{filteredPrompts.length} prompts available</span>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <input 
                type="text"
                placeholder="Search tags or keywords..."
                className="w-48 sm:w-64 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {currentUser ? (
              <button 
                onClick={() => { setEditorInitialData(null); setActiveTab('editor'); }}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded-full text-sm font-medium transition-colors"
              >
                New Prompt
              </button>
            ) : (
              <button 
                onClick={() => setActiveTab('auth')}
                className="bg-white/5 hover:bg-white/10 text-white px-4 py-1.5 rounded-full text-sm font-medium border border-white/10 transition-all"
              >
                Sign In
              </button>
            )}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'library' && (
            <div className="max-w-7xl mx-auto">
              <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${!selectedCategory ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                >
                  All
                </button>
                {Object.values(Category).map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-gray-500 hover:text-gray-300'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPrompts.map(prompt => (
                  <PromptCard key={prompt.id} prompt={prompt} onClick={() => setSelectedPrompt(prompt)} />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'editor' && (
            <div className="max-w-3xl mx-auto">
              {currentUser ? <PromptEditor onSave={handleAddPrompt} initialData={editorInitialData} /> : <Auth onLogin={setCurrentUser} onSwitchTab={setActiveTab} />}
            </div>
          )}

          {activeTab === 'deep' && <div className="max-w-4xl mx-auto"><DeepThinker /></div>}
          {activeTab === 'search' && <div className="max-w-4xl mx-auto"><SearchDiscovery /></div>}
          {activeTab === 'chat' && <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)]"><ChatInterface /></div>}
          
          {activeTab === 'auth' && (
            <div className="max-w-md mx-auto py-12">
              <Auth onLogin={(user) => { setCurrentUser(user); setActiveTab('library'); }} onSwitchTab={setActiveTab} />
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="max-w-5xl mx-auto">
              {currentUser ? (
                <Profile 
                  user={currentUser} 
                  prompts={prompts.filter(p => p.authorId === currentUser.id)} 
                  onSelectPrompt={(p) => setSelectedPrompt(p)}
                />
              ) : (
                <Auth onLogin={setCurrentUser} onSwitchTab={setActiveTab} />
              )}
            </div>
          )}
        </div>
      </main>

      {selectedPrompt && (
        <PromptDetail 
          prompt={selectedPrompt} 
          currentUser={currentUser}
          onClose={() => setSelectedPrompt(null)}
          onUpdate={handleUpdatePrompt}
          onClone={handleClonePrompt}
        />
      )}
    </div>
  );
};

export default App;
