export interface AgentItem {
  agentToken: string;
  name: string;
  description: string;
  avatarUrl: string;
  mode: 'multi' | 'single';
  businessType?: 'AI_PPT';
}

export interface AgentCategory {
  name: string;
  agents: AgentItem[];
}

export interface CaseItem {
  id: string;
  label: string;
  title: string;
  description: string;
  colorRgb: string;
  isAiPpt?: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  status: 'running' | 'waiting' | 'completed';
  time: string;
  agentName: string;
}

export const ACTIVITY_BANNER_TEXT =
  '百智AI工作台全新升级，Multi Agent 深度研究能力上线，欢迎体验！';

export const RECOMMENDED_QUERIES = [
  { id: '1', content: '北京这家"示例样本"装修公司怎么样？' },
  { id: '2', content: '样本 A 与样本 B 装修公司优劣势对比分析' },
];

export const AGENT_CATEGORIES: AgentCategory[] = [
  {
    name: '互联网办公',
    agents: [
      {
        agentToken: '1',
        name: '深度研究',
        description: '多源数据汇聚分析，生成专业研究报告',
        avatarUrl: '/assets/mask-group.png',
        mode: 'multi',
      },
      {
        agentToken: '2',
        name: '会议纪要助手',
        description: '智能整理会议内容，输出结构化纪要',
        avatarUrl: '/assets/mask-group.png',
        mode: 'single',
      },
      {
        agentToken: '3',
        name: '周报月报生成',
        description: '基于工作记录自动生成周报月报',
        avatarUrl: '/assets/mask-group.png',
        mode: 'single',
      },
      {
        agentToken: '4',
        name: '访谈整理',
        description: '访谈录音转写与要点提炼',
        avatarUrl: '/assets/mask-group.png',
        mode: 'multi',
      },
      {
        agentToken: '5',
        name: '内容创意生产',
        description: '营销文案、创意内容一键生成',
        avatarUrl: '/assets/mask-group.png',
        mode: 'single',
      },
      {
        agentToken: '6',
        name: 'AI PPT',
        description: '智能生成专业演示文稿',
        avatarUrl: '/assets/mask-group.png',
        mode: 'single',
        businessType: 'AI_PPT',
      },
    ],
  },
  {
    name: '投研金融',
    agents: [
      {
        agentToken: '7',
        name: '投研分析',
        description: '行业调研与公司分析报告生成',
        avatarUrl: '/assets/mask-group.png',
        mode: 'multi',
      },
      {
        agentToken: '8',
        name: '公司尽调',
        description: '企业尽职调查与风险评估',
        avatarUrl: '/assets/mask-group.png',
        mode: 'multi',
      },
    ],
  },
  {
    name: '法商财税',
    agents: [
      {
        agentToken: '9',
        name: '合同审查',
        description: '法律合同条款智能审查',
        avatarUrl: '/assets/mask-group.png',
        mode: 'single',
      },
    ],
  },
];

export const CASE_ITEMS: CaseItem[] = [
  {
    id: '1',
    label: '投研分析',
    title: '某新能源企业投资价值分析',
    description: '基于公开财报、行业报告及市场数据，生成完整投研分析报告',
    colorRgb: '22, 93, 255',
  },
  {
    id: '2',
    label: '互联网办公',
    title: '产品需求评审会议纪要',
    description: '自动整理多人会议录音，输出结构化纪要与待办事项',
    colorRgb: '111, 22, 255',
  },
  {
    id: '3',
    label: '销售管理',
    title: '竞品销售策略对比分析',
    description: '对比三家竞品销售策略，输出差异化竞争建议',
    colorRgb: '250, 83, 22',
  },
  {
    id: '4',
    label: '法商财税',
    title: '土地投资可行性报告',
    description: '综合政策、市场、财务数据生成投资可行性分析',
    colorRgb: '13, 196, 91',
  },
  {
    id: '5',
    label: '知识教育',
    title: '文献综述自动生成',
    description: '基于多篇学术论文自动生成领域文献综述',
    colorRgb: '22, 150, 255',
  },
  {
    id: '6',
    label: 'AI PPT',
    title: '季度业务汇报PPT',
    description: '一键生成包含数据图表的专业季度汇报演示文稿',
    colorRgb: '250, 83, 22',
    isAiPpt: true,
  },
];

export const TASK_LIST: TaskItem[] = [
  {
    id: '1',
    title: '新能源行业深度研究报告',
    status: 'running',
    time: '10分钟前',
    agentName: '深度研究',
  },
  {
    id: '2',
    title: '产品周会纪要整理',
    status: 'waiting',
    time: '1小时前',
    agentName: '会议纪要助手',
  },
  {
    id: '3',
    title: '竞品分析报告',
    status: 'completed',
    time: '昨天',
    agentName: '深度研究',
  },
];

export const USER_INFO = {
  name: 'Agent_造梦师',
  avatar: '/assets/mask-group.png',
  points: 12800,
  memberLevel: '卓越版',
  userType: '个人用户',
};
