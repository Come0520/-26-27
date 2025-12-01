import React from 'react';
import { ShieldAlert, Users, Wallet } from 'lucide-react';

const ImplementationSection: React.FC = () => {
  return (
    <section id="implementation" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-blue-600 font-mono text-xs tracking-wider uppercase bg-blue-100 px-3 py-1 rounded-full">Phase 05</span>
          <h2 className="text-4xl font-bold text-slate-900 mt-4">实施保障</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          
          <div className="glass-card p-8 rounded-3xl bg-white/60">
             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
                 <Users className="w-6 h-6 text-slate-700" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-4">组织保障</h3>
             <p className="text-slate-600 text-sm leading-relaxed">
                <strong>战略执行委员会：</strong>总经理挂帅，PMO推进。<br/>
                <strong>区域管理中心：</strong>上海(长三角)、广州(珠三角)、北京(京津冀)。
             </p>
          </div>

          <div className="glass-card p-8 rounded-3xl bg-white/60">
             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
                 <Wallet className="w-6 h-6 text-slate-700" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-4">资源保障</h3>
             <p className="text-slate-600 text-sm leading-relaxed">
                <strong>预算：</strong>营收3-5%投入战略实施。<br/>
                <strong>人力：</strong>配置专职团队，引入外部专家。
             </p>
          </div>

          <div className="glass-card p-8 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100">
             <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
                 <ShieldAlert className="w-6 h-6 text-amber-500" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-4">风险管控</h3>
             <p className="text-slate-600 text-sm leading-relaxed">
                <strong>风险：</strong>区域扩张失控、装企关系变化。<br/>
                <strong>应对：</strong>阶段性评估，多元化渠道，完善激励。
             </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ImplementationSection;