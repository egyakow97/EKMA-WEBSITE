
import React from 'react';

export const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Posts', value: '1,284', change: '+12%', icon: 'article', color: 'bg-blue-500' },
    { label: 'Website Visits', value: '42.5K', change: '+18%', icon: 'trending_up', color: 'bg-primary' },
    { label: 'Active Editors', value: '24', change: '0%', icon: 'edit_square', color: 'bg-emerald-500' },
    { label: 'Storage Used', value: '78%', change: '+5%', icon: 'database', color: 'bg-amber-500' },
  ];

  const recentPosts = [
    { title: 'New Assembly Hall Project', author: 'Kwame Mensah', status: 'Published', date: 'Oct 24, 2023', views: '1.2k' },
    { title: 'Road Maintenance Schedule', author: 'Abena Appiah', status: 'Draft', date: 'Oct 23, 2023', views: '0' },
    { title: 'Community Health Outreach', author: 'Kofi Boateng', status: 'Published', date: 'Oct 22, 2023', views: '842' },
    { title: 'Annual Budget Review 2024', author: 'Ama Serwaa', status: 'Scheduled', date: 'Oct 20, 2023', views: '0' },
    { title: 'Local Market Renovation', author: 'Kwame Mensah', status: 'Published', date: 'Oct 18, 2023', views: '2.1k' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Municipal Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Effia-Kwesimintsim Municipal Assembly Administration</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-xl">add</span>
          <span className="font-semibold">Create New Post</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg shadow-current/20 group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined">{stat.icon}</span>
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                stat.change.startsWith('+') ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h2 className="font-bold text-slate-900 dark:text-white">Recent Post Activity</h2>
            <button className="text-primary text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-50 dark:border-slate-800">
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Author</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Views</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {recentPosts.map((post, i) => (
                  <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate max-w-[200px]">
                        {post.title}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">{post.date}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{post.author}</td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider ${
                        post.status === 'Published' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                        post.status === 'Draft' ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-500' :
                        'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      }`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{post.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <h2 className="font-bold text-slate-900 dark:text-white mb-6">System Health</h2>
            <div className="space-y-4">
              {[
                { label: 'API Response Time', value: '42ms', pct: 95, color: 'bg-emerald-500' },
                { label: 'Database Load', value: '18%', pct: 18, color: 'bg-primary' },
                { label: 'Server Memory', value: '2.4GB', pct: 64, color: 'bg-amber-500' },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{item.label}</span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{item.value}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color}`} style={{ width: `${item.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary to-purple-700 p-6 rounded-2xl shadow-xl shadow-primary/20 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h3 className="font-bold text-xl mb-2">Need Help?</h3>
              <p className="text-white/80 text-sm mb-4">Check our documentation for advanced CMS management.</p>
              <button className="bg-white text-primary px-4 py-2 rounded-xl text-sm font-bold hover:scale-105 transition-transform active:scale-95">
                Documentation
              </button>
            </div>
            <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-white/10 text-9xl group-hover:scale-110 group-hover:-rotate-12 transition-all">
              help_center
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
