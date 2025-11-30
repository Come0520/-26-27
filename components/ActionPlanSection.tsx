import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, Briefcase, ChevronRight, CheckCircle2 } from 'lucide-react';

const ActionPlanSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'channel' | 'region' | 'efficiency' | 'cooperation'>('channel');

  const tabs = [
    { id: 'channel', label: '渠道话语权', icon: Briefcase },
    { id: 'region', label: '区域布局', icon: MapPin },
    { id: 'efficiency', label: '人效提升', icon: Users },
    { id: 'cooperation', label: '合作质量', icon: CheckCircle2 },
  ];

  return (
    <section id="action" className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-slate-50">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">第三部分：战略实施路径</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full mx-auto"></div>
        <p className="mt-6 text-slate-600">四大核心工程，确保战略目标落地。</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 min-h-[500px]">
        <AnimatePresence mode="wait">
          {activeTab === 'channel' && (
            <motion.div
              key="channel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid md:grid-cols-2 gap-12"
            >
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6">专业能力赋能体系</h3>
                <div className="space-y-6">
                  <div className="border-l-4 border-blue-200 pl-4">
                    <h4 className="font-bold text-slate-800">新手期 (0-6月)</h4>
                    <p className="text-sm text-slate-600 mt-1">"窗帘销售基础学院" + "成交即奖励"机制 + 标准化工具包。</p>
                  </div>
                  <div className="border-l-4 border-blue-400 pl-4">
                    <h4 className="font-bold text-slate-800">成熟期 (6-12月)</h4>
                    <p className="text-sm text-slate-600 mt-1">"窗墙床地一体化"方案 (客单价↑10000元) + 技术支持热线。</p>
                  </div>
                  <div className="border-l-4 border-blue-600 pl-4">
                    <h4 className="font-bold text-slate-800">优势期 (12月+)</h4>
                    <p className="text-sm text-slate-600 mt-1">L2C系统深度整合 + 数据驱动运营 + 区域生态协同。</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h3 className="text-xl font-bold text-indigo-900 mb-4">京东定制养商计划 (2026重点)</h3>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                    <span className="text-slate-700 text-sm"><strong>目标：</strong>广州、宁波、厦门三店月销突破50万。</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                    <span className="text-slate-700 text-sm"><strong>配置：</strong>1+1模式（驻店+远程），专人负责。</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                    <span className="text-slate-700 text-sm"><strong>考核：</strong>30万及格，50万优秀，80万标杆。</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'region' && (
            <motion.div
              key="region"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="grid md:grid-cols-3 gap-6">
                 {/* Tier 1 */}
                 <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-6 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">50% 资源</div>
                    <h3 className="text-lg font-bold text-blue-900 mb-2">长三角 (战略核心)</h3>
                    <p className="text-xs text-slate-500 mb-4 font-mono">上海/杭州/苏州/南京...</p>
                    <p className="text-sm text-slate-700">总部基地，模式输出中心。目标市占率25%+，单城500万+。</p>
                 </div>
                 {/* Tier 2 */}
                 <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">25% 资源</div>
                    <h3 className="text-lg font-bold text-indigo-900 mb-2">珠三角 (增长引擎)</h3>
                    <p className="text-xs text-slate-500 mb-4 font-mono">广州/深圳/佛山...</p>
                    <p className="text-sm text-slate-700">京东定制标杆示范区。目标月销100万+。</p>
                 </div>
                 {/* Tier 3 */}
                 <div className="bg-white border border-slate-200 p-6 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-slate-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">15% 资源</div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">京津冀 (战略支点)</h3>
                    <p className="text-xs text-slate-500 mb-4 font-mono">北京/天津</p>
                    <p className="text-sm text-slate-700">品牌影响力制高点。北京建立旗舰店。</p>
                 </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'efficiency' && (
             <motion.div
             key="efficiency"
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -10 }}
             className="grid md:grid-cols-2 gap-12 items-center"
           >
             <div>
               <h3 className="text-2xl font-bold text-slate-900 mb-6">四支柱人效模型</h3>
               <div className="grid grid-cols-1 gap-4">
                 <div className="flex items-start gap-3">
                   <div className="bg-blue-100 p-2 rounded text-blue-600 font-bold">1</div>
                   <div>
                     <h4 className="font-bold text-slate-800">岗位标准化</h4>
                     <p className="text-sm text-slate-500">胜任力模型、SOP流程。</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <div className="bg-blue-100 p-2 rounded text-blue-600 font-bold">2</div>
                   <div>
                     <h4 className="font-bold text-slate-800">技术赋能</h4>
                     <p className="text-sm text-slate-500">L2C系统、智能客服、移动工具。</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <div className="bg-blue-100 p-2 rounded text-blue-600 font-bold">3</div>
                   <div>
                     <h4 className="font-bold text-slate-800">激励机制</h4>
                     <p className="text-sm text-slate-500">阶梯提成、团队PK、股权激励。</p>
                   </div>
                 </div>
                 <div className="flex items-start gap-3">
                   <div className="bg-blue-100 p-2 rounded text-blue-600 font-bold">4</div>
                   <div>
                     <h4 className="font-bold text-slate-800">人才供应链</h4>
                     <p className="text-sm text-slate-500">校企合作、内部培养。</p>
                   </div>
                 </div>
               </div>
             </div>
             <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-2xl flex flex-col justify-center text-center">
                <h4 className="text-xl font-medium mb-8">人均产出目标路径</h4>
                <div className="space-y-6 relative">
                  {/* Vertical Line */}
                  <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-600 -translate-x-1/2"></div>
                  
                  <div className="relative z-10 bg-slate-800 border border-slate-600 py-2 px-4 rounded-lg inline-block w-48">
                    <span className="text-blue-400 font-bold block text-lg">3-5万</span>
                    <span className="text-xs text-slate-400">短期 (6个月)</span>
                  </div>
                  <div className="block"></div>
                  <div className="relative z-10 bg-slate-800 border border-slate-600 py-2 px-4 rounded-lg inline-block w-48">
                    <span className="text-blue-400 font-bold block text-lg">8-12万</span>
                    <span className="text-xs text-slate-400">中期 (12个月)</span>
                  </div>
                  <div className="block"></div>
                  <div className="relative z-10 bg-blue-600 border border-blue-500 py-3 px-6 rounded-lg inline-block w-56 shadow-lg shadow-blue-500/20">
                    <span className="text-white font-bold block text-xl">10-15万</span>
                    <span className="text-xs text-blue-100">长期 (24个月)</span>
                  </div>
                </div>
             </div>
           </motion.div>
          )}

          {activeTab === 'cooperation' && (
             <motion.div
             key="cooperation"
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -10 }}
           >
             <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">三层保障体系</h3>
             <div className="grid md:grid-cols-3 gap-6">
               <div className="border-t-4 border-slate-300 bg-white shadow-sm p-6 pt-8">
                 <h4 className="text-lg font-bold mb-4">事前：优选</h4>
                 <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
                   <li>上市公司/行业龙头优先</li>
                   <li>营收10亿+，现金流稳定</li>
                   <li>区域市场地位强势</li>
                 </ul>
               </div>
               <div className="border-t-4 border-blue-400 bg-white shadow-sm p-6 pt-8">
                 <h4 className="text-lg font-bold mb-4">事中：优化</h4>
                 <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
                   <li>月度业绩回顾</li>
                   <li>单品类向多品类拓展</li>
                   <li>动态调整支持力度</li>
                 </ul>
               </div>
               <div className="border-t-4 border-indigo-600 bg-white shadow-sm p-6 pt-8">
                 <h4 className="text-lg font-bold mb-4">事后：升级</h4>
                 <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
                   <li>升级战略伙伴</li>
                   <li>共享市场数据</li>
                   <li>联合投资/创新模式</li>
                 </ul>
               </div>
             </div>
           </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ActionPlanSection;