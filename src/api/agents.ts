import { apiClient } from './client';

export interface VoiceConfig {
  voiceId: string;
  speed: number;
  language: string;
}

export interface LLMConfig {
  provider: 'OPENAI' | 'ANTHROPIC' | 'GROQ' | 'OLLAMA' | 'CUSTOM';
  apiKey?: string;
  model: string;
  temperature?: number;
  maxTokens?: number;
  customEndpoint?: string;
}

export interface Agent {
  id: string;
  name: string;
  description?: string;
  systemPrompt?: string;
  greetingMessage?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'DELETED';
  voiceConfig?: VoiceConfig;
  llmConfig: LLMConfig;
  totalCalls?: number;
  phoneNumbers?: { id: string; number: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface AgentTokenResponse {
  roomId: string;
  clientToken: string;
  agentToken: string;
  url: string;
}

const unwrap = <T>(res: { data: T | { data: T } }): T => {
  const d = res.data as { data?: T };
  return d.data !== undefined ? d.data : (res.data as T);
};

export const listAgents = async (): Promise<Agent[]> => {
  const res = await apiClient.get('/api/agents');
  const data = unwrap(res);
  if (Array.isArray(data)) return data;
  if (Array.isArray((data as { agents?: Agent[] }).agents)) return (data as { agents: Agent[] }).agents;
  return [];
};

export const getAgent = async (id: string): Promise<Agent> => {
  const res = await apiClient.get(`/api/agents/${id}`);
  return unwrap(res);
};

export const createAgent = async (data: {
  name: string;
  description?: string;
  systemPrompt?: string;
  greetingMessage?: string;
  voiceConfig?: VoiceConfig;
  llmConfig: LLMConfig;
}): Promise<Agent> => {
  const res = await apiClient.post('/api/agents', data);
  return unwrap(res);
};

export const updateAgent = async (
  id: string,
  data: Partial<{
    name: string;
    description: string;
    systemPrompt: string;
    greetingMessage: string;
    voiceConfig: VoiceConfig;
    llmConfig: LLMConfig;
    status: 'ACTIVE' | 'INACTIVE';
  }>,
): Promise<Agent> => {
  const res = await apiClient.patch(`/api/agents/${id}`, data);
  return unwrap(res);
};

export const deleteAgent = async (id: string): Promise<void> => {
  await apiClient.delete(`/api/agents/${id}`);
};

export const getAgentToken = async (agentId: string): Promise<AgentTokenResponse> => {
  const res = await apiClient.post(`/api/agents/${agentId}/token`);
  return unwrap(res);
};

export const getAgentStats = async (id: string) => {
  const res = await apiClient.get(`/api/agents/${id}/stats`);
  return unwrap(res);
};

export const getAgentCalls = async (id: string) => {
  const res = await apiClient.get(`/api/agents/${id}/calls`);
  const data = unwrap(res);
  if (Array.isArray(data)) return data;
  if (Array.isArray((data as { calls?: unknown[] }).calls)) return (data as { calls: unknown[] }).calls;
  return [];
};
