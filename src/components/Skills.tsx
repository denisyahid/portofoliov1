export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React / Next.js', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Alpine.js', level: 80 },
        { name: 'HTML/CSS', level: 95 },
      ],
      icon: '🎨',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Express.js', level: 90 },
        { name: 'PHP / Laravel', level: 85 },
        { name: 'RESTful API', level: 92 },
        { name: 'Microservices', level: 75 },
      ],
      icon: '⚙️',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Database',
      skills: [
        { name: 'MySQL', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MongoDB', level: 80 },
        { name: 'Redis', level: 75 },
      ],
      icon: '🗄️',
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git / GitHub', level: 90 },
        { name: 'Docker', level: 70 },
        { name: 'AWS', level: 65 },
        { name: 'Figma', level: 75 },
        { name: 'Linux', level: 80 },
      ],
      icon: '🛠️',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies and best practices.',
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Websites that look and work perfectly on all devices and screen sizes.',
    },
    {
      icon: '🔌',
      title: 'API Development',
      description: 'RESTful and GraphQL APIs designed for scalability and performance.',
    },
    {
      icon: '🚀',
      title: 'Performance Optimization',
      description: 'Speed up your existing applications and improve user experience.',
    },
    {
      icon: '🔧',
      title: 'Bug Fixing',
      description: 'Quick and efficient troubleshooting and fixing of web applications.',
    },
    {
      icon: '📊',
      title: 'Database Design',
      description: 'Efficient database architecture and optimization for your applications.',
    },
  ];

  return (
    <>
      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-800">
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="section-title">Skills & Expertise</h2>
            <p className="section-subtitle">
              Technologies and tools I use to bring ideas to life
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, catIndex) => (
              <div
                key={catIndex}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 animate-scale-in"
                style={{ animationDelay: `${catIndex * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-2xl`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-300 text-sm font-medium">{skill.name}</span>
                        <span className="text-purple-400 text-sm font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="section-title">Services</h2>
            <p className="section-subtitle">
              What I can do for you
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 card-hover animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
