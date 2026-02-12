import { useEffect, useRef, useState } from 'react';
import { 
  Code2, Database, Layers, GitBranch, 
  Server, FileCode, Box, Cpu,
  Workflow, Shield, Zap, Terminal
} from 'lucide-react';

interface Skill {
  name: string;
  icon: React.ElementType;
  level?: number;
}

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: Skill[];
  color: string;
}

const Skills = () => {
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

  const categories: SkillCategory[] = [
    {
      title: 'Backend & Application Development',
      icon: Code2,
      color: 'from-blue-500 to-blue-600',
      skills: [
        { name: 'C#', icon: Code2, level: 90 },
        { name: '.NET Core', icon: Box, level: 85 },
        { name: 'ASP.NET Core', icon: Server, level: 80 },
        { name: 'WinForms', icon: WindowIcon, level: 85 },
      ],
    },
    {
      title: 'Database & ORM',
      icon: Database,
      color: 'from-cyan-500 to-cyan-600',
      skills: [
        { name: 'SQL Server', icon: Database, level: 85 },
        { name: 'Entity Framework Core', icon: Layers, level: 80 },
        { name: 'ADO.NET', icon: FileCode, level: 75 },
        { name: 'LINQ', icon: Zap, level: 85 },
        { name: 'Stored Procedures', icon: Terminal, level: 70 },
      ],
    },
    {
      title: 'Architecture & Design Patterns',
      icon: Layers,
      color: 'from-violet-500 to-violet-600',
      skills: [
        { name: 'Clean Architecture', icon: Shield, level: 80 },
        { name: 'Repository Pattern', icon: Box, level: 85 },
        { name: 'SOLID Principles', icon: Cpu, level: 85 },
        { name: 'Dependency Injection', icon: Workflow, level: 80 },
      ],
    },
    {
      title: 'Tools & Workflow',
      icon: GitBranch,
      color: 'from-emerald-500 to-emerald-600',
      skills: [
        { name: 'Git', icon: GitBranch, level: 80 },
        { name: 'GitHub', icon: GithubIcon, level: 85 },
        { name: 'Visual Studio', icon: Code2, level: 90 },
        { name: 'VS Code', icon: Terminal, level: 75 },
      ],
    },
  ];

  return (
    <section 
      ref={sectionRef}
      id="skills" 
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-slate-900">
        <div className="gradient-orb w-[600px] h-[600px] bg-blue-500/10 -bottom-40 -left-40" />
        <div className="gradient-orb w-[400px] h-[400px] bg-cyan-500/10 top-20 right-20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className={`inline-block text-blue-500 font-semibold text-sm tracking-wider uppercase transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            My Expertise
          </span>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            Skills & <span className="text-blue-500">Technologies</span>
          </h2>
          <p className={`text-slate-400 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            A comprehensive toolkit of technologies and methodologies I use to build 
            robust, scalable, and maintainable software solutions.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`group relative glass rounded-2xl p-6 lg:p-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${(categoryIndex + 1) * 150}ms` }}

            >
              {/* Card glow effect */}
              <div 
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />
              
              {/* Card border glow */}
              <div 
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-sm`}
                style={{ padding: '1px' }}
              />

              {/* Content */}
              <div className="relative">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill.name}
                      className={`flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 hover:border-slate-600 transition-all duration-300 cursor-default ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
                      style={{ transitionDelay: `${(categoryIndex + 1) * 150 + skillIndex * 50}ms` }}
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center flex-shrink-0">
                        <skill.icon className="w-4 h-4 text-blue-400" />
                      </div>
                      <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {[
            { value: '10+', label: 'Technologies' },
            { value: '5+', label: 'Projects Completed' },
            { value: '1', label: 'Year Experience' },
            { value: '100%', label: 'Commitment' },
          ].map((stat) => (
            <div 
              key={stat.label}
              className="text-center p-6 glass rounded-2xl"
            >
              <span className="text-3xl lg:text-4xl font-bold text-blue-500 block">{stat.value}</span>
              <span className="text-slate-400 text-sm mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Custom icon components
function WindowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export default Skills;
