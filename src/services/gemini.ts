import { GoogleGenerativeAI } from '@google/generative-ai';
import { APP_CONFIG, validateGeminiModel } from '@/config/constants';

// Validate the model configuration
const modelValidation = validateGeminiModel(process.env.GEMINI_MODEL || '');
if (!modelValidation.valid) {
  console.error('Model validation failed:', modelValidation.error);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const MODEL_NAME = process.env.GEMINI_MODEL || APP_CONFIG.GEMINI_MODEL;

interface GeneratedTopic {
  title: string;
  subtitle: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readingTime: number;
  explanation: string;
  whyItMatters: string;
  quote: string;
}

interface GeneratedConnection {
  concept: string;
  category: string;
}

interface GeneratedChallenge {
  type: string;
  description: string;
}

export async function generateTopic(previousTopics: string[] = []): Promise<GeneratedTopic> {
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const previousTopicsList = previousTopics.length > 0 
    ? `Previously covered topics: ${previousTopics.join(', ')}. ` 
    : '';

  const prompt = `${previousTopicsList}Generate a fascinating educational topic. Return ONLY a JSON object with this exact structure:
{
  "title": "Simple, memorable topic name (2-3 words, no subtitles)",
  "subtitle": "Engaging subtitle or tagline that describes the topic (optional)",
  "category": "Category name",
  "difficulty": "beginner" or "intermediate" or "advanced",
  "readingTime": number in minutes,
  "explanation": "2-3 sentence explanation",
  "whyItMatters": "2-3 sentences on why this topic matters",
  "quote": "An inspiring quote about learning or this topic"
}

The title should be the actual topic name (e.g., "Sonoluminescence", "Dark Matter", "Neuroplasticity").
The subtitle can be descriptive or catchy (e.g., "Turning Sound into Light", "The Invisible Universe", "The Brain's Amazing Ability").
Keep the title simple for Wikipedia search accuracy.

Choose from categories like Science, History, Philosophy, Art, Technology, Nature, Psychology, Economics, Literature, Mathematics, Physics, Biology, Chemistry, Geography, Music, Architecture, Medicine, Sociology, Anthropology, or Astronomy.
Do NOT repeat any previously covered topics. Make it engaging and educational.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean the response to extract JSON - more robust approach
    let jsonText = text;
    
    // Try to find JSON in the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonText = jsonMatch[0];
    } else {
      // If no JSON object found, try to clean up the text
      jsonText = text
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .replace(/\n/g, ' ')
        .trim();
      
      // Try to find JSON boundaries
      const firstBrace = jsonText.indexOf('{');
      const lastBrace = jsonText.lastIndexOf('}');
      
      if (firstBrace !== -1 && lastBrace !== -1) {
        jsonText = jsonText.substring(firstBrace, lastBrace + 1);
      }
    }
    
    // Clean up common JSON issues
    jsonText = jsonText
      .replace(/,\s*}/g, '}')  // Remove trailing commas
      .replace(/,\s*]/g, ']')  // Remove trailing commas in arrays
      .replace(/([{,]\s*)\n/g, '$1')  // Remove newlines after brackets
      .replace(/\n/g, ' ')  // Remove all newlines
      .trim();
    
    const topic = JSON.parse(jsonText) as GeneratedTopic;
    return topic;
  } catch (error) {
    console.error('Error generating topic:', error);
    throw new Error('Failed to generate topic');
  }
}

export async function generateCreativeConnection(topicTitle: string): Promise<GeneratedConnection> {
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const prompt = `Generate a random everyday object or concept that is completely different from "${topicTitle}". This is for a creative thinking exercise. Return ONLY a JSON object with this exact structure:
{
  "concept": "Object or concept name",
  "category": "Category (e.g., Food, Nature, Tool, Art, etc.)"
}

Choose from everyday objects like: Bubble Wrap, Coffee, Origami, A Lighthouse, Chess, DNA, Rain, Jazz, Honey, Glass, Clock, Paperclip, Volcano, Mushroom, Tea, Gravity, Rust, Ink, Fire, Snow, The Moon, Wind, etc.
The goal is to create an unexpected connection for creative thinking.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }
    
    const connection = JSON.parse(jsonMatch[0]) as GeneratedConnection;
    return connection;
  } catch (error) {
    console.error('Error generating connection:', error);
    throw new Error('Failed to generate creative connection');
  }
}

export async function generateCreationChallenge(topicTitle: string, connectionConcept: string): Promise<GeneratedChallenge> {
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  const prompt = `Generate a creative exercise that connects "${topicTitle}" with "${connectionConcept}". This should take less than 15 minutes. Return ONLY a JSON object with this exact structure:
{
  "type": "Type of challenge (e.g., Design a product, Write a 100-word story, Sketch a machine, Invent a startup idea, Design a board game, Create a teaching analogy, Write a poem, Imagine a future invention)",
  "description": "Specific challenge description that encourages creative thinking about both concepts"
}

Make it fun, creative, and thought-provoking. The goal is to improve creativity, not correctness.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }
    
    const challenge = JSON.parse(jsonMatch[0]) as GeneratedChallenge;
    return challenge;
  } catch (error) {
    console.error('Error generating challenge:', error);
    throw new Error('Failed to generate creation challenge');
  }
}
