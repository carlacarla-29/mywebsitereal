'use client';

import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  const titleAnimation = useScrollAnimation({ threshold: 0.3 });
  const leftAnimation = useScrollAnimation({ threshold: 0.2 });
  const rightAnimation = useScrollAnimation({ threshold: 0.2 });

  return (
    <section
      id="about"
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
            About <span className="text-gray-600">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gray-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div
            ref={leftAnimation.ref}
            className={`relative ${
              leftAnimation.isVisible ? 'animate-fade-in-left' : 'opacity-0'
            }`}
          >
            <div
              className="w-full h-80 sm:h-96 rounded-2xl bg-gradient-to-br from-gray-300 to-gray-400 opacity-20 blur-3xl absolute"
              aria-hidden="true"
            ></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-300 hover:border-gray-400 transition-all shadow-sm">
              <div
                className="text-6xl sm:text-8xl mb-4 sm:mb-6 text-center"
                aria-hidden="true"
              >
                🎓
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 text-center">
                3rd Year BSIT Student
              </h3>
              <p className="text-gray-700 text-sm sm:text-base text-center">
                Passionate about technology and innovation
              </p>
            </div>
          </div>

          <div
            ref={rightAnimation.ref}
            className={`space-y-4 sm:space-y-6 ${
              rightAnimation.isVisible ? 'animate-fade-in-right' : 'opacity-0'
            }`}
          >
            <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
              Based in Cebu, Philippines, I&apos;m driven by curiosity and a love for technology. 
              I create simple, functional, and visually striking digital experiences. As a
              student, I&apos;m always learning and exploring new ideas.
            </p>

            <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
              The fusion of my passion for design, development, and seamless
              user experiences places me at the intersection of creativity and
              technology in the digital world.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-5 border border-gray-300 hover:border-gray-400 transition-all hover:transform hover:scale-105 shadow-sm">
                <div className="text-2xl sm:text-3xl mb-2" aria-hidden="true">
                  📚
                </div>
                <h4 className="text-gray-900 font-semibold text-sm sm:text-base mb-1">
                  Always Learning
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Exploring new technologies
                </p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-5 border border-gray-300 hover:border-gray-400 transition-all hover:transform hover:scale-105 shadow-sm">
                <div className="text-2xl sm:text-3xl mb-2" aria-hidden="true">
                  🚀
                </div>
                <h4 className="text-gray-900 font-semibold text-sm sm:text-base mb-1">
                  Innovative
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm">
                  Creating unique solutions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
