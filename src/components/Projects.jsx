import React from 'react';

const projects = [
  {
    number: '01',
    title: 'Video Game Trends Analyzer',
    description: 'A full-stack web app that visualizes video game sales data alongside Google search trends to explore patterns across years, regions, platforms, and genres.',
    link: 'https://github.com/SungeunKim01/video-game-trends-analyzer'
  },
  {
    number: '02',
    title: 'Mobile Library',
    description: 'An Android reading app that lets users download books by URL, parse HTML content, search across chapters, and read books with a structured chapter-based reader.',
    link: 'https://github.com/SungeunKim01/Mobile-Library'
  },
  {
    number: '03',
    title: 'The Ripple Effect',
    description: 'A grid-based strategy game built during GameJam 2026 where players place buildings and infrastructure, creating ripple effects that impact the environment, economy, and happiness over time.',
    link: 'https://github.com/SungeunKim01/The-Ripple-Effect'
  },
  {
    number: '04',
    title: 'Metro Trip Planner',
    description: 'A trip-planning application that helps users find efficient metro routes by calculating stops, transfers, and travel paths between stations.',
    link: 'https://github.com/SungeunKim01/Metro-Trip-Planner'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="bg-background-light dark:bg-background-dark">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-[#0e121b] dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary">Projects</h2>
          <div className="w-6"></div>
        </div>
      </header>

      <main className="flex flex-col px-6 pt-12 pb-32">
        {/* Editorial Project List */}
        {projects.map((project, index) => (
          <div key={index} className="flex flex-col mb-24">
            <div className="mb-4">
              <span className="text-6xl font-extralight tracking-tighter text-primary/30 dark:text-primary/40">
                {project.number}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-4xl font-black tracking-tight leading-none text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-lg text-gray-500 dark:text-gray-400 font-normal leading-relaxed max-w-[90%]">
                {project.description}
              </p>
              <div className="mt-4">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary font-semibold text-lg hover:gap-4 transition-all group"
                >
                  View Project
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </main>
    </section>
  );
}
