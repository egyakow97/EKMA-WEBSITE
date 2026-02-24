
import React, { useState, useRef } from 'react';

interface Doc {
  id: string;
  name: string;
  folderId: string | null;
  type: string;
  size: string;
  date: string;
}

interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  date: string;
}

export const DocumentsView: React.FC = () => {
  const [folders, setFolders] = useState<Folder[]>([
    { id: 'f1', name: 'Finance', parentId: null, date: '2023-10-15' },
    { id: 'f2', name: 'HR', parentId: null, date: '2023-09-22' },
    { id: 'f3', name: 'Public Works', parentId: null, date: '2023-11-01' },
    { id: 'f4', name: 'Governance', parentId: null, date: '2023-10-30' },
  ]);

  const [docs, setDocs] = useState<Doc[]>([
    { id: '1', name: 'Annual_Budget_2024.pdf', folderId: 'f1', type: 'PDF', size: '4.2MB', date: '2023-10-15' },
    { id: '2', name: 'Staff_Guidelines.docx', folderId: 'f2', type: 'DOCX', size: '1.1MB', date: '2023-09-22' },
    { id: '3', name: 'Infrastructure_Map_V2.svg', folderId: 'f3', type: 'SVG', size: '800KB', date: '2023-11-01' },
    { id: '4', name: 'Council_Minutes_Oct.pdf', folderId: 'f4', type: 'PDF', size: '2.4MB', date: '2023-10-30' },
  ]);

  const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [uploadFolderId, setUploadFolderId] = useState<string | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentFolders = folders.filter(f => f.parentId === currentFolderId);
  const currentDocs = docs.filter(d => d.folderId === currentFolderId);

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    const newFolder: Folder = {
      id: Math.random().toString(36).substr(2, 9),
      name: newFolderName.trim(),
      parentId: currentFolderId,
      date: new Date().toISOString().split('T')[0]
    };
    setFolders([...folders, newFolder]);
    setNewFolderName('');
    setIsFolderModalOpen(false);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleConfirmUpload = () => {
    if (!selectedFiles) return;

    Array.from(selectedFiles).forEach((file: File) => {
      const newDoc: Doc = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        folderId: uploadFolderId,
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
        size: formatSize(file.size),
        date: new Date().toISOString().split('T')[0]
      };
      setDocs(prev => [...prev, newDoc]);
    });

    setSelectedFiles(null);
    setIsUploadModalOpen(false);
  };

  const updateDate = (id: string, newDate: string, isFolder: boolean) => {
    if (isFolder) {
      setFolders(folders.map(f => f.id === id ? { ...f, date: newDate } : f));
    } else {
      setDocs(docs.map(d => d.id === id ? { ...d, date: newDate } : d));
    }
    setEditingId(null);
  };

  const deleteItem = (id: string, isFolder: boolean) => {
    if (confirm('Are you sure you want to delete this?')) {
      if (isFolder) {
        setFolders(folders.filter(f => f.id !== id));
      } else {
        setDocs(docs.filter(d => d.id !== id));
      }
    }
  };

  const currentFolderName = currentFolderId ? folders.find(f => f.id === currentFolderId)?.name : 'Root';

  return (
    <div className="animate-in fade-in duration-500 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
            <button onClick={() => setCurrentFolderId(null)} className="hover:text-primary">Documents</button>
            {currentFolderId && (
              <>
                <span>/</span>
                <span className="text-slate-600 dark:text-slate-300">{currentFolderName}</span>
              </>
            )}
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {currentFolderId ? currentFolderName : 'Media Library'}
          </h1>
          <p className="text-slate-500">Official records and public PDFs</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsFolderModalOpen(true)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 rounded-xl text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
            title="Create Folder"
          >
            <span className="material-symbols-outlined">create_new_folder</span>
          </button>
          <button 
            onClick={() => {
              setUploadFolderId(currentFolderId);
              setIsUploadModalOpen(true);
            }}
            className="bg-primary hover:bg-primary-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 transition-all"
          >
            <span className="material-symbols-outlined">upload_file</span>
            Upload
          </button>
        </div>
      </div>

      {/* Create Folder Modal */}
      {isFolderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl p-8 animate-in zoom-in duration-300">
            <h2 className="text-xl font-black mb-6 uppercase tracking-widest text-slate-900 dark:text-white">Create New Folder</h2>
            <form onSubmit={handleCreateFolder}>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Folder Name</label>
                  <input 
                    autoFocus
                    type="text" 
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="e.g. Finance Reports"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsFolderModalOpen(false)}
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3 bg-primary text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all"
                  >
                    Create
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl p-8 animate-in zoom-in duration-300">
            <h2 className="text-xl font-black mb-6 uppercase tracking-widest text-slate-900 dark:text-white">Upload Documents</h2>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Select Files</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <span className="material-symbols-outlined text-slate-300 group-hover:text-primary text-4xl mb-2">cloud_upload</span>
                  <p className="text-sm font-bold text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300">
                    {selectedFiles ? `${selectedFiles.length} files selected` : 'Click to browse files'}
                  </p>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    multiple 
                    onChange={(e) => setSelectedFiles(e.target.files)}
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Destination Folder</label>
                <select 
                  value={uploadFolderId || ''}
                  onChange={(e) => setUploadFolderId(e.target.value || null)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option value="">Root Directory</option>
                  {folders.map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => {
                    setIsUploadModalOpen(false);
                    setSelectedFiles(null);
                  }}
                  className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirmUpload}
                  disabled={!selectedFiles}
                  className={`flex-1 py-3 font-bold rounded-xl transition-all ${
                    selectedFiles 
                      ? 'bg-primary text-white hover:shadow-lg hover:shadow-primary/20' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Upload Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Size</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
            {currentFolderId && (
              <tr 
                className="hover:bg-slate-50 dark:hover:bg-slate-800/30 cursor-pointer"
                onClick={() => {
                  const parent = folders.find(f => f.id === currentFolderId)?.parentId;
                  setCurrentFolderId(parent || null);
                }}
              >
                <td className="px-6 py-4 flex items-center gap-3 text-slate-400">
                  <span className="material-symbols-outlined">arrow_back</span>
                  <span className="font-semibold italic">Go Back</span>
                </td>
                <td colSpan={4}></td>
              </tr>
            )}
            
            {currentFolders.map((folder) => (
              <tr key={folder.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 group">
                <td 
                  className="px-6 py-4 flex items-center gap-3 cursor-pointer"
                  onClick={() => setCurrentFolderId(folder.id)}
                >
                  <span className="material-symbols-outlined text-amber-500">folder</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{folder.name}</span>
                </td>
                <td className="px-6 py-4 text-slate-500">Folder</td>
                <td className="px-6 py-4 text-slate-500">-</td>
                <td className="px-6 py-4 text-slate-500">
                  {editingId === folder.id ? (
                    <input 
                      type="date" 
                      autoFocus
                      className="bg-slate-100 dark:bg-slate-800 border-none rounded p-1 text-xs"
                      defaultValue={folder.date}
                      onBlur={(e) => updateDate(folder.id, e.target.value, true)}
                      onKeyDown={(e) => e.key === 'Enter' && updateDate(folder.id, (e.target as HTMLInputElement).value, true)}
                    />
                  ) : (
                    <span 
                      className="cursor-pointer hover:text-primary border-b border-dotted border-slate-300"
                      onClick={() => setEditingId(folder.id)}
                    >
                      {folder.date}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => deleteItem(folder.id, true)}
                    className="text-slate-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </td>
              </tr>
            ))}

            {currentDocs.map((doc) => (
              <tr key={doc.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 group">
                <td className="px-6 py-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">description</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{doc.name}</span>
                </td>
                <td className="px-6 py-4 text-slate-500">{doc.type}</td>
                <td className="px-6 py-4 text-slate-500">{doc.size}</td>
                <td className="px-6 py-4 text-slate-500">
                  {editingId === doc.id ? (
                    <input 
                      type="date" 
                      autoFocus
                      className="bg-slate-100 dark:bg-slate-800 border-none rounded p-1 text-xs"
                      defaultValue={doc.date}
                      onBlur={(e) => updateDate(doc.id, e.target.value, false)}
                      onKeyDown={(e) => e.key === 'Enter' && updateDate(doc.id, (e.target as HTMLInputElement).value, false)}
                    />
                  ) : (
                    <span 
                      className="cursor-pointer hover:text-primary border-b border-dotted border-slate-300"
                      onClick={() => setEditingId(doc.id)}
                    >
                      {doc.date}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-primary p-1">
                    <span className="material-symbols-outlined">download</span>
                  </button>
                  <button 
                    onClick={() => deleteItem(doc.id, false)}
                    className="text-slate-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </td>
              </tr>
            ))}

            {currentFolders.length === 0 && currentDocs.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                  This folder is empty
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
