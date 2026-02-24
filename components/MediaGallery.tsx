
import React, { useState, useRef } from 'react';

interface MediaItem {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
}

export const MediaGallery: React.FC = () => {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([
    { id: '1', name: 'Assembly_Hall.jpg', type: 'image', size: '2.4 MB', url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop' },
    { id: '2', name: 'Road_Project_Report.pdf', type: 'pdf', size: '15.2 MB', url: '#' },
    { id: '3', name: 'Market_Drone_Footage.mp4', type: 'video', size: '48.1 MB', url: '#' },
    { id: '4', name: 'Health_Outreach_Hero.png', type: 'image', size: '1.8 MB', url: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=300&fit=crop' },
    { id: '5', name: 'Community_Center.jpg', type: 'image', size: '3.1 MB', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop' },
    { id: '6', name: 'Council_Minutes_Oct.docx', type: 'doc', size: '450 KB', url: '#' },
    { id: '7', name: 'Infra_Team_A.jpg', type: 'image', size: '2.9 MB', url: 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?w=400&h=300&fit=crop' },
    { id: '8', name: 'Map_Area_7.svg', type: 'image', size: '120 KB', url: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=300&fit=crop' },
  ]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [activeFilter, setActiveFilter] = useState<'All' | 'Images' | 'Videos' | 'Docs'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf': return 'picture_as_pdf';
      case 'video': return 'movie';
      case 'doc': return 'description';
      default: return 'image';
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const type = file.type.split('/')[0];
        const extension = file.name.split('.').pop()?.toLowerCase();
        
        let finalType = 'image';
        if (extension === 'pdf') finalType = 'pdf';
        else if (type === 'video') finalType = 'video';
        else if (['doc', 'docx'].includes(extension || '')) finalType = 'doc';

        const newItem: MediaItem = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: finalType,
          size: formatSize(file.size),
          url: reader.result as string
        };
        setMediaItems(prev => [newItem, ...prev]);
      };
      reader.readAsDataURL(file);
    });
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredItems.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredItems.map(item => item.id)));
    }
  };

  const deleteSelected = () => {
    if (confirm(`Are you sure you want to delete ${selectedIds.size} items?`)) {
      setMediaItems(mediaItems.filter(item => !selectedIds.has(item.id)));
      setSelectedIds(new Set());
    }
  };

  const downloadSelected = () => {
    alert(`Downloading ${selectedIds.size} items...`);
    // In a real app, this would trigger a zip download or multiple file downloads
  };

  const filteredItems = mediaItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = 
      activeFilter === 'All' || 
      (activeFilter === 'Images' && item.type === 'image') ||
      (activeFilter === 'Videos' && item.type === 'video') ||
      (activeFilter === 'Docs' && (item.type === 'doc' || item.type === 'pdf'));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Media Library</h1>
          <p className="text-slate-500 dark:text-slate-400">All visual and document assets</p>
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined text-xl">upload</span>
          Upload Files
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          multiple 
          onChange={handleUpload}
          accept="image/*,video/*,.pdf,.doc,.docx"
        />
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center">
          <div className="flex items-center gap-3 mr-4">
            <button 
              onClick={toggleSelectAll}
              className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                selectedIds.size === filteredItems.length && filteredItems.length > 0
                  ? 'bg-primary border-primary text-white' 
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              {selectedIds.size > 0 && (
                <span className="material-symbols-outlined text-sm">
                  {selectedIds.size === filteredItems.length ? 'check' : 'remove'}
                </span>
              )}
            </button>
            <span className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              {selectedIds.size > 0 ? `${selectedIds.size} Selected` : 'Select All'}
            </span>
          </div>

          {selectedIds.size > 0 ? (
            <div className="flex-1 flex items-center gap-3 animate-in slide-in-from-left-4 duration-300">
              <button 
                onClick={downloadSelected}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                <span className="material-symbols-outlined text-lg">download</span>
                Download
              </button>
              <button 
                onClick={deleteSelected}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm font-bold hover:bg-red-100 dark:hover:bg-red-900/40 transition-all"
              >
                <span className="material-symbols-outlined text-lg">delete</span>
                Delete
              </button>
              <button 
                onClick={() => setSelectedIds(new Set())}
                className="text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold uppercase tracking-widest ml-2"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input 
                type="text" 
                placeholder="Search files..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl pl-10 focus:ring-primary"
              />
            </div>
          )}
          
          <div className="flex gap-2">
            {['All', 'Images', 'Videos', 'Docs'].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveFilter(tab as any)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeFilter === tab ? 'bg-primary text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="group relative">
              <div 
                onClick={() => toggleSelect(item.id)}
                className={`aspect-square bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden border transition-all cursor-pointer relative ${
                  selectedIds.has(item.id) 
                    ? 'border-primary ring-4 ring-primary/10 shadow-lg' 
                    : 'border-slate-100 dark:border-slate-800 shadow-sm group-hover:shadow-xl group-hover:scale-[1.02]'
                }`}
              >
                {/* Selection Overlay */}
                <div className={`absolute top-3 left-3 z-10 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                  selectedIds.has(item.id)
                    ? 'bg-primary border-primary text-white scale-110' 
                    : 'bg-white/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-700 opacity-0 group-hover:opacity-100'
                }`}>
                  {selectedIds.has(item.id) && <span className="material-symbols-outlined text-sm">check</span>}
                </div>

                {item.type === 'image' ? (
                  <img src={item.url} alt={item.name} className={`w-full h-full object-cover transition-transform ${selectedIds.has(item.id) ? 'scale-110' : 'group-hover:scale-110'}`} />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-slate-400">
                    <span className="material-symbols-outlined text-5xl mb-2">{getIcon(item.type)}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{item.type}</span>
                  </div>
                )}
                
                {/* Hover Actions - Only show if not selecting */}
                {selectedIds.size === 0 && (
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); /* Preview logic */ }}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-transform"
                    >
                      <span className="material-symbols-outlined">visibility</span>
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); /* Download logic */ }}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:scale-110 transition-transform"
                    >
                      <span className="material-symbols-outlined">download</span>
                    </button>
                  </div>
                )}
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
