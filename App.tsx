
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Posts } from './components/Posts';
import { MediaGallery } from './components/MediaGallery';
import { UserManagement } from './components/UserManagement';

export type Screen = 'DASHBOARD' | 'POSTS' | 'MEDIA' | 'USERS' | 'SETTINGS';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('DASHBOARD');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'POSTS':
        return <Posts />;
      case 'MEDIA':
        return <MediaGallery />;
      case 'USERS':
        return <UserManagement />;
      case 'SETTINGS':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Settings</h1>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
              <p className="text-slate-500 dark:text-slate-400">System configuration and preferences.</p>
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
