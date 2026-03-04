
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { PublicHeader } from './PublicHeader';
import { PublicFooter } from './PublicFooter';
import { ChatModal } from './ChatModal';

export const PublicLayout: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark transition-colors duration-300">
      <PublicHeader />
      
      <main className="flex-grow">
        <Outlet />
      </main>

      <PublicFooter />

      {/* Floating Chat Bubble */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="size-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group relative"
        >
          <span className="material-symbols-outlined text-3xl">chat</span>
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
          </span>
          <div className="absolute right-20 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-2 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <p className="text-sm font-bold">How can we help you today?</p>
          </div>
        </button>
      </div>
      <ChatModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
