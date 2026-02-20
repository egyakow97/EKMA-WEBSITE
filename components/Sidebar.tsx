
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

interface NavGroup {
  title: string;
  items: MenuItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeScreen, onNavigate }) => {
  const groups: NavGroup[] = [
    {
      title: 'Main',
      items: [{ id: 'DASHBOARD', label: 'Dashboard', icon: 'dashboard' }]
    },
    {
      title: 'Content',
      items: [
        { id: 'POSTS', label: 'Posts', icon: 'article' },
        { id: 'PAGES', label: 'Pages', icon: 'auto_stories' },
        { id: 'CAROUSEL', label: 'Hero Carousel', icon: 'view_carousel' },
      ]
    },
    {
      title: 'Media & Docs',
      items: [
        { id: 'MEDIA', label: 'Gallery', icon: 'image' },
        { id: 'DOCUMENTS', label: 'Documents', icon: 'folder_open' },
      ]
    },
    {
      title: 'Interaction',
      items: [
        { id: 'FEEDBACK', label: 'User Feedback', icon: 'chat' },
        { id: 'CHAT_LOGS', label: 'Chatbot Logs', icon: 'smart_toy' },
      ]
    },
    {
      title: 'System',
      items: [
        { id: 'USERS', label: 'Profiles', icon: 'group' },
        { id: 'SETTINGS', label: 'Config & Backup', icon: 'settings' },
      ]
    }
  ];

  return (
    <aside 
      className={`bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 ease-in-out z-30 flex flex-col h-full overflow-hidden ${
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
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">Municipal CMS</span>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 mt-4 space-y-6 overflow-y-auto overflow-x-hidden scrollbar-hide">
        {groups.map((group, idx) => (
          <div key={idx} className="space-y-1">
            {isOpen && (
              <h4 className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                {group.title}
              </h4>
            )}
            {group.items.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  activeScreen === item.id 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className={`material-symbols-outlined ${activeScreen === item.id ? 'fill-icon' : ''}`}>
                  {item.icon}
                </span>
                {isOpen && <span className="font-medium whitespace-nowrap text-sm">{item.label}</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-100 dark:border-slate-800">
        <button className="w-full flex items-center gap-4 px-3 py-2 text-slate-500 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">logout</span>
          {isOpen && <span className="text-sm font-medium">Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};
