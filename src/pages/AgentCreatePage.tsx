import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { AgentForm } from '../components/agents/AgentForm';
import { useCreateAgent } from '../hooks/useAgents';
import type { AgentFormValues } from '../types/forms';
import type { LLMConfig } from '../api/agents';

export function AgentCreatePage() {
  const navigate = useNavigate();
  const { mutate: createAgent, isPending } = useCreateAgent();

  const handleSubmit = (data: AgentFormValues) => {
    const llmConfig: LLMConfig = {
      provider: data.llmConfig.provider,
      apiKey: data.llmConfig.apiKey || undefined,
      model: data.llmConfig.model,
      temperature: data.llmConfig.temperature,
      maxTokens: data.llmConfig.maxTokens,
      customEndpoint: data.llmConfig.customEndpoint || undefined,
    };

    createAgent({
      name: data.name,
      description: data.description || undefined,
      systemPrompt: data.systemPrompt || undefined,
      greetingMessage: data.greetingMessage || undefined,
      voiceConfig: {
        voiceId: data.voiceConfig.voiceId,
        speed: data.voiceConfig.speed,
        language: data.voiceConfig.language,
      },
      llmConfig,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border)',
            color: 'var(--text-dim)',
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 2px' }}>Create Agent</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', margin: 0 }}>
            Configure your new AI voice agent
          </p>
        </div>
      </div>

      <AgentForm onSubmit={handleSubmit} isLoading={isPending} isEditMode={false} />
    </div>
  );
}
