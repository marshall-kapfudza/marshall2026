// hooks/useChatFlow.ts
import { useState, useCallback, useEffect } from 'react';
import { loadChatState, saveChatState } from './useChatStorage';
import { calculateTypingDelay, getStepDelay } from '../utils/typingDelay';

// ... FLOW definition stays the same ...

export function useChatFlow() {
  const saved = loadChatState();
  
  const [state, setState] = useState<ChatState>(() => {
    if (saved && !saved.isComplete) {
      return {
        messages: saved.messages,
        currentStep: saved.currentStep,
        collectedData: saved.collectedData,
        isTyping: false,
      };
    }
    return {
      messages: [FLOW.greeting()],
      currentStep: 'greeting',
      collectedData: {},
      isTyping: false,
    };
  });

  // Auto-save on every change
  useEffect(() => {
    saveChatState({
      messages: state.messages,
      currentStep: state.currentStep,
      collectedData: state.collectedData,
    });
  }, [state]);

  const sendMessage = useCallback((userInput: string) => {
    // Add user message immediately
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, { 
        id: `user-${Date.now()}`, 
        role: 'user', 
        text: userInput 
      }],
      isTyping: true,
    }));

    // Calculate realistic delay based on next bot response
    const currentFlowStep = state.currentStep;
    const nextStepName = FLOW[currentFlowStep](userInput).next;
    const nextResponse = nextStepName ? FLOW[nextStepName](userInput) : null;
    
    const delay = nextResponse 
      ? calculateTypingDelay(nextResponse.text) + getStepDelay(currentFlowStep)
      : 800;

    setTimeout(() => {
      setState(prev => {
        const nextStep = FLOW[prev.currentStep](userInput).next;
        
        if (!nextStep) {
          submitToFormspree({
            ...prev.collectedData,
            final_input: userInput,
            transcript: prev.messages.map(m => `${m.role}: ${m.text}`).join('\n'),
          });
          
          const endMsg = FLOW.end();
          return {
            ...prev,
            messages: [...prev.messages, endMsg],
            currentStep: 'end',
            isTyping: false,
          };
        }

        const botResponse = FLOW[nextStep](userInput);
        return {
          ...prev,
          collectedData: {
            ...prev.collectedData,
            [prev.currentStep]: userInput,
          },
          messages: [...prev.messages, botResponse],
          currentStep: nextStep,
          isTyping: false,
        };
      });
    }, delay);
  }, [state.currentStep]);

  const reset = useCallback(() => {
    clearChatState();
    setState({
      messages: [FLOW.greeting()],
      currentStep: 'greeting',
      collectedData: {},
      isTyping: false,
    });
  }, []);

  return { 
    messages: state.messages, 
    currentStep: state.currentStep, 
    sendMessage, 
    isTyping: state.isTyping,
    reset,
  };
}