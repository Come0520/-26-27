import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-900 text-white">
      {/* Abstract Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      ></div>
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium tracking-wider mb-6">
            战略规划报告 2026-2027
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-slate-400">
            圣都组战略蓝图
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light">
            从“被整合的供应商”转型为“不可或缺的战略合作伙伴”
            <br />
            重构渠道话语权，打造标准化标杆。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <div className="flex flex-col items-center px-6 py-4 glass-panel bg-white/5 border-white/10 rounded-2xl">
            <span className="text-3xl font-bold text-blue-400">60W</span>
            <span className="text-sm text-slate-400 mt-1">单店月销目标</span>
          </div>
          <div className="flex flex-col items-center px-6 py-4 glass-panel bg-white/5 border-white/10 rounded-2xl">
            <span className="text-3xl font-bold text-blue-400">20W</span>
            <span className="text-sm text-slate-400 mt-1">人均产出目标</span>
          </div>
          <div className="flex flex-col items-center px-6 py-4 glass-panel bg-white/5 border-white/10 rounded-2xl">
            <span className="text-3xl font-bold text-blue-400">3+2</span>
            <span className="text-sm text-slate-400 mt-1">区域布局体系</span>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={() => document.getElementById('diagnosis')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown className="w-8 h-8 text-slate-500 hover:text-white transition-colors" />
      </motion.div>
    </section>
  );
};

export default Hero;