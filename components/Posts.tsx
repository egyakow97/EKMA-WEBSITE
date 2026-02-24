
import React, { useState } from 'react';
import { PostStatus, Post } from '../types';
import { PostEditor } from './PostEditor';

export const Posts: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | undefined>(undefined);

  const [posts, setPosts] = useState<any[]>([
    { id: '1', title: 'Effia-Kwesimintsim Market Expansion Phase 1', author: 'Kwame Mensah', category: 'Infrastructure', status: PostStatus.PUBLISHED, date: '2023-10-24', slug: 'market-expansion-phase-1', excerpt: 'Details about the first phase of the market expansion project.' },
    { id: '2', title: 'New Educational Grants for 2024', author: 'Abena Appiah', category: 'Education', status: PostStatus.DRAFT, date: '2023-10-23', slug: 'educational-grants-2024', excerpt: 'Information regarding new grants for students in the municipality.' },
    { id: '3', title: 'Healthcare Vaccination Drive Results', author: 'Kofi Boateng', category: 'Health', status: PostStatus.PUBLISHED, date: '2023-10-22', slug: 'vaccination-drive-results', excerpt: 'A summary of the recent vaccination drive outcomes.' },
    { id: '4', title: 'Quarterly Town Hall Meeting Announcement', author: 'Ama Serwaa', category: 'Community', status: PostStatus.SCHEDULED, date: '2023-10-20', slug: 'town-hall-meeting-q4', excerpt: 'Announcement for the upcoming town hall meeting.' },
    { id: '5', title: 'Waste Management Policy Updates', author: 'Kwame Mensah', category: 'Environment', status: PostStatus.ARCHIVED, date: '2023-10-15', slug: 'waste-management-updates', excerpt: 'New policies regarding waste collection and recycling.' },
    { id: '6', title: 'Street Lighting Project Completion', author: 'Kojo Antwi', category: 'Infrastructure', status: PostStatus.PUBLISHED, date: '2023-10-12', slug: 'street-lighting-completion', excerpt: 'Completion report for the street lighting project.' },
  ]);

  const getStatusStyle = (status: PostStatus) => {
    switch (status) {
      case PostStatus.PUBLISHED: return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
      case PostStatus.DRAFT: return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-500';
      case PostStatus.SCHEDULED: return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case PostStatus.ARCHIVED: return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const handleCreateNew = () => {
    setEditingPost(undefined);
    setIsEditing(true);
  };

  const handleEdit = (post: any) => {
    setEditingPost(post);
    setIsEditing(true);
  };

  const handleSave = (updatedPost: Partial<Post>, slides?: any) => {
    const displayDate = updatedPost.published_at 
      ? updatedPost.published_at.split('T')[0] 
      : new Date().toISOString().split('T')[0];

    if (editingPost) {
      setPosts(posts.map(p => p.id === editingPost.id ? { ...p, ...updatedPost, date: displayDate } : p));
    } else {
      const newPost = {
        ...updatedPost,
        id: (posts.length + 1).toString(),
        author: 'Admin User',
        category: 'General',
        date: displayDate,
      };
      setPosts([newPost, ...posts]);
    }
    setIsEditing(false);
    setEditingPost(undefined);
    // In a real app, we'd also save the slides to the carousel table
    if (slides && slides.length > 0) {
      console.log('Saving carousel slides for post:', updatedPost.title, slides);
    }
  };

  if (isEditing) {
    return (
      <PostEditor 
        post={editingPost} 
        onSave={handleSave} 
        onCancel={() => setIsEditing(false)} 
      />
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Content Library</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage all municipal articles and notices</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
            <span className="material-symbols-outlined text-xl">filter_list</span>
            Filters
          </button>
          <button 
            onClick={handleCreateNew}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20"
          >
            <span className="material-symbols-outlined text-xl">add</span>
            New Post
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
            <input 
              type="text" 
              placeholder="Filter by title..." 
              className="w-full bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg pl-10 text-sm focus:ring-primary focus:border-primary"
            />
          </div>
          <select className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary">
            <option>All Categories</option>
            <option>Infrastructure</option>
            <option>Health</option>
            <option>Education</option>
          </select>
          <select className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary">
            <option>All Statuses</option>
            <option>Published</option>
            <option>Draft</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-50 dark:border-slate-800">
                <th className="px-6 py-4">Article</th>
                <th className="px-6 py-4">Author</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                      {post.title}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {post.status === PostStatus.SCHEDULED ? 'Scheduled for ' : 'Published on '} 
                      {post.date}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{post.author}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-1 rounded-md">
                      {post.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider ${getStatusStyle(post.status)}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleEdit(post)}
                        className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-500 transition-colors" title="Edit"
                      >
                        <span className="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg text-slate-500 hover:text-red-600 transition-colors" title="Delete">
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                      <button className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-500 transition-colors" title="Settings">
                        <span className="material-symbols-outlined text-xl">more_vert</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-sm text-slate-500">Showing {posts.length} of 1,284 articles</span>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg disabled:opacity-30" disabled>
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

