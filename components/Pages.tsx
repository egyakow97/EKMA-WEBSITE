
import React, { useState } from 'react';
import { PostStatus, Page } from '../types';
import { PageBuilder } from './PageBuilder';

export const Pages: React.FC = () => {
  const [isBuilding, setIsBuilding] = useState(false);
  const [editingPage, setEditingPage] = useState<Partial<Page> | undefined>(undefined);

  const [pages, setPages] = useState<Page[]>([
    { 
      id: 1, 
      title: 'About the Assembly', 
      slug: 'about', 
      status: PostStatus.PUBLISHED, 
      page_template: 'Default', 
      show_in_navigation: true, 
      updated_at: '2023-11-01T10:00:00Z',
      blocks: [
        { id: 'p1b1', type: 'hero', content: { headline: 'About Effia-Kwesimintsim', subheadline: 'Serving our community since 2018', backgroundImage: 'https://picsum.photos/seed/about/1200/600', ctaButtons: [] } },
        { id: 'p1b2', type: 'text', content: { html: '<h2>Our Mission</h2><p>To improve the quality of life of the people in the municipality...</p>' } }
      ]
    },
    { 
      id: 2, 
      title: 'Department Contact List', 
      slug: 'contacts', 
      status: PostStatus.PUBLISHED, 
      page_template: 'Grid', 
      show_in_navigation: true, 
      updated_at: '2023-10-28T10:00:00Z',
      blocks: [
        { id: 'p2b1', type: 'text', content: { html: '<h1>Contact Our Departments</h1>' } }
      ]
    },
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
    const now = new Date().toISOString();
    if (editingPage && editingPage.id) {
      setPages(pages.map(p => p.id === editingPage.id ? { ...p, ...updatedPage, updated_at: now } as Page : p));
    } else {
      const newPage: Page = {
        ...updatedPage,
        id: pages.length + 1,
        page_template: updatedPage.page_template || 'Custom',
        show_in_navigation: updatedPage.show_in_navigation ?? true,
        updated_at: now,
        created_at: now,
        status: updatedPage.status || PostStatus.DRAFT,
        blocks: updatedPage.blocks || [],
        title: updatedPage.title || '',
        slug: updatedPage.slug || '',
      } as Page;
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
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{page.page_template}</td>
                <td className="px-6 py-4">
                  <span className={`material-symbols-outlined ${page.show_in_navigation ? 'text-primary fill-icon' : 'text-slate-300'}`}>
                    {page.show_in_navigation ? 'visibility' : 'visibility_off'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{page.updated_at.split('T')[0]}</td>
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

