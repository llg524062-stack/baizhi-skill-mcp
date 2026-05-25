import { Skill, CreatedSkill } from '../types/skill';

export const STORE_CATEGORIES = ['全部', '法律咨询', '开发', '财务分析', '办公', '其他'] as const;

export const MY_SKILL_CATEGORIES = ['我创建的', '我安装的'] as const;

export const STORE_SKILLS: Skill[] = [
  {
    id: 'legal-contract-review',
    nameZh: '合同审查助手',
    nameEn: 'contract-review',
    description: '自动识别合同风险条款，输出结构化审查意见与修改建议。',
    developer: '百智法务Lab',
    category: '法律咨询',
    heat: 12840,
    skillMd: `# contract-review

## 能力说明
对上传的合同文档进行条款级风险扫描，标注不利条款、缺失条款与合规冲突点。支持采购合同、服务协议、NDA、劳动合同等常见类型，输出可交付法务复核的结构化审查报告。

## 触发条件
- 用户上传 Word / PDF 合同并请求「审查」「风险分析」「条款检查」
- 用户指定审查立场（甲方 / 乙方 / 中立）并需要修改建议
- 用户需要将合同条款与标准模板或行业惯例进行比对

## 输入要求
1. 合同文件（Word / PDF，建议 ≤ 50 页）
2. 审查立场：甲方 / 乙方 / 中立（默认中立）
3. 可选：重点关注领域（付款、知识产权、违约责任、保密、争议解决等）
4. 可选：适用法域（中国大陆 / 香港 / 其他）

## 处理流程
1. **文档解析**：提取章节结构、条款编号与关键定义
2. **风险识别**：按「高 / 中 / 低」标注不利条款、缺失条款、模糊表述
3. **合规比对**：对照常见合规红线（如无限连带责任、单方解除权过大等）
4. **修改建议**：给出可落地的替换表述或补充条款建议
5. **报告生成**：输出 Executive Summary + 条款清单 + 逐条批注

## 输出格式
- **Executive Summary**：整体风险评级、Top 5 需关注条款
- **风险清单**：条款引用 | 风险等级 | 风险说明 | 修改建议
- **缺失条款建议**：建议补充的标准条款列表
- **待法务确认项**：需人工复核的争议点

## 注意事项
- 不替代执业律师意见，高风险事项需人工复核
- 不编造法条、判例或监管口径
- 对扫描件 OCR 质量较差时，应提示用户确认关键数字与日期`,
  },
  {
    id: 'legal-case-search',
    nameZh: '类案检索',
    nameEn: 'case-search',
    description: '基于案情描述检索相似判例，辅助法律论证与策略制定。',
    developer: 'LawMind',
    category: '法律咨询',
    heat: 9650,
    skillMd: `# case-search

## 能力说明
基于案情描述检索相似判例，辅助法律论证与策略制定。支持民事、商事、劳动争议等案由，返回裁判要旨、引用频次与类案对比维度。

## 触发条件
- 用户描述具体案情并列出争议焦点，请求「类案检索」「相似判例」「裁判倾向」
- 用户需要支撑诉讼策略或答辩意见的判例依据

## 输入要求
1. 案由与基本事实（时间线、主体、诉求）
2. 争议焦点（1–5 条）
3. 可选：地域 / 法院层级 / 时间范围

## 处理流程
1. 抽取案情要素与法律争点
2. 检索并排序相似案例（按相似度与权威度）
3. 提炼裁判要旨与关键事实比对
4. 输出类案列表与论证建议

## 输出格式
- 类案 Top 10 列表（案号、法院、要旨摘要、相似度）
- 争点对照表：本案 vs 类案事实差异
- 裁判倾向分析与风险提示`,
  },
  {
    id: 'dev-code-review',
    nameZh: '代码审查',
    nameEn: 'code-review',
    description: '对 PR 代码进行质量、安全与规范检查，生成可执行的改进清单。',
    developer: 'DevOps Studio',
    category: '开发',
    heat: 22100,
    skillMd: `# code-review

## 能力说明
对 Pull Request 代码进行质量、安全与规范检查，生成可执行的改进清单。覆盖 Bug、性能、安全漏洞、可维护性与团队编码规范。

## 触发条件
- 用户提供 PR diff、代码片段或仓库路径并请求 Code Review
- CI 失败或安全扫描告警需要解读与修复建议

## 输入要求
1. 代码 diff 或文件路径列表
2. 技术栈（Java / TypeScript / Python 等）
3. 可选：团队规范链接、重点关注（安全 / 性能）

## 处理流程
1. 静态分析：逻辑错误、边界条件、空指针 / 异常处理
2. 安全扫描：注入、XSS、敏感信息泄露、依赖漏洞
3. 性能与可读性：复杂度、重复代码、命名与注释
4. 输出分级问题清单与示例修复代码

## 输出格式
- **Summary**：整体评分、阻塞 / 建议 /  nit 数量
- **Issues**：文件:行号 | 严重级别 | 问题描述 | 修复建议
- **Positive Notes**：值得保留的良好实践`,
  },
  {
    id: 'dev-api-doc',
    nameZh: 'API 文档生成',
    nameEn: 'api-doc-gen',
    description: '从代码仓库自动提取接口定义，生成 OpenAPI 与 Markdown 文档。',
    developer: 'OpenAPI Kit',
    category: '开发',
    heat: 8740,
    skillMd: `# api-doc-gen\n\n扫描 Controller/Router 注解，生成标准化 API 文档。`,
  },
  {
    id: 'finance-report',
    nameZh: '财报分析',
    nameEn: 'financial-report-analyzer',
    description: '解析上市公司财报，提取核心指标并生成趋势与同业对比分析。',
    developer: 'FinAnalytics',
    category: '财务分析',
    heat: 15320,
    skillMd: `# financial-report-analyzer\n\n支持 A 股/港股财报 PDF，输出杜邦分析、现金流与估值摘要。`,
  },
  {
    id: 'finance-budget',
    nameZh: '预算编制助手',
    nameEn: 'budget-planner',
    description: '根据历史支出与业务目标，智能生成部门预算草案与偏差预警。',
    developer: 'CFO Toolkit',
    category: '财务分析',
    heat: 6890,
    skillMd: `# budget-planner\n\n导入 Excel 历史数据，按科目/部门生成预算模板与说明。`,
  },
  {
    id: 'office-meeting',
    nameZh: '会议纪要',
    nameEn: 'meeting-minutes',
    description: '将会议录音或文字记录整理为结构化纪要，含待办与责任人。',
    developer: '百智办公',
    category: '办公',
    heat: 31200,
    skillMd: `# meeting-minutes

## 能力说明
将会议录音转写文本或原始记录整理为结构化纪要，含议题摘要、决议事项、Action Items 与责任人。适用于产品评审、项目周会、客户拜访复盘等场景。

## 触发条件
- 用户上传会议录音转写、飞书 / 钉钉聊天记录或零散笔记
- 用户请求「整理纪要」「提取待办」「会议总结」

## 输入要求
1. 会议转写文本或笔记（支持中英混排）
2. 可选：参会人名单、会议主题、期望输出模板

## 处理流程
1. **信息抽取**：识别议题、发言人、结论、待办、截止时间
2. **结构化整理**：按议题分组，合并重复表述
3. **待办归一**：明确 Owner、DDL、依赖关系
4. **质量检查**：剔除臆造内容，标注信息缺失处

## 输出格式
- **会议概要**：时间 / 参会人 / 核心结论（3–5 条）
- **议题详情**：讨论要点 + 决议
- **Action Items**：任务 | 负责人 | 截止日期 | 状态
- **待确认事项**：需会后补充的信息

## 注意事项
- 禁止编造未出现的决策、数字或承诺
- 对听不清 / 未提及的内容标注「待确认」`,
  },
  {
    id: 'office-email',
    nameZh: '商务邮件撰写',
    nameEn: 'business-email',
    description: '根据场景与语气要求，生成专业商务邮件及多语言版本。',
    developer: 'WriteFlow',
    category: '办公',
    heat: 19450,
    skillMd: `# business-email\n\n支持正式/友好/催办等语气，可指定收件人角色与邮件目的。`,
  },
  {
    id: 'office-weekly',
    nameZh: '周报生成器',
    nameEn: 'weekly-report',
    description: '汇总本周工作日志，自动生成条理清晰的周报正文。',
    developer: '百智办公',
    category: '办公',
    heat: 27800,
    skillMd: `# weekly-report\n\n从任务列表/日历/笔记聚合内容，按 OKR 结构输出周报。`,
  },
  {
    id: 'other-translate',
    nameZh: '多语言翻译',
    nameEn: 'polyglot-translate',
    description: '支持 20+ 语言互译，保留专业术语与格式结构。',
    developer: 'LinguaAI',
    category: '其他',
    heat: 14200,
    skillMd: `# polyglot-translate\n\n术语表可自定义，支持 Markdown/表格保留格式翻译。`,
  },
  {
    id: 'other-data-viz',
    nameZh: '数据可视化',
    nameEn: 'data-viz-helper',
    description: '根据数据特征推荐图表类型，并生成 ECharts 配置代码。',
    developer: 'ChartCraft',
    category: '其他',
    heat: 11200,
    skillMd: `# data-viz-helper\n\n输入 CSV/表格描述，输出图表建议 + 可运行配置。`,
  },
  {
    id: 'dev-sql-optimizer',
    nameZh: 'SQL 优化',
    nameEn: 'sql-optimizer',
    description: '分析慢查询 SQL，给出索引建议与改写方案。',
    developer: 'DBA Pro',
    category: '开发',
    heat: 7560,
    skillMd: `# sql-optimizer\n\n支持 MySQL/PostgreSQL，输出 EXPLAIN 解读与优化 SQL。`,
  },
];

export function formatHeat(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}w`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function getSkillUpdatedAt(skill: Skill | CreatedSkill): string {
  if (skill.updatedAt) return skill.updatedAt;
  if ('createdAt' in skill && skill.createdAt) return skill.createdAt;
  return '2026-05-01';
}
