import React from 'react';
import { Heart, Star, Users, Lightbulb, CheckCircle, Shield } from 'lucide-react';

const ValuesSection: React.FC = () => {
  const values = [
    { title: '客户至上', icon: Heart, desc: '持续创造超越期望的价值' },
    { title: '专业制胜', icon: Star, desc: '用专业标准引领行业发展' },
    { title: '合作共赢', icon: Users, desc: '建立长期、稳定、互利关系' },
    { title: '创新驱动', icon: Lightbulb, desc: '持续创新商业模式与产品' },
    { title: '精益求精', icon: CheckCircle, desc: '追求极致品质，打造标杆' },
    { title: '以人为本', icon: Shield, desc: '激发团队潜能，共同成长' },
  ];

  return (
    <section id="values" className="py-24 px-6 md:px-12 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-gradient-to-br from-blue-900/50 to-slate-800 p-8 rounded-3xl border border-blue-800">
            <h3 className="text-sm font-bold tracking-widest text-blue-400 uppercase mb-4">Our Mission</h3>
            <h2 className="text-3xl font-bold mb-4">使命</h2>
            <p className="text-lg text-slate-300 leading-relaxed italic">
              "让每个家庭享受高品质的软装生活，打造行业标杆模板"
            </p>
          </div>
          <div className="bg-gradient-to-br from-indigo-900/50 to-slate-800 p-8 rounded-3xl border border-indigo-800">
            <h3 className="text-sm font-bold tracking-widest text-indigo-400 uppercase mb-4">Our Vision</h3>
            <h2 className="text-3xl font-bold mb-4">愿景</h2>
            <p className="text-lg text-slate-300 leading-relaxed italic">
              "成为装企渠道最受信赖的软装战略合作伙伴，打造集团标准化模板标杆"
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center mb-12">核心价值观</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {values.map((v, i) => {
             const Icon = v.icon;
             return (
               <div key={i} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors text-center">
                 <div className="mx-auto w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blue-400" />
                 </div>
                 <h3 className="font-bold mb-2">{v.title}</h3>
                 <p className="text-xs text-slate-400">{v.desc}</p>
               </div>
             )
          })}
        </div>

        <div className="mt-24 pt-12 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>圣都组战略执行委员会 (来长城、刘翠、姚康、华来娣、刘蓉蓉)</p>
          <p className="mt-2">报告编制时间：2025年11月30日 | 有效期：2026-2027年</p>
        </div>

      </div>
    </section>
  );
};

export default ValuesSection;