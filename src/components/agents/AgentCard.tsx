import { useNavigate } from 'react-router-dom';
import { Play, Settings, Trash2, Phone } from 'lucide-react';
import type { Agent } from '../../api/agents';

interface Props {
  agent: Agent;
  onDelete: (id: string) => void;
}

const providerColors: Record<string, string> = {
  OPENAI: 'rgba(16,163,127,0.15)',
  ANTHROPIC: 'rgba(204,144,73,0.15)',
  GROQ: 'rgba(99,102,241,0.15)',
  OLLAMA: 'rgba(139,92,246,0.15)',
  CUSTOM: 'rgba(6,182,212,0.15)',
};

const providerTextColors: Record<string, string> = {
  OPENAI: '#10a37f',
  ANTHROPIC: '#cc9049',
  GROQ: 'var(--primary)',
  OLLAMA: 'var(--secondary)',
  CUSTOM: 'var(--accent)',
};

export function AgentCard({ agent, onDelete }: Props) {
  const navigate = useNavigate();
  const provider = agent.llmConfig?.provider ?? 'OPENAI';

  return (
    <div
      style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        transition: 'border-color 0.2s, background 0.2s',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(99,102,241,0.3)';
        (e.currentTarget as HTMLDivElement).style.background = 'var(--card-bg-hover)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
        (e.currentTarget as HTMLDivElement).style.background = 'var(--card-bg)';
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            fontSize: '1.1rem',
            fontWeight: 700,
            color: '#fff',
          }}
        >
          {agent.name.charAt(0).toUpperCase()}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3
            style={{
              fontWeight: 600,
              fontSize: '1rem',
              color: 'var(--text-main)',
              margin: 0,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {agent.name}
          </h3>
          {agent.description && (
            <p
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
                margin: '2px 0 0',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {agent.description}
            </p>
          )}
        </div>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '3px 8px',
            borderRadius: '99px',
            background:
              agent.status === 'ACTIVE' ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.05)',
            color: agent.status === 'ACTIVE' ? 'var(--success)' : 'var(--text-muted)',
            border: `1px solid ${agent.status === 'ACTIVE' ? 'rgba(34,197,94,0.2)' : 'var(--border)'}`,
            flexShrink: 0,
          }}
        >
          {agent.status}
        </span>
      </div>

      {/* Meta */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: '0.75rem',
            padding: '3px 10px',
            borderRadius: '99px',
            background: providerColors[provider] ?? 'rgba(255,255,255,0.05)',
            color: providerTextColors[provider] ?? 'var(--text-dim)',
          }}
        >
          {provider}
        </span>
        {agent.llmConfig?.model && (
          <span
            style={{
              fontSize: '0.75rem',
              padding: '3px 10px',
              borderRadius: '99px',
              background: 'rgba(255,255,255,0.05)',
              color: 'var(--text-dim)',
            }}
          >
            {agent.llmConfig.model}
          </span>
        )}
        {agent.voiceConfig?.voiceId && (
          <span
            style={{
              fontSize: '0.75rem',
              padding: '3px 10px',
              borderRadius: '99px',
              background: 'rgba(6,182,212,0.1)',
              color: 'var(--accent)',
            }}
          >
            Voice: {agent.voiceConfig.voiceId}
          </span>
        )}
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>Total Calls</p>
          <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
            {agent.totalCalls ?? 0}
          </p>
        </div>
        <div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>Phone Numbers</p>
          <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)', margin: 0 }}>
            {agent.phoneNumbers?.length ?? 0}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div
        style={{
          display: 'flex',
          gap: '0.5rem',
          paddingTop: '0.5rem',
          borderTop: '1px solid var(--border)',
        }}
      >
        <button
          onClick={() => navigate(`/agents/${agent.id}/test`)}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            padding: '8px',
            borderRadius: '8px',
            background: 'rgba(99,102,241,0.1)',
            color: 'var(--primary)',
            border: '1px solid rgba(99,102,241,0.2)',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 500,
            transition: 'all 0.2s',
          }}
        >
          <Play size={14} />
          Test
        </button>
        <button
          onClick={() => navigate(`/agents/${agent.id}/edit`)}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            padding: '8px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.05)',
            color: 'var(--text-dim)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 500,
            transition: 'all 0.2s',
          }}
        >
          <Settings size={14} />
          Edit
        </button>
        <button
          onClick={() => navigate(`/calls?agentId=${agent.id}`)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '8px 10px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.05)',
            color: 'var(--text-dim)',
            border: '1px solid var(--border)',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          title="View calls"
        >
          <Phone size={14} />
        </button>
        <button
          onClick={() => {
            if (confirm(`Delete agent "${agent.name}"? This cannot be undone.`)) {
              onDelete(agent.id);
            }
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '8px 10px',
            borderRadius: '8px',
            background: 'rgba(239,68,68,0.08)',
            color: 'var(--danger)',
            border: '1px solid rgba(239,68,68,0.15)',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          title="Delete agent"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
