import React, { useState, useEffect } from 'react';
import { Users, Plus, Search, ExternalLink, Trash2, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const AgentCard: React.FC<{ agent: any, onDelete: (id: string) => void }> = ({ agent, onDelete }) => (
  <motion.div 
    layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="glass-morphism"
    style={{ 
      borderRadius: 'var(--radius-lg)', padding: '1.5rem',
      height: '100%', display: 'flex', flexDirection: 'column'
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
      <div style={{ 
        width: '56px', height: '56px', borderRadius: '16px', 
        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
      }}>
        <Users size={28} />
      </div>
      <button onClick={() => onDelete(agent.id)} style={{ color: 'var(--error)', background: 'transparent', padding: '8px' }}>
        <Trash2 size={18} />
      </button>
    </div>

    <div style={{ flex: 1, marginBottom: '1.5rem' }}>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{agent.name}</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
        <span style={{ 
          fontSize: '0.75rem', backgroundColor: 'rgba(99, 102, 241, 0.1)', 
          color: 'var(--primary)', padding: '4px 10px', borderRadius: '12px'
        }}>
          {agent.llmProvider} / {agent.llmModel}
        </span>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
          Voice: {agent.voiceId}
        </span>
      </div>
    </div>

    <div style={{ display: 'flex', gap: '0.75rem' }}>
      <Link to={`/agents/${agent.id}`} className="grad-primary" style={{
        padding: '12px', color: 'white', borderRadius: '10px',
        textDecoration: 'none', fontWeight: 600, textAlign: 'center',
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
      }}>
        <Play size={18} /> Configure
      </Link>
      <Link to={`/agents/${agent.id}`} className="glass" style={{
        padding: '12px', borderRadius: '10px', color: 'var(--text-main)',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <ExternalLink size={20} />
      </Link>
    </div>
  </motion.div>
);

const AgentsList: React.FC = () => {
  const [agents, setAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchAgents = async () => {
    try {
      const response = await api.get('/agents');
      setAgents(response.data.data); // Standardized response
    } catch (err) {
      console.error('Error fetching agents:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAgents(); }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this agent?')) {
      try {
        await api.delete(`/agents/${id}`);
        setAgents(agents.filter(a => a.id !== id));
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const filteredAgents = agents.filter(a => 
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        marginBottom: '3rem'
      }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>AI Agents</h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem' }}>Create and manage your voice-enabled AI agents.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', width: '400px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="text" placeholder="Filter agents..." value={search}
              onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: '40px' }}
            />
          </div>
          <Link to="/agents/new" className="grad-primary" style={{ padding: '12px', borderRadius: '12px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Plus size={24} />
          </Link>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
          <div className="loader grad-primary"></div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          <AnimatePresence>
            {filteredAgents.map(agent => (
              <AgentCard key={agent.id} agent={agent} onDelete={handleDelete} />
            ))}
          </AnimatePresence>

          <Link to="/agents/new" style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ y: -5 }}
              style={{ 
                borderRadius: 'var(--radius-lg)', border: '2px dashed var(--border-light)',
                background: 'transparent', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', minHeight: '320px', cursor: 'pointer'
              }}
            >
              <div style={{ padding: '16px', borderRadius: '16px', backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
                <Plus size={32} color="var(--primary-glow)" />
              </div>
              <h3 style={{ fontWeight: 600, marginTop: '1rem' }}>Create New Agent</h3>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Add a new voice assistant</p>
            </motion.div>
          </Link>
        </div>
      )}
    </div>
  );
};

export default AgentsList;
