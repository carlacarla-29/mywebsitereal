'use client';

import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Skill {
  category: string;
  description: string;
  tech: TechItem[];
  colors: string;
}

interface TechItem {
  name: string;
  logo: string;
}

export default function Skills() {
  const titleAnimation = useScrollAnimation({ threshold: 0.3 });
  const gridAnimation = useScrollAnimation({ threshold: 0.1 });

  const skills: Skill[] = [
    {
      category: 'Front-End Development',
      description: 'Building responsive web interfaces with modern frameworks',
      tech: [
        { name: 'HTML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
        { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      ],
      colors: 'from-orange-500 to-red-500',
    },
    {
      category: 'Back-End Development',
      description: 'Creating server-side applications and APIs',
      tech: [
        { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Express', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      ],
      colors: 'from-green-500 to-emerald-500',
    },
    {
      category: 'Programming Languages',
      description: 'Working with multiple languages for diverse projects',
      tech: [
        { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
        { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg' },
      ],
      colors: 'from-blue-500 to-cyan-500',
    },
    {
      category: 'Database Management',
      description: 'Designing and managing efficient databases',
      tech: [
        { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      ],
      colors: 'from-purple-500 to-pink-500',
    },
    {
      category: 'UI/UX Design',
      description: 'Creating user-friendly and visually appealing interfaces',
      tech: [
        { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
        { name: 'Photoshop', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg' },
      ],
      colors: 'from-pink-500 to-rose-500',
    },
    {
      category: 'Version Control',
      description: 'Collaborating on code with Git and GitHub',
      tech: [
        { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      ],
      colors: 'from-indigo-500 to-purple-500',
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center px-4 py-16 sm:py-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div
          ref={titleAnimation.ref}
          className={`text-center mb-12 sm:mb-16 ${
            titleAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills that fuel my <span className="text-gray-600">passion</span>
          </h2>
          <p className="text-gray-700 text-sm sm:text-base">
            Growing my expertise as a BSIT student
          </p>
          <div className="w-20 h-1 bg-gray-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div
          ref={gridAnimation.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 ${
            gridAnimation.isVisible ? 'animate-slide-in-up' : 'opacity-0'
          }`}
        >
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-gray-300 hover:border-gray-400 transition-all hover:transform hover:scale-105 shadow-sm"
              style={{
                animationDelay: gridAnimation.isVisible ? `${index * 0.1}s` : '0s'
              }}
            >
              {/* Tech Logos */}
              <div className="flex flex-wrap justify-center gap-3 mb-5">
                {skill.tech.map((tech, i) => (
                  <div
                    key={i}
                    className="relative group/logo"
                    title={tech.name}
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center bg-gray-100 backdrop-blur-sm rounded-lg p-2 hover:bg-gray-200 transition-all hover:scale-110">
                      <img
                        src={tech.logo}
                        alt={`${tech.name} logo`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          // Fallback if image fails to load
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = `
                            <span class="text-gray-900 text-xs font-semibold">${tech.name}</span>
                          `;
                        }}
                      />
                    </div>
                    {/* Tooltip */}
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/logo:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                      {tech.name}
                    </div>
                  </div>
                ))}
              </div>

              {/* Category Badge */}
              <div className="flex justify-center mb-3">
                <div className={`px-3 py-1 bg-gradient-to-r ${skill.colors} rounded-full text-white text-xs font-semibold shadow-lg`}>
                  {skill.category}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-xs sm:text-sm text-center leading-relaxed">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
