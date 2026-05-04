// hooks/useChatStorage.ts
const STORAGE_KEY = 'marshall_chat_state';

type StoredState = {
  messages: Message[];
  currentStep: FlowStep;
  collectedData: Record<string, string>;
  timestamp: number;
  isComplete: boolean;
};

export function saveChatState(state: Omit<StoredState, 'timestamp'>) {
  const payload: StoredState = {
    ...state,
    timestamp: Date.now(),
    isComplete: state.currentStep === 'end',
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function loadChatState(): StoredState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredState;
    
    // Expire after 7 days
    const weekMs = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - parsed.timestamp > weekMs) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    
    return parsed;
  } catch {
    return null;
  }
}

export function clearChatState() {
  localStorage.removeItem(STORAGE_KEY);
}