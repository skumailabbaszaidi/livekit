import React, { useState, useEffect } from 'react';
import { Users, PhoneCall, Clock, Play, Plus, ArrowUpRight, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../services/api';

const StatCard: React.FC<{ icon: any, label: string, value: string, trend?: string, color: string }> = ({ icon: Icon, label, value, trend, color }) => (
  <motion.div whileHover={{ y: -5 }} className="glass-morphism"
    style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', flex: 1 }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
      <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: `${color}15`, color }}>
        <Icon size={24} />
      </div>
      {trend && (
        <span style={{ 
          fontSize: '0.8rem', color: 'var(--success)', 
          backgroundColor: 'rgba(16, 185, 129, 0.1)', 
          padding: '4px 8px', borderRadius: '20px',
          display: 'flex', alignItems: 'center', gap: '4px'
        }}>
          <TrendingUp size={14} /> {trend}
        </span>
      )}
    </div>
    <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{label}</p>
    <h3 style={{ fontSize: '1.75rem', fontWeight: 700 }}>{value}</h3>
  </motion.div>
);

const Dashboard: React.FC = () => {
  const [agentCount, setAgentCount] = useState(0);
  const [agents, setAgents] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/agents');
        const data = response.data.data; // Standardized response
        setAgents(data);
        setAgentCount(data.length);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Dashboard</h1>
          <p style={{ color: 'var(--text-dim)' }}>Welcome back! Here's your agent overview.</p>
        </div>
        <Link to="/agents/new" className="grad-primary" style={{
          padding: '12px 24px', color: 'white', borderRadius: '12px',
          textDecoration: 'none', fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: '8px',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <Plus size={20} /> Create Agent
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <StatCard icon={Users} label="Total Agents" value={agentCount.toString()} color="#6366f1" />
        <StatCard icon={PhoneCall} label="Total Calls" value="—" color="#a855f7" />
        <StatCard icon={Clock} label="Avg. Duration" value="—" color="#22d3ee" />
        <StatCard icon={Play} label="Active Now" value="—" color="#10b981" />
      </div>

      {/* Recent Agents */}
      <div className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.25rem' }}>Your Agents</h3>
          <Link to="/agents" style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.9rem' }}>View All</Link>
        </div>

        {agents.length > 0 ? (
          agents.slice(0, 5).map((agent, i) => (
            <Link key={agent.id} to={`/agents/${agent.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ 
                display: 'flex', alignItems: 'center', padding: '1rem 0', 
                borderBottom: i === Math.min(agents.length - 1, 4) ? 'none' : '1px solid var(--border-light)',
                cursor: 'pointer'
              }}>
                <div className="grad-primary" style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '1rem', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Users size={18} color="white" />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 500 }}>{agent.name}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                    {agent.llmProvider} / {agent.llmModel} • Voice: {agent.voiceId}
                  </p>
                </div>
                <ArrowUpRight size={18} color="var(--text-dim)" />
              </div>
            </Link>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '3rem 0' }}>
            <p style={{ color: 'var(--text-dim)' }}>No agents yet. Create your first one!</p>
            <Link to="/agents/new" className="grad-primary" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '10px 20px', color: 'white', borderRadius: '10px',
              textDecoration: 'none', marginTop: '1rem', fontWeight: 600
            }}>
              <Plus size={18} /> Create Agent
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
