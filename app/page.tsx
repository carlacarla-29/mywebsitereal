'use client';

import { useState, useEffect } from 'react';
import PageTransition from './components/PageTransition';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Set loaded state after page transition
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      {/* Page Loading Transition */}
      <PageTransition />

      <main className="min-h-screen w-full bg-gradient-to-br from-gray-200 via-gray-100 to-white" style={{backgroundColor: '#D1D1D1'}}>
        <Navigation
          isScrolled={isScrolled}
          isMenuOpen={isMenuOpen}
          activeSection={activeSection}
          setIsMenuOpen={setIsMenuOpen}
          scrollToSection={scrollToSection}
        />

        <div className={isLoaded ? 'animate-fade-in' : 'opacity-0'}>
          <Hero scrollToSection={scrollToSection} />
        </div>

        <div className={isLoaded ? 'animate-fade-in-delay-1' : 'opacity-0'}>
          <About />
        </div>

        <div className={isLoaded ? 'animate-fade-in-delay-2' : 'opacity-0'}>
          <Skills />
        </div>

        <div className={isLoaded ? 'animate-fade-in-delay-3' : 'opacity-0'}>
          <Projects scrollToSection={scrollToSection} />
        </div>

        <div className={isLoaded ? 'animate-fade-in-delay-3' : 'opacity-0'}>
          <Contact />
        </div>

        <Footer />

        {/* Scroll to Top Button */}
        <button
          onClick={() => scrollToSection('home')}
          className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 p-3 sm:p-4 bg-gray-900 hover:bg-gray-800 text-white rounded-full shadow-lg transition-all transform z-40 ${
            isScrolled ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
          aria-label="Scroll to top"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      </main>
    </>
  );
}
