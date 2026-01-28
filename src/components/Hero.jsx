import React from 'react';

export default function Hero() {
  return (
    <main className="flex-grow flex flex-col px-8 pt-12 min-h-screen">
      {/* Hero Title Section */}
      <div className="mt-8">
        <h1 className="text-[#0e121b] dark:text-white tracking-tighter text-[56px] font-extrabold leading-[0.9] text-left">
          SUNGEUN<br/>KIM<span className="text-primary">.</span>
        </h1>
      </div>
      
      {/* Role Description */}
      <div className="mt-12 max-w-[280px]">
        <p className="text-[#4e6797] dark:text-slate-400 text-lg font-light leading-relaxed">
          Computer Science student interested in web and game projects
        </p>
      </div>
      
      {/* CTA Action */}
      <div className="mt-16 flex items-center gap-4">
        <a 
          href="#projects"
          className="flex items-center justify-center rounded-full h-12 w-12 bg-primary text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
        <span className="text-[11px] uppercase tracking-[0.15em] font-bold text-background-dark dark:text-background-light">
          Explore work
        </span>
      </div>
      
      {/* Visual Detail Elements */}
      <div className="fixed top-1/2 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="fixed bottom-0 -left-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10"></div>
    </main>
  );
}
