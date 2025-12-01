import { ChartBar, Map, Target, Shield, BookOpen, Flag, Network } from 'lucide-react';

export const SECTIONS = [
  { id: 'diagnosis', title: '战略诊断', icon: ChartBar },
  { id: 'strategy', title: '指导方针', icon: Target },
  { id: 'org-chart', title: '组织架构', icon: Network },
  { id: 'action', title: '实施路径', icon: Map },
  { id: 'implementation', title: '保障与风险', icon: Shield },
  { id: 'milestones', title: '里程碑与KPI', icon: Flag },
  { id: 'values', title: '使命愿景', icon: BookOpen },
];

export const KPIData = [
  { name: '当前', value: 40, label: '单店月销 (万)' },
  { name: '目标', value: 60, label: '单店月销 (万)' },
];

export const EfficiencyData = [
  { name: '当前', value: 15, label: '人均产出 (万/月)' },
  { name: '目标', value: 20, label: '人均产出 (万/月)' },
];