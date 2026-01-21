/**
 * Text classification for routing decisions
 */

export type RoutingDecision = 'local' | 'cloud';

export interface ClassificationResult {
  decision: RoutingDecision;
  reason: string;
  confidence: number;
}

// Keywords for classification
const POLITENESS_KEYWORDS = [
  'thank',
  'thanks',
  'thank you',
  'appreciate',
  'grateful',
  'gratitude',
  'please',
  'kindly',
];

const GREETING_KEYWORDS = [
  'hello',
  'hi',
  'hey',
  'good morning',
  'good afternoon',
  'good evening',
  'welcome',
  'greetings',
];

const CONFIRMATION_KEYWORDS = [
  'ok',
  'okay',
  'great',
  'good',
  'perfect',
  'sure',
  'absolutely',
  'yes',
  'no',
  'agreed',
  'confirmed',
];

const LONG_PROMPT_THRESHOLD = 500; // characters

/**
 * Classify text and determine routing
 */
export const classifyText = (text: string): ClassificationResult => {
  const lowerText = text.toLowerCase().trim();

  // Check length first (always cloud for very long prompts)
  if (text.length > LONG_PROMPT_THRESHOLD) {
    return {
      decision: 'cloud',
      reason: 'Long prompt',
      confidence: 0.95,
    };
  }

  // Check politeness
  if (
    POLITENESS_KEYWORDS.some((keyword) => lowerText.includes(keyword))
  ) {
    return {
      decision: 'local',
      reason: 'Politeness detected',
      confidence: 0.85,
    };
  }

  // Check greeting
  if (
    GREETING_KEYWORDS.some((keyword) => lowerText.includes(keyword))
  ) {
    return {
      decision: 'local',
      reason: 'Greeting detected',
      confidence: 0.9,
    };
  }

  // Check confirmation
  if (
    CONFIRMATION_KEYWORDS.some((keyword) => lowerText === keyword)
  ) {
    return {
      decision: 'local',
      reason: 'Confirmation detected',
      confidence: 0.95,
    };
  }

  // Default: route to cloud for complex/unknown queries
  return {
    decision: 'cloud',
    reason: 'Default routing',
    confidence: 0.5,
  };
};

export const classifyMultiple = (texts: string[]): ClassificationResult[] => {
  return texts.map(classifyText);
};
