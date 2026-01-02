import OpenAI from 'openai';

if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY environment variable is required');
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Model configuration
export const MODEL_CONFIG = {
  model: 'gpt-4o-mini',
  temperature: 0.3, // Lower temperature for consistent matching
  max_tokens: 4000,
} as const;
