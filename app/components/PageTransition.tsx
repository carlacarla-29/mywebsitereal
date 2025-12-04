'use client';

import { useEffect, useState } from 'react';

export default function PageTransition() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading and then fade out
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 seconds loading screen

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 transition-opacity duration-1000 ${
        isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="text-center">
        {/* Animated Logo/Icon */}
        <div className="mb-8 animate-bounce">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-gray-600 to-gray-400 flex items-center justify-center text-5xl shadow-2xl">
            👨‍💻
          </div>
        </div>

        {/* Loading Text */}
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 animate-pulse">
          <span className="text-gray-400"></span>
        </h1>

        {/* Loading Bar */}
        <div className="w-64 h-1 bg-gray-700 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-gray-400 to-white rounded-full animate-loading-bar"></div>
        </div>

        <p className="text-gray-400 text-sm mt-4 animate-pulse">
          Loading experience...
        </p>
      </div>
    </div>
  );
}
