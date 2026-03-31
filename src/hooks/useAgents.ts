import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import {
  listAgents,
  getAgent,
  createAgent,
  updateAgent,
  deleteAgent,
  type LLMConfig,
  type VoiceConfig,
} from '../api/agents';
import { toast } from 'sonner';

export function useAgents() {
  return useQuery({
    queryKey: ['agents'],
    queryFn: listAgents,
  });
}

export function useAgent(id: string) {
  return useQuery({
    queryKey: ['agent', id],
    queryFn: () => getAgent(id),
    enabled: !!id,
  });
}

export function useCreateAgent() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: createAgent,
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: ['agents'] });
      toast.success('Agent created successfully!');
      navigate(`/agents/${data.id}/test`);
    },
    onError: (error: unknown) => {
      const msg =
        (error as { response?: { data?: { message?: string } } }).response?.data?.message ??
        'Failed to create agent.';
      toast.error(msg);
    },
  });
}

export function useUpdateAgent(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      data: Partial<{
        name: string;
        description: string;
        systemPrompt: string;
        greetingMessage: string;
        voiceConfig: VoiceConfig;
        llmConfig: LLMConfig;
        status: 'ACTIVE' | 'INACTIVE';
      }>,
    ) => updateAgent(id, data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['agent', id] });
      void queryClient.invalidateQueries({ queryKey: ['agents'] });
      toast.success('Agent updated!');
    },
    onError: (error: unknown) => {
      const msg =
        (error as { response?: { data?: { message?: string } } }).response?.data?.message ??
        'Failed to update agent.';
      toast.error(msg);
    },
  });
}

export function useDeleteAgent() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: deleteAgent,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['agents'] });
      toast.success('Agent deleted.');
      navigate('/dashboard');
    },
    onError: (error: unknown) => {
      const msg =
        (error as { response?: { data?: { message?: string } } }).response?.data?.message ??
        'Failed to delete agent.';
      toast.error(msg);
    },
  });
}
