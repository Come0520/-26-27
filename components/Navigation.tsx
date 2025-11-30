import React, { useState, useEffect } from 'react';
import { SECTIONS } from '../constants';

const Navigation: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple spy logic
      const sections = SECTIONS.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 200;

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
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className={`font-bold text-lg tracking-tight ${scrolled ? 'text-slate-900' : 'text-white'}`}>
          SHENGDU <span className="text-blue-500">2027</span>
        </div>
        
        <div className="hidden md:flex gap-1 bg-black/5 p-1 rounded-full backdrop-blur-sm">
          {SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeId === section.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-slate-300 hover:text-white'
              }`}
            >
              {section.title}
            </button>
          ))}
        </div>
        
        {/* Mobile Indicator (Simple) */}
        <div className="md:hidden text-sm font-medium text-blue-500">
           {SECTIONS.find(s => s.id === activeId)?.title || '战略报告'}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;