import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings, Mic2, Save, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../services/api';

const CreateAgent: React.FC = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    llmProvider: 'openai',
    llmModel: 'gpt-4o',
    llmApiKey: '',
    prompt: 'You are a helpful and professional customer support agent. Be polite and efficient.',
    voiceProvider: 'elevenlabs',
    voiceId: 'alloy',
  });

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.name) {
      setError('Agent name is required');
      return;
    }
    if (!formData.llmApiKey) {
      setError('LLM API Key is required');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const response = await api.post('/agents', formData);
      const newAgent = response.data.data; // Standardized response
      navigate(`/agents/${newAgent.id}`);
    } catch (err: any) {
      console.error('Creation error:', err);
      setError(err.response?.data?.error || 'Failed to create agent. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: '3rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button onClick={() => navigate('/agents')} className="glass" style={{ padding: '12px', borderRadius: '12px', color: 'var(--text-dim)' }}>
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 style={{ fontSize: '2.5rem' }}>New AI Agent</h1>
            <p style={{ color: 'var(--text-dim)' }}>Configure your voice assistant.</p>
          </div>
        </div>

        <button onClick={handleSubmit} disabled={saving} className="grad-primary"
          style={{
            padding: '12px 32px', color: 'white', borderRadius: '12px',
            fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: 'var(--shadow-glow)'
          }}
        >
          {saving ? 'Creating...' : <><Save size={18} /> Create Agent</>}
        </button>
      </div>

      {error && (
        <div style={{
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          borderLeft: '4px solid var(--error)',
          color: 'var(--error)',
          padding: '1rem', borderRadius: '8px', marginBottom: '2rem'
        }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
        {/* Core Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}
        >
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Settings size={22} color="var(--primary)" /> Core Settings
          </h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
              Agent Name <span style={{ color: 'var(--error)' }}>*</span>
            </label>
            <input type="text" placeholder="e.g. Sales Support Assistant"
              value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>System Prompt</label>
            <textarea rows={6} value={formData.prompt}
              onChange={e => setFormData({ ...formData, prompt: e.target.value })}
              style={{ minHeight: '160px' }}
            ></textarea>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Define the agent's role, tone, and knowledge.
            </p>
          </div>
        </motion.div>

        {/* LLM Configuration */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}
        >
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Zap size={22} color="var(--secondary)" /> AI Intelligence
          </h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>LLM Provider</label>
            <select value={formData.llmProvider}
              onChange={e => setFormData({ ...formData, llmProvider: e.target.value })}
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
              <option value="groq">Groq</option>
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Model</label>
            <input type="text" value={formData.llmModel}
              onChange={e => setFormData({ ...formData, llmModel: e.target.value })}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
              Provider API Key <span style={{ color: 'var(--error)' }}>*</span>
            </label>
            <input type="password" placeholder="sk-..."
              value={formData.llmApiKey}
              onChange={e => setFormData({ ...formData, llmApiKey: e.target.value })}
            />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Your own API key. Stored encrypted.
            </p>
          </div>
        </motion.div>

        {/* Voice Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}
        >
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Mic2 size={22} color="var(--accent)" /> Voice Settings
          </h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Voice Provider</label>
            <select value={formData.voiceProvider}
              onChange={e => setFormData({ ...formData, voiceProvider: e.target.value })}
            >
              <option value="elevenlabs">ElevenLabs</option>
              <option value="openai">OpenAI TTS</option>
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.6rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Voice</label>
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

          <div className="glass" style={{ borderRadius: '12px', padding: '1.25rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>
              You can test the voice after creating the agent.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateAgent;
