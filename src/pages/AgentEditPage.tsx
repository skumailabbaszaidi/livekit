import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Trash2 } from 'lucide-react';
import { AgentForm } from '../components/agents/AgentForm';
import { useAgent, useUpdateAgent, useDeleteAgent } from '../hooks/useAgents';
import type { AgentFormValues } from '../types/forms';
import type { LLMConfig } from '../api/agents';

export function AgentEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: agent, isLoading: isFetching } = useAgent(id!);
  const { mutate: updateAgent, isPending: isSaving } = useUpdateAgent(id!);
  const { mutate: deleteAgent, isPending: isDeleting } = useDeleteAgent();

  const handleSubmit = (data: AgentFormValues) => {
    const llmConfig: LLMConfig = {
      provider: data.llmConfig.provider,
      model: data.llmConfig.model,
      temperature: data.llmConfig.temperature,
      maxTokens: data.llmConfig.maxTokens,
      customEndpoint: data.llmConfig.customEndpoint || undefined,
    };

    // Only include apiKey if provided
    if (data.llmConfig.apiKey) {
      llmConfig.apiKey = data.llmConfig.apiKey;
    }

    updateAgent({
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

  const handleDelete = () => {
    if (confirm(`Delete agent "${agent?.name}"? This cannot be undone.`)) {
      deleteAgent(id!);
    }
  };

  if (isFetching) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '3px solid var(--border)',
            borderTopColor: 'var(--primary)',
            animation: 'spin 0.8s linear infinite',
          }}
        />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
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
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 2px' }}>
              Edit Agent
            </h1>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', margin: 0 }}>
              {agent?.name ?? '...'}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={() => navigate(`/agents/${id}/test`)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: '10px',
              background: 'rgba(99,102,241,0.1)',
              color: 'var(--primary)',
              border: '1px solid rgba(99,102,241,0.2)',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: 500,
            }}
          >
            <Play size={14} />
            Test Agent
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              borderRadius: '10px',
              background: 'rgba(239,68,68,0.08)',
              color: 'var(--danger)',
              border: '1px solid rgba(239,68,68,0.15)',
              cursor: isDeleting ? 'not-allowed' : 'pointer',
              fontSize: '0.85rem',
              fontWeight: 500,
            }}
          >
            <Trash2 size={14} />
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>

      {agent && (
        <AgentForm
          initialData={agent}
          onSubmit={handleSubmit}
          isLoading={isSaving}
          isEditMode={true}
        />
      )}
    </div>
  );
}
