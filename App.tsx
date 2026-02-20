
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Posts } from './components/Posts';
import { Pages } from './components/Pages';
import { MediaGallery } from './components/MediaGallery';
import { UserManagement } from './components/UserManagement';
import { FeedbackView } from './components/FeedbackView';
import { ChatLogs } from './components/ChatLogs';
import { DocumentsView } from './components/DocumentsView';

export type Screen = 
  | 'DASHBOARD' 
  | 'POSTS' 
  | 'PAGES' 
  | 'MEDIA' 
  | 'DOCUMENTS' 
  | 'USERS' 
  | 'FEEDBACK' 
  | 'CHAT_LOGS' 
  | 'CAROUSEL'
  | 'SETTINGS';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('DASHBOARD');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'POSTS':
        return <Posts />;
      case 'PAGES':
        return <Pages />;
      case 'MEDIA':
        return <MediaGallery />;
      case 'DOCUMENTS':
        return <DocumentsView />;
      case 'USERS':
        return <UserManagement />;
      case 'FEEDBACK':
        return <FeedbackView />;
      case 'CHAT_LOGS':
        return <ChatLogs />;
      case 'CAROUSEL':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Carousel Management</h1>
            <p className="text-slate-500">Manage homepage hero slides and their linked posts.</p>
          </div>
        );
      case 'SETTINGS':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">System Configuration</h1>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <p className="text-slate-500 dark:text-slate-400">KV Store management and system backups.</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeScreen={currentScreen} onNavigate={setCurrentScreen}>
      {renderScreen()}
    </Layout>
  );
};

export default App;
