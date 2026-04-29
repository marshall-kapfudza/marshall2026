// hooks/useChatFlow.ts
type Message = {
  id: string;
  role: 'bot' | 'user';
  text: string;
  options?: string[];
};

type FlowStep = 
  | 'greeting'
  | 'intent'
  | 'project_type'
  | 'project_details'
  | 'timeline'
  | 'budget'
  | 'contact'
  | 'troubleshoot'
  | 'browse'
  | 'end';

const FLOW: Record<FlowStep, (input?: string) => Message & { next: FlowStep | null }> = {
  greeting: () => ({
    id: '1',
    role: 'bot',
    text: "Hey! 👋 Marshall here. What brings you by today?",
    options: ['I need a website built', 'I have a broken site', 'Exploring a full-stack app', 'Just browsing'],
    next: 'intent',
  }),
  
  intent: (input) => {
    const map: Record<string, FlowStep> = {
      'I need a website built': 'project_type',
      'I have a broken site': 'troubleshoot',
      'Exploring a full-stack app': 'project_type',
      'Just browsing': 'browse',
    };
    return {
      id: '2',
      role: 'bot',
      text: input === 'Just browsing' 
        ? "No pressure. I bridge design and engineering — pixel-perfect frontends, scalable backends. Want to see recent work or chat?"
        : "Got it. Let's dig in.",
      options: input === 'Just browsing' ? ['See projects', 'Ask a question'] : undefined,
      next: map[input || ''] || 'greeting',
    };
  },

  project_type: () => ({
    id: '3',
    role: 'bot',
    text: "Is this a brand new idea or a redesign?",
    options: ['Brand new', 'Redesign', 'Not sure yet'],
    next: 'project_details',
  }),

  project_details: () => ({
    id: '4',
    role: 'bot',
    text: "What's the core problem you're solving for your users? (Describe in a sentence or two)",
    options: [],
    next: 'timeline',
  }),

  timeline: () => ({
    id: '5',
    role: 'bot',
    text: "Timeline-wise: 'needed yesterday' or planning ahead?",
    options: ['ASAP', '1-3 months', 'Flexible'],
    next: 'budget',
  }),

  budget: () => ({
    id: '6',
    role: 'bot',
    text: "Last thing — what's your ballpark budget?",
    options: ['<$5k', '$5k-$15k', '$15k+', 'Rather discuss'],
    next: 'contact',
  }),

  contact: () => ({
    id: '7',
    role: 'bot',
    text: "Perfect. Drop your email and I'll get back within 24 hours 🚀",
    options: [],
    next: 'end',
  }),

  troubleshoot: () => ({
    id: 't1',
    role: 'bot',
    text: "Troubleshooting is my jam. Is it performance, a bug, security, or something else?",
    options: ['Slow loading', 'Broken feature', 'Security concern', 'Not sure'],
    next: 'contact',
  }),

  browse: () => ({
    id: 'b1',
    role: 'bot',
    text: "Based in Jersey City, available worldwide. Recent work spans React apps, Node APIs, and accessibility audits. Want to start a project or keep browsing?",
    options: ['Start a project', 'Keep browsing'],
    next: 'end',
  }),

  end: () => ({
    id: 'end',
    role: 'bot',
    text: "Awesome. I'll review everything and follow up soon. Thanks for stopping by!",
    options: [],
    next: null,
  }),
};