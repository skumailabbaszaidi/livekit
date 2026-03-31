import { useRef, useState, useCallback } from 'react';
import {
  Room,
  RoomEvent,
  Track,
  ConnectionState,
  type RemoteParticipant,
  type RemoteTrack,
  type RemoteTrackPublication,
} from 'livekit-client';
import { getAgentToken } from '../api/agents';

export type CallStatus = 'idle' | 'connecting' | 'connected' | 'disconnected' | 'error';

export interface TranscriptEntry {
  speaker: 'user' | 'agent' | 'system';
  text: string;
  timestamp: Date;
}

export function useVoiceCall(agentId: string) {
  const roomRef = useRef<Room | null>(null);
  const [status, setStatus] = useState<CallStatus>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [roomId, setRoomId] = useState<string | null>(null);

  const addTranscript = useCallback((entry: TranscriptEntry) => {
    setTranscript((prev) => [...prev, entry]);
  }, []);

  const startCall = useCallback(async () => {
    try {
      setStatus('connecting');
      addTranscript({ speaker: 'system', text: 'Connecting...', timestamp: new Date() });

      const { clientToken, url, roomId: rId } = await getAgentToken(agentId);
      setRoomId(rId);

      const room = new Room({
        adaptiveStream: true,
        dynacast: true,
        audioCaptureDefaults: {
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      roomRef.current = room;

      room.on(RoomEvent.Connected, () => {
        setStatus('connected');
        addTranscript({ speaker: 'system', text: 'Connected. Speak now!', timestamp: new Date() });
        room.localParticipant.setMicrophoneEnabled(true).catch(console.error);
      });

      room.on(RoomEvent.Disconnected, () => {
        setStatus('disconnected');
        addTranscript({ speaker: 'system', text: 'Call ended.', timestamp: new Date() });
        roomRef.current = null;
      });

      room.on(
        RoomEvent.TrackSubscribed,
        (track: RemoteTrack, _pub: RemoteTrackPublication, _participant: RemoteParticipant) => {
          if (track.kind === Track.Kind.Audio) {
            const audioEl = track.attach();
            audioEl.volume = 1.0;
            document.body.appendChild(audioEl);
            audioEl.play().catch(console.error);
            addTranscript({
              speaker: 'agent',
              text: '[Agent is speaking...]',
              timestamp: new Date(),
            });
          }
        },
      );

      room.on(RoomEvent.TrackUnsubscribed, (track) => {
        track.detach();
      });

      room.on(RoomEvent.DataReceived, (data: Uint8Array) => {
        try {
          const msg = JSON.parse(new TextDecoder().decode(data)) as {
            type: string;
            speaker: string;
            text: string;
          };
          if (msg.type === 'transcript') {
            addTranscript({
              speaker: msg.speaker === 'user' ? 'user' : 'agent',
              text: msg.text,
              timestamp: new Date(),
            });
          }
        } catch {
          // ignore non-JSON data
        }
      });

      room.on(RoomEvent.ConnectionStateChanged, (state: ConnectionState) => {
        if (state === ConnectionState.Reconnecting) {
          addTranscript({ speaker: 'system', text: 'Reconnecting...', timestamp: new Date() });
        }
      });

      await room.connect(url, clientToken);
    } catch (error: unknown) {
      setStatus('error');
      const message = error instanceof Error ? error.message : 'Unknown error occurred';
      addTranscript({ speaker: 'system', text: `Error: ${message}`, timestamp: new Date() });
      console.error('Voice call error:', error);
    }
  }, [agentId, addTranscript]);

  const endCall = useCallback(async () => {
    if (roomRef.current) {
      await roomRef.current.disconnect();
      roomRef.current = null;
    }
    setStatus('idle');
    setRoomId(null);
  }, []);

  const toggleMute = useCallback(async () => {
    if (!roomRef.current) return;
    await roomRef.current.localParticipant.setMicrophoneEnabled(isMuted);
    setIsMuted((prev) => !prev);
  }, [isMuted]);

  return { status, isMuted, transcript, roomId, startCall, endCall, toggleMute };
}
