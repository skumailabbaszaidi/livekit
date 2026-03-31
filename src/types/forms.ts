import { z } from 'zod';

export const agentSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().default(''),
  systemPrompt: z.string().default('You are a helpful assistant.'),
  greetingMessage: z.string().default(''),
  voiceConfig: z.object({
    voiceId: z.enum(['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer']).default('alloy'),
    speed: z.coerce.number().min(0.25).max(4.0).default(1.0),
    language: z.string().default('en-US'),
  }),
  llmConfig: z.object({
    provider: z.enum(['OPENAI', 'ANTHROPIC', 'GROQ', 'OLLAMA', 'CUSTOM']).default('OPENAI'),
    apiKey: z.string().default(''),
    model: z.string().min(1, 'Model is required'),
    temperature: z.coerce.number().min(0).max(2).default(0.7),
    maxTokens: z.coerce.number().min(1).default(1024),
    customEndpoint: z.string().default(''),
  }),
});

export type AgentFormValues = z.infer<typeof agentSchema>;
