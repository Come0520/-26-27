import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, UserCircle } from 'lucide-react';

interface NodeProps {
  title: string;
  name?: string;
  role?: string;
  children?: React.ReactNode;
  status?: 'active' | 'prep' | 'warning' | 'stable';
  level?: number;
}

const StatusBadge = ({ status }: { status?: string }) => {
  if (!status) return null;
  const styles = {
    active: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    stable: 'bg-blue-100 text-blue-700 border-blue-200',
    warning: 'bg-amber-100 text-amber-700 border-amber-200',
    prep: 'bg-slate-100 text-slate-600 border-slate-200',
  };
  const labels = {
    active: '标杆',
    stable: '稳定',
    warning: '待提升',
    prep: '筹备中',
  };
  return (
    <span className={`text-[10px] px-2 py-0.5 border rounded-full uppercase tracking-wider font-semibold ${styles[status as keyof typeof styles]}`}>
      {labels[status as keyof typeof labels] || status}
    </span>
  );
};

const OrgNode: React.FC<NodeProps> = ({ title, name, role, children, status, level = 0 }) => {
  const [isOpen, setIsOpen] = useState(level < 2);

  return (
    <div className="flex flex-col items-center">
      <motion.div
        layout
        onClick={() => setIsOpen(!isOpen)}
        className={`
          relative z-10 cursor-pointer flex flex-col items-center justify-center 
          glass-card backdrop-blur-md transition-all duration-300
          shadow-lg rounded-2xl p-5 w-52 text-center group hover:-translate-y-1 hover:shadow-xl
          ${level === 0 ? 'bg-gradient-to-br from-slate-800 to-slate-900 text-white border-transparent' : 'bg-white/60'}
          ${level === 1 ? 'bg-white/80 border-blue-100' : ''}
        `}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <h4 className={`font-bold text-sm ${level === 0 ? 'text-white' : 'text-slate-800'}`}>{title}</h4>
        {name && <div className={`font-medium mt-1 ${level === 0 ? 'text-blue-200' : 'text-slate-600'}`}>{name}</div>}
        {role && <div className={`text-xs mt-1 ${level === 0 ? 'text-slate-400' : 'text-slate-400'}`}>{role}</div>}
        {status && <div className="mt-3"><StatusBadge status={status} /></div>}
        
        {children && (
          <div className={`mt-2 ${level === 0 ? 'text-white/70' : 'text-slate-400'}`}>
            {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {isOpen && children && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col items-center"
          >
            <div className="h-8 w-px bg-gradient-to-b from-slate-300 to-slate-200"></div>
            <div className="flex flex-wrap justify-center gap-8 relative pt-6 border-t border-slate-200 px-6 rounded-t-3xl">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StaffList = ({ staff }: { staff: string[] }) => (
    <div className="flex flex-col gap-1.5 mt-3 text-xs text-slate-500 bg-slate-50/80 p-3 rounded-xl w-full border border-slate-100">
        {staff.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
                <UserCircle className="w-3 h-3 text-slate-400" /> {s}
            </div>
        ))}
    </div>
)

const OrgChartSection: React.FC = () => {
  return (
    <section id="org-chart" className="py-24 px-4 overflow-x-auto relative">
      <div className="max-w-7xl mx-auto min-w-[1000px] relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 px-4">
            <div>
              <span className="text-blue-600 font-mono text-xs tracking-wider uppercase bg-blue-100 px-3 py-1 rounded-full">Phase 03</span>
              <h2 className="text-4xl font-bold mt-4 text-slate-900">组织架构</h2>
            </div>
            <p className="mt-4 md:mt-0 text-slate-500 max-w-xl text-right font-light text-sm">
              总经理 + 战略执行委员会 + 4大区域管理中心<br/>高效协同，层级分明
            </p>
        </div>

        <div className="flex justify-center pb-12">
          {/* Level 0: GM */}
          <OrgNode title="总经理" name="黄凯" level={0}>
             {/* Level 1: Committee */}
             <OrgNode title="战略执行委员会" name="来长城 / 刘翠 / 姚康 / 华来娣 / 刘蓉蓉" role="战略统筹与决策" level={1}>
                
                {/* Level 2: Regions */}
                
                {/* 1. Long River Delta */}
                <OrgNode title="长三角区域总部" name="总部基地" role="50%资源投入" level={2}>
                    {/* Zhejiang */}
                    <OrgNode title="浙江区域" name="姚康" role="标杆基地" level={3}>
                        <OrgNode title="杭州店" status="active" level={4}>
                            <StaffList staff={['阳晓红', '范梦明', '吴冰']} />
                        </OrgNode>
                        <OrgNode title="宁波店" status="prep" level={4}>
                             <StaffList staff={['(筹备中)']} />
                        </OrgNode>
                    </OrgNode>
                    {/* Shanghai */}
                    <OrgNode title="上海区域" name="华来娣" role="成熟加盟" level={3}>
                        <OrgNode title="上海店" status="active" level={4}>
                            <StaffList staff={['袁静', '陈淼颖']} />
                        </OrgNode>
                    </OrgNode>
                    {/* Jiangsu */}
                    <OrgNode title="江苏区域" name="来长城(代)" role="标准加盟" level={3}>
                        <OrgNode title="苏州店" status="stable" level={4}>
                             <StaffList staff={['王婷婷', '赵晓娜', '张凤']} />
                        </OrgNode>
                        <OrgNode title="南京店" status="stable" level={4}>
                             <StaffList staff={['刘芬', '贾亚慧']} />
                        </OrgNode>
                         <OrgNode title="南通店" status="warning" level={4}>
                             <StaffList staff={['刘梅']} />
                        </OrgNode>
                    </OrgNode>
                </OrgNode>

                {/* 2. Pearl River Delta */}
                <OrgNode title="珠三角区域总部" name="刘蓉蓉" role="25%资源 / 华南中心" level={2}>
                     <OrgNode title="广州店" status="active" level={3}>
                        <StaffList staff={['刘杰', '周翠青']} />
                     </OrgNode>
                </OrgNode>

                {/* 3. Middle Yangtze */}
                <OrgNode title="长江中下游" name="游蓝" role="10%资源 / 战略支点" level={2}>
                    <OrgNode title="武汉店" status="warning" level={3}>
                        <StaffList staff={['(待补充)']} />
                    </OrgNode>
                </OrgNode>
                
                 {/* 4. Jingjinji */}
                 <OrgNode title="京津冀中心" name="(待招聘)" role="15%资源 / 华北中心" level={2}>
                    <OrgNode title="青岛店" status="warning" level={3}>
                         <StaffList staff={['杨贤峰']} />
                    </OrgNode>
                    <OrgNode title="待开业新店" status="prep" level={3}>
                         <StaffList staff={['(筹备中)']} />
                    </OrgNode>
                </OrgNode>

             </OrgNode>
          </OrgNode>
        </div>
      </div>
    </section>
  );
};

export default OrgChartSection;