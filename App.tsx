
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Posts } from './components/Posts';
import { Pages } from './components/Pages';
import PageBuilder from './components/PageBuilder';
import PostEditor from './components/PostEditor';
import { MediaGallery } from './components/MediaGallery';
import { UserManagement } from './components/UserManagement';
import { FeedbackView } from './components/FeedbackView';
import { ChatLogs } from './components/ChatLogs';
import { DocumentsView } from './components/DocumentsView';
import { ConfigBackup } from './components/ConfigBackup';
import { LoginPage } from './components/LoginPage';
import { ProtectedRoute } from './components/ProtectedRoute';

// Public Components
import { PublicLayout } from './public/components/PublicLayout';
import { HomePage } from './public/components/HomePage';
import { NewsPage } from './public/components/NewsPage';
import { DocumentHubPage } from './public/components/DocumentHubPage';
import { DepartmentsPage } from './public/components/DepartmentsPage';
import { UrbanCouncilsPage } from './public/components/UrbanCouncilsPage';
import { ServicesPage } from './public/components/ServicesPage';
import { ContactPage } from './public/components/ContactPage';

const App: React.FC = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/document-hub" element={<DocumentHubPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/urban-councils" element={<UrbanCouncilsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      
      <Route path="/admin" element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }>
        <Route index element={<Dashboard />} />
        <Route path="posts" element={<Posts />} />
        <Route path="posts/:id" element={<PostEditor />} />
        <Route path="pages" element={<Pages />} />
        <Route path="pages/:id" element={<PageBuilder />} />
        <Route path="media" element={<MediaGallery />} />
        <Route path="documents" element={<DocumentsView />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="feedback" element={<FeedbackView />} />
        <Route path="chat-logs" element={<ChatLogs />} />
        <Route path="carousel" element={
          <div className="p-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Hero Carousel</h1>
                <p className="text-slate-500 dark:text-slate-400">Manage homepage hero slides and their linked posts</p>
              </div>
              <button className="bg-primary hover:bg-primary-600 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                <span className="material-symbols-outlined">add</span>
                Add Hero Slide
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden group">
                  <div className="aspect-video bg-slate-200 dark:bg-slate-800 relative">
                    <img 
                      src={`https://picsum.photos/seed/slide${i}/800/450`} 
                      alt="" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 right-3 flex gap-2">
                      <button className="w-8 h-8 rounded-lg bg-white/90 dark:bg-slate-900/90 text-slate-600 dark:text-slate-400 flex items-center justify-center shadow-sm hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-sm">edit</span>
                      </button>
                      <button className="w-8 h-8 rounded-lg bg-white/90 dark:bg-slate-900/90 text-red-500 flex items-center justify-center shadow-sm hover:bg-red-500 hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      Slide {i}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">Municipal Expansion Project</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                      Highlighting the progress of our latest infrastructure developments in the central district.
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="material-symbols-outlined text-sm">link</span>
                        Linked to Post #124
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="p-1 text-slate-400 hover:text-primary"><span className="material-symbols-outlined text-sm">arrow_upward</span></button>
                        <button className="p-1 text-slate-400 hover:text-primary"><span className="material-symbols-outlined text-sm">arrow_downward</span></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        } />
        <Route path="settings" element={<ConfigBackup />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
