import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background is now handled globally in App.tsx */}

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass-panel p-8 md:p-12 rounded-3xl border border-white/60 shadow-2xl backdrop-blur-xl"
        >
          <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/50 border border-white/60 text-slate-600 text-xs font-bold tracking-widest mb-8 uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
            Strategic Report 26-27
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-8 text-slate-900">
            圣都组 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">2027</span> <br/>
            <span className="font-light text-slate-700">战略蓝图规划</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            从 <span className="font-semibold text-slate-900 border-b-2 border-slate-200">"被整合的供应商"</span> 转型为 <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 border-b-2 border-cyan-200">"不可或缺的战略合作伙伴"</span>
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { label: '单店月销目标', value: '60W', sub: 'From 40W' },
              { label: '人均产出目标', value: '20W', sub: 'From 15W' },
              { label: '核心区域占比', value: '80%', sub: 'Target' },
              { label: '合作品类', value: '3+', sub: 'Per Store' },
            ].map((item, i) => (
              <div key={i} className="bg-white/40 p-4 rounded-2xl flex flex-col items-center hover:bg-white/60 transition-colors border border-white/50">
                <span className="text-3xl font-bold text-slate-800">{item.value}</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wide mt-1">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
        animate={{ y: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={() => document.getElementById('diagnosis')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-medium">Scroll to Explore</span>
        <ChevronDown className="w-5 h-5 text-slate-500" />
      </motion.div>
    </section>
  );
};

export default Hero;