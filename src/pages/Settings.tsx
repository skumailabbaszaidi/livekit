import React, { useState } from 'react';
import { User, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../components/layout/AuthContext';

const Settings: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'security'>('profile');

  return (
    <div>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Account Settings</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem' }}>Manage your profile and security preferences.</p>
      </div>

      <div style={{ display: 'flex', gap: '2.5rem' }}>
        {/* Sidebar */}
        <div style={{ width: '280px', flexShrink: 0 }}>
          <div className="glass" style={{ borderRadius: '16px', padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {[
              { id: 'profile', icon: User, label: 'Profile Information' },
              { id: 'security', icon: Shield, label: 'Security' }
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id as any)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '12px 16px', borderRadius: '10px',
                  background: activeTab === tab.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--primary-glow)' : 'var(--text-dim)',
                  fontWeight: activeTab === tab.id ? 600 : 400,
                  border: 'none', textAlign: 'left', cursor: 'pointer', transition: 'all 0.2s ease'
                }}
              >
                <tab.icon size={20} /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1 }}>
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}
              >
                <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <User size={24} color="var(--primary)" /> Profile Information
                </h3>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-dim)' }}>Email</label>
                  <input type="email" value={user?.email || ''} disabled 
                    style={{ opacity: 0.6, cursor: 'not-allowed' }}
                  />
                </div>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-dim)' }}>Name</label>
                  <input type="text" value={user?.name || ''} disabled 
                    style={{ opacity: 0.6, cursor: 'not-allowed' }}
                  />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                    Profile editing coming soon.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div key="security" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                className="glass-morphism" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}
              >
                <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Shield size={24} color="var(--accent)" /> Security
                </h3>
                <div style={{ padding: '2rem', border: '1px dashed var(--border-light)', borderRadius: '12px', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-dim)' }}>Password management and API key management coming soon.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Settings;
