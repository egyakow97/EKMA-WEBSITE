
import React, { useState, useRef } from 'react';

interface BackupSnapshot {
  id: string;
  name: string;
  date: string;
  size: string;
  type: 'System' | 'Database' | 'Media';
}

export const ConfigBackup: React.FC = () => {
  const [backups, setBackups] = useState<BackupSnapshot[]>([
    { id: '1', name: 'Full_System_Backup_20260220', date: '2026-02-20 10:30 AM', size: '1.2 GB', type: 'System' },
    { id: '2', name: 'Database_Snapshot_v42', date: '2026-02-15 03:15 PM', size: '45 MB', type: 'Database' },
    { id: '3', name: 'Media_Library_Archive', date: '2026-02-10 09:00 AM', size: '850 MB', type: 'Media' },
  ]);
  const [isCreating, setIsCreating] = useState(false);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; backupId: string; backupName: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCreateSnapshot = () => {
    setIsCreating(true);
    // Simulate snapshot creation
    setTimeout(() => {
      const newBackup: BackupSnapshot = {
        id: Math.random().toString(36).substr(2, 9),
        name: `Manual_Snapshot_${new Date().toISOString().split('T')[0].replace(/-/g, '')}`,
        date: new Date().toLocaleString(),
        size: `${(Math.random() * 100).toFixed(1)} MB`,
        type: 'System'
      };
      setBackups([newBackup, ...backups]);
      setIsCreating(false);
    }, 2000);
  };

  const handleDelete = (id: string, name: string) => {
    setDeleteModal({ isOpen: true, backupId: id, backupName: name });
  };

  const confirmDelete = () => {
    if (deleteModal) {
      setBackups(backups.filter(b => b.id !== deleteModal.backupId));
      setDeleteModal(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newBackup: BackupSnapshot = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        date: new Date().toLocaleString(),
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        type: 'System'
      };
      setBackups([newBackup, ...backups]);
      alert(`Successfully uploaded: ${file.name}`);
    }
  };

  return (
    <div className="p-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Config & Backup</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage system snapshots and data integrity</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-5 py-2.5 rounded-xl transition-all hover:bg-slate-50 dark:hover:bg-slate-700 font-bold"
          >
            <span className="material-symbols-outlined text-xl">upload</span>
            Upload Backup
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            className="hidden" 
            accept=".zip,.sql,.tar.gz"
          />
          <button 
            onClick={handleCreateSnapshot}
            disabled={isCreating}
            className={`flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20 font-bold ${isCreating ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isCreating ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <span className="material-symbols-outlined text-xl">camera</span>
            )}
            {isCreating ? 'Creating Snapshot...' : 'Create Snapshot'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Snapshots List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Stored Snapshots</h2>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{backups.length} Total</span>
            </div>
            <div className="divide-y divide-slate-50 dark:divide-slate-800">
              {backups.map((backup) => (
                <div key={backup.id} className="p-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      backup.type === 'System' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' :
                      backup.type === 'Database' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' :
                      'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
                    }`}>
                      <span className="material-symbols-outlined">
                        {backup.type === 'System' ? 'settings_backup_restore' :
                         backup.type === 'Database' ? 'database' : 'image'}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-sm">{backup.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-slate-400">{backup.date}</span>
                        <span className="w-1 h-1 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
                        <span className="text-xs text-slate-400 font-mono">{backup.size}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-slate-400 hover:text-primary transition-colors" title="Download">
                      <span className="material-symbols-outlined">download</span>
                    </button>
                    <button 
                      onClick={() => handleDelete(backup.id, backup.name)}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors" 
                      title="Delete"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Health & Info */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm p-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">System Status</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                  <span>Storage Usage</span>
                  <span className="text-slate-900 dark:text-white">64%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[64%] rounded-full"></div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Last Backup</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">2h ago</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Auto-Backup</span>
                  <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 dark:bg-primary/10 rounded-3xl border border-primary/10 dark:border-primary/20 p-8">
            <div className="flex items-center gap-3 text-primary mb-4">
              <span className="material-symbols-outlined">info</span>
              <h3 className="font-bold">Backup Policy</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Snapshots include all database records, media assets, and system configurations. 
              We recommend taking a manual snapshot before any major system updates.
            </p>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal?.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[32px] shadow-2xl border border-slate-100 dark:border-slate-800 p-8 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-2xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-3xl">delete_forever</span>
            </div>
            
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Delete Snapshot?</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
              Are you sure you want to delete <span className="font-bold text-slate-900 dark:text-white">"{deleteModal.backupName}"</span>? This action cannot be undone and the data will be permanently removed.
            </p>

            <div className="flex gap-3">
              <button 
                onClick={() => setDeleteModal(null)}
                className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="flex-1 py-4 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 shadow-lg shadow-red-500/30 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
