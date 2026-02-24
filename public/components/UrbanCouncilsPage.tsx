
import React from 'react';

export const UrbanCouncilsPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700 bg-white dark:bg-background-dark py-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Urban Councils</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-xl font-medium leading-relaxed">
            Local governance at the community level – serving Effia and Kwesimintsim with dedicated administrative units.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
          {/* Card 1: Effia Urban Council */}
          <div className="bg-white dark:bg-slate-800 p-12 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all group">
            <div className="size-20 bg-primary-50 dark:bg-primary-900/20 text-primary rounded-[24px] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-5xl">location_city</span>
            </div>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-6">Effia Urban Council</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed text-lg font-medium">
              The Effia Urban Council oversees local development projects, sanitation, and community engagement within the Effia township. It acts as a liaison between the assembly and residents.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                "Community development",
                "Sanitation management",
                "Local revenue collection",
                "Public health campaigns"
              ].map(item => (
                <div key={item} className="flex items-center gap-3 text-sm font-bold text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined text-emerald-500">check_circle</span>
                  {item}
                </div>
              ))}
            </div>
            <div className="pt-8 border-t border-slate-100 dark:border-slate-700">
              <p className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-2">Contact Information</p>
              <p className="text-base text-slate-500 dark:text-slate-400 font-bold">+233 31 200 1111</p>
              <p className="text-base text-slate-500 dark:text-slate-400 font-bold">effia.council@ekma.gov.gh</p>
            </div>
          </div>

          {/* Card 2: Kwesimintsim Urban Council */}
          <div className="bg-white dark:bg-slate-800 p-12 rounded-[40px] shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all group">
            <div className="size-20 bg-primary-50 dark:bg-primary-900/20 text-primary rounded-[24px] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-5xl">location_city</span>
            </div>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-6">Kwesimintsim Urban Council</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed text-lg font-medium">
              The Kwesimintsim Urban Council manages administrative services, permits, and local infrastructure in Kwesimintsim. It works to promote economic growth and social welfare.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                "Business permit processing",
                "Road maintenance coordination",
                "Social services",
                "Civic education"
              ].map(item => (
                <div key={item} className="flex items-center gap-3 text-sm font-bold text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined text-emerald-500">check_circle</span>
                  {item}
                </div>
              ))}
            </div>
            <div className="pt-8 border-t border-slate-100 dark:border-slate-700">
              <p className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-2">Contact Information</p>
              <p className="text-base text-slate-500 dark:text-slate-400 font-bold">+233 31 200 2222</p>
              <p className="text-base text-slate-500 dark:text-slate-400 font-bold">kwesimintsim.council@ekma.gov.gh</p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mb-24">
          <div className="mb-12">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-3">Council Locations</h3>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Find directions to your local council office on the map below.</p>
          </div>
          <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-[21/9] relative group cursor-pointer">
            <img 
              alt="Map" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKVJH0NR5XcfGYsc9KbQCzuknyGXMZbwHdQ3_12RPW3GQEy8tjn6aeevPWJ7dL1x9CU9F5D0pm7gBr-ThF4wuoni_opHYNqSDXYN59G9Y17PgfDjex-t4vJ03LOILSSkiHYxMJnfNV2Y9sBUZoiMT9kBDh5oAMwbwqW2mgRTq6CvsEUKEQ8chH1x3tAHbK9TuiSiiFmDWVefy7ymVPxvIvGjiaflQXg5eMf1_fRo433An3Y_OqyHE1nSH0NQM8ccP6J2oF79XOdxA"
            />
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-8 py-4 rounded-2xl shadow-2xl border border-white/20 opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
              <p className="text-primary font-black flex items-center gap-2">
                <span className="material-symbols-outlined">map</span>
                Open in Google Maps
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-8 justify-center items-center">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-bold">
              <span className="text-red-500 material-symbols-outlined text-2xl">location_on</span> 
              Effia Urban Council – Effiakuma Main Road
            </div>
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-bold">
              <span className="text-red-500 material-symbols-outlined text-2xl">location_on</span> 
              Kwesimintsim Urban Council – Market Circle
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-slate-50 dark:bg-slate-900/40 p-16 rounded-[48px] border border-slate-100 dark:border-slate-800">
          <p className="text-slate-600 dark:text-slate-400 mb-8 text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Need assistance or have specific community concerns? Visit your local council office during working hours or contact us digitally.
          </p>
          <a className="inline-flex items-center gap-3 text-primary font-black hover:underline group text-xl" href="#">
            Visit Contact Page <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
          </a>
        </div>
      </div>
    </div>
  );
};
