import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, Briefcase, CheckCircle2, User } from 'lucide-react';
import { AnimatedList } from './AnimatedList';

const ActionPlanSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'channel' | 'region' | 'efficiency' | 'cooperation'>('channel');

  const tabs = [
    { id: 'channel', label: '渠道话语权', icon: Briefcase },
    { id: 'region', label: '区域布局', icon: MapPin },
    { id: 'efficiency', label: '人效提升', icon: Users },
    { id: 'cooperation', label: '合作质量', icon: CheckCircle2 },
  ];

  return (
    <section id="action" className="py-24 px-6 md:px-12 max-w-7xl mx-auto bg-transparent relative z-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
            <span className="text-blue-600 font-mono text-xs tracking-wider uppercase bg-blue-100 px-3 py-1 rounded-full">Phase 04</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-4">实施路径</h2>
        </div>
        <p className="mt-4 md:mt-0 text-slate-500 text-right">四大核心工程，确保战略目标落地</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 relative ${
                isActive 
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' 
                : 'bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900 shadow-sm border border-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-blue-300' : 'text-slate-400'}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="glass-panel p-8 md:p-12 rounded-3xl min-h-[500px] border border-white/50 relative overflow-hidden">
        {/* Subtle blur overlay for depth */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-blue-50/30 to-transparent rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>

        <AnimatePresence mode="wait">
          {activeTab === 'channel' && (
            <motion.div
              key="channel"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-12 gap-12"
            >
              <div className="md:col-span-7">
                <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600"><Briefcase className="w-5 h-5" /></div>
                    专业能力赋能体系
                </h3>
                <AnimatedList className="space-y-6">
                  <div className="group p-6 bg-white/50 hover:bg-white rounded-2xl border border-transparent hover:border-blue-100 transition-all shadow-sm hover:shadow-md">
                    <h4 className="font-bold text-slate-800 flex items-center justify-between">
                        新手期 <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">0-6月</span>
                    </h4>
                    <p className="text-sm text-slate-600 mt-2">"窗帘销售基础学院" + "成交即奖励"机制 + 标准化工具包。</p>
                  </div>
                  <div className="group p-6 bg-white/50 hover:bg-white rounded-2xl border border-transparent hover:border-blue-100 transition-all shadow-sm hover:shadow-md">
                    <h4 className="font-bold text-slate-800 flex items-center justify-between">
                        成熟期 <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">6-12月</span>
                    </h4>
                    <p className="text-sm text-slate-600 mt-2">"窗墙床地一体化"方案 (客单价↑10000元) + 技术支持热线。</p>
                  </div>
                  <div className="group p-6 bg-white/50 hover:bg-white rounded-2xl border border-transparent hover:border-blue-100 transition-all shadow-sm hover:shadow-md">
                    <h4 className="font-bold text-slate-800 flex items-center justify-between">
                        优势期 <span className="text-xs font-semibold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">12月+</span>
                    </h4>
                    <p className="text-sm text-slate-600 mt-2">L2C系统深度整合 + 数据驱动运营 + 区域生态协同。</p>
                  </div>
                </AnimatedList>
              </div>
              
              <div className="md:col-span-5 bg-gradient-to-br from-slate-900 to-blue-900 text-white p-8 rounded-3xl relative overflow-hidden shadow-2xl flex flex-col justify-between">
                <div>
                   <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/30 blur-3xl rounded-full"></div>
                   <h3 className="text-xl font-bold text-white mb-2">京东定制养商计划</h3>
                   <span className="text-cyan-300 text-xs font-mono tracking-wider">2026 STRATEGIC FOCUS</span>
                   <div className="w-12 h-1 bg-cyan-500 mt-4 mb-6"></div>
                </div>
                
                <div className="space-y-8">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                            <div className="text-2xl font-bold text-white">20W</div>
                            <div className="text-[10px] text-blue-200 mt-1">6个月 (优秀线)</div>
                        </div>
                         <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                            <div className="text-2xl font-bold text-white">30%</div>
                            <div className="text-[10px] text-blue-200 mt-1">24个月 (营收占比)</div>
                        </div>
                    </div>
                    
                    <div>
                        <ul className="space-y-3 text-sm">
                            <li className="flex gap-3 items-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                                <span className="text-slate-300"><strong>试点：</strong> 广州、宁波、厦门</span>
                            </li>
                             <li className="flex gap-3 items-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                                <span className="text-slate-300"><strong>模式：</strong> 1驻店 + 1远程</span>
                            </li>
                        </ul>
                        
                        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-3 gap-2">
                             <div className="text-center">
                                <div className="text-[10px] text-slate-400 uppercase">广州</div>
                                <div className="font-bold text-xs mt-1 text-white">刘蓉蓉</div>
                             </div>
                             <div className="text-center border-l border-white/10">
                                <div className="text-[10px] text-slate-400 uppercase">宁波</div>
                                <div className="font-bold text-xs mt-1 text-white">姚康</div>
                             </div>
                             <div className="text-center border-l border-white/10">
                                <div className="text-[10px] text-slate-400 uppercase">厦门</div>
                                <div className="font-bold text-xs mt-1 text-white">华来娣</div>
                             </div>
                        </div>
                    </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'region' && (
            <motion.div
              key="region"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <AnimatedList className="grid md:grid-cols-3 gap-6">
                 {/* Tier 1 */}
                 <div className="bg-white/60 p-8 rounded-3xl border border-white/60 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-4xl font-bold text-slate-200 group-hover:text-blue-500 transition-colors">01</span>
                        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">50% 资源</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">长三角 (战略核心)</h3>
                    <p className="text-xs text-slate-500 mb-6 font-mono">上海/杭州/苏州/南京...</p>
                    <p className="text-sm text-slate-700 leading-relaxed">总部基地，模式输出中心。<br/>目标市占率25%+，单城500万+。</p>
                 </div>
                 {/* Tier 2 */}
                 <div className="bg-white/60 p-8 rounded-3xl border border-white/60 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-4xl font-bold text-slate-200 group-hover:text-emerald-500 transition-colors">02</span>
                        <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full">25% 资源</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">珠三角 (增长引擎)</h3>
                    <p className="text-xs text-slate-500 mb-6 font-mono">广州/深圳/佛山...</p>
                    <p className="text-sm text-slate-700 leading-relaxed">京东定制标杆示范区。<br/>目标月销100万+。</p>
                 </div>
                 {/* Tier 3 */}
                 <div className="bg-white/60 p-8 rounded-3xl border border-white/60 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex justify-between items-start mb-6">
                        <span className="text-4xl font-bold text-slate-200 group-hover:text-amber-500 transition-colors">03</span>
                        <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full">15% 资源</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">京津冀 (战略支点)</h3>
                    <p className="text-xs text-slate-500 mb-6 font-mono">北京/天津</p>
                    <p className="text-sm text-slate-700 leading-relaxed">品牌影响力制高点。<br/>北京建立旗舰店。</p>
                 </div>
              </AnimatedList>
            </motion.div>
          )}

          {activeTab === 'efficiency' && (
             <motion.div
             key="efficiency"
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -20 }}
             className="grid md:grid-cols-2 gap-12 items-center"
           >
             <div>
               <h3 className="text-2xl font-bold text-slate-900 mb-8">四支柱人效模型</h3>
               <AnimatedList className="grid grid-cols-2 gap-4">
                 {[
                    {id: 1, t: "岗位标准化", d: "胜任力模型 / SOP", c: "blue"},
                    {id: 2, t: "技术赋能", d: "L2C / 智能客服", c: "indigo"},
                    {id: 3, t: "激励机制", d: "阶梯提成 / 股权激励", c: "purple"},
                    {id: 4, t: "人才供应链", d: "校企合作 / 内部培养", c: "pink"}
                 ].map(item => (
                    <div key={item.id} className="glass-card p-5 rounded-2xl hover:bg-white transition-colors">
                        <div className={`text-${item.c}-500 font-bold mb-2 text-xl`}>0{item.id}</div>
                        <div className="font-bold text-slate-800 text-sm mb-1">{item.t}</div>
                        <div className="text-xs text-slate-500">{item.d}</div>
                    </div>
                 ))}
               </AnimatedList>
             </div>
             
             <div className="bg-slate-900 p-10 rounded-3xl text-white relative overflow-hidden shadow-2xl">
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
                <h4 className="text-white text-lg font-bold mb-8 flex items-center gap-3 relative z-10">
                    <div className="p-2 bg-blue-500/20 rounded-lg"><Users className="w-5 h-5 text-blue-400" /></div>
                    人均产出路径
                </h4>
                <div className="space-y-8 pl-4 border-l border-slate-700 relative z-10">
                    <div className="relative">
                        <div className="absolute -left-[21px] top-1.5 w-3 h-3 bg-slate-700 rounded-full border border-slate-600"></div>
                        <div className="text-slate-400 text-xs uppercase tracking-wide mb-1">Short Term (6M)</div>
                        <div className="text-2xl font-bold text-white">3-5万 <span className="text-sm font-normal text-slate-500">/月</span></div>
                    </div>
                    <div className="relative">
                        <div className="absolute -left-[21px] top-1.5 w-3 h-3 bg-slate-700 rounded-full border border-slate-600"></div>
                        <div className="text-slate-400 text-xs uppercase tracking-wide mb-1">Mid Term (12M)</div>
                        <div className="text-2xl font-bold text-white">8-12万 <span className="text-sm font-normal text-slate-500">/月</span></div>
                    </div>
                    <div className="relative">
                        <div className="absolute -left-[21px] top-1.5 w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.6)]"></div>
                        <div className="text-cyan-400 text-xs uppercase tracking-wide mb-1">Long Term (24M)</div>
                        <div className="text-4xl font-bold text-white">10-15万 <span className="text-sm font-normal text-slate-500">/月</span></div>
                    </div>
                </div>
             </div>
           </motion.div>
          )}

          {activeTab === 'cooperation' && (
             <motion.div
             key="cooperation"
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -20 }}
           >
             <h3 className="text-2xl font-bold text-slate-900 mb-8">三层保障体系</h3>
             <AnimatedList className="grid md:grid-cols-3 gap-6">
               <div className="glass-card p-8 rounded-3xl bg-slate-50/50">
                 <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 bg-slate-200 w-fit px-2 py-1 rounded">Phase 1: 事前</h4>
                 <div className="text-xl font-bold text-slate-900 mb-2">优选 Partner</div>
                 <p className="text-sm text-slate-600">上市公司/行业龙头优先，营收10亿+，现金流稳定。</p>
               </div>
               <div className="glass-card p-8 rounded-3xl bg-blue-50/50 border-blue-100">
                 <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-4 bg-blue-100 w-fit px-2 py-1 rounded">Phase 2: 事中</h4>
                 <div className="text-xl font-bold text-slate-900 mb-2">优化 Manage</div>
                 <p className="text-sm text-slate-600">月度业绩回顾，单品类向多品类拓展，动态调整。</p>
               </div>
               <div className="glass-card p-8 rounded-3xl bg-slate-900 text-white">
                 <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4 bg-slate-800 w-fit px-2 py-1 rounded">Phase 3: 事后</h4>
                 <div className="text-xl font-bold text-white mb-2">升级 Upgrade</div>
                 <p className="text-sm text-slate-400">升级战略伙伴，共享市场数据，联合投资。</p>
               </div>
             </AnimatedList>
           </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ActionPlanSection;