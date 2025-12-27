
import React from 'react';
import { User, Prompt } from '../types';
import PromptCard from './PromptCard';

interface ProfileProps {
  user: User;
  prompts: Prompt[];
  onSelectPrompt: (p: Prompt) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, prompts, onSelectPrompt }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-indigo-500/20">
          {user.username.substring(0, 1).toUpperCase()}
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl font-bold text-white mb-1">{user.username}</h2>
          <p className="text-gray-400 text-sm mb-4">{user.email}</p>
          <div className="flex gap-4 justify-center md:justify-start">
            <div className="text-center">
              <p className="text-xl font-bold text-white">{prompts.length}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Prompts</p>
            </div>
            <div className="w-px h-8 bg-white/10 self-center"></div>
            <div className="text-center">
              <p className="text-xl font-bold text-white">
                {prompts.reduce((acc, p) => acc + p.ratings.length, 0)}
              </p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Reviews Received</p>
            </div>
          </div>
        </div>
        <button className="px-6 py-2 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/5 transition-all">
          Edit Profile
        </button>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          My Creations
        </h3>
        
        {prompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prompts.map(p => (
              <PromptCard key={p.id} prompt={p} onClick={() => onSelectPrompt(p)} />
            ))}
          </div>
        ) : (
          <div className="bg-white/5 border border-dashed border-white/10 rounded-2xl py-12 text-center">
            <p className="text-gray-500 text-sm">No prompts created yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
