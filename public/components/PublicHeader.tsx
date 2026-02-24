
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const PublicHeader: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-white p-1 rounded-xl shadow-lg transition-transform group-hover:scale-105 w-12 h-12 flex items-center justify-center">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9_p_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5" alt="EKMA Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-primary dark:text-white leading-none">EKMA</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Municipal Assembly</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { name: 'Home', path: '/' },
              { name: 'News', path: '/news' },
              { name: 'Document Hub', path: '/document-hub' },
              { name: 'Departments', path: '/departments' },
              { name: 'Urban Councils', path: '/urban-councils' },
              { name: 'Services', path: '/services' },
            ].map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) => 
                  `text-sm font-bold transition-all duration-200 border-b-2 py-1 ${
                    isActive 
                      ? 'text-primary border-primary' 
                      : 'text-slate-600 dark:text-slate-400 border-transparent hover:text-primary'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link 
              to="/contact"
              className="hidden lg:flex px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-600 hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
            >
              Contact Us
            </Link>
            <button className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-90">
              <span className="material-symbols-outlined block">chat_bubble</span>
            </button>
            <Link 
              to={isAuthenticated ? "/admin" : "/login"}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-90"
              title={isAuthenticated ? "Admin Dashboard" : "Admin Login"}
            >
              <span className="material-symbols-outlined block">
                {isAuthenticated ? 'dashboard' : 'admin_panel_settings'}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
