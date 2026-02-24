
import React from 'react';
import { Link } from 'react-router-dom';

export const PublicFooter: React.FC = () => {
  return (
    <footer className="bg-slate-900 dark:bg-black pt-20 pb-10 text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white p-1 rounded-lg shadow-lg w-10 h-10 flex items-center justify-center">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9_p_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5_5" alt="EKMA Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-black tracking-tighter">EKMA</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Committed to providing transparent, efficient, and accountable governance for all citizens of the Effia Kwesimintsim Municipality.
            </p>
            <div className="flex gap-4">
              {['public', 'social_leaderboard', 'alternate_email'].map((icon) => (
                <a 
                  key={icon}
                  href="#" 
                  className="size-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300"
                >
                  <span className="material-symbols-outlined text-[20px]">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-primary-300">Quick Links</h4>
            <ul className="space-y-4">
              {['Online Services', 'Latest News', 'Upcoming Events', 'Public Notices'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-primary-300 transition-colors text-sm flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-xs opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-primary-300">About Assembly</h4>
            <ul className="space-y-4">
              {["Mission & Vision", "The MCE's Desk", "Assembly Members", "Urban Council Units"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-primary-300 transition-colors text-sm flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-xs opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-primary-300">Resources</h4>
            <ul className="space-y-4">
              {['Digital Document Hub', 'Procurement Portal', 'Bye-Laws', 'Careers & Vacancies'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-primary-300 transition-colors text-sm flex items-center gap-2 group">
                    <span className="material-symbols-outlined text-xs opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">© 2024 Effia Kwesimintsim Municipal Assembly. All rights reserved.</p>
          <div className="flex gap-8">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item) => (
              <a key={item} href="#" className="text-slate-500 hover:text-white transition-colors text-xs">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
