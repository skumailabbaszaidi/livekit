import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const CallDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
        <button onClick={() => navigate('/calls')} className="glass" style={{ padding: '12px', borderRadius: '12px', color: 'var(--text-dim)' }}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 style={{ fontSize: '2rem' }}>Call Detail</h1>
          <p style={{ color: 'var(--text-dim)' }}>ID: {id}</p>
        </div>
      </div>

      <div className="glass-morphism" style={{ borderRadius: 'var(--radius-lg)', padding: '4rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-dim)' }}>Call detail view coming soon.</p>
      </div>
    </div>
  );
};

export default CallDetail;
