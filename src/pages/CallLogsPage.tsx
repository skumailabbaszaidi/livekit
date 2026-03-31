import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { PhoneCall, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { getCallLogs } from '../api/calls';

const statusConfig = {
  COMPLETED: { icon: CheckCircle, color: 'var(--success)', bg: 'rgba(34,197,94,0.1)', label: 'Completed' },
  ACTIVE: { icon: Loader2, color: 'var(--warning)', bg: 'rgba(245,158,11,0.1)', label: 'Active' },
  FAILED: { icon: XCircle, color: 'var(--danger)', bg: 'rgba(239,68,68,0.1)', label: 'Failed' },
};

function formatDuration(seconds?: number): string {
  if (!seconds) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function CallLogsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const { data: calls = [], isLoading } = useQuery({
    queryKey: ['calls'],
    queryFn: getCallLogs,
  });

  const filtered = calls.filter((c) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      c.id.toLowerCase().includes(q) ||
      c.agent?.name?.toLowerCase().includes(q) ||
      c.status.toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 4px' }}>Call Logs</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', margin: 0 }}>
            History of all voice conversations
          </p>
        </div>
        {calls.length > 0 && (
          <span
            style={{
              padding: '4px 12px',
              borderRadius: '99px',
              background: 'rgba(99,102,241,0.1)',
              color: 'var(--primary)',
              fontSize: '0.8rem',
              fontWeight: 500,
              border: '1px solid rgba(99,102,241,0.2)',
            }}
          >
            {calls.length} calls
          </span>
        )}
      </div>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by agent name or status..."
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '10px 14px',
          background: 'var(--card-bg)',
          border: '1px solid var(--border)',
          borderRadius: '10px',
          color: 'var(--text-main)',
          fontSize: '0.9rem',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />

      {/* Table */}
      {isLoading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '3px solid var(--border)',
              borderTopColor: 'var(--primary)',
              animation: 'spin 0.8s linear infinite',
            }}
          />
        </div>
      ) : filtered.length === 0 ? (
        <div
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '4rem 2rem',
            textAlign: 'center',
          }}
        >
          <PhoneCall
            size={40}
            color="var(--text-muted)"
            style={{ margin: '0 auto 1rem', display: 'block' }}
          />
          <h3 style={{ fontWeight: 600, margin: '0 0 0.5rem' }}>
            {search ? 'No calls match your search' : 'No calls yet'}
          </h3>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', margin: '0 0 1.5rem' }}>
            {search
              ? 'Try a different search term'
              : 'Start a test call from an agent to see history here'}
          </p>
          {!search && (
            <button
              onClick={() => navigate('/dashboard')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                borderRadius: '10px',
                background: 'var(--primary)',
                color: '#fff',
                border: 'none',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Go to Dashboard
            </button>
          )}
        </div>
      ) : (
        <div
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            overflow: 'hidden',
          }}
        >
          {/* Table header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr',
              padding: '0.75rem 1.5rem',
              borderBottom: '1px solid var(--border)',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            <span>Agent</span>
            <span>Date</span>
            <span>Duration</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {/* Rows */}
          {filtered.map((call, idx) => {
            const cfg = statusConfig[call.status] ?? statusConfig.COMPLETED;
            const StatusIcon = cfg.icon;

            return (
              <div
                key={call.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr',
                  padding: '1rem 1.5rem',
                  borderBottom:
                    idx < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                  alignItems: 'center',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.02)')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.background = 'transparent')
                }
              >
                <div>
                  <p style={{ fontWeight: 500, fontSize: '0.9rem', margin: '0 0 2px' }}>
                    {call.agent?.name ?? 'Unknown Agent'}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0, fontFamily: 'monospace' }}>
                    {call.id.substring(0, 12)}...
                  </p>
                </div>

                <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                  {formatDate(call.startedAt)}
                </span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={14} color="var(--text-muted)" />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                    {formatDuration(call.duration)}
                  </span>
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '4px 10px',
                    borderRadius: '99px',
                    background: cfg.bg,
                    width: 'fit-content',
                  }}
                >
                  <StatusIcon size={12} color={cfg.color} />
                  <span style={{ fontSize: '0.75rem', color: cfg.color, fontWeight: 500 }}>
                    {cfg.label}
                  </span>
                </div>

                <button
                  onClick={() => navigate(`/calls/${call.id}`)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-dim)',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    width: 'fit-content',
                  }}
                >
                  View
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
