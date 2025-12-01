
import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Scale, Zap, ArrowRightLeft, Lock, Award, Users } from 'lucide-react';

const DiagnosisSection: React.FC = () => {
  return (
    <section id="diagnosis" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-blue-600 font-mono text-xs tracking-wider uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Phase 01</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-4 tracking-tight">战略诊断</h2>
        </div>
        <p className="mt-4 md:mt-0 text-slate-500 max-w-md text-right text-sm leading-relaxed border-l-2 border-slate-200 pl-4">
          基于8家门店经营数据的深度分析<br/>
          识别制约发展的关键瓶颈与核心症结
        </p>
      </div>

      <div className="flex flex-col gap-8">
        
        {/* Row 1: The Core Symptom (Data Visualization) */}
        <div className="grid md:grid-cols-12 gap-6">
          {/* Text Part */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 bg-white p-8 rounded-3xl shadow-sm border border-slate-200 relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500"></div>
            <div className="flex items-start gap-4 mb-6">
               <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="text-2xl font-bold text-slate-900">核心症结</h3>
                 <div className="text-red-500 font-medium mt-1">渠道话语权缺失</div>
               </div>
            </div>
            <p className="text-slate-600 leading-relaxed">
              品牌定位中高端，但在装企渠道中处于被动配合地位。由此导致盈利模式极其脆弱，门店经营分化严重。
            </p>
            <div className="mt-8 flex gap-3 flex-wrap">
               <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">经营分化严重</span>
               <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">人效差异悬殊</span>
               <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">区域发展不均</span>
            </div>
          </motion.div>

          {/* Data Part */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-5 bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl shadow-xl text-white flex flex-col justify-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">门店营收差距 (月销)</h4>
            
            <div className="space-y-6 relative z-10">
               {/* High Performer */}
               <div>
                  <div className="flex justify-between text-sm mb-2">
                     <span className="font-bold text-white flex items-center gap-2">杭州店 <Award className="w-3 h-3 text-yellow-400"/></span>
                     <span className="font-mono text-yellow-400">100万</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                     <motion.div 
                       initial={{ width: 0 }}
                       whileInView={{ width: "100%" }}
                       transition={{ duration: 1, delay: 0.3 }}
                       className="h-full bg-gradient-to-r from-yellow-400 to-amber-500"
                     />
                  </div>
               </div>

               {/* Low Performer */}
               <div>
                  <div className="flex justify-between text-sm mb-2">
                     <span className="text-slate-400">青岛店</span>
                     <span className="font-mono text-slate-500">1万</span>
                  </div>
                  <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
                      <motion.div 
                       initial={{ width: 0 }}
                       whileInView={{ width: "1%" }}
                       transition={{ duration: 1, delay: 0.3 }}
                       className="h-full bg-slate-500"
                     />
                  </div>
               </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-slate-400 text-xs">差距倍数</span>
                <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">100x</span>
            </div>
          </motion.div>
        </div>

        {/* Row 2: Deep Contradictions (The Tug of War) */}
        <div>
           <div className="flex items-center gap-3 mb-6">
              <Scale className="w-5 h-5 text-slate-400" />
              <h3 className="text-lg font-bold text-slate-900">深层矛盾：三大错位</h3>
           </div>
           
           <div className="grid md:grid-cols-3 gap-6">
              {[
                { 
                  title: "价值错位",
                  left: "高端品牌定位", 
                  right: "渠道价格敏感",
                  color: "blue"
                },
                { 
                  title: "模式错位",
                  left: "规模化扩张", 
                  right: "单店模型优化",
                  color: "emerald"
                },
                { 
                  title: "需求错位",
                  left: "非标软装定制", 
                  right: "装企标准化需求",
                  color: "purple"
                }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * idx }}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group hover:shadow-md transition-all"
                >
                   {/* Top Accent Line */}
                   <div className={`absolute top-0 left-4 right-4 h-1 rounded-b-lg bg-${item.color}-500/80`}></div>

                   <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider text-center mt-2 mb-6">{item.title}</h4>
                   
                   <div className="flex justify-between items-center relative">
                      <div className="text-center w-5/12">
                         <div className="font-bold text-slate-800 text-sm">{item.left}</div>
                      </div>
                      
                      <div className="w-2/12 flex justify-center">
                         <div className={`w-8 h-8 rounded-full bg-${item.color}-50 flex items-center justify-center text-${item.color}-500`}>
                            <ArrowRightLeft className="w-4 h-4" />
                         </div>
                      </div>

                      <div className="text-center w-5/12">
                         <div className="font-bold text-slate-500 text-sm">{item.right}</div>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Row 3: Environment vs Capabilities (Split View) */}
        <div className="grid md:grid-cols-2 gap-6">
            
            {/* Environment (Threats) */}
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-slate-50 p-8 rounded-3xl border border-slate-200"
            >
               <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center text-slate-600">
                     <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">外部竞争环境</h3>
               </div>
               <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                     <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></span>
                     <span className="text-slate-600 text-sm">装企处于强势地位，品牌被动接受规则</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></span>
                     <span className="text-slate-600 text-sm">销售价格被锁定，成本优化空间受限</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 shrink-0"></span>
                     <span className="text-slate-600 text-sm">配合地位限制了品牌溢价的实现能力</span>
                  </li>
               </ul>
            </motion.div>

            {/* Internal (Strengths) */}
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="bg-white p-8 rounded-3xl border-2 border-blue-100 shadow-lg shadow-blue-500/5 relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
               
               <div className="flex items-center gap-3 mb-6 relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                     <Zap className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">内部核心优势</h3>
               </div>
               <ul className="space-y-4 relative z-10">
                  <li className="flex items-start gap-3">
                     <Award className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                     <span className="text-slate-700 text-sm font-medium">依托上市公司资源，"大师设计，七星服务"背书</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <TrendingUp className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                     <span className="text-slate-700 text-sm font-medium">优秀单店月销100万，模式可行性已验证</span>
                  </li>
                  <li className="flex items-start gap-3">
                     <Users className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                     <span className="text-slate-700 text-sm font-medium">7000-8000元客单价成功树立高端定位</span>
                  </li>
               </ul>
            </motion.div>

        </div>

      </div>
    </section>
  );
};

export default DiagnosisSection;
