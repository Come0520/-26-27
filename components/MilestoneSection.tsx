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
import { Flag, ArrowUpRight } from 'lucide-react';

const MilestoneSection: React.FC = () => {
  return (
    <section id="milestones" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16">
        
        {/* Timeline Column */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
            <Flag className="text-blue-600" />
            2026年 关键里程碑
          </h2>
          
          <div className="relative border-l-2 border-slate-200 ml-4 space-y-12">
            
            {/* Q1 */}
            <div className="relative pl-8 group">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-slate-300 group-hover:border-blue-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Q1 季度</h3>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>京东定制三店责任人任命</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>驻店销售团队组建完成</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>长三角区域总部建立</li>
              </ul>
            </div>

            {/* Q2 */}
            <div className="relative pl-8 group">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-slate-300 group-hover:border-blue-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Q2 季度</h3>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>三店月销达到20万生存线</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>专业能力赋能体系上线</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>珠三角广州店标杆打造启动</li>
              </ul>
            </div>

            {/* Q3 */}
            <div className="relative pl-8 group">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-slate-300 group-hover:border-blue-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Q3 季度</h3>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>三店月销达到30万及格线</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>模式开始全国复制</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>京津冀布局启动</li>
              </ul>
            </div>

             {/* Q4 */}
             <div className="relative pl-8 group">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-slate-300 group-hover:border-blue-500 transition-colors"></div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Q4 季度</h3>
              <ul className="space-y-2 text-slate-600 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>三店月销达到50万优秀线</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>新增6店开业 (总计14店)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>区域市占率目标达成</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Charts Column */}
        <div className="flex flex-col gap-12">
          
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-800">核心KPI：单店月销 (万)</h3>
              <ArrowUpRight className="text-emerald-500" />
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={KPIData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={60}>
                    {KPIData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 1 ? '#3b82f6' : '#cbd5e1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-800">核心KPI：人均产出 (万/月)</h3>
              <ArrowUpRight className="text-emerald-500" />
            </div>
             <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EfficiencyData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={60}>
                    {EfficiencyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 1 ? '#4f46e5' : '#cbd5e1'} />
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