import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="bg-background-light dark:bg-background-dark">
      {/* Top Navigation Bar */}
      <div className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="text-[#0e121b] dark:text-white flex size-12 shrink-0 items-center justify-start">
          <svg className="w-6 h-6 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </div>
        <h2 className="text-[#0e121b] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Contact
        </h2>
        <div className="size-12"></div> {/* Spacer for symmetry */}
      </div>

      {/* Main Content Container */}
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <div className="pt-24 pb-12 px-6">
          <h1 className="text-[#0e121b] dark:text-white editorial-heading text-[64px] font-extrabold text-center uppercase">
            GET IN<br/>TOUCH
          </h1>
        </div>

        {/* Description / Subtext */}
        <div className="px-8 pb-16 text-center">
          <p className="text-[#4e6797] dark:text-gray-400 text-base font-normal leading-relaxed max-w-xs mx-auto">
            Currently available for new projects and collaborations. <br /> Let's build something exceptional.
          </p>
        </div>

        {/* Minimalist Links Section */}
        <div className="flex flex-col items-center gap-8 py-10">
          {/* Email Link */}
          <a className="group" href="mailto:sungeunkim0510@gmail.com">
            <p className="text-primary text-xl font-medium leading-normal link-underline underline decoration-primary/30 group-hover:decoration-primary transition-all duration-300 uppercase tracking-widest">
              Email
            </p>
          </a>

          {/* GitHub Link */}
          <a className="group" href="https://github.com/SungeunKim01" target="_blank" rel="noopener noreferrer">
            <p className="text-primary text-xl font-medium leading-normal link-underline underline decoration-primary/30 group-hover:decoration-primary transition-all duration-300 uppercase tracking-widest">
              GitHub
            </p>
          </a>

          {/* GitLab Link */}
          <a className="group" href="https://gitlab.com/sungeunkim01" target="_blank" rel="noopener noreferrer">
            <p className="text-primary text-xl font-medium leading-normal link-underline underline decoration-primary/30 group-hover:decoration-primary transition-all duration-300 uppercase tracking-widest">
              GitLab
            </p>
          </a>

          {/* LinkedIn Link */}
          <a className="group" href="https://www.linkedin.com/in/sungeun-kim-50a643334?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer">
            <p className="text-primary text-xl font-medium leading-normal link-underline underline decoration-primary/30 group-hover:decoration-primary transition-all duration-300 uppercase tracking-widest">
              LinkedIn
            </p>
          </a>
        </div>

        {/* Massive Bottom Padding / Footer Area */}
        <footer className="mt-auto pt-32 pb-16 px-6 text-center">
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
            <p className="text-[#4e6797] dark:text-gray-500 text-xs font-medium tracking-widest uppercase">
              © 2026 Sungeun Kim
            </p>
            <div className="mt-4 flex justify-center gap-4">
              <span className="size-1 rounded-full bg-primary/40"></span>
              <span className="size-1 rounded-full bg-primary/40"></span>
              <span className="size-1 rounded-full bg-primary/40"></span>
            </div>
          </div>
          {/* Extra padding for iOS Home Indicator */}
          <div className="h-8"></div>
        </footer>
      </div>
    </section>
  );
}
