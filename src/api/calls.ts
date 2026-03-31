import { apiClient } from './client';

export interface CallLog {
  id: string;
  agentId: string;
  agent?: { name: string };
  duration?: number;
  status: 'ACTIVE' | 'COMPLETED' | 'FAILED';
  transcript?: string;
  startedAt: string;
  endedAt?: string;
  roomId?: string;
}

const unwrap = <T>(res: { data: T | { data: T } }): T => {
  const d = res.data as { data?: T };
  return d.data !== undefined ? d.data : (res.data as T);
};

export const getCallLogs = async (): Promise<CallLog[]> => {
  const res = await apiClient.get('/api/calls');
  const data = unwrap(res);
  if (Array.isArray(data)) return data;
  if (Array.isArray((data as { calls?: CallLog[] }).calls)) return (data as { calls: CallLog[] }).calls;
  return [];
};

export const getCall = async (id: string): Promise<CallLog> => {
  const res = await apiClient.get(`/api/calls/${id}`);
  return unwrap(res);
};

export const endCall = async (id: string): Promise<void> => {
  await apiClient.post(`/api/calls/${id}/end`);
};
