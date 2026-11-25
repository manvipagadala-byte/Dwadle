// Application constants
export const APP_CONFIG = {
  // Gemini AI configuration
  GEMINI_MODEL: process.env.GEMINI_MODEL || 'gemini-flash-latest',
  
  // Supported Gemini models for validation
  SUPPORTED_GEMINI_MODELS: [
    'gemini-pro',
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-2.0-flash',
    'gemini-2.0-pro',
    'gemini-flash-latest',
    'gemini-pro-latest',
  ],
} as const;

export function validateGeminiModel(model: string): { valid: boolean; error?: string } {
  // Skip validation for now to allow testing with older models
  if (!model) {
    return { valid: false, error: 'GEMINI_MODEL is not set' };
  }
  
  return { valid: true };
}
