import React from 'react';
import { PhoneCall } from 'lucide-react';

const CallLogs: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Call History</h1>
        <p style={{ color: 'var(--text-dim)', fontSize: '1.1rem' }}>Review interactions and transcripts from your AI agents.</p>
      </div>

      <div className="glass-morphism" style={{ borderRadius: 'var(--radius-lg)', padding: '4rem', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', padding: '20px', borderRadius: '50%', backgroundColor: 'rgba(99, 102, 241, 0.1)', marginBottom: '1.5rem' }}>
          <PhoneCall size={40} color="var(--primary)" />
        </div>
        <h3 style={{ marginBottom: '0.75rem' }}>Call Logs Coming Soon</h3>
        <p style={{ color: 'var(--text-dim)', maxWidth: '400px', margin: '0 auto' }}>
          Once SIP/Twilio integration is configured, call history and transcripts will appear here.
        </p>
      </div>
    </div>
  );
};

export default CallLogs;
