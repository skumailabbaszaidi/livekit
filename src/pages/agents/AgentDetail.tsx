import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings, Mic2, Save, Trash, Play, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../services/api';
import LiveTest from '../../components/agent/LiveTest';

const AgentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'config' | 'test'>('config');
  const [agent, setAgent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    llmProvider: 'openai',
    llmModel: 'gpt-4o',
    llmApiKey: '',
    prompt: '',
    voiceProvider: 'elevenlabs',
    voiceId: 'alloy',
  });

  useEffect(() => {
    const fetchAgent = async () => {
      try {
        const response = await api.get(`/agents/${id}`);
        const data = response.data.data; // Standardized response
        setAgent(data);
        setFormData({
          name: data.name || '',
          llmProvider: data.llmProvider || 'openai',
          llmModel: data.llmModel || 'gpt-4o',
          llmApiKey: '', // Never pre-fill API key for security
          prompt: data.prompt || '',
          voiceProvider: data.voiceProvider || 'elevenlabs',
          voiceId: data.voiceId || 'alloy',
        });
      } catch (err) {
        console.error('Error fetching agent:', err);
        setError('Agent not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    fetchAgent();
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      // Only send non-empty llmApiKey
      const payload: any = { ...formData };
      if (!payload.llmApiKey) delete payload.llmApiKey;
      
      const response = await api.patch(`/agents/${id}`, payload);
      setAgent(response.data.data);
      alert('Agent updated successfully!');
    } catch (err: any) {
      console.error('Update error:', err);
      setError(err.response?.data?.error || 'Failed to update agent.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this agent? This cannot be undone.')) return;
    try {
      await api.delete(`/agents/${id}`);
      navigate('/agents');
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete agent.');
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
        <div className="loader grad-primary" style={{
          width: '40px', height: '40px', borderRadius: '50%',
          border: '4px solid var(--border-light)', borderTopColor: 'var(--primary)',
          animation: 'spin 1s linear infinite'
        }}></div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem' }}>
        <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem' }}>Agent not found.</p>
        <button onClick={() => navigate('/agents')} className="grad-primary" 
          style={{ marginTop: '1rem', padding: '12px 24px', color: 'white', borderRadius: '12px' }}>
          Back to Agents
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button onClick={() => navigate('/agents')} className="glass" style={{ padding: '12px', borderRadius: '12px', color: 'var(--text-dim)' }}>
            <ArrowLeft size={20} />
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '2rem' }}>{agent.name}</h1>
              <span style={{ fontSize: '0.75rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '4px 10px', borderRadius: '12px' }}>Active</span>
            </div>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>ID: {id}</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => setActiveTab('test')} className="grad-primary" style={{
            padding: '12px 24px', color: 'white', borderRadius: '12px', fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: '8px'
          }}>
            <Play size={18} /> Test Live
          </button>
          <button onClick={handleSave} disabled={saving} className="glass" style={{
            padding: '12px 24px', color: 'var(--text-main)', borderRadius: '12px', fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: '8px'
          }}>
            <Save size={18} /> {saving ? 'Saving...' : 'Save'}
          </button>
          <button onClick={handleDelete} className="glass" style={{
            padding: '12px', color: 'var(--error)', borderRadius: '12px',
            display: 'flex', alignItems: 'center'
          }}>
            <Trash size={18} />
          </button>
        </div>
      </div>

      {error && (
        <div style={{
          backgroundColor: 'rgba(239, 68, 68, 0.1)', borderLeft: '4px solid var(--error)',
          color: 'var(--error)', padding: '1rem', borderRadius: '8px', marginBottom: '2rem'
        }}>
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="glass" style={{ display: 'flex', gap: '0.5rem', padding: '6px', borderRadius: '14px', width: 'fit-content', marginBottom: '2.5rem' }}>
        {[
          { id: 'config', icon: Settings, label: 'Configuration' },
          { id: 'test', icon: Mic2, label: 'Live Test' }
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id as any)}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px',
              borderRadius: '10px',
              background: activeTab === tab.id ? 'var(--primary)' : 'transparent',
              color: activeTab === tab.id ? 'white' : 'var(--text-dim)',
              fontWeight: 500, transition: 'var(--transition)'
            }}
          >
            <tab.icon size={18} /> <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'config' && (
          <motion.div key="config" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}
          >
            {/* General Settings */}
            <div className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Settings size={20} color="var(--primary)" /> General Settings
              </h3>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Agent Name</label>
                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>System Prompt</label>
                <textarea rows={10} value={formData.prompt}
                  onChange={e => setFormData({ ...formData, prompt: e.target.value })}
                  placeholder="You are a helpful assistant..." style={{ minHeight: '250px' }}
                ></textarea>
              </div>
            </div>

            {/* LLM Config */}
            <div className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Zap size={20} color="var(--secondary)" /> LLM Configuration
              </h3>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Provider</label>
                <select value={formData.llmProvider}
                  onChange={e => setFormData({ ...formData, llmProvider: e.target.value })}
                >
                  <option value="openai">OpenAI</option>
                  <option value="anthropic">Anthropic</option>
                  <option value="groq">Groq</option>
                </select>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Model</label>
                <input type="text" value={formData.llmModel}
                  onChange={e => setFormData({ ...formData, llmModel: e.target.value })}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>API Key</label>
                <input type="password" placeholder="Leave blank to keep existing key"
                  value={formData.llmApiKey}
                  onChange={e => setFormData({ ...formData, llmApiKey: e.target.value })}
                />
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  Only fill this to change the key.
                </p>
              </div>
            </div>

            {/* Voice Config */}
            <div className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mic2 size={20} color="var(--accent)" /> Voice Settings
              </h3>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Voice Provider</label>
                <select value={formData.voiceProvider}
                  onChange={e => setFormData({ ...formData, voiceProvider: e.target.value })}
                >
                  <option value="elevenlabs">ElevenLabs</option>
                  <option value="openai">OpenAI TTS</option>
                </select>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Voice</label>
                <select value={formData.voiceId}
                  onChange={e => setFormData({ ...formData, voiceId: e.target.value })}
                >
                  <option value="alloy">Alloy (Neutral)</option>
                  <option value="echo">Echo (Warm)</option>
                  <option value="fable">Fable (Narrator)</option>
                  <option value="onyx">Onyx (Deep)</option>
                  <option value="nova">Nova (Bright)</option>
                  <option value="shimmer">Shimmer (Soft)</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'test' && (
          <motion.div key="test" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
            style={{ height: '600px' }}
          >
            {id && <LiveTest agentId={id} onClose={() => setActiveTab('config')} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AgentDetail;
