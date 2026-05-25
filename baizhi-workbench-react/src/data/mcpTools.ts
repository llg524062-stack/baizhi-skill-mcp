export interface McpTool {
  id: string;
  name: string;
  description: string;
  provider: string;
}

export const DEFAULT_MCP_TOOLS: McpTool[] = [
  {
    id: 'mcp-browser',
    name: 'Browser Use',
    description: '浏览器自动化操作与网页抓取',
    provider: '百智官方',
  },
  {
    id: 'mcp-sandbox',
    name: 'Sandbox',
    description: '安全沙盒代码执行环境',
    provider: '百智官方',
  },
  {
    id: 'mcp-search',
    name: 'Web Search',
    description: '联网搜索与信息检索',
    provider: '百智官方',
  },
];
