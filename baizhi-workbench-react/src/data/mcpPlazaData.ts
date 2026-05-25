import { PlazaCategoryFilter } from '../types/plaza';
import { McpTool } from './mcpTools';
import { McpToolItem } from '../types/attachment';

export type McpPlazaTool = McpTool & {
  nameZh: string;
  nameEn: string;
  plazaCategory: PlazaCategoryFilter;
  heat: number;
  tools: McpToolItem[];
};

export const MCP_PLAZA_TOOLS: McpPlazaTool[] = [
  {
    id: 'mcp-browser',
    name: 'Browser Use',
    nameZh: '浏览器自动化',
    nameEn: 'browser-use',
    description: '浏览器自动化操作与网页抓取，支持登录态保持与多 Tab 调度，返回结构化页面数据。',
    provider: '百智官方',
    plazaCategory: '开发',
    heat: 18600,
    tools: [
      { name: 'navigate', description: '打开指定 URL 并等待页面加载完成' },
      { name: 'extract_content', description: '提取页面正文、链接与结构化元素' },
      { name: 'click_element', description: '模拟点击按钮、链接等交互元素' },
    ],
  },
  {
    id: 'mcp-sandbox',
    name: 'Sandbox',
    nameZh: '代码沙箱',
    nameEn: 'sandbox',
    description: '安全沙盒代码执行环境，支持 Python / Node 脚本运行与文件读写，隔离运行保障安全。',
    provider: '百智官方',
    plazaCategory: '开发',
    heat: 14200,
    tools: [
      { name: 'run_python', description: '在隔离环境中执行 Python 脚本' },
      { name: 'run_node', description: '执行 Node.js 脚本并返回 stdout' },
      { name: 'read_file', description: '读取沙箱内指定路径文件内容' },
    ],
  },
  {
    id: 'mcp-search',
    name: 'Web Search',
    nameZh: '联网搜索',
    nameEn: 'web-search',
    description: '联网搜索与信息检索，聚合多源结果并返回结构化摘要，支持多引擎切换。',
    provider: '百智官方',
    plazaCategory: '办公',
    heat: 22100,
    tools: [
      { name: 'web_search', description: '多引擎关键词搜索并返回摘要列表' },
      { name: 'fetch_page', description: '抓取指定网页正文用于引用' },
    ],
  },
  {
    id: 'mcp-filesystem',
    name: 'Filesystem',
    nameZh: '文件系统',
    nameEn: 'filesystem',
    description: '本地与云端文件读写、目录遍历与批量处理，支持常见文档格式导入导出。',
    provider: 'Community',
    plazaCategory: '办公',
    heat: 9800,
    tools: [
      { name: 'list_directory', description: '列出目录下文件与子目录' },
      { name: 'read_file', description: '读取文本/文档文件内容' },
      { name: 'write_file', description: '写入或覆盖指定路径文件' },
    ],
  },
  {
    id: 'mcp-database',
    name: 'Database Query',
    nameZh: '数据库查询',
    nameEn: 'database-query',
    description: '连接 MySQL / PostgreSQL，执行只读查询并返回表格结果，适用于数据分析场景。',
    provider: 'Community',
    plazaCategory: '财务',
    heat: 7600,
    tools: [
      { name: 'execute_query', description: '执行只读 SQL 并返回表格数据' },
      { name: 'describe_schema', description: '获取表结构与字段说明' },
    ],
  },
  {
    id: 'mcp-slack',
    name: 'Slack Notify',
    nameZh: 'Slack 通知',
    nameEn: 'slack-notify',
    description: '向 Slack 频道发送消息、卡片通知与任务提醒，支持工作流自动化集成。',
    provider: '第三方',
    plazaCategory: '办公',
    heat: 5400,
    tools: [
      { name: 'post_message', description: '向指定频道发送文本消息' },
      { name: 'post_blocks', description: '发送富文本卡片通知' },
    ],
  },
  {
    id: 'mcp-legal-doc',
    name: 'Legal Doc Parser',
    nameZh: '法律文档解析',
    nameEn: 'legal-doc-parser',
    description: '解析合同与法律文书结构，提取条款要素与关键字段，辅助法务审查流程。',
    provider: 'LawMind',
    plazaCategory: '法律咨询',
    heat: 11200,
    tools: [
      { name: 'parse_contract', description: '解析合同章节与条款结构' },
      { name: 'extract_clauses', description: '提取关键条款要素与风险字段' },
    ],
  },
  {
    id: 'mcp-finance-api',
    name: 'Finance Data API',
    nameZh: '金融数据接口',
    nameEn: 'finance-data-api',
    description: '接入行情、财报与宏观数据 API，为投研与财务分析 Agent 提供实时数据。',
    provider: 'FinAnalytics',
    plazaCategory: '财务',
    heat: 15800,
    tools: [
      { name: 'get_quote', description: '获取实时行情与历史价格' },
      { name: 'get_financials', description: '拉取财报核心指标与同比数据' },
    ],
  },
];
