
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  isOpen: boolean;
}

interface MenuItem {
  path: string;
  label: string;
  icon: string;
}

interface NavGroup {
  title: string;
  items: MenuItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const groups: NavGroup[] = [
    {
      title: 'Main',
      items: [{ path: '/admin', label: 'Dashboard', icon: 'dashboard' }]
    },
    {
      title: 'Content',
      items: [
        { path: '/admin/posts', label: 'Posts', icon: 'article' },
        { path: '/admin/pages', label: 'Pages', icon: 'auto_stories' },
        { path: '/admin/carousel', label: 'Hero Carousel', icon: 'view_carousel' },
      ]
    },
    {
      title: 'Media & Docs',
      items: [
        { path: '/admin/media', label: 'Gallery', icon: 'image' },
        { path: '/admin/documents', label: 'Documents', icon: 'folder_open' },
      ]
    },
    {
      title: 'Interaction',
      items: [
        { path: '/admin/feedback', label: 'User Feedback', icon: 'chat' },
        { path: '/admin/chat-logs', label: 'Chatbot Logs', icon: 'smart_toy' },
      ]
    },
    {
      title: 'System',
      items: [
        { path: '/admin/users', label: 'Profiles', icon: 'group' },
        { path: '/admin/settings', label: 'Config & Backup', icon: 'settings' },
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
        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-lg p-1">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9_p_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5" alt="EKMA Logo" className="w-full h-full object-contain" />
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
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin'}
                className={({ isActive }) => `w-full flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {({ isActive }) => (
                  <>
                    <span className={`material-symbols-outlined ${isActive ? 'fill-icon' : ''}`}>
                      {item.icon}
                    </span>
                    {isOpen && <span className="font-medium whitespace-nowrap text-sm">{item.label}</span>}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-100 dark:border-slate-800">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-3 py-2 text-slate-500 hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">logout</span>
          {isOpen && <span className="text-sm font-medium">Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};
