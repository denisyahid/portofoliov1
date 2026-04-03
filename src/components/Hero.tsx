import { useState, useEffect } from 'react';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const fullText = 'WEB DEVELOPER';
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden animated-gradient">
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${100 + Math.random() * 20}%`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="md:w-1/2 text-center md:text-left animate-slide-up">
            <div className="mb-4">
              <span className="inline-block px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-400 text-sm font-semibold mb-4">
                👋 Welcome to my portfolio
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              Hi, I'm{' '}
              <span className="gradient-text">Deni Sahidin</span>
            </h1>
            
            <h2 className="text-3xl md:text-5xl font-bold text-gray-300 mb-6">
              {typedText}
              <span className="animate-pulse">|</span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Passionate about creating beautiful, functional, and user-friendly websites. 
              Currently <span className="text-green-400 font-semibold">available for freelance</span> projects.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a href="#projects" className="btn-primary">
                View My Work
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-8 justify-center md:justify-start">
              <a 
                href="https://github.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-purple-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-6.24 0-1.38.465-2.52 1.23-3.42.375-.945-.075-2.085-1.095-2.07-.84 0-1.515.78-1.515 1.875 0 1.305.675 2.145 1.365 2.34-.09.375-.345.765-.525 1.155-.465.195-1.635.675-2.355-.81-.435-.885-.87-.945-1.185-.9-.915.075-.63 1.38.45 1.98.315.18.675.585.765 1.095.15.855.51 1.035 1.08.765 2.04-.96 3.48-.735 4.125-.63.075-.54.285-1.035.555-1.44-1.935-.27-4.02-.96-4.02-4.5 0-.99.33-1.89.87-2.61-.165-.27-.69-1.335.15-2.79 0 0 .885-.285 2.91 1.08.84-.24 1.74-.345 2.64-.345.9 0 1.8.105 2.64.345 2.025-1.38 2.91-1.08 2.91-1.08.84 1.455.315 2.52.15 2.79.54.72.87 1.605.87 2.61 0 3.555-2.085 4.23-4.035 4.5.33.285.615.84.615 1.695 0 1.23-.015 2.22-.015 2.52 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="mailto:deni@example.com"
                className="w-12 h-12 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12.713l-11.985-9.713h23.97L12 12.713zM0 20.287V2.713l12 9.725 12-9.725v17.574H0zm12-10.863L.015 2.013h23.97L12 9.424z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="md:w-1/2 flex justify-center md:justify-end animate-float">
            <div className="relative">
              {/* Outer glow rings */}
              <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-ping" style={{ animationDuration: '3s' }}></div>
              <div className="absolute inset-4 rounded-full border-2 border-blue-500/30 animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }}></div>
              <div className="absolute inset-8 rounded-full border-2 border-pink-500/30 animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>
              
              {/* Main image container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500/50 glow">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">👨‍💻</div>
                    <p className="text-gray-400 text-sm">Your Photo Here</p>
                  </div>
                </div>
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-2 rounded-full text-white font-semibold text-sm shadow-lg animate-bounce-slow">
                ✓ Available
              </div>
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-blue-500 to-cyan-600 px-4 py-2 rounded-full text-white font-semibold text-sm shadow-lg animate-bounce-slow" style={{ animationDelay: '1s' }}>
                ★ Freelance
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors">
          <span className="text-sm mb-2">Scroll Down</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  );
}
