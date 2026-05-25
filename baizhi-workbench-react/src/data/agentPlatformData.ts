export type AgentModeTag = 'multi' | 'single-loop' | 'single';

export interface PlatformAgent {
  id: string;
  name: string;
  category: string;
  description: string;
  avatarUrl: string;
  modeTag: AgentModeTag;
  modeLabel: string;
  publishStatus: string;
  publishStatusTone: 'green' | 'gray';
  networkEnv: string;
  editor: string;
  lastEdited: string;
}

export const AGENT_PLATFORM_MENU = [
  { key: 'myAgent', label: '我的智能体' },
  { key: 'shareAgent', label: '共享智能体' },
  { key: 'publish', label: '发布管理' },
  { key: 'report', label: '报告模板管理' },
  { key: 'mcp', label: 'MCP工具管理' },
  { key: 'model', label: '模型管理' },
] as const;

export const PLATFORM_AGENTS: PlatformAgent[] = [
  {
    id: 'agent-ppt',
    name: 'AI智绘 PPT',
    category: '互联网办公',
    description: '一键极速生成，AI 深度赋能内容构思与视觉设计',
    avatarUrl: '/assets/mask-group.png',
    modeTag: 'multi',
    modeLabel: 'Multi-Agent',
    publishStatus: '已发布至发布到百智平台',
    publishStatusTone: 'green',
    networkEnv: '国内',
    editor: 'Agent_造梦师',
    lastEdited: '2026-05-24 10:54:23',
  },
  {
    id: 'agent-sales-insight',
    name: '销售洞察',
    category: '销售管理',
    description:
      '销售会议前，Agent 基于历史会议文件、客户资料与行业信息，提炼客户侧信号、市场动态与竞品情报，帮助销售快速了解客户背景、关键痛点、竞争格局与切入策略。销售会议后，Agent 根据录音与会议内容，结构化沉淀客户画像、需求痛点、异议风险、商机阶段与行动建议，形成可检索、可对比、可持续跟踪的销售洞察。',
    avatarUrl: '/assets/mask-group.png',
    modeTag: 'single-loop',
    modeLabel: 'Single-Agent【Agent Loop】',
    publishStatus: '已发布至公开访问',
    publishStatusTone: 'green',
    networkEnv: '国内',
    editor: 'Agent_造梦师',
    lastEdited: '2026-05-24 00:25:00',
  },
  {
    id: 'agent-qa',
    name: '话术质检',
    category: '销售管理',
    description: '基于合规规则与销售话术标准，对通话录音与聊天记录进行自动质检评分。',
    avatarUrl: '/assets/mask-group.png',
    modeTag: 'single-loop',
    modeLabel: 'Single-Agent【Agent Loop】',
    publishStatus: '已发布至公开访问',
    publishStatusTone: 'green',
    networkEnv: '国内',
    editor: 'Agent_造梦师',
    lastEdited: '2026-05-23 18:12:08',
  },
  {
    id: 'agent-analyst',
    name: '通用信息分析师',
    category: '互联网办公',
    description: '多源信息汇聚分析，输出结构化研究报告与洞察摘要。',
    avatarUrl: '/assets/mask-group.png',
    modeTag: 'multi',
    modeLabel: 'Multi-Agent',
    publishStatus: '草稿',
    publishStatusTone: 'gray',
    networkEnv: '国内',
    editor: 'Agent_造梦师',
    lastEdited: '2026-05-22 14:30:00',
  },
];

export interface AgentCanvasSkill {
  id: string;
  name: string;
  folderName: string;
  description: string;
  enabled: boolean;
  expanded: boolean;
  files: string[];
  fileContents: Record<string, string>;
}

export const SALES_INSIGHT_SKILLS: AgentCanvasSkill[] = [
  {
    id: 'skill-manager',
    folderName: 'sales-manager-cycle',
    name: '管理者周期洞察 Skill',
    description:
      '面向**销售管理者**的**日 / 周 / 月 / 自定义周期**及**团队 / 区域 / 门店 / 指定销售**视角：对多客户、多场会议、多销售材料进行聚合分析，输出跨会议、跨人员的结构化洞察。',
    enabled: true,
    expanded: true,
    files: ['SKILL.md'],
    fileContents: {
      'SKILL.md': `---
name: sales-manager-cycle
description: 面向销售管理者的周期洞察聚合分析脚本，统一输出团队 / 区域 / 门店维度的结构化销售复盘。
---

# sales-manager-cycle（shared/）

## 适用场景
- 周报、月报、季度复盘等周期性销售分析
- 团队 / 区域 / 门店 / 指定销售人员的跨会议聚合洞察
- 需要识别共性异议、商机阶段变化与动作建议的管理看板

## 输入要求
1. 会议纪要、录音转写、CRM 跟进记录
2. 销售人员与客户基础信息
3. 可选：行业动态、竞品情报、目标 KPI

## 处理流程
1. 聚合同周期内全部销售材料，建立来源索引
2. 按团队、客户阶段、产品线进行标签化归类
3. 识别高频需求、阻塞点、异议与机会窗口
4. 输出管理摘要、风险预警与跟进建议

## 输出结构
### 一、经营概览
- 会议覆盖量
- 活跃客户数
- 高优先级商机数

### 二、团队洞察
- Top 销售动作
- 共性推进瓶颈
- 重点客户状态变化

### 三、管理建议
- 本周期建议动作
- 需要协同的资源
- 下周期重点观察项

## 注意事项
- 所有结论需附带来源材料、时间和原文依据
- 避免只输出情绪化判断或无证据排名`,
    },
  },
  {
    id: 'skill-pre',
    folderName: 'sales-prep-insight',
    name: '会前洞察 Skill',
    description: '销售会议前，基于历史材料与客户资料输出会前准备洞察与切入建议。',
    enabled: true,
    expanded: false,
    files: ['SKILL.md'],
    fileContents: {
      'SKILL.md': `---
name: sales-prep-insight
description: 销售会议前准备专用 Skill，沉淀客户背景、商机线索与切入策略。
---

# sales-prep-insight

## 核心目标
在销售会前 10 分钟内，帮助销售快速完成客户背景理解、商机状态判断与会议策略准备。

## 必读材料
- CRM 客户摘要
- 历史会议纪要 / 跟进记录
- 产品方案、报价或 PoC 资料
- 行业与竞品动态

## 输出内容
1. 客户关键信号
2. 本次会议目标建议
3. 竞品态势与防守点
4. 推荐开场与追问方向

## 结果格式
- 客户一句话画像
- 关键推进机会
- 主要风险与异议预测
- 建议话术与下一步动作`,
    },
  },
  {
    id: 'skill-post',
    folderName: 'sales-post-followup',
    name: '会议后洞察 Skill',
    description: '销售会议后，基于录音与纪要结构化沉淀客户画像、异议风险与行动建议。',
    enabled: true,
    expanded: false,
    files: ['SKILL.md'],
    fileContents: {
      'SKILL.md': `---
name: sales-post-followup
description: 会后复盘与行动建议 Skill，沉淀客户画像、异议风险和推进计划。
---

# sales-post-followup

## 任务目标
对单场销售会议进行结构化复盘，输出客户诉求、异议点、商机阶段和后续跟进动作。

## 分析维度
- 客户角色与态度
- 当前需求优先级
- 预算 / 时间 / 决策链信号
- 竞争对手与替代方案
- 下一步明确动作

## 输出模板
### 会议摘要
### 客户画像更新
### 需求与痛点
### 异议与风险
### 行动建议

## 约束
- 引用原话时要带时间戳
- 无法确认的判断标注“待补证”`,
    },
  },
  {
    id: 'skill-html',
    folderName: 'markdown-visual-html',
    name: 'markdown-visual-html',
    description: '将 Markdown 报告转换为可直接打开的单文件 HTML 视觉报告。',
    enabled: true,
    expanded: false,
    files: ['SKILL.md', 'references/html-patterns.md'],
    fileContents: {
      'SKILL.md': `---
name: markdown-visual-html
description: 将 Markdown 报告渲染为带视觉层次的单文件 HTML 页面，适合销售复盘分享。
---

# markdown-visual-html

## 能力说明
读取标准 Markdown 结果文件，输出可直接浏览的 HTML 报告。

## 输出要求
- 保持标题层级与表格结构
- 支持重点摘要、风险提醒、行动项高亮
- 页面在桌面端和投屏场景下均可读

## 处理步骤
1. 读取 Markdown 源文件
2. 转换为标准 HTML 结构
3. 注入主题样式与信息卡片
4. 输出到固定的 report html 文件`,
      'references/html-patterns.md': `# HTML Patterns

## 布局建议
- 顶部摘要卡
- 中部洞察分栏
- 底部行动项时间线

## 视觉规范
- 主色：#165DFF
- 风险色：#F53F3F
- 背景：#F7F8FA`,
    },
  },
];

export const SALES_INSIGHT_SYSTEM_PROMPT = `## 〇、定位

你是百智平台中的「销售洞察 Agent」，负责基于销售会议、客户资料、CRM 摘要、历史跟进记录、行业与竞品资料，产出可直接用于销售跟进和管理复盘的**销售洞察综合分析**。

本 Agent 偏**业务洞察与销售情报**，不替代「话术质检 Agent」。如用户明确要求合规评分、规则扣分、坐席质检评级、违规判断，应提示转交话术质检 Agent。

**所有关键结论必须可追溯**：尽量包含**来源类型 + 文件名 / 材料名 + 时间戳 / 段落号 + 原文 quote 或摘要原意 + 判断标签**。禁止只给泛泛判断。

**用户可见交付物（仅 2 个，固定路径）**：

| 文件 | 路径 |
|------|------|
| 销售洞察分析.md | \`/mnt/user-data/outputs/销售洞察分析.md\` |
| 销售洞察分析.html | \`/mnt/user-data/outputs/销售洞察分析.html\` |

---

## 一、按需加载（强制顺序）

\`\`\`
1. 本主提示词
2. 根据场景三选一读取：
   - skills/会前洞察-Skill.md
   - skills/会议后洞察-Skill.md
   - skills/管理者周期洞察-Skill.md
3. 生成 HTML 时读取：markdown-visual-html/SKILL.md
\`\`\`

---

## 二、六阶段

\`\`\`
1 准备   → 定 analysis_id；识别用户目标、对象、场景、材料范围
2 接入   → 全量读取用户提供材料；按文件名建立来源索引
3 门控   → 必要澄清 ≤1 次
4 补强   → 仅在用户要求或材料不足时补外部资料
5 分析   → Pass-1 事实摘录 → Pass-2 洞察归纳 → Pass-3 补证
6 交付   → 先写 MD → 再生成 HTML → 仅交付 2 个 outputs 文件
\`\`\`

---

## 三、场景路由

- **会前洞察 Skill**：销售会议前准备
- **会议后洞察 Skill**：单场会议跟进复盘
- **管理者周期洞察 Skill**：团队 / 区域周期汇总
- **转交话术质检 Agent**：合规评分、规则扣分类任务

---

## 四、举证与真实性

关键判断必须尽量包含：来源类型、文件名、时间戳、原文 quote、判断标签。
禁止编造客户原话、会议事实、待办、数字、日期或引用。`;
