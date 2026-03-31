import { useFormContext, Controller } from 'react-hook-form';
import type { AgentFormValues } from '../../types/forms';

const MODEL_SUGGESTIONS: Record<string, string[]> = {
  OPENAI: ['gpt-4o', 'gpt-4-turbo-preview', 'gpt-3.5-turbo'],
  ANTHROPIC: [
    'claude-3-opus-20240229',
    'claude-3-sonnet-20240229',
    'claude-3-haiku-20240307',
  ],
  GROQ: ['llama3-8b-8192', 'mixtral-8x7b-32768', 'llama3-70b-8192'],
  OLLAMA: ['llama3', 'mistral', 'phi3', 'gemma'],
  CUSTOM: [],
};

interface Props {
  isEditMode: boolean;
}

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

const errorStyle = {
  fontSize: '0.75rem',
  color: 'var(--danger)',
  marginTop: '4px',
};

export function LLMConfigForm({ isEditMode }: Props) {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = useFormContext<AgentFormValues>();

  const provider = watch('llmConfig.provider');
  const suggestions = MODEL_SUGGESTIONS[provider] ?? [];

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
        LLM Configuration
      </h3>

      {/* Provider */}
      <div>
        <label style={labelStyle}>Provider</label>
        <Controller
          name="llmConfig.provider"
          control={control}
          render={({ field }) => (
            <select
              {...field}
              style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
            >
              <option value="OPENAI">OpenAI</option>
              <option value="ANTHROPIC">Anthropic</option>
              <option value="GROQ">Groq</option>
              <option value="OLLAMA">Ollama (Local)</option>
              <option value="CUSTOM">Custom</option>
            </select>
          )}
        />
      </div>

      {/* Model */}
      <div>
        <label style={labelStyle}>Model</label>
        <input {...register('llmConfig.model')} placeholder="e.g. gpt-4o" style={inputStyle} />
        {suggestions.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '6px' }}>
            {suggestions.map((m) => (
              <Controller
                key={m}
                name="llmConfig.model"
                control={control}
                render={({ field }) => (
                  <button
                    type="button"
                    onClick={() => field.onChange(m)}
                    style={{
                      fontSize: '0.7rem',
                      padding: '2px 8px',
                      borderRadius: '99px',
                      background: field.value === m ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)',
                      color: field.value === m ? 'var(--primary)' : 'var(--text-muted)',
                      border: `1px solid ${field.value === m ? 'rgba(99,102,241,0.3)' : 'var(--border)'}`,
                      cursor: 'pointer',
                    }}
                  >
                    {m}
                  </button>
                )}
              />
            ))}
          </div>
        )}
        {errors.llmConfig?.model && (
          <p style={errorStyle}>{errors.llmConfig.model.message}</p>
        )}
      </div>

      {/* API Key */}
      <div>
        <label style={labelStyle}>
          API Key
          {isEditMode && (
            <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: '6px' }}>
              (leave blank to keep existing)
            </span>
          )}
        </label>
        <input
          {...register('llmConfig.apiKey')}
          type="password"
          placeholder={isEditMode ? '••••••••••••••••' : 'sk-...'}
          autoComplete="new-password"
          style={inputStyle}
        />
        {errors.llmConfig?.apiKey && (
          <p style={errorStyle}>{errors.llmConfig.apiKey.message}</p>
        )}
      </div>

      {/* Custom endpoint for OLLAMA/CUSTOM */}
      {(provider === 'OLLAMA' || provider === 'CUSTOM') && (
        <div>
          <label style={labelStyle}>Custom Endpoint URL</label>
          <input
            {...register('llmConfig.customEndpoint')}
            placeholder={provider === 'OLLAMA' ? 'http://localhost:11434' : 'https://your-api.com/v1'}
            style={inputStyle}
          />
        </div>
      )}

      {/* Temperature + Max Tokens */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
        <div>
          <label style={labelStyle}>Temperature (0–2)</label>
          <input
            {...register('llmConfig.temperature')}
            type="number"
            step="0.1"
            min="0"
            max="2"
            style={inputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Max Tokens</label>
          <input
            {...register('llmConfig.maxTokens')}
            type="number"
            min="1"
            max="8192"
            style={inputStyle}
          />
        </div>
      </div>
    </div>
  );
}
