import React, { useState, useEffect } from 'react';
import { 
  LiveKitRoom, 
  RoomAudioRenderer,
  VoiceAssistantControlBar,
  BarVisualizer,
  useConnectionState,
  useLocalParticipant,
  useRemoteParticipants,
  useTracks
} from '@livekit/components-react';
import { Track } from 'livekit-client';
import { Mic2, X, Activity, MessageSquare } from 'lucide-react';
import api from '../../services/api';

interface LiveTestProps {
  agentId: string;
  onClose: () => void;
}

const ConnectionStatus = () => {
  const state = useConnectionState();
  const color = state === 'connected' ? 'var(--success)' : state === 'connecting' ? 'var(--warning)' : 'var(--error)';
  return (
    <p style={{ fontSize: '0.75rem', color, textTransform: 'capitalize', fontWeight: 600 }}>
      {state}
    </p>
  );
};

const VisualizerSection = () => {
  const { localParticipant } = useLocalParticipant();
  const participants = useRemoteParticipants();
  const agent = participants.find(p => p.identity.startsWith('agent') || p.identity.includes('bot'));
  
  // Get remote audio tracks for the agent visualizer
  const remoteAudioTracks = useTracks([Track.Source.Microphone]).filter(t => t.participant !== localParticipant);

  return (
    <div style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* User Voice Visualizer */}
      <div className="glass" style={{ padding: '2rem', borderRadius: '20px', textAlign: 'center', position: 'relative' }}>
        <p style={{ position: 'absolute', top: '1rem', left: '1rem', fontSize: '0.7rem', color: 'var(--text-dim)' }}>YOUR VOICE</p>
        <div style={{ height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BarVisualizer barCount={30} gap={4} />
        </div>
      </div>

      {/* Agent Voice Visualizer (Centerpiece) */}
      <div style={{ 
        height: '240px', width: '240px', borderRadius: '50%', 
        margin: '0 auto', position: 'relative',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="grad-primary" style={{ width: '80px', height: '80px', borderRadius: '50%', filter: 'blur(20px)', opacity: 0.5 }}></div>
        </div>
        <Mic2 size={48} color="var(--primary-glow)" style={{ position: 'relative', zIndex: 2 }} />
        
        {/* We can add a specialized visualizer for the agent here if needed */}
      </div>

      <div style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
          {remoteAudioTracks.length > 0 ? "Agent is listening..." : "Connecting to agent worker..."}
        </p>
      </div>
    </div>
  );
};

const LiveTest: React.FC<LiveTestProps> = ({ agentId, onClose }) => {
  const [token, setToken] = useState<string | null>(null);
  const [wsUrl, setWsUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getJoinToken = async () => {
      try {
        const response = await api.post(`/agents/${agentId}/token`);
        const data = response.data.data; // Backend returns: { clientToken, url, roomId }
        setToken(data.clientToken);
        if (data.url) setWsUrl(data.url);
        else setWsUrl(import.meta.env.VITE_LIVEKIT_URL || 'wss://liveforce-42qthu0i.livekit.cloud');
      } catch (err: any) {
        console.error('Error getting token:', err);
        setError(err.response?.data?.error || 'Failed to get connection token. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    getJoinToken();
  }, [agentId]);

  if (loading) {
    return (
      <div className="glass-morphism h-full flex flex-col items-center justify-center p-20" style={{ height: '600px', borderRadius: '20px' }}>
        <div className="loader grad-primary mb-4" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '4px solid var(--border-light)', borderTopColor: 'var(--primary)', animation: 'spin 1s linear infinite' }}></div>
        <p>Initializing secure connection...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-morphism h-full flex flex-col items-center justify-center p-20" style={{ height: '600px', borderRadius: '20px' }}>
        <X size={48} color="var(--error)" className="mb-4" />
        <p style={{ color: 'var(--error)' }}>{error}</p>
        <button onClick={onClose} className="mt-4 glass p-2 px-6" style={{ marginTop: '1rem', borderRadius: '10px' }}>Close</button>
      </div>
    );
  }

  return (
    <div className="glass-morphism h-full overflow-hidden" style={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      borderRadius: '20px',
      position: 'relative',
      minHeight: '600px'
    }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        padding: '1.5rem', 
        borderBottom: '1px solid var(--border-light)',
        background: 'rgba(255, 255, 255, 0.02)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="grad-primary" style={{ padding: '8px', borderRadius: '8px' }}>
            <Activity size={20} color="white" />
          </div>
          <div>
            <h3 style={{ fontWeight: 600 }}>Live Agent Test</h3>
            {token && (
              <LiveKitRoom
                token={token}
                serverUrl={wsUrl}
                audio={false}
                video={false}
                connect={true}
              >
                <ConnectionStatus />
              </LiveKitRoom>
            )}
          </div>
        </div>
        <button onClick={onClose} className="p-2 glass" style={{ borderRadius: '50%' }}>
          <X size={20} />
        </button>
      </div>

      <div style={{ flex: 1, position: 'relative', overflowY: 'auto' }}>
        {token && (
          <LiveKitRoom
            video={false}
            audio={true}
            token={token}
            serverUrl={wsUrl}
            onDisconnected={onClose}
            style={{ height: '100%' }}
          >
            <div style={{ 
              minHeight: '100%', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              padding: '2rem'
            }}>
              <VisualizerSection />

              <div style={{ marginTop: '3rem' }}>
                <VoiceAssistantControlBar />
              </div>
            </div>
            <RoomAudioRenderer />
          </LiveKitRoom>
        )}
      </div>
    </div>
  );
};

export default LiveTest;
