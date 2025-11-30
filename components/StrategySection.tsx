import React from 'react';
import { motion } from 'framer-motion';
import { Target, ArrowRight, Layers, Box, Cpu } from 'lucide-react';

const StrategySection: React.FC = () => {
  return (
    <section id="strategy" className="py-24 px-6 md:px-12 bg-slate-900 text-white relative overflow-hidden">
      {/* Background graphic */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">第二部分：指导方针</h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
          <p className="mt-6 text-xl text-blue-200">
            从 "供应商" 到 "战略合作伙伴" 的关系重构
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div
            whileHover={{ y: -10 }}
            className="bg-slate-800 p-8 rounded-2xl border border-slate-700"
          >
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-6">
              <Layers className="text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">差异化价值创造</h3>
            <p className="text-slate-400 leading-relaxed">
              避免同质化价格竞争，发挥"窗墙床地一体化"整合优势，建立技术和服务壁垒。
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="bg-slate-800 p-8 rounded-2xl border border-slate-700"
          >
            <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-6">
              <Cpu className="text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">分阶段精准赋能</h3>
            <p className="text-slate-400 leading-relaxed">
              新手教卖货，成熟拓品类，优势提效率。针对不同阶段装企提供定制化解决方案。
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="bg-slate-800 p-8 rounded-2xl border border-slate-700"
          >
            <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-6">
              <Box className="text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">区域集群发展</h3>
            <p className="text-slate-400 leading-relaxed">
              优先长三角，辐射珠三角/京津冀。建立区域管理中心，实现资源优化配置。
            </p>
          </motion.div>
        </div>

        <div className="bg-gradient-to-r from-blue-900 to-slate-800 rounded-3xl p-8 md:p-12 border border-blue-700/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-2 text-white">2026-2027 战略总目标</h3>
              <p className="text-blue-200">全方位提升渠道话语权与盈利能力</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full md:w-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">60W</div>
                <div className="text-xs text-slate-400 uppercase tracking-wide mt-1">单店月销</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">20W</div>
                <div className="text-xs text-slate-400 uppercase tracking-wide mt-1">人均产出</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">80%</div>
                <div className="text-xs text-slate-400 uppercase tracking-wide mt-1">TOP3区域营收</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">3个</div>
                <div className="text-xs text-slate-400 uppercase tracking-wide mt-1">平均合作品类</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategySection;