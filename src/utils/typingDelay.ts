// utils/typingDelay.ts
export function calculateTypingDelay(text: string): number {
  const baseMs = 400;                    // Initial pause
  const charsPerSecond = 45;              // Realistic human speed
  const variance = 0.3;                   // ±30% randomness
  
  const charTime = (text.length / charsPerSecond) * 1000;
  const randomFactor = 1 + (Math.random() * variance * 2 - variance);
  
  return Math.min(baseMs + charTime * randomFactor, 3500); // Cap at 3.5s
}

// Add "thinking" pauses for complex questions
export function getStepDelay(step: FlowStep): number {
  const pauses: Record<FlowStep, number> = {
    greeting: 600,
    intent: 400,
    project_type: 500,
    project_details: 800,      // Slightly longer — reading comprehension
    timeline: 400,
    budget: 300,
    contact: 700,
    troubleshoot: 600,
    browse: 500,
    end: 400,
  };
  return pauses[step] || 500;
}