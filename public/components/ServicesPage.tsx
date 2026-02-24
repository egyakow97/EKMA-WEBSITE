
import React from 'react';

export const ServicesPage: React.FC = () => {
  const services = [
    { title: "Building Permits", icon: "domain", category: "Development", time: "14-30 Days" },
    { title: "Business Permits", icon: "storefront", category: "Commercial", time: "3-7 Days" },
    { title: "Marriage Registration", icon: "favorite", category: "Registry", time: "21 Days" },
    { title: "Waste Management", icon: "delete_sweep", category: "Sanitation", time: "Ongoing" },
    { title: "Property Valuation", icon: "home_work", category: "Finance", time: "10-15 Days" },
    { title: "Birth Certification", icon: "child_care", category: "Registry", time: "5-10 Days" },
    { title: "Environmental Audit", icon: "eco", category: "Health", time: "14 Days" },
    { title: "Public Space Booking", icon: "event_available", category: "General", time: "3 Days" },
  ];

  return (
    <div className="animate-in fade-in duration-700 bg-slate-50 dark:bg-background-dark min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Municipal Services</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            Access and manage all municipal services through our streamlined digital portal.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['All Services', 'Development', 'Commercial', 'Registry', 'Finance', 'Sanitation'].map((cat, i) => (
            <button 
              key={cat}
              className={`px-8 py-3 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
                i === 0 
                  ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-700 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.title} className="bg-white dark:bg-slate-800 p-8 rounded-[32px] shadow-sm hover:shadow-2xl transition-all border border-slate-100 dark:border-slate-700 group flex flex-col">
              <div className="size-16 bg-primary-50 dark:bg-primary-900/20 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">{service.icon}</span>
              </div>
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">{service.category}</span>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-primary transition-colors">{service.title}</h3>
              <div className="mt-auto pt-6 border-t border-slate-50 dark:border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  <span className="text-xs font-bold">{service.time}</span>
                </div>
                <button className="size-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Help Section */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white dark:bg-slate-800 p-12 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-700">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-6">Track Application</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 font-medium text-lg">Already submitted an application? Enter your tracking ID below to check the current status.</p>
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Enter Tracking ID (e.g. EKMA-2024-XXXX)" 
                className="flex-1 px-6 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold"
              />
              <button className="px-8 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-600 transition-all shadow-lg shadow-primary/20 active:scale-95">Track</button>
            </div>
          </div>
          <div className="bg-primary rounded-[40px] p-12 text-white shadow-2xl flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-12 -mt-12 opacity-10">
              <span className="material-symbols-outlined text-[200px]">support_agent</span>
            </div>
            <h3 className="text-3xl font-black mb-6 relative z-10">Need Assistance?</h3>
            <p className="text-primary-100 mb-8 font-medium text-lg relative z-10">Our support team is ready to help you with any technical or administrative issues.</p>
            <button className="w-fit px-10 py-4 bg-white text-primary font-black rounded-2xl hover:bg-primary-50 transition-all relative z-10 active:scale-95">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};
