
import React from 'react';

export const ChatLogs: React.FC = () => {
  const conversations = [
    { id: 'uuid-1', date: '2023-11-06 14:20', messages: 8, status: 'Handled', operator: 'Kwame M.' },
    { id: 'uuid-2', date: '2023-11-06 13:45', messages: 12, status: 'AI Only', operator: null },
    { id: 'uuid-3', date: '2023-11-06 12:10', messages: 4, status: 'Handled', operator: 'Abena A.' },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Chatbot History</h1>
      <p className="text-slate-500 mb-8">Audit AI conversations and human interventions</p>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <th className="px-6 py-4">Session ID</th>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Interaction Count</th>
                <th className="px-6 py-4">Handled By</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {conversations.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{c.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-900 dark:text-white">{c.date}</td>
                  <td className="px-6 py-4 text-sm">{c.messages} exchanges</td>
                  <td className="px-6 py-4">
                    {c.operator ? (
                      <span className="text-sm font-semibold text-primary">{c.operator}</span>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Self-service AI</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary font-bold text-xs hover:underline">View Transcript</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
