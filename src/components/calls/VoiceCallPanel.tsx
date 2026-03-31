import { Mic, MicOff, Phone, PhoneOff } from 'lucide-react';
import type { CallStatus } from '../../hooks/useLiveKit';

interface Props {
  status: CallStatus;
  isMuted: boolean;
  onStart: () => void;
  onEnd: () => void;
  onToggleMute: () => void;
}

const statusConfig: Record<CallStatus, { label: string; color: string }> = {
  idle: { label: 'Ready to call', color: 'var(--text-dim)' },
  connecting: { label: 'Connecting...', color: 'var(--warning)' },
  connected: { label: 'Live', color: 'var(--success)' },
  disconnected: { label: 'Disconnected', color: 'var(--text-muted)' },
  error: { label: 'Error', color: 'var(--danger)' },
};

export function VoiceCallPanel({ status, isMuted, onStart, onEnd, onToggleMute }: Props) {
  const { label, color } = statusConfig[status];
  const isActive = status === 'connected' || status === 'connecting';

  return (
    <div
      style={{
        background: 'var(--card-bg)',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      {/* Status indicator */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '1.5rem' }}>
        {status === 'connected' && (
          <span
            style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--success)',
              animation: 'pulse 2s infinite',
            }}
          />
        )}
        <span style={{ fontSize: '0.9rem', fontWeight: 500, color }}>{label}</span>
      </div>

      {/* Visualizer ring when active */}
      {status === 'connected' && (
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            margin: '0 auto 1.5rem',
            background: 'rgba(99,102,241,0.1)',
            border: '2px solid rgba(99,102,241,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'pulse 2s infinite',
          }}
        >
          <Mic size={28} color="var(--primary)" />
        </div>
      )}

      {/* Call buttons */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        {!isActive ? (
          <button
            onClick={onStart}
            disabled={status === 'connecting'}
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--success)',
              color: '#fff',
              border: 'none',
              cursor: status === 'connecting' ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: status === 'connecting' ? 0.6 : 1,
              transition: 'all 0.2s',
              boxShadow: '0 4px 15px rgba(34,197,94,0.3)',
            }}
          >
            <Phone size={24} />
          </button>
        ) : (
          <>
            <button
              onClick={onToggleMute}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: isMuted ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.08)',
                color: isMuted ? 'var(--danger)' : 'var(--text-dim)',
                border: `1px solid ${isMuted ? 'rgba(239,68,68,0.3)' : 'var(--border)'}`,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}
            >
              {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
            </button>

            <button
              onClick={onEnd}
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'var(--danger)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
                boxShadow: '0 4px 15px rgba(239,68,68,0.3)',
              }}
            >
              <PhoneOff size={24} />
            </button>
          </>
        )}
      </div>

      {isActive && (
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
          {isMuted ? 'Microphone muted — click mic to unmute' : 'Microphone active — speak now'}
        </p>
      )}
    </div>
  );
}
