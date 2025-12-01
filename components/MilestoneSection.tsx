import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { KPIData, EfficiencyData } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedList } from './AnimatedList';

const MilestoneSection: React.FC = () => {
  return (
    <section id="milestones" className="py-24 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <div className="grid lg:grid-cols-2 gap-16">
        
        {/* Timeline Column */}
        <div>
          <div className="mb-12">
            <span className="text-blue-600 font-mono text-xs tracking-wider uppercase bg-blue-100 px-3 py-1 rounded-full">Roadmap</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-4">2026 关键里程碑</h2>
          </div>
          
          <div className="relative border-l-2 border-slate-200 ml-3">
            <AnimatedList className="space-y-12">
            
            {/* Q1 */}
            <div className="relative pl-10 group">
              <div className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-50 border-4 border-slate-300 group-hover:border-blue-500 transition-colors shadow-sm"></div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">Q1 <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 border border-slate-200 rounded uppercase tracking-wider">启动期</span></h3>
              <ul className="space-y-3 text-slate-600 text-sm">
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>京东定制三店责任人任命</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>驻店销售团队组建完成</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>长三角区域总部建立</li>
              </ul>
            </div>

            {/* Q2 */}
            <div className="relative pl-10 group">
              <div className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-50 border-4 border-slate-300 group-hover:border-blue-500 transition-colors shadow-sm"></div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">Q2 <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 border border-slate-200 rounded uppercase tracking-wider">爬坡期</span></h3>
              <ul className="space-y-3 text-slate-600 text-sm">
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-lg shadow-blue-500/30"></span>三店月销达到 <strong className="text-blue-600 bg-blue-50 px-1 rounded">15万</strong> 及格线</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>专业能力赋能体系上线</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>珠三角广州店标杆打造启动</li>
              </ul>
            </div>

            {/* Q3 */}
            <div className="relative pl-10 group">
              <div className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-50 border-4 border-slate-300 group-hover:border-blue-500 transition-colors shadow-sm"></div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">Q3 <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 border border-slate-200 rounded uppercase tracking-wider">复制期</span></h3>
              <ul className="space-y-3 text-slate-600 text-sm">
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-lg shadow-blue-500/30"></span>三店月销达到 <strong className="text-blue-600 bg-blue-50 px-1 rounded">20万</strong> 优秀线</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>成功模式开始全国复制</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>京津冀布局启动</li>
              </ul>
            </div>

             {/* Q4 */}
             <div className="relative pl-10 group">
              <div className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-50 border-4 border-slate-300 group-hover:border-blue-500 transition-colors shadow-sm"></div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">Q4 <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 border border-slate-200 rounded uppercase tracking-wider">爆发期</span></h3>
              <ul className="space-y-3 text-slate-600 text-sm">
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-lg shadow-blue-500/30"></span>三店月销达到 <strong className="text-blue-600 bg-blue-50 px-1 rounded">30万</strong> 标杆线</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>新增6店开业 (总计14店)</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-slate-400 rounded-full"></span>区域市占率目标达成</li>
              </ul>
            </div>
            </AnimatedList>
          </div>
        </div>

        {/* Charts Column */}
        <div className="flex flex-col gap-8">
          
          {/* Card 1 */}
          <div className="glass-panel p-8 rounded-3xl bg-white/60">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">单店月销 (万)</h3>
              <div className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">+50% <ArrowUpRight className="w-3 h-3" /></div>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={KPIData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip cursor={{fill: 'rgba(0,0,0,0.02)'}} contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', color: '#0f172a', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                  <Bar dataKey="value" barSize={40} radius={[6, 6, 0, 0]}>
                    {KPIData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 1 ? 'url(#colorUvp)' : '#cbd5e1'} />
                    ))}
                  </Bar>
                  <defs>
                    <linearGradient id="colorUvp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.6}/>
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-8 rounded-3xl bg-white/60">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">人均产出 (万/月)</h3>
               <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">+33% <ArrowUpRight className="w-3 h-3" /></div>
            </div>
             <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EfficiencyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip cursor={{fill: 'rgba(0,0,0,0.02)'}} contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', color: '#0f172a', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
                  <Bar dataKey="value" barSize={40} radius={[6, 6, 0, 0]}>
                    {EfficiencyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 1 ? '#0f172a' : '#cbd5e1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MilestoneSection;