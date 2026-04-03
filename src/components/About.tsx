export default function About() {
  const stats = [
    { value: '5+', label: 'Years Experience', icon: '🎯' },
    { value: '50+', label: 'Projects Completed', icon: '✅' },
    { value: '30+', label: 'Happy Clients', icon: '😊' },
    { value: '100%', label: 'Client Satisfaction', icon: '⭐' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative animate-slide-up">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl opacity-20 animate-float"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
              
              {/* Main image container */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="text-9xl mb-4">👨‍💻</div>
                  <p className="text-gray-400">Photo Coming Soon</p>
                </div>
              </div>
              
              {/* Experience Badge */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl p-6 shadow-xl animate-bounce-slow">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white">5+</div>
                  <div className="text-white/80 text-sm">Years Experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <span className="inline-block px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-400 text-sm font-semibold mb-4">
              About Me
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Hi, I'm <span className="gradient-text">Deni Sahidin</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              A passionate <span className="text-purple-400 font-semibold">Web Developer</span> with extensive experience in building modern, 
              scalable web applications. I specialize in creating beautiful and functional websites that help businesses grow.
            </p>
            
            <p className="text-gray-400 mb-8 leading-relaxed">
              Currently working as a <span className="text-green-400 font-semibold">Freelance Developer</span>, I have successfully delivered 
              numerous projects ranging from attendance systems, inventory management, hospital financial applications, 
              to hotel reservation systems. I'm dedicated to writing clean, efficient code and delivering projects on time.
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <div className="text-purple-400 text-2xl mb-2">💼</div>
                <div className="text-white font-semibold">Web Developer</div>
                <div className="text-gray-400 text-sm">Profession</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <div className="text-green-400 text-2xl mb-2">✓</div>
                <div className="text-white font-semibold">Available</div>
                <div className="text-gray-400 text-sm">Freelance Status</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <div className="text-blue-400 text-2xl mb-2">📍</div>
                <div className="text-white font-semibold">Indonesia</div>
                <div className="text-gray-400 text-sm">Location</div>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
                <div className="text-yellow-400 text-2xl mb-2">📧</div>
                <div className="text-white font-semibold">Open to Work</div>
                <div className="text-gray-400 text-sm">Availability</div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center bg-gray-800/30 rounded-xl p-4 border border-gray-700 hover:border-purple-500/50 transition-colors"
                >
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-gray-400 text-xs md:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Download CV Button */}
            <div className="mt-8">
              <a href="#" className="btn-secondary inline-flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
