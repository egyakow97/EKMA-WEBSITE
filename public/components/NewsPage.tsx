
import React from 'react';

export const NewsPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Secondary Nav */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-20 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <span className="text-xl font-black text-primary">News</span>
            <div className="hidden md:flex items-center gap-8">
              {['Home', 'Local', 'Sport', 'Business', 'Innovation', 'Culture'].map((tab, i) => (
                <a 
                  key={tab} 
                  href="#" 
                  className={`text-sm font-bold transition-all ${
                    i === 0 ? 'text-primary border-b-2 border-primary py-5' : 'text-slate-500 hover:text-primary'
                  }`}
                >
                  {tab}
                </a>
              ))}
            </div>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
            <input 
              className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary w-48 md:w-72 transition-all" 
              placeholder="Search news articles..." 
              type="text"
            />
          </div>
        </div>
      </nav>

      {/* Breaking News Ticker */}
      <div className="bg-primary text-white py-3 overflow-hidden flex items-center shadow-lg relative z-10">
        <div className="px-6 flex items-center gap-3 font-black shrink-0 z-10 bg-primary border-r border-white/20">
          <span className="material-symbols-outlined text-xl animate-bounce">campaign</span>
          <span className="text-xs uppercase tracking-widest">Breaking News</span>
        </div>
        <div className="whitespace-nowrap flex gap-16 animate-marquee">
          <p className="text-sm font-bold tracking-wide">Municipal budget approved for 2026 | Road closure on High Street this weekend | New market hours announced starting January | Assembly launches digital services portal</p>
          <p className="text-sm font-bold tracking-wide">Municipal budget approved for 2026 | Road closure on High Street this weekend | New market hours announced starting January | Assembly launches digital services portal</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Featured Story */}
          <div className="lg:col-span-2 space-y-8">
            <div className="relative group cursor-pointer overflow-hidden rounded-[32px] aspect-video shadow-2xl">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                src="https://picsum.photos/seed/featured/1200/800" 
                alt="Featured"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10">
                <span className="inline-block px-4 py-1.5 bg-primary text-white text-[10px] font-black rounded-lg uppercase tracking-widest mb-4">Top Story</span>
                <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4 drop-shadow-lg">Effia Kwesimintsim Assembly Launches Digital Service Portal</h1>
                <div className="flex items-center gap-4 text-xs font-bold text-slate-300 uppercase tracking-widest">
                  <span>By Kwame Mensah</span>
                  <span className="w-1 h-1 bg-primary rounded-full"></span>
                  <span>2 hours ago</span>
                </div>
              </div>
            </div>
            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              The municipality takes a giant leap forward in digital governance with the introduction of a centralized platform for permits, licensing, and public reporting, aimed at increasing efficiency and transparency.
            </p>
            <button className="px-8 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-600 transition-all flex items-center gap-2 shadow-xl shadow-primary/20">
              Read Full Story <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          {/* Sidebar */}
          <aside className="space-y-10">
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-700">
              <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                <span className="w-2 h-8 bg-primary rounded-full"></span> 
                Just In
              </h3>
              <div className="space-y-8">
                {[
                  { title: "New waste management schedule for Zone A", time: "15 mins ago" },
                  { title: "Education grant applications now open", time: "45 mins ago" },
                  { title: "Traffic update: Market Circle congestion", time: "1 hour ago" },
                  { title: "Public holiday notice for local festivals", time: "3 hours ago" },
                ].map((news, i) => (
                  <div key={i} className={`pb-6 ${i !== 3 ? 'border-b border-slate-100 dark:border-slate-700' : ''} group cursor-pointer`}>
                    <p className="text-base font-bold text-slate-800 dark:text-white group-hover:text-primary transition-colors mb-2 leading-snug">{news.title}</p>
                    <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{news.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800/50 rounded-3xl p-8">
              <h3 className="text-red-700 dark:text-red-400 text-sm font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-xl">warning</span> IMPORTANT ALERTS
              </h3>
              <ul className="space-y-5">
                <li className="text-sm font-bold text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-3">
                  <span className="size-2 bg-red-500 rounded-full mt-1.5 shrink-0"></span>
                  Scheduled power maintenance on Sunday morning
                </li>
                <li className="text-sm font-bold text-slate-700 dark:text-slate-300 leading-relaxed flex items-start gap-3">
                  <span className="size-2 bg-red-500 rounded-full mt-1.5 shrink-0"></span>
                  Water supply reduction in central districts until Dec 24
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Latest News Grid */}
        <div className="mb-24">
          <h2 className="text-3xl font-black mb-12 flex items-center gap-4">
            Latest News
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group bg-white dark:bg-slate-800 rounded-[32px] overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="aspect-video overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={`https://picsum.photos/seed/news${i}/600/400`} alt="" />
                </div>
                <div className="p-8">
                  <span className={`px-3 py-1 text-[10px] font-black rounded-lg uppercase tracking-widest mb-4 inline-block ${
                    i % 3 === 0 ? 'bg-red-50 text-red-600' : i % 2 === 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-primary-50 text-primary'
                  }`}>
                    {i % 3 === 0 ? 'Alert' : i % 2 === 0 ? 'Event' : 'Announcement'}
                  </span>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight mb-6">
                    {i === 1 ? 'New Business Permit Fees Effective January 2026' : 
                     i === 2 ? "Mayor's Town Hall Meeting Scheduled for Dec 28" :
                     i === 3 ? '⚠️ Water Supply Interruption on Dec 22' :
                     'Municipal Development Project Update for Q4'}
                  </h4>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-slate-700">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dec {20 - i}, 2025</span>
                    <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex items-center justify-center gap-3">
            <button className="size-12 rounded-2xl flex items-center justify-center bg-primary text-white font-black shadow-lg shadow-primary/20">1</button>
            {[2, 3].map(n => (
              <button key={n} className="size-12 rounded-2xl flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold hover:bg-primary-50 hover:text-primary transition-all">
                {n}
              </button>
            ))}
            <span className="text-slate-400 font-bold px-2">...</span>
            <button className="size-12 rounded-2xl flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold hover:bg-primary-50 hover:text-primary transition-all">12</button>
            <button className="size-12 rounded-2xl flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-primary font-bold hover:bg-primary hover:text-white transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </div>
  );
};
