
import React from 'react';

export const DocumentsView: React.FC = () => {
  const docs = [
    { id: '1', name: 'Annual_Budget_2024.pdf', folder: 'Finance', type: 'PDF', size: '4.2MB', date: '2023-10-15' },
    { id: '2', name: 'Staff_Guidelines.docx', folder: 'HR', type: 'DOCX', size: '1.1MB', date: '2023-09-22' },
    { id: '3', name: 'Infrastructure_Map_V2.svg', folder: 'Public Works', type: 'SVG', size: '800KB', date: '2023-11-01' },
    { id: '4', name: 'Council_Minutes_Oct.pdf', folder: 'Governance', type: 'PDF', size: '2.4MB', date: '2023-10-30' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Documents</h1>
          <p className="text-slate-500">Official records and public PDFs</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 p-2.5 rounded-xl text-slate-500 hover:bg-slate-50">
            <span className="material-symbols-outlined">create_new_folder</span>
          </button>
          <button className="bg-primary hover:bg-primary-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2">
            <span className="material-symbols-outlined">upload_file</span>
            Upload
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
              <th className="px-6 py-4">Filename</th>
              <th className="px-6 py-4">Folder</th>
              <th className="px-6 py-4">Size</th>
              <th className="px-6 py-4">Last Updated</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
            {docs.map((doc) => (
              <tr key={doc.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                <td className="px-6 py-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">description</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{doc.name}</span>
                </td>
                <td className="px-6 py-4 text-slate-500">{doc.folder}</td>
                <td className="px-6 py-4 text-slate-500">{doc.size}</td>
                <td className="px-6 py-4 text-slate-500">{doc.date}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-primary p-1">
                    <span className="material-symbols-outlined">download</span>
                  </button>
                  <button className="text-slate-400 hover:text-red-500 p-1">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
