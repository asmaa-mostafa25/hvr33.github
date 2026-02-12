import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Github, Linkedin, Mail, FileText } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const fullText = '.NET Developer';
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsLoaded(true);
    
    // Typing animation
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    // Cursor blink
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={heroRef}
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-slate-900">
        {/* Gradient orbs */}
        <div className="gradient-orb w-[600px] h-[600px] bg-blue-500/20 -top-40 -left-40 animate-pulse-glow" />
        <div className="gradient-orb w-[500px] h-[500px] bg-cyan-500/15 top-1/2 right-0 animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="gradient-orb w-[400px] h-[400px] bg-blue-600/10 bottom-0 left-1/3 animate-pulse-glow" style={{ animationDelay: '4s' }} />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div className={`space-y-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Greeting */}
            <div className="space-y-2">
              <p className="text-blue-400 font-medium text-lg tracking-wide">
                Hi, I'm
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-100 leading-tight">
                ASMAA MOSTAFA
                <span className="block text-blue-500">ALNAGER</span>
              </h1>
            </div>

            {/* Typing Animation */}
            <div className="h-12 flex items-center">
              <span className="text-2xl sm:text-3xl font-semibold text-slate-300">
                {displayText}
                <span 
                  className={`inline-block w-0.5 h-8 bg-blue-500 ml-1 transition-opacity duration-100 ${showCursor ? 'opacity-100' : 'opacity-0'}`}
                />
              </span>
            </div>

            {/* Description */}
            <p className={`text-slate-400 text-lg max-w-xl leading-relaxed transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              Building scalable desktop and web applications using Clean Architecture 
              and modern .NET technologies. Passionate about crafting efficient, 
              maintainable, and user-centric software solutions.
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-wrap gap-4 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              <Button 
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="magnetic-btn bg-blue-600 hover:bg-blue-500 text-white px-8 py-6 text-base font-medium rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300"
              >
                View Projects
                <ArrowDown className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="magnetic-btn border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-6 text-base font-medium rounded-xl transition-all duration-300"
              >
                Contact Me
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => window.open('/cv.pdf', '_blank')}
                className="magnetic-btn border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:border-blue-500 px-8 py-6 text-base font-medium rounded-xl transition-all duration-300"
              >
                <FileText className="mr-2 w-5 h-5" />
                View CV
              </Button>
            </div>

            {/* Social Links */}
            <div className={`flex gap-4 pt-4 transition-all duration-1000 delay-900 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
              <a 
                href="https://github.com/hvr33" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/asmaa-alnager" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="mailto:asmaalnager1872004@gmail.com"
                className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className={`relative flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {/* Glow effect behind image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse-glow" />
            </div>
            
            {/* Image container */}
            <div className="relative animate-float">
              <div className="relative w-72 h-96 sm:w-80 sm:h-[28rem] lg:w-96 lg:h-[32rem] rounded-3xl overflow-hidden shadow-elevated">
                {/* Border glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/30 via-transparent to-cyan-500/30 p-[2px]">
                  <div className="w-full h-full rounded-3xl overflow-hidden bg-slate-900">
                    <img 
                      src="/hero-portrait.jpg" 
                      alt="ASMAA MOSTAFA ALNAGER"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-6 py-4 shadow-card">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-slate-200 font-medium">Available for work</span>
                </div>
              </div>
              
              {/* Tech stack floating badges */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 shadow-card animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-blue-400 font-semibold text-sm">C#</span>
              </div>
              <div className="absolute top-1/4 -right-8 glass rounded-xl px-4 py-2 shadow-card animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-cyan-400 font-semibold text-sm">.NET</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-slate-500 text-sm">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-slate-600 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-blue-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
