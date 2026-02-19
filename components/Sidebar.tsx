
import React from 'react';
import { Screen } from '../App';

interface SidebarProps {
  isOpen: boolean;
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

interface MenuItem {
  id: Screen;
  label: string;
  icon: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeScreen, onNavigate }) => {
  const menuItems: MenuItem[] = [
    { id: 'DASHBOARD', label: 'Dashboard', icon: 'dashboard' },
    { id: 'POSTS', label: 'Posts & Content', icon: 'article' },
    { id: 'MEDIA', label: 'Media Library', icon: 'image' },
    { id: 'USERS', label: 'User Controls', icon: 'group' },
    { id: 'SETTINGS', label: 'Settings', icon: 'settings' },
  ];

  return (
    <aside 
      className={`bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out z-30 flex flex-col ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-white">castle</span>
        </div>
        {isOpen && (
          <div className="flex flex-col overflow-hidden">
            <span className="font-bold text-slate-900 dark:text-white truncate">Effia-Kwes</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate text-nowrap">Admin CMS</span>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 mt-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group ${
              activeScreen === item.id 
                ? 'bg-primary text-white shadow-md shadow-primary/20' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className={`material-symbols-outlined ${activeScreen === item.id ? 'fill-icon' : ''}`}>
              {item.icon}
            </span>
            {isOpen && <span className="font-medium whitespace-nowrap">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className={`bg-primary/5 dark:bg-primary/10 rounded-2xl p-4 transition-all ${isOpen ? 'opacity-100' : 'opacity-0 h-0 p-0 overflow-hidden'}`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary text-sm">bolt</span>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Premium Plan</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">Get more storage and advanced analytics.</p>
          <button className="w-full py-2 bg-primary text-white text-xs font-bold rounded-lg hover:brightness-110 transition-all">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  );
};
