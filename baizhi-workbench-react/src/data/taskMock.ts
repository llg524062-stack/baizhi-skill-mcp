import { ActiveTask } from '../types/task';
import { InputMcpTag } from '../types/attachment';
import { SkillTag } from '../types/skill';

function buildSteps(skillTag: SkillTag | null, mcpTag: InputMcpTag | null, userMessage: string) {
  const skillName = skillTag?.nameEn ?? 'general-agent';
  const skillLabel = skillTag?.nameZh ?? '通用 Agent';

  return [
    {
      id: 'step-1',
      title: userMessage.slice(0, 30) + (userMessage.length > 30 ? '…' : ''),
      messages: [
        '正在获取沙盒环境，请稍候…',
        '正在软加载全部 Skills 索引，请稍候…',
        skillTag
          ? `好的，我先加载 ${skillName} 技能，确认它的使用方式。`
          : '正在分析任务需求，规划执行路径…',
        mcpTag ? `检测到已挂载 MCP「${mcpTag.name}」，准备建立工具连接。` : '正在校验可用的工具能力…',
        skillTag
          ? `加载 ${skillName} 技能，了解规则与模板配置`
          : '正在检索相关知识与工具能力…',
      ],
      toolCalls: [
        {
          id: 'tc-1',
          type: 'MCP 工具' as const,
          action: '执行操作',
          detail: 'acquire_sandbox',
        },
        {
          id: 'tc-2',
          type: 'MCP 工具' as const,
          action: '执行操作',
          detail: 'load_global_skills',
        },
        ...(skillTag
          ? [
              {
                id: 'tc-3',
                type: 'SKILL 调用' as const,
                action: '执行操作',
                detail: `skills/${skillName}/SKILL.md`,
              },
            ]
          : []),
        ...(mcpTag
          ? [
              {
                id: 'tc-4',
                type: 'MCP 工具' as const,
                action: '执行操作',
                detail: `mcp/${mcpTag.id}`,
              },
            ]
          : []),
      ],
    },
    {
      id: 'step-2',
      title: `基于${skillLabel}继续处理`,
      messages: [
        skillTag
          ? `技能已加载，正在根据「${skillTag.nameZh}」能力处理你的任务…`
          : '正在调用 Agent 能力处理任务…',
        '多路能力并行调度中，模型与外部工具正在建立连接',
      ],
      toolCalls: [
        {
          id: 'tc-5',
          type: 'MCP 工具' as const,
          action: '执行操作',
          detail: 'sandbox_write_file',
        },
      ],
    },
  ];
}

export function createActiveTask(
  userMessage: string,
  skillTag: SkillTag | null,
  mcpTag: InputMcpTag | null,
): ActiveTask {
  const now = new Date();
  const title =
    userMessage.length > 24 ? `${userMessage.slice(0, 24)}…` : userMessage;

  return {
    id: `task-${Date.now()}`,
    title,
    userMessage,
    skillTag,
    mcpTag,
    createdAt: now.toLocaleString('zh-CN', { hour12: false }),
    status: 'running',
    agentName: 'Agent_造梦师',
    steps: buildSteps(skillTag, mcpTag, userMessage),
  };
}
