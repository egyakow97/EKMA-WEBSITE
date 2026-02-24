
import React from 'react';
import { Link } from 'react-router-dom';

export const DocumentHubPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Header Area */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <nav className="flex items-center gap-3 text-xs font-black text-slate-400 mb-6 uppercase tracking-[0.2em]">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-primary">Document Hub</span>
          </nav>
          <h1 className="text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">Document Hub</h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl">Access official reports, budgets, plans, and public records in our centralized digital repository.</p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-16">
        {/* Search & Filters */}
        <div className="space-y-8 mb-16">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-2xl">search</span>
              <input 
                className="w-full pl-14 pr-6 py-5 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-[20px] shadow-sm focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-lg" 
                placeholder="Search documents by title, keyword, or date..." 
                type="text"
              />
            </div>
            <div className="flex gap-4">
              <select className="w-56 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-[20px] py-5 px-6 shadow-sm focus:ring-4 focus:ring-primary/10 focus:border-primary font-bold text-slate-700 dark:text-slate-200">
                <option>All Categories</option>
                <option>Financial Reports</option>
                <option>Action Plans</option>
                <option>Budgets</option>
              </select>
              <button className="p-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[20px] shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all">
                <span className="material-symbols-outlined text-2xl">filter_list</span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {['All Documents', 'Reports', 'Budgets', 'Procurement Plans', 'Press Releases', 'Action Plans'].map((filter, i) => (
              <button 
                key={filter}
                className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  i === 0 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Left Column: Browser */}
          <div className="lg:col-span-3 space-y-16">
            {/* Folders */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-8 flex items-center gap-4">
                Folders
                <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800"></div>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: "Finance Reports", items: 24 },
                  { name: "Public Works", items: 12 },
                  { name: "Education", items: 8 },
                  { name: "Governance", items: 15 },
                ].map((folder) => (
                  <div key={folder.name} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-5 hover:border-primary hover:shadow-xl transition-all cursor-pointer group">
                    <span className="material-symbols-outlined text-5xl text-amber-500 group-hover:scale-110 transition-transform">folder</span>
                    <div>
                      <p className="font-black text-slate-900 dark:text-white text-sm leading-tight">{folder.name}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{folder.items} items</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Files Grid */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-8 flex items-center gap-4">
                All Files
                <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800"></div>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Card 1 (Active/Preview state) */}
                <div className="bg-white dark:bg-slate-800 rounded-[32px] shadow-2xl border-2 border-primary p-8 transition-all group relative">
                  <div className="flex justify-between items-start mb-6">
                    <span className="material-symbols-outlined text-5xl text-red-500">picture_as_pdf</span>
                    <div className="flex gap-2">
                      <button className="size-10 rounded-xl flex items-center justify-center bg-primary text-white shadow-lg shadow-primary/20 hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-xl">visibility</span>
                      </button>
                      <button className="size-10 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all hover:scale-110">
                        <span className="material-symbols-outlined text-xl">download</span>
                      </button>
                    </div>
                  </div>
                  <h4 className="text-xl font-black text-slate-900 dark:text-white mb-3 leading-tight">2024 Annual Report</h4>
                  <div className="flex flex-col gap-2">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">PDF • 4.2 MB</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Dec 15, 2024</p>
                  </div>
                  <div className="absolute -top-3 -right-3 bg-primary text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-xl uppercase tracking-widest animate-bounce">
                    New
                  </div>
                </div>

                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 rounded-[32px] shadow-sm border border-slate-100 dark:border-slate-700 p-8 hover:shadow-2xl hover:border-primary transition-all group">
                    <div className="flex justify-between items-start mb-6">
                      <span className={`material-symbols-outlined text-5xl ${i % 2 === 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        {i % 2 === 0 ? 'table_chart' : 'picture_as_pdf'}
                      </span>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                        <button className="size-10 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all">
                          <span className="material-symbols-outlined text-xl">visibility</span>
                        </button>
                        <button className="size-10 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-all">
                          <span className="material-symbols-outlined text-xl">download</span>
                        </button>
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3 leading-tight group-hover:text-primary transition-colors">
                      {i === 1 ? 'Q4 2024 Composite Budget' : i === 2 ? 'Procurement Plan 2025' : 'Assembly Meeting Minutes'}
                    </h4>
                    <div className="flex flex-col gap-2">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{i % 2 === 0 ? 'XLSX • 1.8 MB' : 'PDF • 2.5 MB'}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Dec {10 - i}, 2024</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-20 flex items-center justify-center gap-3">
                <button className="size-12 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-primary hover:text-white transition-all active:scale-90">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="size-12 rounded-2xl bg-primary text-white font-black shadow-lg shadow-primary/20">1</button>
                <button className="size-12 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-primary-50 hover:text-primary transition-all font-bold">2</button>
                <button className="size-12 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-primary-50 hover:text-primary transition-all font-bold">3</button>
                <span className="text-slate-400 px-2 font-bold">...</span>
                <button className="size-12 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-primary-50 hover:text-primary transition-all font-bold">8</button>
                <button className="size-12 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-primary hover:text-white transition-all active:scale-90">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-10">
            <button className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 active:scale-95">
              <span className="material-symbols-outlined">contact_support</span>
              Submit Document Inquiry
            </button>
            
            <div className="bg-white dark:bg-slate-800 p-8 rounded-[32px] shadow-sm border border-slate-100 dark:border-slate-700">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-primary rounded-full"></span> 
                Recent Activity
              </h4>
              <ul className="space-y-6">
                {[
                  { title: "Audit Report FY2023", time: "2 hours ago" },
                  { title: "Assembly Meeting Minutes", time: "Yesterday" },
                  { title: "New Bye-laws Draft", time: "3 days ago" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 group cursor-pointer">
                    <div className="size-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:bg-primary-50 group-hover:text-primary transition-all">
                      <span className="material-symbols-outlined text-xl">description</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors leading-tight">{item.title}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{item.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-[32px] shadow-sm border border-slate-100 dark:border-slate-700">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white mb-8 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-primary rounded-full"></span> 
                Categories
              </h4>
              <ul className="space-y-4">
                {[
                  { name: "Financial Reports", count: 42 },
                  { name: "Urban Planning", count: 18 },
                  { name: "General Public Notices", count: 63 },
                  { name: "Environmental Policy", count: 12 },
                ].map((cat) => (
                  <li key={cat.name} className="flex justify-between items-center group cursor-pointer">
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">{cat.name}</span>
                    <span className="bg-slate-50 dark:bg-slate-900 px-3 py-1 rounded-lg text-[10px] font-black text-slate-500 group-hover:bg-primary group-hover:text-white transition-all">{cat.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      {/* Document Footer */}
      <footer className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">© 2024 EKMA Document Repository</p>
          <div className="flex flex-wrap justify-center gap-8">
            {['Submission Guidelines', 'Public Record Request', 'Accessibility'].map(link => (
              <a key={link} href="#" className="text-xs font-black text-slate-400 hover:text-primary uppercase tracking-widest transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};
