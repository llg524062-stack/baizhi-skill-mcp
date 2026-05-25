import { SkillTag } from './skill';
import { InputMcpTag } from './attachment';

export type TaskStatus = 'running' | 'waiting' | 'completed';

export interface TaskToolCall {
  id: string;
  type: 'MCP 工具' | 'SKILL 调用';
  action: string;
  detail: string;
}

export interface TaskStep {
  id: string;
  title: string;
  messages: string[];
  toolCalls: TaskToolCall[];
}

export interface ActiveTask {
  id: string;
  title: string;
  userMessage: string;
  skillTag: SkillTag | null;
  mcpTag: InputMcpTag | null;
  createdAt: string;
  status: TaskStatus;
  agentName: string;
  steps: TaskStep[];
  runDuration?: string;
}
