'use client';

import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Project {
  title: string;
  description: string;
  tags: string[];
  demoLink?: string;
  githubLink?: string;
  isLive?: boolean;
  embedUrl?: string;
}

interface ProjectsProps {
  scrollToSection: (section: string) => void;
}

export default function Projects({ scrollToSection }: ProjectsProps) {
  const titleAnimation = useScrollAnimation({ threshold: 0.3 });
  const gridAnimation = useScrollAnimation({ threshold: 0.1 });
  const buttonAnimation = useScrollAnimation({ threshold: 0.3 });
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  const projects: Project[] = [
    {
      title: 'Hotel Booking System',
      description:
        'A PHP-based hotel booking system with automatic room setup, booking, checkout, and file handling. Designed to manage reservations and room availability efficiently.',
      tags: ['PHP', 'MySQL', 'File I/O'],
      githubLink: 'https://github.com/yourusername/hotel-booking-system',
      isLive: false,
    },
    {
      title: 'Mini EcoMarket System',
      description:
        'A C# console application that simulates a local eco-market using object-oriented programming, collections, exception handling, and file-based data storage.',
      tags: ['C#', 'OOP', 'File Handling'],
      githubLink: 'https://github.com/yourusername/mini-ecomarket-system',
      isLive: false,
    },
    {
      title: 'Reusable React Components',
      description: 'Managing Data with Props and List Rendering.',
      tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
      demoLink: 'https://apps-dev-one.vercel.app',
      githubLink: 'https://github.com/Prncsmth/3a-apps-dev',
      isLive: true,
      embedUrl: 'https://apps-dev-one.vercel.app',
    },
    {
      title: 'Ice Cream Shop E-Commerce Web App',
      description:
        'A frontend React e-commerce project that highlights component reusability, data-driven UI rendering, and modern React fundamentals such as props and array mapping.',
      tags: ['React', 'JavaScript', 'CSS'],
      demoLink: 'https://ecommerce-icecream-shop.vercel.app',
      githubLink: 'https://github.com/carlacarla-29/practice',
      isLive: true,
      embedUrl: 'https://ecommerce-icecream-shop.vercel.app',
    },
    {
      title: 'CPU Scheduler Simulator',
      description:
        'An interactive app that visualizes CPU scheduling algorithms, showing how processes are managed and how different strategies affect performance.',
      tags: ['React', 'Algorithms', 'TypeScript'],
      demoLink: '/cpu-scheduler',
      isLive: true,
      embedUrl: '/cpu-scheduler',
    },
  ];

  const toggleProject = (index: number) => {
    setExpandedProject(expandedProject === index ? null : index);
  };

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center px-4 py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Title */}
        <div
          ref={titleAnimation.ref}
          className={`text-center mb-12 sm:mb-16 ${
            titleAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Impressive <span className="text-gray-600">Works</span>
          </h2>
          <p className="text-gray-700 text-sm sm:text-base mb-4">
            Projects that showcase my passion for design and development
          </p>
          <div className="w-20 h-1 bg-gray-400 mx-auto rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div
          ref={gridAnimation.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 ${
            gridAnimation.isVisible ? 'animate-slide-in-up' : 'opacity-0'
          }`}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-300 hover:border-gray-400 transition-all shadow-sm flex flex-col ${
                expandedProject === index ? 'sm:col-span-2' : ''
              }`}
              style={{
                animationDelay: gridAnimation.isVisible
                  ? `${index * 0.15}s`
                  : '0s',
              }}
            >
              {/* Card Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-700 text-sm sm:text-base mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full text-xs sm:text-sm border border-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Expanded View Toggle */}
                {project.isLive && expandedProject === index && (
                  <div className="mb-5 rounded-xl overflow-hidden border border-gray-300 shadow-sm">
                    <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] bg-gray-100">
                      <iframe
                        src={project.embedUrl}
                        className="w-full h-full border-0"
                        title={project.title}
                        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-popups-to-escape-sandbox"
                      />
                      <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                        LIVE
                      </div>
                    </div>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-3 mt-auto flex-wrap">
                  {project.isLive && (
                    <button
                      onClick={() => toggleProject(index)}
                      className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:scale-105 transition flex items-center gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={
                            expandedProject === index
                              ? 'M6 18L18 6M6 6l12 12'
                              : 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                          }
                        />
                      </svg>
                      {expandedProject === index ? 'Close' : 'Preview'}
                    </button>
                  )}

                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-700 text-white rounded-full text-sm font-medium hover:scale-105 transition flex items-center gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      Open
                    </a>
                  )}

                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 border-2 border-gray-900 text-gray-900 rounded-full text-sm font-medium hover:bg-gray-900 hover:text-white transition flex items-center gap-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          ref={buttonAnimation.ref}
          className={`text-center ${
            buttonAnimation.isVisible ? 'animate-scale-in' : 'opacity-0'
          }`}
        >
          <button
            onClick={() => scrollToSection('contact')}
            className="px-6 sm:px-8 py-2.5 sm:py-3 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white rounded-full font-medium transition hover:scale-105"
          >
            Want to Collaborate?
          </button>
        </div>
      </div>
    </section>
  );
}
