import { useFormContext, Controller } from 'react-hook-form';
import type { AgentFormValues } from '../../types/forms';

const VOICE_OPTIONS = [
  { value: 'alloy', label: 'Alloy — neutral, versatile' },
  { value: 'echo', label: 'Echo — male, clear' },
  { value: 'fable', label: 'Fable — British accent' },
  { value: 'onyx', label: 'Onyx — deep, authoritative' },
  { value: 'nova', label: 'Nova — female, warm' },
  { value: 'shimmer', label: 'Shimmer — female, bright' },
] as const;

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid var(--border)',
  borderRadius: '10px',
  color: 'var(--text-main)',
  fontSize: '0.9rem',
  outline: 'none',
  boxSizing: 'border-box' as const,
};

const labelStyle = {
  display: 'block',
  fontSize: '0.8rem',
  fontWeight: 500,
  color: 'var(--text-dim)',
  marginBottom: '6px',
};

export function VoiceConfigForm() {
  const { register, control, watch } = useFormContext<AgentFormValues>();
  const selectedVoice = watch('voiceConfig.voiceId');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h3
        style={{
          fontSize: '0.85rem',
          fontWeight: 600,
          color: 'var(--text-dim)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          margin: 0,
        }}
      >
        Voice Configuration
      </h3>

      {/* Voice ID grid */}
      <div>
        <label style={labelStyle}>Voice</label>
        <Controller
          name="voiceConfig.voiceId"
          control={control}
          render={({ field }) => (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              {VOICE_OPTIONS.map((v) => (
                <button
                  key={v.value}
                  type="button"
                  onClick={() => field.onChange(v.value)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: `1px solid ${selectedVoice === v.value ? 'rgba(99,102,241,0.4)' : 'var(--border)'}`,
                    background:
                      selectedVoice === v.value
                        ? 'rgba(99,102,241,0.1)'
                        : 'rgba(255,255,255,0.04)',
                    color:
                      selectedVoice === v.value ? 'var(--primary)' : 'var(--text-dim)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '0.8rem',
                    fontWeight: selectedVoice === v.value ? 600 : 400,
                    transition: 'all 0.15s',
                  }}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}
        />
      </div>

      {/* Speed */}
      <div>
        <label style={labelStyle}>Speed (0.25–4.0)</label>
        <input
          {...register('voiceConfig.speed')}
          type="number"
          step="0.25"
          min="0.25"
          max="4.0"
          style={inputStyle}
        />
      </div>

      {/* Language */}
      <div>
        <label style={labelStyle}>Language</label>
        <Controller
          name="voiceConfig.language"
          control={control}
          render={({ field }) => (
            <select {...field} style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}>
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="es-ES">Spanish</option>
              <option value="fr-FR">French</option>
              <option value="de-DE">German</option>
              <option value="ja-JP">Japanese</option>
              <option value="zh-CN">Chinese (Mandarin)</option>
            </select>
          )}
        />
      </div>
    </div>
  );
}
