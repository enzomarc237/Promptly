
import React from 'react';
import { User } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  currentUser: User | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, currentUser, onLogout }) => {
  const items = [
    { id: 'library', label: 'Library', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: 'editor', label: 'Studio', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
    { id: 'search', label: 'Grounding', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
    { id: 'deep', label: 'Reasoning', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
    { id: 'chat', label: 'Chat Assistant', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
  ];

  return (
    <aside className="w-64 bg-[#030712] border-r border-white/5 flex flex-col hidden md:flex">
      <div className="p-8">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('library')}>
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="font-bold text-white">P</span>
          </div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Promptly</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${
              activeTab === item.id 
                ? 'bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/20' 
                : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
            }`}
          >
            <svg className={`w-5 h-5 ${activeTab === item.id ? 'text-indigo-400' : 'text-gray-600 group-hover:text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path>
            </svg>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5">
        {currentUser ? (
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'profile' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5'}`}
            >
              <div className="w-8 h-8 rounded-full bg-indigo-500/30 flex items-center justify-center text-xs text-indigo-400 font-bold border border-indigo-500/20 uppercase">
                {currentUser.username.substring(0, 2)}
              </div>
              <div className="flex-1 text-left truncate">
                <p className="font-semibold text-white truncate">{currentUser.username}</p>
                <p className="text-[10px] text-gray-500">View Profile</p>
              </div>
            </button>
            <button 
              onClick={onLogout}
              className="w-full text-left px-4 py-2 text-xs text-gray-500 hover:text-red-400 transition-colors"
            >
              Log out
            </button>
          </div>
        ) : (
          <button
            onClick={() => setActiveTab('auth')}
            className="w-full bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-600/20 px-4 py-3 rounded-xl text-sm font-bold transition-all"
          >
            Sign In to Start
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
