import { useNavigate } from 'react-router-dom';
import { Plus, Bot, PhoneCall, Zap, TrendingUp } from 'lucide-react';
import { useAgents, useDeleteAgent } from '../hooks/useAgents';
import { AgentCard } from '../components/agents/AgentCard';

export function DashboardPage() {
  const { data: agents = [], isLoading } = useAgents();
  const { mutate: deleteAgent } = useDeleteAgent();
  const navigate = useNavigate();

  const activeAgents = agents.filter((a) => a.status === 'ACTIVE').length;
  const totalCalls = agents.reduce((sum, a) => sum + (a.totalCalls ?? 0), 0);

  const stats = [
    {
      icon: Bot,
      label: 'Total Agents',
      value: agents.length,
      sub: `${activeAgents} active`,
      color: 'var(--primary)',
      bg: 'rgba(99,102,241,0.1)',
    },
    {
      icon: PhoneCall,
      label: 'Total Calls',
      value: totalCalls,
      sub: 'All time',
      color: 'var(--success)',
      bg: 'rgba(34,197,94,0.1)',
    },
    {
      icon: Zap,
      label: 'Active Now',
      value: activeAgents,
      sub: 'Agents online',
      color: 'var(--warning)',
      bg: 'rgba(245,158,11,0.1)',
    },
    {
      icon: TrendingUp,
      label: 'Providers',
      value: new Set(agents.map((a) => a.llmConfig?.provider).filter(Boolean)).size,
      sub: 'LLM integrations',
      color: 'var(--accent)',
      bg: 'rgba(6,182,212,0.1)',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 4px' }}>Dashboard</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', margin: 0 }}>
            Manage your AI voice agents
          </p>
        </div>
        <button
          onClick={() => navigate('/agents/new')}
          style={{
            display: 'flex',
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
            transition: 'all 0.2s',
          }}
        >
          <Plus size={16} />
          New Agent
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border)',
              borderRadius: '14px',
              padding: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: stat.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <stat.icon size={20} color={stat.color} />
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0 0 2px' }}>
                {stat.label}
              </p>
              <p style={{ fontSize: '1.4rem', fontWeight: 700, margin: '0 0 1px', color: 'var(--text-main)' }}>
                {stat.value}
              </p>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', margin: 0 }}>{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Agents grid */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
          }}
        >
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>Your Agents</h2>
          {agents.length > 0 && (
            <button
              onClick={() => navigate('/agents')}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--primary)',
                cursor: 'pointer',
                fontSize: '0.85rem',
              }}
            >
              View all →
            </button>
          )}
        </div>

        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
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
        ) : agents.length === 0 ? (
          <div
            style={{
              background: 'var(--card-bg)',
              border: '2px dashed var(--border)',
              borderRadius: '16px',
              padding: '4rem 2rem',
              textAlign: 'center',
            }}
          >
            <Bot size={40} color="var(--text-muted)" style={{ margin: '0 auto 1rem', display: 'block' }} />
            <h3 style={{ fontWeight: 600, margin: '0 0 0.5rem' }}>No agents yet</h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', margin: '0 0 1.5rem' }}>
              Create your first AI voice agent to get started
            </p>
            <button
              onClick={() => navigate('/agents/new')}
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
              <Plus size={16} />
              Create Agent
            </button>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '1rem',
            }}
          >
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} onDelete={deleteAgent} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
