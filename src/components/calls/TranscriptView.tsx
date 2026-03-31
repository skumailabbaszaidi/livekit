import { useEffect, useRef } from 'react';
import type { TranscriptEntry } from '../../hooks/useLiveKit';

interface Props {
  entries: TranscriptEntry[];
}

const speakerColors: Record<TranscriptEntry['speaker'], string> = {
  user: 'var(--accent)',
  agent: 'var(--success)',
  system: 'var(--text-muted)',
};

const speakerLabels: Record<TranscriptEntry['speaker'], string> = {
  user: 'You',
  agent: 'Agent',
  system: 'System',
};

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function TranscriptView({ entries }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  return (
    <div
      style={{
        background: 'var(--card-bg)',
        borderRadius: '16px',
        border: '1px solid var(--border)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '1rem 1.5rem',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-main)' }}>
          Live Transcript
        </span>
        {entries.length > 0 && (
          <span
            style={{
              fontSize: '0.7rem',
              background: 'rgba(99,102,241,0.15)',
              color: 'var(--primary)',
              padding: '2px 8px',
              borderRadius: '99px',
              border: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            {entries.length} messages
          </span>
        )}
      </div>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        {entries.length === 0 ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)',
              fontSize: '0.9rem',
            }}
          >
            Start a call to see the transcript here
          </div>
        ) : (
          entries.map((entry, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                opacity: entry.speaker === 'system' ? 0.6 : 1,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: speakerColors[entry.speaker],
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  {speakerLabels[entry.speaker]}
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  [{formatTime(entry.timestamp)}]
                </span>
              </div>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: entry.speaker === 'system' ? 'var(--text-muted)' : 'var(--text-main)',
                  fontStyle: entry.speaker === 'system' ? 'italic' : 'normal',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {entry.text}
              </p>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
