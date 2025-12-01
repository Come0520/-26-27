import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Target, Layers, Box, Cpu, ArrowUpRight } from 'lucide-react';

const ROTATION_RANGE = 20;
const HALF_ROTATION_RANGE = 20 / 2;

const TiltCard = ({ icon: Icon, title, desc, color }: any) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x);
  const ySpring = useSpring(y);

  const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
    const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

    const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
    const rY = mouseX / width - HALF_ROTATION_RANGE;

    x.set(rX);
    y.set(rY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transform,
      }}
      className="relative h-full"
    >
      <div
        style={{ transform: "translateZ(50px)" }}
        className="glass-card h-full p-8 rounded-3xl group"
      >
        <div className={`w-12 h-12 rounded-2xl ${color.bg} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
           <Icon className={`w-6 h-6 ${color.text}`} />
        </div>
        <h3 className="text-xl font-bold mb-3 text-slate-800">{title}</h3>
        <p className="text-slate-600 leading-relaxed text-sm">
          {desc}
        </p>
      </div>
    </motion.div>
  );
};

const StrategySection: React.FC = () => {
  return (
    <section id="strategy" className="py-24 px-6 md:px-12 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent opacity-50 z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
            <div>
              <span className="text-blue-600 font-mono text-xs tracking-wider uppercase bg-blue-50 px-3 py-1 rounded-full">Phase 02</span>
              <h2 className="text-4xl font-bold mt-4 text-slate-900">指导方针</h2>
            </div>
            <p className="mt-4 md:mt-0 text-slate-500 max-w-xl text-right font-light text-lg">
              从 <span className="font-medium text-slate-900">"供应商"</span> 到 <span className="font-medium text-blue-600">"战略合作伙伴"</span> 的关系重构
            </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 perspective-1000">
          {[
            { 
              icon: Layers, 
              title: "差异化价值", 
              desc: "避免同质化价格竞争，发挥'窗墙床地一体化'整合优势。",
              color: { bg: "bg-blue-50", text: "text-blue-600" }
            },
            { 
              icon: Cpu, 
              title: "分阶段赋能", 
              desc: "新手教卖货，成熟拓品类。针对不同阶段装企提供定制化方案。",
              color: { bg: "bg-emerald-50", text: "text-emerald-600" } 
            },
            { 
              icon: Box, 
              title: "区域集群", 
              desc: "优先长三角，辐射珠三角/京津冀。建立区域管理中心，资源优化。",
              color: { bg: "bg-amber-50", text: "text-amber-600" } 
            }
          ].map((item, idx) => (
            <TiltCard key={idx} {...item} />
          ))}
        </div>

        {/* Goals Banner */}
        <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden group">
           {/* Animated Gradient Border via pseudo element or background */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-blue-600 rounded-lg">
                    <Target className="w-5 h-5 text-white" />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900">2026-2027 战略总目标</h3>
              </div>
              <p className="text-slate-500 font-mono text-xs pl-12">OBJECTIVES & KEY RESULTS</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full md:w-auto">
              {[
                { val: "60W", label: "单店月销" },
                { val: "20W", label: "人均产出" },
                { val: "80%", label: "TOP3区域营收" },
                { val: "3.0", label: "合作品类" }
              ].map((kpi, i) => (
                 <div key={i} className="flex flex-col relative">
                    <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-slate-900 to-slate-600 flex items-start gap-1">
                      {kpi.val}
                      <ArrowUpRight className="w-4 h-4 text-emerald-500 mt-1" />
                    </span>
                    <span className="text-[10px] uppercase tracking-widest text-slate-400 mt-1 font-semibold">{kpi.label}</span>
                 </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategySection;