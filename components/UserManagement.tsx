
import React, { useState } from 'react';
import { User } from '../types';

export const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Kwame Mensah', email: 'kwame.m@effiakwes.gov.gh', role: 'Administrator', joinedAt: '2021-05-12', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop' },
    { id: '2', name: 'Abena Appiah', email: 'abena.a@effiakwes.gov.gh', role: 'Editor', joinedAt: '2022-01-08', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { id: '3', name: 'Chatbot AI', email: 'system@ai.local', role: 'Chatbot Respondent', joinedAt: '2023-09-30', avatar: 'https://images.unsplash.com/photo-1675435466540-ef3ad366a948?w=100&h=100&fit=crop' },
    { id: '4', name: 'Kofi Boateng', email: 'kofi.b@effiakwes.gov.gh', role: 'Editor', joinedAt: '2022-06-15', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop' },
    { id: '5', name: 'Ama Serwaa', email: 'ama.s@effiakwes.gov.gh', role: 'Viewer', joinedAt: '2023-02-14', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resetModal, setResetModal] = useState<{ isOpen: boolean; userName: string; tempPass: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    role: 'Viewer'
  });

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.username,
      email: formData.email,
      role: formData.role,
      joinedAt: new Date().toISOString().split('T')[0],
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.username)}&background=random`
    };
    setUsers([newUser, ...users]);
    setIsModalOpen(false);
    setFormData({ email: '', username: '', password: '', role: 'Viewer' });
  };

  const deleteUser = (id: string) => {
    if (confirm('Are you sure you want to remove this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const resetPassword = (user: User) => {
    if (confirm(`Are you sure you want to reset the password for ${user.name}?`)) {
      const tempPass = Math.random().toString(36).slice(-8).toUpperCase();
      setUsers(users.map(u => u.id === user.id ? { ...u, passwordResetRequired: true } : u));
      setResetModal({ isOpen: true, userName: user.name, tempPass });
    }
  };

  return (
    <div className="animate-in fade-in duration-500 relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">User Controls</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage assembly members and editor permissions</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined text-xl">person_add</span>
          Invite User
        </button>
      </div>

      {/* Invite User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl p-8 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black uppercase tracking-widest text-slate-900 dark:text-white">Invite New User</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="user@effiakwes.gov.gh"
                />
              </div>
              
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Username</label>
                <input 
                  required
                  type="text" 
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="johndoe"
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Password</label>
                <input 
                  required
                  type="password" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block">Role & Permissions</label>
                <select 
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none appearance-none"
                >
                  <option value="Administrator">Administrator</option>
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                  <option value="Chatbot Respondent">Chatbot Respondent</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-primary text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all"
                >
                  Send Invite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset Password Modal */}
      {resetModal?.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl p-8 animate-in zoom-in duration-300">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-symbols-outlined text-3xl">lock_reset</span>
              </div>
              <h2 className="text-xl font-black uppercase tracking-widest text-slate-900 dark:text-white mb-2">Password Reset</h2>
              <p className="text-slate-500 text-sm mb-6">
                A temporary password has been generated for <span className="font-bold text-slate-900 dark:text-white">{resetModal.userName}</span>. 
                They will be required to change it upon their next login.
              </p>
              
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 mb-6 font-mono text-xl font-bold tracking-widest text-primary flex items-center justify-between">
                <span>{resetModal.tempPass}</span>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(resetModal.tempPass);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary hover:border-primary/50 transition-all"
                >
                  <span className="material-symbols-outlined text-sm">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <button 
                onClick={() => {
                  setResetModal(null);
                  setCopied(false);
                }}
                className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800">
          {users.map((user) => (
            <div key={user.id} className="p-6 flex flex-col sm:flex-row items-center gap-6 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-2xl object-cover ring-4 ring-slate-100 dark:ring-slate-800" />
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className={`self-center sm:self-auto text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                      user.role === 'Administrator' ? 'bg-primary/10 text-primary' :
                      user.role === 'Chatbot Respondent' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                      user.role === 'Editor' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                      'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'
                    }`}>
                      {user.role}
                    </span>
                    {user.passwordResetRequired && (
                      <span className="self-center sm:self-auto text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">warning</span>
                        Reset Pending
                      </span>
                    )}
                  </div>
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
                <button 
                  onClick={() => resetPassword(user)}
                  className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">lock_reset</span>
                  Reset
                </button>
                <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  Permissions
                </button>
                <button 
                  onClick={() => deleteUser(user.id)}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                >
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
