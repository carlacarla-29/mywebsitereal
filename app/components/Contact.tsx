'use client';

import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const titleAnimation = useScrollAnimation({ threshold: 0.3 });
  const cardsAnimation = useScrollAnimation({ threshold: 0.2 });
  const formAnimation = useScrollAnimation({ threshold: 0.2 });

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-4 py-16 sm:py-20"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div
          ref={titleAnimation.ref}
          className={`text-center mb-8 sm:mb-12 ${
            titleAnimation.isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <p className="text-gray-600 text-xs sm:text-sm font-medium mb-2">
            That&apos;s all for now.
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Got a project in mind?
            <br />
            Let&apos;s talk
          </h2>
          <div className="w-20 h-1 bg-gray-400 mx-auto rounded-full mt-4"></div>
        </div>

        <div
          ref={cardsAnimation.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12 ${
            cardsAnimation.isVisible ? 'animate-slide-in-up' : 'opacity-0'
          }`}
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-gray-300 hover:border-gray-400 transition-all hover:transform hover:scale-105 shadow-sm">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4" aria-hidden="true">
              
            </div>
            <h3 className="text-gray-900 font-semibold mb-2 text-base sm:text-lg">
              Email
            </h3>
            <a
              href="mailto:carlianrapada@gmail.com"
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm sm:text-base break-all"
            >
              kianrapada4@gmail.com
            </a>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-gray-300 hover:border-gray-400 transition-all hover:transform hover:scale-105 shadow-sm">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4" aria-hidden="true">
              
            </div>
            <h3 className="text-gray-900 font-semibold mb-2 text-base sm:text-lg">
              Phone
            </h3>
            <a
              href="tel:+639123456789"
              className="text-gray-700 hover:text-gray-900 transition-colors text-sm sm:text-base"
            >
              (+63) 9937735150
            </a>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 sm:p-6 border border-gray-300 hover:border-gray-400 transition-all hover:transform hover:scale-105 shadow-sm sm:col-span-2 lg:col-span-1">
            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4" aria-hidden="true">
              
            </div>
            <h3 className="text-gray-900 font-semibold mb-2 text-base sm:text-lg">
              Location
            </h3>
            <p className="text-gray-700 text-sm sm:text-base">
              Purok ISKP, Buagsong
              <br />
              Cordova, Cebu, Philippines
            </p>
          </div>
        </div>

        <div
          ref={formAnimation.ref}
          className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-300 shadow-sm ${
            formAnimation.isVisible ? 'animate-scale-in' : 'opacity-0'
          }`}
        >
          <form
            className="space-y-4 sm:space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-gray-900 font-medium mb-2 text-sm sm:text-base"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 text-sm sm:text-base placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-900 font-medium mb-2 text-sm sm:text-base"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 text-sm sm:text-base placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-gray-900 font-medium mb-2 text-sm sm:text-base"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                className="w-full px-4 py-2.5 sm:py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 text-sm sm:text-base placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 sm:px-8 py-2.5 sm:py-3 bg-gray-900 hover:bg-gray-800 text-white text-sm sm:text-base rounded-full font-medium transition-all transform hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
