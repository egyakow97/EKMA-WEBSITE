
import React from 'react';

export const FeedbackView: React.FC = () => {
  const feedbacks = [
    { id: 1, email: 'john.doe@gmail.com', subject: 'Road repair request', message: 'The main road at Kwesimintsim is damaged...', isRead: false, isReplied: false, date: '2023-11-06' },
    { id: 2, email: 'sarah.k@outlook.com', subject: 'Market opening hours', message: 'Could you please provide the latest schedule for...', isRead: true, isReplied: true, date: '2023-11-04' },
    { id: 3, email: 'local.biz@yahoo.com', subject: 'Permit application', message: 'I am writing to follow up on my building permit...', isRead: true, isReplied: false, date: '2023-11-01' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Citizen Feedback</h1>
      <p className="text-slate-500 mb-8">Listen to and respond to municipal residents</p>

      <div className="grid grid-cols-1 gap-4">
        {feedbacks.map((f) => (
          <div key={f.id} className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border shadow-sm transition-all hover:shadow-md ${
            !f.isRead ? 'border-primary/30 ring-1 ring-primary/10' : 'border-slate-100 dark:border-slate-800'
          }`}>
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${f.isRead ? 'bg-slate-300' : 'bg-primary'}`}></div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{f.subject}</h3>
                  <p className="text-xs text-slate-500">{f.email} • {f.date}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {f.isReplied && (
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-lg uppercase">Replied</span>
                )}
                <button className="text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">reply</span>
                </button>
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2">{f.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
