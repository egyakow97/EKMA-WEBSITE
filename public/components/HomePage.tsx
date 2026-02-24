
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      id: 1,
      title: "New Library Hours Announced",
      date: "Jan 12, 2025",
      image: "https://picsum.photos/seed/lib/800/600",
      label: "Update"
    },
    {
      id: 2,
      title: "Community Health Fair this Saturday",
      date: "Jan 15, 2025",
      image: "https://picsum.photos/seed/health/800/600",
      label: "Event"
    },
    {
      id: 3,
      title: "Waste Management Schedule Update",
      date: "Effective Jan 1",
      image: "https://picsum.photos/seed/waste/800/600",
      label: "Notice"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden h-[600px] flex items-center">
        <div className="absolute inset-0 bg-primary/80 z-10 mix-blend-multiply"></div>
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center scale-105 animate-pulse-slow" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCqF4xiMehp1v-bZRxxp5CDHUAp6mlpORGMbVHttkxfD_M0DI3uMjZ3IQtMkRvSewmKNbBqwnRtZBNpsmqyqypWvLohetaps633L351Pf3J__WiL7VaJVUnkeN_vV5RsIayZismY7mtTBPIefW_tCRuzdrHavnmEG05cKfFAEZgMjrZjNRKzm09vqtBbHjAiahSDWlCDZyzcRpHNDvDQ29xAwE5FCxVgHiB-0gCvRxhp31chg2UvHUInaMsivrsD0uV5NE2nsnJl_A')" }}
        ></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight max-w-4xl mb-8 drop-shadow-2xl">
            The Official Website of The <span className="text-primary-200">Effia Kwesimintsim</span> Municipal Assembly
          </h1>
          <p className="text-xl md:text-2xl text-slate-100 max-w-2xl mb-12 leading-relaxed font-medium drop-shadow-lg">
            Access essential services, stay informed with the latest news and updates, and engage with your local government for a better community.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/services" className="px-10 py-5 bg-white text-primary font-black rounded-2xl shadow-2xl hover:bg-primary-50 hover:translate-y-[-4px] transition-all active:scale-95">
              Explore Services
            </Link>
            <Link to="/document-hub" className="px-10 py-5 bg-transparent border-2 border-white/40 text-white font-black rounded-2xl hover:bg-white/10 transition-all backdrop-blur-md active:scale-95">
              View Documents
            </Link>
          </div>
        </div>
      </section>

      {/* News & Updates */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-3">News & Updates</h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg">Stay updated with the latest happenings in the municipality</p>
          </div>
          <Link to="/news" className="hidden md:flex items-center gap-2 text-primary font-black hover:underline group">
            View all news <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">chevron_right</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Featured News 1 */}
          <div className="group bg-white dark:bg-slate-800 rounded-3xl shadow-sm overflow-hidden flex flex-col lg:flex-row hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
            <div className="h-56 lg:h-auto lg:w-56 overflow-hidden">
              <img src="https://picsum.photos/seed/news1/400/400" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" alt="" />
            </div>
            <div className="p-8 flex flex-col justify-between flex-1">
              <div>
                <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary dark:bg-primary-900/30 dark:text-primary-300 text-xs font-black rounded-full mb-4 uppercase tracking-widest">News Flash</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight">New business permit applications open January 2, 2025</h3>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Jan 02, 2025</span>
                <button className="text-sm font-black text-primary flex items-center gap-1 group/btn">
                  Read More <span className="material-symbols-outlined text-[18px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>

          {/* Featured News 2 */}
          <div className="group bg-white dark:bg-slate-800 rounded-3xl shadow-sm overflow-hidden flex flex-col lg:flex-row hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700">
            <div className="h-56 lg:h-auto lg:w-56 overflow-hidden">
              <img src="https://picsum.photos/seed/news2/400/400" className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500" alt="" />
            </div>
            <div className="p-8 flex flex-col justify-between flex-1">
              <div>
                <span className="inline-block px-4 py-1.5 bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-black rounded-full mb-4 uppercase tracking-widest">Alert</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors leading-tight">Major road closure on Main Street for maintenance</h3>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Current Notice</span>
                <button className="text-sm font-black text-primary flex items-center gap-1 group/btn">
                  View Map <span className="material-symbols-outlined text-[18px] group-hover/btn:translate-x-1 transition-transform">map</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="relative group">
          <div className="overflow-hidden rounded-[32px] border-8 border-slate-100 dark:border-slate-800 shadow-2xl">
            <div 
              className="flex transition-transform duration-1000 ease-in-out" 
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide) => (
                <div key={slide.id} className="min-w-full relative h-[400px]">
                  <img src={slide.image} className="absolute inset-0 w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-12 w-full">
                    <span className="text-xs font-black text-primary-300 uppercase tracking-widest block mb-2">{slide.date} • {slide.label}</span>
                    <h3 className="text-3xl font-black text-white mb-6 max-w-2xl">{slide.title}</h3>
                    <button className="px-8 py-3 bg-primary text-white font-black rounded-xl hover:bg-primary-600 transition-all flex items-center gap-2 w-fit">
                      Read More <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 size-14 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl shadow-2xl flex items-center justify-center text-primary hover:scale-110 transition-transform z-20 active:scale-90"
          >
            <span className="material-symbols-outlined text-3xl">chevron_left</span>
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 size-14 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl shadow-2xl flex items-center justify-center text-primary hover:scale-110 transition-transform z-20 active:scale-90"
          >
            <span className="material-symbols-outlined text-3xl">chevron_right</span>
          </button>
          {/* Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {slides.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2 rounded-full transition-all duration-500 ${currentSlide === i ? 'w-12 bg-primary' : 'w-2 bg-white/50 hover:bg-white'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Document Hub Overview */}
      <section className="bg-slate-50 dark:bg-slate-900/40 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="flex-1">
              <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-8">Document Hub</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Annual Reports", count: 42, icon: "description", color: "text-primary bg-primary-50" },
                  { title: "Action Plans", count: 15, icon: "event_note", color: "text-emerald-600 bg-emerald-50" },
                  { title: "Composite Budget", count: 28, icon: "account_balance_wallet", color: "text-amber-600 bg-amber-50" },
                  { title: "Press Releases", count: 63, icon: "news", color: "text-red-600 bg-red-50" },
                ].map((cat) => (
                  <div key={cat.title} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:border-primary transition-all group">
                    <div className={`size-14 rounded-2xl ${cat.color} dark:bg-slate-900/40 flex items-center justify-center mb-6`}>
                      <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{cat.title}</h4>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">{cat.count} documents</p>
                    <Link to="/document-hub" className="text-sm font-black text-primary flex items-center gap-1 group-hover:translate-x-2 transition-transform">
                      Browse <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <aside className="w-full lg:w-96">
              <div className="bg-primary rounded-[32px] p-10 text-white shadow-2xl overflow-hidden relative mb-8">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-10">
                  <span className="material-symbols-outlined text-[180px]">equalizer</span>
                </div>
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary-200 mb-8">Assembly Statistics</h4>
                <div className="space-y-8 relative z-10">
                  <div>
                    <p className="text-5xl font-black mb-1">160+</p>
                    <p className="text-sm font-bold text-primary-100 uppercase tracking-widest">Public Documents</p>
                  </div>
                  <div>
                    <p className="text-5xl font-black mb-1">24/7</p>
                    <p className="text-sm font-bold text-primary-100 uppercase tracking-widest">Digital Access</p>
                  </div>
                  <div className="pt-4">
                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 rounded-full backdrop-blur-md">
                      <span className="size-3 bg-emerald-400 rounded-full animate-pulse"></span>
                      <span className="text-sm font-black uppercase tracking-widest">System Online</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-6">Municipal Services</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg font-medium">Providing seamless access to essential municipal services through modern digital processing systems.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { title: "Building Permits", icon: "domain", desc: "Apply for development permits, track your building application status, and access structural guidelines.", time: "14 - 30 Working Days" },
            { title: "Business Permits", icon: "storefront", desc: "Register new enterprises, renew annual operating licenses, and manage business certifications.", time: "3 - 7 Working Days" },
            { title: "Marriage Registration", icon: "favorite", desc: "Official registration services for civil marriages under the ordinance laws. Includes counseling schedules.", time: "21 Days (Public Notice)" },
          ].map((service) => (
            <div key={service.title} className="bg-white dark:bg-slate-800 rounded-[32px] p-10 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-2xl transition-all flex flex-col group">
              <div className="size-20 bg-primary-50 dark:bg-primary-900/20 text-primary rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-5xl">{service.icon}</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4">{service.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-8 flex-1 leading-relaxed font-medium">
                {service.desc}
              </p>
              <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-5 mb-8 border border-slate-100 dark:border-slate-800">
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-2">Estimated Processing Time</p>
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-xl">schedule</span>
                  <p className="font-black">{service.time}</p>
                </div>
              </div>
              <button className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:shadow-xl hover:bg-primary-600 transition-all active:scale-95">Start Application</button>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link to="/services" className="inline-flex items-center gap-3 text-primary font-black hover:underline tracking-tight text-lg group">
            View All Services <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
          </Link>
        </div>
      </section>

      {/* Contact & Help */}
      <section className="py-24 bg-slate-100 dark:bg-slate-900/80">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-black text-slate-900 dark:text-white mb-8">We're Here to Help</h2>
              <p className="text-slate-600 dark:text-slate-400 text-xl mb-12 leading-relaxed font-medium">
                Have questions or need assistance with municipal services? Our team is dedicated to providing the support you need.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { label: "Call Us", value: "+233 31 200 4567", icon: "call" },
                  { label: "Email Us", value: "info@ekma.gov.gh", icon: "mail" },
                  { label: "Office Hours", value: "Mon - Fri: 8-5", icon: "schedule" },
                  { label: "Location", value: "Main Assembly Office", icon: "location_on" },
                ].map((item) => (
                  <div key={item.label} className="flex gap-5 items-start">
                    <div className="size-14 rounded-2xl bg-white dark:bg-slate-800 shadow-md border border-slate-100 dark:border-slate-700 flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-widest mb-1">{item.label}</h4>
                      <p className="text-slate-500 dark:text-slate-400 font-bold">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[48px] overflow-hidden shadow-2xl aspect-square bg-slate-200 dark:bg-slate-800 border-[12px] border-white dark:border-slate-800 relative z-10">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKVJH0NR5XcfGYsc9KbQCzuknyGXMZbwHdQ3_12RPW3GQEy8tjn6aeevPWJ7dL1x9CU9F5D0pm7gBr-ThF4wuoni_opHYNqSDXYN59G9Y17PgfDjex-t4vJ03LOILSSkiHYxMJnfNV2Y9sBUZoiMT9kBDh5oAMwbwqW2mgRTq6CvsEUKEQ8chH1x3tAHbK9TuiSiiFmDWVefy7ymVPxvIvGjiaflQXg5eMf1_fRo433An3Y_OqyHE1nSH0NQM8ccP6J2oF79XOdxA" 
                  alt="Map"
                />
              </div>
              <div className="absolute -bottom-12 -left-12 size-64 bg-primary rounded-[48px] -z-0 opacity-10 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
