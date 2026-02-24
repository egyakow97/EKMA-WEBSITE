
import React from 'react';

export const ContactPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700 bg-slate-50 dark:bg-background-dark min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Contact Us</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            Get in touch with the Effia-Kwesimintsim Municipal Assembly. We are here to serve you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            {[
              { label: "Main Office", value: "Effia Kwesimintsim Assembly Road", icon: "location_on", color: "text-blue-600 bg-blue-50" },
              { label: "Phone Number", value: "+233 31 200 4567", icon: "call", color: "text-emerald-600 bg-emerald-50" },
              { label: "Email Address", value: "info@ekma.gov.gh", icon: "mail", color: "text-primary bg-primary-50" },
              { label: "Working Hours", value: "Mon - Fri: 8:00 AM - 5:00 PM", icon: "schedule", color: "text-amber-600 bg-amber-50" },
            ].map((item) => (
              <div key={item.label} className="bg-white dark:bg-slate-800 p-8 rounded-[32px] shadow-sm border border-slate-100 dark:border-slate-700 flex items-start gap-6 group hover:shadow-xl transition-all">
                <div className={`size-14 rounded-2xl ${item.color} dark:bg-slate-900/40 dark:text-primary-300 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{item.label}</h4>
                  <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-12 rounded-[48px] shadow-2xl border border-slate-100 dark:border-slate-700">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-8">Send us a Message</h3>
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Subject</label>
                <select className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold text-slate-700 dark:text-slate-300">
                  <option>General Inquiry</option>
                  <option>Service Feedback</option>
                  <option>Report an Issue</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                <textarea 
                  rows={6} 
                  placeholder="How can we help you?" 
                  className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all font-bold resize-none"
                ></textarea>
              </div>
              <button className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-600 hover:shadow-2xl transition-all active:scale-95">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="mt-24 rounded-[48px] overflow-hidden shadow-2xl border-[12px] border-white dark:border-slate-800 aspect-[21/9] relative group">
          <img 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKVJH0NR5XcfGYsc9KbQCzuknyGXMZbwHdQ3_12RPW3GQEy8tjn6aeevPWJ7dL1x9CU9F5D0pm7gBr-ThF4wuoni_opHYNqSDXYN59G9Y17PgfDjex-t4vJ03LOILSSkiHYxMJnfNV2Y9sBUZoiMT9kBDh5oAMwbwqW2mgRTq6CvsEUKEQ8chH1x3tAHbK9TuiSiiFmDWVefy7ymVPxvIvGjiaflQXg5eMf1_fRo433An3Y_OqyHE1nSH0NQM8ccP6J2oF79XOdxA" 
            alt="Map"
          />
          <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
        </div>
      </div>
    </div>
  );
};
