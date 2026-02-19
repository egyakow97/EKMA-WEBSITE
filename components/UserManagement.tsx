
import React from 'react';
import { User } from '../types';

export const UserManagement: React.FC = () => {
  const users: User[] = [
    { id: '1', name: 'Kwame Mensah', email: 'kwame.m@effiakwes.gov.gh', role: 'Admin', joinedAt: '2021-05-12', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop' },
    { id: '2', name: 'Abena Appiah', email: 'abena.a@effiakwes.gov.gh', role: 'Editor', joinedAt: '2022-01-08', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { id: '3', name: 'Chatbot AI', email: 'system@ai.local', role: 'Chatbot', joinedAt: '2023-09-30', avatar: 'https://images.unsplash.com/photo-1675435466540-ef3ad366a948?w=100&h=100&fit=crop' },
    { id: '4', name: 'Kofi Boateng', email: 'kofi.b@effiakwes.gov.gh', role: 'Editor', joinedAt: '2022-06-15', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop' },
    { id: '5', name: 'Ama Serwaa', email: 'ama.s@effiakwes.gov.gh', role: 'Editor', joinedAt: '2023-02-14', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">User Controls</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage assembly members and editor permissions</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-xl">person_add</span>
          Invite User
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800">
          {users.map((user) => (
            <div key={user.id} className="p-6 flex flex-col sm:flex-row items-center gap-6 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-2xl object-cover ring-4 ring-slate-100 dark:ring-slate-800" />
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user.name}</h3>
                  <span className={`self-center sm:self-auto text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                    user.role === 'Admin' ? 'bg-primary/10 text-primary' :
                    user.role === 'Chatbot' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                    'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                  }`}>
                    {user.role}
                  </span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">{user.email}</p>
                <div className="flex items-center justify-center sm:justify-start gap-4 mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">calendar_month</span>
                    Joined {user.joinedAt}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">shield</span>
                    Security: Verified
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  Permissions
                </button>
                <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
