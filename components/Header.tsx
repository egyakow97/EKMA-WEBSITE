
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface HeaderProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ toggleSidebar, isSidebarOpen }) => {
  const { user } = useAuth();
  const [isDark, setIsDark] = React.useState(false);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-8 z-20">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors"
        >
          <span className="material-symbols-outlined">
            {isSidebarOpen ? 'menu_open' : 'menu'}
          </span>
        </button>

        <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2 w-80 border border-transparent focus-within:border-primary/30 transition-all">
          <span className="material-symbols-outlined text-slate-400 mr-2">search</span>
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder-slate-400 dark:text-white"
          />
        </div>

        <Link 
          to="/" 
          className="hidden sm:flex items-center gap-2 px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors font-bold text-sm bg-slate-100 dark:bg-slate-800 rounded-xl border border-transparent hover:border-primary/20"
        >
          <span className="material-symbols-outlined text-lg">open_in_new</span>
          View Site
        </Link>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button 
          onClick={toggleDarkMode}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 dark:text-slate-400 transition-colors"
        >
          <span className="material-symbols-outlined">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        <button className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 dark:text-slate-400 transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
        </button>

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2 hidden sm:block"></div>

        <button className="flex items-center gap-3 p-1 pr-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors group">
          <img 
            src={user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop"} 
            alt="Profile" 
            className="w-10 h-10 rounded-lg object-cover ring-2 ring-transparent group-hover:ring-primary/30 transition-all"
          />
          <div className="hidden lg:flex flex-col items-start leading-none">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name || 'Kwame Mensah'}</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{user?.role || 'Administrator'}</span>
          </div>
          <span className="material-symbols-outlined text-slate-400 text-sm hidden lg:block">expand_more</span>
        </button>
      </div>
    </header>
  );
};
