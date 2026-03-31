import { apiClient } from './client';

export interface Webhook {
  id: string;
  url: string;
  events: string[];
  agentId?: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
}

const unwrap = <T>(res: { data: T | { data: T } }): T => {
  const d = res.data as { data?: T };
  return d.data !== undefined ? d.data : (res.data as T);
};

export const listWebhooks = async (): Promise<Webhook[]> => {
  const res = await apiClient.get('/api/webhooks');
  const data = unwrap(res);
  if (Array.isArray(data)) return data;
  return (data as { webhooks?: Webhook[] }).webhooks ?? [];
};

export const createWebhook = async (data: {
  url: string;
  events: string[];
  agentId?: string;
}): Promise<Webhook> => {
  const res = await apiClient.post('/api/webhooks', data);
  return unwrap(res);
};

export const deleteWebhook = async (id: string): Promise<void> => {
  await apiClient.delete(`/api/webhooks/${id}`);
};

export const testWebhook = async (id: string): Promise<void> => {
  await apiClient.post(`/api/webhooks/${id}/test`);
};
