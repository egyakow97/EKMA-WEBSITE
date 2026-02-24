
import React from 'react';

export const DepartmentsPage: React.FC = () => {
  const departments = [
    { name: "Registry", icon: "folder_open", desc: "Manages official records, documents, and correspondence.", color: "bg-blue-50 text-blue-600" },
    { name: "Physical Planning", icon: "map", desc: "Oversees land use, development control, and spatial planning.", color: "bg-emerald-50 text-emerald-600" },
    { name: "Internal Audit", icon: "fact_check", desc: "Ensures financial compliance and internal control systems.", color: "bg-amber-50 text-amber-600" },
    { name: "Works", icon: "construction", desc: "Handles public infrastructure projects and maintenance.", color: "bg-indigo-50 text-indigo-600" },
    { name: "Urban Roads", icon: "add_road", desc: "Maintains and develops urban road networks.", color: "bg-orange-50 text-orange-600" },
    { name: "MIS", icon: "terminal", desc: "Manages ICT infrastructure and digital services.", color: "bg-blue-50 text-blue-600" },
    { name: "Development Planning", icon: "monitoring", desc: "Coordinates development strategies and project planning.", color: "bg-purple-50 text-purple-600" },
    { name: "Procurement", icon: "shopping_bag", desc: "Manages procurement processes and contract awards.", color: "bg-red-50 text-red-600" },
    { name: "Transport", icon: "commute", desc: "Oversees municipal transport services and fleet management.", color: "bg-cyan-50 text-cyan-600" },
    { name: "Accounts", icon: "payments", desc: "Handles financial transactions and accounting.", color: "bg-teal-50 text-teal-600" },
    { name: "Budgets", icon: "account_balance_wallet", desc: "Prepares and monitors the municipal budget.", color: "bg-rose-50 text-rose-600" },
    { name: "Revenue", icon: "savings", desc: "Manages revenue collection and mobilisation.", color: "bg-green-50 text-green-600" },
    { name: "Human Resource", icon: "groups", desc: "Manages staff recruitment, training, and welfare.", color: "bg-sky-50 text-sky-600" },
    { name: "Stores", icon: "inventory_2", desc: "Manages inventory and supply of materials.", color: "bg-slate-50 text-slate-600" },
    { name: "Environmental Health", icon: "health_and_safety", desc: "Ensures public health and sanitation standards.", color: "bg-emerald-50 text-emerald-600" },
    { name: "Social Welfare", icon: "volunteer_activism", desc: "Supports vulnerable groups and community welfare.", color: "bg-pink-50 text-pink-600" },
  ];

  return (
    <div className="animate-in fade-in duration-700 bg-slate-50 dark:bg-background-dark min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div className="max-w-3xl">
              <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Our Departments</h2>
              <p className="text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                The Effia-Kwesimintsim Municipal Assembly is organized into specialized departments, each dedicated to specific aspects of municipal governance and public service.
              </p>
            </div>
            <button className="text-primary font-black flex items-center gap-2 hover:underline text-lg group">
              View Organizational Chart <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </button>
          </div>
          {/* Search */}
          <div className="relative max-w-2xl">
            <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 text-2xl">search</span>
            <input 
              className="w-full pl-16 pr-6 py-5 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-[24px] shadow-sm focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-lg" 
              placeholder="Search departments by name or function..." 
              type="text"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {departments.map((dept) => (
            <div key={dept.name} className="bg-white dark:bg-slate-800 p-10 rounded-[32px] shadow-sm hover:shadow-2xl transition-all border border-slate-100 dark:border-slate-700 group hover:-translate-y-2 duration-500">
              <div className={`size-16 ${dept.color} dark:bg-slate-900/40 dark:text-primary-300 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined text-4xl">{dept.icon}</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-primary transition-colors">{dept.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 leading-relaxed font-medium">{dept.desc}</p>
              <a className="inline-flex items-center gap-2 text-xs font-black text-primary uppercase tracking-widest group-hover:translate-x-2 transition-transform" href="#">
                Explore Department <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 bg-primary rounded-[48px] p-12 text-center text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
          <h3 className="text-3xl font-black mb-6 relative z-10">Can't find what you're looking for?</h3>
          <p className="text-primary-100 mb-10 max-w-2xl mx-auto text-lg font-medium relative z-10">
            Our general information desk is available to guide you to the right department for your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <button className="px-10 py-4 bg-white text-primary font-black rounded-2xl hover:bg-primary-50 transition-all active:scale-95">Contact General Desk</button>
            <button className="px-10 py-4 bg-transparent border-2 border-white/30 text-white font-black rounded-2xl hover:bg-white/10 transition-all active:scale-95">View FAQ</button>
          </div>
        </div>
      </div>
    </div>
  );
};
