import React, { useState, useEffect } from 'react';
import { SECTIONS } from '../constants';
import { motion } from 'framer-motion';

const Navigation: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple spy logic
      const sections = SECTIONS.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 300;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveId(SECTIONS[i].id);
          return;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-4 left-0 w-full z-50 transition-all duration-300 pointer-events-none`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className={`font-bold text-lg tracking-tight pointer-events-auto transition-colors ${scrolled ? 'text-slate-800' : 'text-slate-800'}`}>
          SHENGDU <span className="text-blue-600">2027</span>
        </div>
        
        <motion.div 
          className="hidden md:flex gap-1 bg-white/70 p-1.5 rounded-full backdrop-blur-md shadow-lg border border-white/50 pointer-events-auto"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
        >
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all relative ${
                activeId === section.id
                  ? 'text-slate-900'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {activeId === section.id && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-100"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{section.title}</span>
            </button>
          ))}
        </motion.div>
        
        <div className="md:hidden"></div>
      </div>
    </nav>
  );
};

export default Navigation;