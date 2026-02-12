import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/hvr33', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/asmaa-alnager', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:asmaalnager1872004@gmail.com', label: 'Email' },
  ];

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-slate-900 border-t border-slate-800">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-100">
                ASMAA <span className="text-blue-500">ALNAGER</span>
              </h3>
              <p className="text-slate-400 mt-2">.NET Developer</p>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Building scalable desktop and web applications using Clean Architecture 
              and modern .NET technologies.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-6">
            <h4 className="text-slate-200 font-semibold">Quick Links</h4>
            <nav className="grid grid-cols-2 gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-slate-500 hover:text-blue-400 transition-colors duration-300 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Column */}
          <div className="space-y-6">
            <h4 className="text-slate-200 font-semibold">Get in Touch</h4>
            <div className="space-y-3">
              <a 
                href="mailto:asmaalnager1872004@gmail.com"
                className="flex items-center gap-3 text-slate-500 hover:text-blue-400 transition-colors duration-300 text-sm"
              >
                <Mail className="w-4 h-4" />
                asmaalnager1872004@gmail.com
              </a>
              <a 
                href="https://www.linkedin.com/in/asmaa-alnager"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-500 hover:text-blue-400 transition-colors duration-300 text-sm"
              >
                <Linkedin className="w-4 h-4" />
                linkedin.com/in/asmaa-alnager
              </a>
              <a 
                href="https://github.com/hvr33"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-500 hover:text-blue-400 transition-colors duration-300 text-sm"
              >
                <Github className="w-4 h-4" />
                github.com/hvr33
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm flex items-center gap-1">
            © {currentYear} ASMAA MOSTAFA ALNAGER. Made with 
            <Heart className="w-4 h-4 text-red-500 fill-red-500" /> 
            using .NET
          </p>
          
          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors duration-300 text-sm"
          >
            Back to top
            <span className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white transition-all duration-300">
              <ArrowUp className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
