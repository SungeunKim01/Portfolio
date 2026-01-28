import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`w-full pt-8 pb-4 px-6 flex justify-end items-center sticky top-0 z-50 transition-colors duration-300 ${
      isScrolled 
        ? 'bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md' 
        : 'bg-transparent'
    }`}>
      <nav className="flex gap-6">
        <a 
          className="text-[10px] uppercase tracking-[0.2em] font-bold text-background-dark dark:text-background-light hover:text-primary transition-colors" 
          href="#projects"
        >
          Projects
        </a>
        <a 
          className="text-[10px] uppercase tracking-[0.2em] font-bold text-background-dark dark:text-background-light hover:text-primary transition-colors" 
          href="#skills"
        >
          Skills
        </a>
        <a 
          className="text-[10px] uppercase tracking-[0.2em] font-bold text-background-dark dark:text-background-light hover:text-primary transition-colors" 
          href="#contact"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
