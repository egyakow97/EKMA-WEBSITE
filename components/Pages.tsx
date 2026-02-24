
import React, { useState } from 'react';
import { PostStatus, Page } from '../types';
import { PageBuilder } from './PageBuilder';

export const Pages: React.FC = () => {
  const [isBuilding, setIsBuilding] = useState(false);
  const [editingPage, setEditingPage] = useState<Partial<Page> | undefined>(undefined);

  const [pages, setPages] = useState<any[]>([
    { id: 1, title: 'About the Assembly', slug: 'about', status: PostStatus.PUBLISHED, template: 'Default', inNav: true, lastUpdate: '2023-11-01' },
    { id: 2, title: 'Department Contact List', slug: 'contacts', status: PostStatus.PUBLISHED, template: 'Grid', inNav: true, lastUpdate: '2023-10-28' },
    { id: 3, title: 'Investment Opportunities', slug: 'invest', status: PostStatus.DRAFT, template: 'Landing', inNav: false, lastUpdate: '2023-11-05' },
    { id: 4, title: 'Citizens Charter', slug: 'charter', status: PostStatus.PUBLISHED, template: 'Document', inNav: true, lastUpdate: '2023-09-15' },
  ]);

  const handleCreateNew = () => {
    setEditingPage(undefined);
    setIsBuilding(true);
  };

  const handleEdit = (page: any) => {
    setEditingPage(page);
    setIsBuilding(true);
  };

  const handleSave = (updatedPage: Partial<Page>) => {
    if (editingPage && editingPage.id) {
      setPages(pages.map(p => p.id === editingPage.id ? { ...p, ...updatedPage, lastUpdate: new Date().toISOString().split('T')[0] } : p));
    } else {
      const newPage = {
        ...updatedPage,
        id: pages.length + 1,
        template: 'Custom',
        inNav: true,
        lastUpdate: new Date().toISOString().split('T')[0],
      };
      setPages([newPage, ...pages]);
    }
    setIsBuilding(false);
    setEditingPage(undefined);
  };

  if (isBuilding) {
    return (
      <PageBuilder 
        page={editingPage} 
        onSave={handleSave} 
        onCancel={() => setIsBuilding(false)} 
      />
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Static Pages</h1>
          <p className="text-slate-500">Core website structure and permanent content</p>
        </div>
        <button 
          onClick={handleCreateNew}
          className="bg-primary hover:bg-primary-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-primary/20 flex items-center gap-2"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Create Page
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">
              <th className="px-6 py-4">Page Title</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Template</th>
              <th className="px-6 py-4">Navigation</th>
              <th className="px-6 py-4">Last Modified</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
            {pages.map((page) => (
              <tr key={page.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-900 dark:text-white">{page.title}</div>
                  <div className="text-xs text-slate-400">/{page.slug}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider ${
                    page.status === PostStatus.PUBLISHED ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {page.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{page.template}</td>
                <td className="px-6 py-4">
                  <span className={`material-symbols-outlined ${page.inNav ? 'text-primary fill-icon' : 'text-slate-300'}`}>
                    {page.inNav ? 'visibility' : 'visibility_off'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{page.lastUpdate}</td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleEdit(page)}
                    className="p-2 text-slate-400 hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                  <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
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

