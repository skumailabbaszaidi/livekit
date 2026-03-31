import { apiClient } from './client';

export interface PhoneNumber {
  id: string;
  number: string;
  agentId?: string;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
}

const unwrap = <T>(res: { data: T | { data: T } }): T => {
  const d = res.data as { data?: T };
  return d.data !== undefined ? d.data : (res.data as T);
};

export const listPhoneNumbers = async (): Promise<PhoneNumber[]> => {
  const res = await apiClient.get('/api/phone-numbers');
  const data = unwrap(res);
  if (Array.isArray(data)) return data;
  return (data as { phoneNumbers?: PhoneNumber[] }).phoneNumbers ?? [];
};

export const addPhoneNumber = async (data: {
  number: string;
  agentId?: string;
}): Promise<PhoneNumber> => {
  const res = await apiClient.post('/api/phone-numbers', data);
  return unwrap(res);
};

export const updatePhoneNumber = async (
  id: string,
  data: { agentId?: string; status?: string },
): Promise<PhoneNumber> => {
  const res = await apiClient.patch(`/api/phone-numbers/${id}`, data);
  return unwrap(res);
};
