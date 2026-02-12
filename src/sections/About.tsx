import { useEffect, useRef, useState } from 'react';
import { Code2, Database, Layers, Lightbulb } from 'lucide-react';

const About = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const highlights = [
    { icon: Code2, label: 'C#', description: 'Modern Language' },
    { icon: Layers, label: '.NET Core', description: 'Framework' },
    { icon: Database, label: 'SQL Server', description: 'Database' },
    { icon: Lightbulb, label: 'Clean Architecture', description: 'Design' },
  ];

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-slate-900">
        <div className="gradient-orb w-[500px] h-[500px] bg-blue-500/10 top-0 right-0" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden shadow-elevated">
                <img 
                  src="/about-image.jpg" 
                  alt="Working environment"
                  className="w-full h-auto object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              </div>
              
              {/* Experience card */}
              <div className="absolute -bottom-6 -right-6 glass rounded-2xl p-6 shadow-card">
                <div className="text-center">
                  <span className="text-4xl font-bold text-blue-500">1</span>
                  <p className="text-slate-400 text-sm mt-1">Year of<br/>Experience</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-blue-500/30 rounded-2xl" />
              <div className="absolute -bottom-4 left-1/4 w-16 h-16 bg-blue-500/10 rounded-xl" />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            {/* Section label */}
            <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              <span className="text-blue-500 font-semibold text-sm tracking-wider uppercase">About Me</span>
            </div>

            {/* Heading */}
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 leading-tight transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              Passionate .NET Developer
              <span className="text-blue-500"> Crafting Digital Solutions</span>
            </h2>

            {/* Description */}
            <div className={`space-y-4 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              <p className="text-slate-400 text-lg leading-relaxed">
                I am a dedicated .NET Developer with a strong foundation in software engineering 
                principles and a passion for building robust, scalable applications. My expertise 
                spans across desktop and web development, with a focus on creating efficient 
                solutions that solve real-world problems.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                I specialize in Clean Architecture, SOLID principles, and modern .NET technologies. 
                My approach combines technical excellence with a deep understanding of business 
                requirements to deliver high-quality software that exceeds expectations.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className={`grid grid-cols-2 gap-4 pt-4 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              {highlights.map((item, index) => (
                <div 
                  key={item.label}
                  className="group glass rounded-xl p-4 hover:bg-slate-800/80 transition-all duration-300 cursor-default"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                      <item.icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <span className="text-slate-200 font-semibold block">{item.label}</span>
                      <span className="text-slate-500 text-sm">{item.description}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Key strengths */}
            <div className={`flex flex-wrap gap-3 pt-4 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              {['Problem Solving', 'Clean Code', 'Team Collaboration', 'Continuous Learning'].map((skill) => (
                <span 
                  key={skill}
                  className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-sm font-medium hover:border-blue-500/50 hover:text-blue-400 transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
