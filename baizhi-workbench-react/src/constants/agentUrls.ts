export const DEFAULT_AGENT_ID = 'ac9df273572a49dc93d6f1d483ae3317';
export const AGENT_RUN_BASE = 'https://www.100wiser.com/index';

export interface AgentRunPayload {
  prompt?: string;
  skillName?: string;
  skillId?: string;
  mcpName?: string;
  mcpId?: string;
}

export function buildAgentRunUrl(payload: AgentRunPayload = {}, agentId = DEFAULT_AGENT_ID): string {
  const url = new URL(AGENT_RUN_BASE);
  url.searchParams.set('agent', agentId);
  if (payload.prompt) url.searchParams.set('prompt', payload.prompt);
  if (payload.skillName) url.searchParams.set('skill', payload.skillName);
  if (payload.skillId) url.searchParams.set('skillId', payload.skillId);
  if (payload.mcpName) url.searchParams.set('mcp', payload.mcpName);
  if (payload.mcpId) url.searchParams.set('mcpId', payload.mcpId);
  return url.toString();
}

export function navigateToAgentRun(payload: AgentRunPayload, agentId = DEFAULT_AGENT_ID): void {
  try {
    sessionStorage.setItem('baizhi_agent_payload', JSON.stringify({ ...payload, agentId, ts: Date.now() }));
  } catch {
    /* ignore storage errors in prototype */
  }
  window.location.href = buildAgentRunUrl(payload, agentId);
}
