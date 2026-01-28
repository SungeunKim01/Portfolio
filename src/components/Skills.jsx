import React from 'react';

const skillCategories = [
  {
    category: 'Frontend Development',
    skills: ['React', 'JavaScript', 'HTML/CSS', 'Vite']
  },
  {
    category: 'Backend & Tools',
    skills: ['Node.js', 'Express', 'Python', 'Java', 'C#', 'Docker', 'MongoDB', 'PostgreSQL', 'GitLab', 'GitHub', 'VS Code']
  },
  {
    category: 'Soft Skills',
    skills: ['Great team player', 'Time management and adaptability', 'Ability to work under pressure', 'Detail-oriented', 'Strong responsibility']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="bg-background-light dark:bg-background-dark min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-20">
        {/* Top Navigation */}
        <nav className="flex items-center bg-background-light dark:bg-background-dark p-4 justify-between sticky top-0 z-10">
          <div className="text-[#0e121b] dark:text-white flex size-12 shrink-0 items-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </div>
          <h2 className="text-[#0e121b] dark:text-white text-sm font-bold uppercase tracking-[0.2em] flex-1 text-center">
            Skills
          </h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex cursor-pointer items-center justify-center rounded-lg h-12 bg-transparent text-[#0e121b] dark:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="px-6 pt-8 max-w-md mx-auto w-full">
          {/* Section Label (MetaText) */}
          <div className="mb-12">
            <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">Capabilities</p>
            <h1 className="text-4xl font-bold tracking-tight text-[#0e121b] dark:text-white leading-[1.1]">
              Tools for the <br/><span className="text-primary/80">modern web.</span>
            </h1>
            <p className="mt-6 text-[#4e6797] dark:text-gray-400 text-base leading-relaxed max-w-[85%]">
              Focusing on clean code, user experience, and building scalable applications for web and games.
            </p>
          </div>

          {/* Categories Section */}
          <div className="space-y-12">
            {skillCategories.map((category, index) => (
              <section key={index} className="border-t border-gray-200 dark:border-gray-800 pt-6">
                <h3 className="text-[#0e121b] dark:text-white text-lg font-bold mb-4 flex items-center gap-2">
                  {category.category}
                </h3>
                <div className="skill-list font-mono text-sm text-[#4e6797] dark:text-gray-400">
                  {category.skills.map((skill, skillIndex) => (
                    <React.Fragment key={skillIndex}>
                      <span className="hover:text-primary cursor-default transition-colors">
                        {skill}
                      </span>
                      {skillIndex < category.skills.length - 1 && ', '}
                    </React.Fragment>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>
    </section>
  );
}
