import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { agentSchema, type AgentFormValues } from '../../types/forms';
import { LLMConfigForm } from './LLMConfigForm';
import { VoiceConfigForm } from './VoiceConfigForm';
import type { Agent } from '../../api/agents';

interface Props {
  initialData?: Partial<Agent>;
  onSubmit: (data: AgentFormValues) => void;
  isLoading: boolean;
  isEditMode?: boolean;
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

const sectionStyle = {
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid var(--border)',
  borderRadius: '14px',
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column' as const,
  gap: '1rem',
};

export function AgentForm({ initialData, onSubmit, isLoading, isEditMode = false }: Props) {
  const methods = useForm<AgentFormValues>({
    resolver: zodResolver(agentSchema),
    defaultValues: {
      name: initialData?.name ?? '',
      description: initialData?.description ?? '',
      systemPrompt: initialData?.systemPrompt ?? 'You are a helpful assistant.',
      greetingMessage: initialData?.greetingMessage ?? '',
      voiceConfig: {
        voiceId: (initialData?.voiceConfig?.voiceId as AgentFormValues['voiceConfig']['voiceId']) ?? 'alloy',
        speed: initialData?.voiceConfig?.speed ?? 1.0,
        language: initialData?.voiceConfig?.language ?? 'en-US',
      },
      llmConfig: {
        provider: (initialData?.llmConfig?.provider as AgentFormValues['llmConfig']['provider']) ?? 'OPENAI',
        apiKey: '',
        model: initialData?.llmConfig?.model ?? '',
        temperature: initialData?.llmConfig?.temperature ?? 0.7,
        maxTokens: initialData?.llmConfig?.maxTokens ?? 1024,
        customEndpoint: initialData?.llmConfig?.customEndpoint ?? '',
      },
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {/* Left column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Basic settings */}
            <div style={sectionStyle}>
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
                Basic Settings
              </h3>

              <div>
                <label style={labelStyle}>
                  Agent Name <span style={{ color: 'var(--danger)' }}>*</span>
                </label>
                <input
                  {...register('name')}
                  placeholder="My Voice Assistant"
                  style={inputStyle}
                />
                {errors.name && <p style={errorStyle}>{errors.name.message}</p>}
              </div>

              <div>
                <label style={labelStyle}>Description</label>
                <input
                  {...register('description')}
                  placeholder="A brief description of this agent"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Greeting Message</label>
                <input
                  {...register('greetingMessage')}
                  placeholder="Hello! How can I help you today?"
                  style={inputStyle}
                />
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  First thing the agent says when a call starts
                </p>
              </div>

              <div>
                <label style={labelStyle}>System Prompt</label>
                <textarea
                  {...register('systemPrompt')}
                  rows={5}
                  placeholder="You are a helpful assistant..."
                  style={{
                    ...inputStyle,
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    lineHeight: 1.5,
                  }}
                />
              </div>
            </div>

            {/* Voice config */}
            <div style={sectionStyle}>
              <VoiceConfigForm />
            </div>
          </div>

          {/* Right column: LLM config */}
          <div style={sectionStyle}>
            <LLMConfigForm isEditMode={isEditMode} />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          style={{
            padding: '12px 32px',
            borderRadius: '10px',
            background: isLoading ? 'rgba(99,102,241,0.4)' : 'var(--primary)',
            color: '#fff',
            border: 'none',
            fontSize: '0.95rem',
            fontWeight: 600,
            cursor: isLoading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s',
            alignSelf: 'flex-start',
          }}
        >
          {isLoading
            ? isEditMode
              ? 'Saving...'
              : 'Creating...'
            : isEditMode
            ? 'Save Changes'
            : 'Create Agent'}
        </button>
      </form>
    </FormProvider>
  );
}
