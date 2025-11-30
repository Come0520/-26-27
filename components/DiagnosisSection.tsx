import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingDown, Users, Scale, Zap } from 'lucide-react';

const DiagnosisSection: React.FC = () => {
  return (
    <section id="diagnosis" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">第一部分：战略诊断</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
        <p className="mt-6 text-lg text-slate-600 max-w-3xl">
          基于8家门店经营数据深度分析，识别当前发展的关键瓶颈与核心症结。
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">核心症结：话语权缺失</h3>
          </div>
          <p className="text-slate-600 mb-8 leading-relaxed">
            罗莱软装当前面临的最关键挑战是<strong className="text-slate-900">渠道话语权缺失导致的盈利模式脆弱性</strong>。
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-600 font-medium">门店经营分化</span>
              <span className="text-red-500 font-bold">100倍差距 (1万 vs 100万)</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-600 font-medium">人效差异悬殊</span>
              <span className="text-red-500 font-bold">25倍差距 (1万 vs 25万)</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-600 font-medium">区域发展</span>
              <span className="text-red-500 font-bold">极度不平衡</span>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2, duration: 0.6 }}
             viewport={{ once: true }}
             className="bg-slate-50 p-6 rounded-xl border-l-4 border-blue-500"
           >
              <h4 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-2">
                <Scale className="w-5 h-5 text-blue-600" /> 深层矛盾
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2"></span>
                  <span><strong>定位 vs 价格：</strong>高端品牌定位与装企渠道价格敏感的冲突。</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2"></span>
                  <span><strong>扩张 vs 盈利：</strong>规模化扩张需求与单店模型优化的博弈。</span>
                </li>
              </ul>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3, duration: 0.6 }}
             viewport={{ once: true }}
             className="bg-slate-50 p-6 rounded-xl border-l-4 border-indigo-500"
           >
              <h4 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-2">
                <TrendingDown className="w-5 h-5 text-indigo-600" /> 竞争环境
              </h4>
              <p className="text-slate-600 text-sm mb-3">装企处于强势地位，销售价格锁定限制了品牌溢价。</p>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="bg-white p-2 rounded shadow-sm">
                  <div className="font-bold text-indigo-600">新手期</div>
                  <div className="text-slate-500">武汉/青岛</div>
                </div>
                <div className="bg-white p-2 rounded shadow-sm">
                  <div className="font-bold text-indigo-600">成熟期</div>
                  <div className="text-slate-500">上海/杭州</div>
                </div>
                <div className="bg-white p-2 rounded shadow-sm">
                  <div className="font-bold text-indigo-600">优势期</div>
                  <div className="text-slate-500">华东集群</div>
                </div>
              </div>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4, duration: 0.6 }}
             viewport={{ once: true }}
             className="bg-slate-50 p-6 rounded-xl border-l-4 border-emerald-500"
           >
              <h4 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-2">
                <Zap className="w-5 h-5 text-emerald-600" /> 内部优势
              </h4>
              <p className="text-slate-600 text-sm">
                品牌势能强（上市公司背书）、单店模型已验证（最高100万/月）、产品差异化明显（7-8K客单价）。
              </p>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DiagnosisSection;