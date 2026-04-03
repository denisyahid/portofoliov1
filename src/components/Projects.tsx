export default function Projects() {
  const projects = [
    {
      title: 'Sistem Absensi',
      description: 'Aplikasi absensi digital dengan fitur face recognition, laporan real-time, dan integrasi database.',
      icon: '📅',
      tags: ['React', 'Node.js', 'MySQL'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Sistem Inventaris',
      description: 'Manajemen inventaris barang dengan tracking stok, laporan, dan notifikasi otomatis.',
      icon: '📦',
      tags: ['Vue.js', 'Laravel', 'PostgreSQL'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Aplikasi Keuangan Rumah Sakit',
      description: 'Sistem manajemen keuangan rumah sakit dengan fitur billing, insurance claim, dan financial reporting.',
      icon: '💰',
      tags: ['React', 'Express', 'MongoDB'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Website Rumah Sakit',
      description: 'Website resmi rumah sakit dengan fitur booking online, informasi dokter, dan portal pasien.',
      icon: '🏥',
      tags: ['Next.js', 'Tailwind', 'MySQL'],
      color: 'from-red-500 to-orange-500',
    },
    {
      title: 'Sistem Pengaduan',
      description: 'Platform pengaduan masyarakat dengan tracking status, notifikasi, dan dashboard admin.',
      icon: '📢',
      tags: ['React', 'Node.js', 'PostgreSQL'],
      color: 'from-yellow-500 to-amber-500',
    },
    {
      title: 'Backend Rumah Sakit',
      description: 'RESTful API untuk sistem rumah sakit dengan microservices architecture.',
      icon: '⚙️',
      tags: ['Node.js', 'Express', 'Redis'],
      color: 'from-indigo-500 to-purple-500',
    },
    {
      title: 'Hotel CRS System',
      description: 'Central Reservation System untuk hotel dengan manajemen kamar, rate, dan availability.',
      icon: '🏨',
      tags: ['React', 'Node.js', 'MySQL'],
      color: 'from-pink-500 to-rose-500',
      status: 'In Progress',
    },
    {
      title: 'Booking Engine',
      description: 'Engine booking online untuk hotel dengan integrasi payment gateway dan channel manager.',
      icon: '🔖',
      tags: ['TypeScript', 'Express', 'Stripe'],
      color: 'from-cyan-500 to-blue-500',
      status: 'In Progress',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">
            Here are some of the projects I've worked on
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 card-hover animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Status Badge */}
              {project.status && (
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/50 rounded-full text-yellow-400 text-xs font-semibold">
                    {project.status}
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {project.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 bg-gray-700/50 rounded-full text-sm text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover Effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}></div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            View More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
