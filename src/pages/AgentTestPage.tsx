import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings } from 'lucide-react';
import { useAgent } from '../hooks/useAgents';
import { useVoiceCall } from '../hooks/useLiveKit';
import { VoiceCallPanel } from '../components/calls/VoiceCallPanel';
import { TranscriptView } from '../components/calls/TranscriptView';

export function AgentTestPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: agent, isLoading } = useAgent(id!);
  const { status, isMuted, transcript, startCall, endCall, toggleMute } = useVoiceCall(id!);

  if (isLoading) {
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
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
              Test Agent
            </h1>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', margin: 0 }}>
              Live voice conversation
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate(`/agents/${id}/edit`)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 14px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border)',
            color: 'var(--text-dim)',
            cursor: 'pointer',
            fontSize: '0.85rem',
          }}
        >
          <Settings size={14} />
          Edit Config
        </button>
      </div>

      {/* Main content */}
      <div style={{ display: 'flex', gap: '1.5rem', flex: 1, minHeight: 0 }}>
        {/* Left panel: Agent info + call */}
        <div style={{ width: '300px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Agent info card */}
          <div
            style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: '#fff',
                  flexShrink: 0,
                }}
              >
                {agent?.name?.charAt(0)?.toUpperCase() ?? 'A'}
              </div>
              <div>
                <h2 style={{ fontWeight: 600, fontSize: '1rem', margin: '0 0 3px' }}>
                  {agent?.name ?? 'Agent'}
                </h2>
                {agent?.description && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', margin: 0 }}>
                    {agent.description}
                  </p>
                )}
              </div>
            </div>

            {/* Meta badges */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {agent?.llmConfig?.provider && (
                <span
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: '99px',
                    background: 'rgba(99,102,241,0.1)',
                    color: 'var(--primary)',
                    border: '1px solid rgba(99,102,241,0.2)',
                  }}
                >
                  {agent.llmConfig.provider}
                </span>
              )}
              {agent?.llmConfig?.model && (
                <span
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: '99px',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'var(--text-dim)',
                  }}
                >
                  {agent.llmConfig.model}
                </span>
              )}
              {agent?.voiceConfig?.voiceId && (
                <span
                  style={{
                    fontSize: '0.72rem',
                    padding: '3px 8px',
                    borderRadius: '99px',
                    background: 'rgba(6,182,212,0.1)',
                    color: 'var(--accent)',
                  }}
                >
                  Voice: {agent.voiceConfig.voiceId}
                </span>
              )}
              <span
                style={{
                  fontSize: '0.72rem',
                  padding: '3px 8px',
                  borderRadius: '99px',
                  background:
                    agent?.status === 'ACTIVE'
                      ? 'rgba(34,197,94,0.1)'
                      : 'rgba(255,255,255,0.05)',
                  color: agent?.status === 'ACTIVE' ? 'var(--success)' : 'var(--text-muted)',
                }}
              >
                {agent?.status ?? 'UNKNOWN'}
              </span>
            </div>

            {/* Greeting */}
            {agent?.greetingMessage && (
              <div
                style={{
                  marginTop: '1rem',
                  padding: '10px 12px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '10px',
                  border: '1px solid var(--border)',
                }}
              >
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: '0 0 4px' }}>
                  Greeting
                </p>
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-dim)',
                    margin: 0,
                    fontStyle: 'italic',
                  }}
                >
                  &ldquo;{agent.greetingMessage}&rdquo;
                </p>
              </div>
            )}
          </div>

          {/* Call panel */}
          <VoiceCallPanel
            status={status}
            isMuted={isMuted}
            onStart={startCall}
            onEnd={endCall}
            onToggleMute={toggleMute}
          />

          {/* How it works */}
          <div
            style={{
              background: 'rgba(99,102,241,0.05)',
              border: '1px solid rgba(99,102,241,0.15)',
              borderRadius: '12px',
              padding: '1rem',
            }}
          >
            <p
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--primary)',
                margin: '0 0 6px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              How it works
            </p>
            <ol
              style={{
                fontSize: '0.78rem',
                color: 'var(--text-dim)',
                paddingLeft: '1.2rem',
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              <li>Click the green call button</li>
              <li>Allow microphone access</li>
              <li>Agent joins within 1–2 seconds</li>
              <li>Speak — agent responds with voice</li>
              <li>Transcript appears in real-time</li>
            </ol>
          </div>
        </div>

        {/* Right panel: Transcript */}
        <div style={{ flex: 1, minHeight: 0 }}>
          <TranscriptView entries={transcript} />
        </div>
      </div>
    </div>
  );
}
