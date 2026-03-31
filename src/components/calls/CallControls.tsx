import { Mic, MicOff, PhoneOff, Phone } from 'lucide-react';
import type { CallStatus } from '../../hooks/useLiveKit';

interface Props {
  status: CallStatus;
  isMuted: boolean;
  onJoin: () => void;
  onLeave: () => void;
  onToggleMute: () => void;
}

export function CallControls({ status, isMuted, onJoin, onLeave, onToggleMute }: Props) {
  const isActive = status === 'connected' || status === 'connecting';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      {isActive && (
        <button
          onClick={onToggleMute}
          title={isMuted ? 'Unmute' : 'Mute'}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: isMuted ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.08)',
            color: isMuted ? 'var(--danger)' : 'var(--text-dim)',
            border: `1px solid ${isMuted ? 'rgba(239,68,68,0.3)' : 'var(--border)'}`,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isMuted ? <MicOff size={16} /> : <Mic size={16} />}
        </button>
      )}

      {!isActive ? (
        <button
          onClick={onJoin}
          disabled={status === 'connecting'}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            borderRadius: '8px',
            background: 'var(--success)',
            color: '#fff',
            border: 'none',
            cursor: status === 'connecting' ? 'not-allowed' : 'pointer',
            fontSize: '0.85rem',
            fontWeight: 500,
            opacity: status === 'connecting' ? 0.6 : 1,
          }}
        >
          <Phone size={16} />
          {status === 'connecting' ? 'Connecting...' : 'Start Call'}
        </button>
      ) : (
        <button
          onClick={onLeave}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            borderRadius: '8px',
            background: 'var(--danger)',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 500,
          }}
        >
          <PhoneOff size={16} />
          End Call
        </button>
      )}
    </div>
  );
}
