
import React from 'react';

export const MediaGallery: React.FC = () => {
  const mediaItems = [
    { id: '1', name: 'Assembly_Hall.jpg', type: 'image', size: '2.4 MB', url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop' },
    { id: '2', name: 'Road_Project_Report.pdf', type: 'pdf', size: '15.2 MB', url: '#' },
    { id: '3', name: 'Market_Drone_Footage.mp4', type: 'video', size: '48.1 MB', url: '#' },
    { id: '4', name: 'Health_Outreach_Hero.png', type: 'image', size: '1.8 MB', url: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop' },
    { id: '5', name: 'Community_Center.jpg', type: 'image', size: '3.1 MB', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop' },
    { id: '6', name: 'Council_Minutes_Oct.docx', type: 'doc', size: '450 KB', url: '#' },
    { id: '7', name: 'Infra_Team_A.jpg', type: 'image', size: '2.9 MB', url: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?w=400&h=300&fit=crop' },
    { id: '8', name: 'Map_Area_7.svg', type: 'image', size: '120 KB', url: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=300&fit=crop' },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf': return 'picture_as_pdf';
      case 'video': return 'movie';
      case 'doc': return 'description';
      default: return 'image';
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Media Library</h1>
          <p className="text-slate-500 dark:text-slate-400">All visual and document assets</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-xl">upload</span>
          Upload Files
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              type="text" 
              placeholder="Search files..." 
              className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl pl-10 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Images', 'Videos', 'Docs'].map(tab => (
              <button 
                key={tab} 
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  tab === 'All' ? 'bg-primary text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {mediaItems.map((item) => (
            <div key={item.id} className="group relative">
              <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm transition-all group-hover:shadow-xl group-hover:scale-[1.02]">
                {item.type === 'image' ? (
                  <img src={item.url} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-slate-400">
                    <span className="material-symbols-outlined text-5xl mb-2">{getIcon(item.type)}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{item.type}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">visibility</span>
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">download</span>
                  </button>
                </div>
              </div>
              <div className="mt-3">
                <p className="text-sm font-semibold text-slate-900 dark:text-white truncate" title={item.name}>{item.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.size}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
