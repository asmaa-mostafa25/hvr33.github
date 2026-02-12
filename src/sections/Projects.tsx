import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  featured?: boolean;
}

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects: Project[] = [
    {
      title: 'Employee Management System',
      description: 'Enterprise-level desktop system built with C#, EF Core, and SQL Server featuring authentication, soft delete strategy, and layered architecture. Designed for HR departments to efficiently manage employee data with role-based access control.',
      image: '/project-employee.jpg',
      technologies: ['C#', '.NET Framework', 'EF Core', 'SQL Server', 'WinForms'],
      githubUrl: 'https://github.com/hvr33',
      featured: true,
    },
    {
      title: 'E-Commerce System',
      description: 'Database-driven application demonstrating secure data handling, CRUD operations, and scalable system design using .NET technologies. Features product catalog, shopping cart, order management, and payment integration.',
      image: '/project-ecommerce.jpg',
      technologies: ['C#', 'ASP.NET Core', 'SQL Server', 'ADO.NET', 'Clean Architecture'],
      githubUrl: 'https://github.com/hvr33',
      featured: true,
    },
  ];

  return (
    <section 
      ref={sectionRef}
      id="projects" 
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-slate-900">
        <div className="gradient-orb w-[500px] h-[500px] bg-blue-500/10 top-0 left-0" />
        <div className="gradient-orb w-[400px] h-[400px] bg-cyan-500/10 bottom-0 right-0" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className={`inline-block text-blue-500 font-semibold text-sm tracking-wider uppercase transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            Portfolio
          </span>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            Featured <span className="text-blue-500">Projects</span>
          </h2>
          <p className={`text-slate-400 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            Showcasing my expertise through real-world applications built with 
            modern technologies and best practices.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${(index + 1) * 200}ms` }}

            >
              {/* Card */}
              <div className="relative glass rounded-3xl overflow-hidden card-hover">
                {/* Image Container */}
                <div className="relative h-64 sm:h-80 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                  
                  {/* Featured badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-blue-500/90 text-white text-xs font-semibold">
                      Featured
                    </div>
                  )}

                  {/* Hover content overlay */}
                  <div className="absolute inset-0 flex items-end p-6">
                    <div className="w-full">
                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        {project.technologies.map((tech) => (
                          <span 
                            key={tech}
                            className="px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-slate-300 text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </div>
                  
                  <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-slate-700 text-slate-300 hover:bg-blue-600 hover:border-blue-500 hover:text-white transition-all duration-300"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-slate-700 text-slate-300 hover:bg-blue-600 hover:border-blue-500 hover:text-white transition-all duration-300"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.open('https://github.com/hvr33', '_blank')}
            className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:border-blue-500 px-8 py-6 text-base font-medium rounded-xl transition-all duration-300"
          >
            <Github className="w-5 h-5 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
