// components/ChatPanel.tsx
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Send } from 'lucide-react';
import MessageBubble from './MessageBubble';
import { useChatFlow } from '../hooks/useChatFlow';

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const { messages, currentStep, sendMessage, isTyping } = useChatFlow();
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    sendMessage(inputValue);
    setInputValue('');
  };

  const handleOptionClick = (option: string) => {
    sendMessage(option);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="absolute bottom-20 right-0 w-[380px] h-[520px] bg-[#0a0a0a] 
                 border border-white/10 rounded-2xl shadow-2xl 
                 flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 
                      border-b border-white/10 bg-[#0a0a0a]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br 
                          from-purple-500 to-indigo-600 flex items-center 
                          justify-center text-white font-bold text-sm">
            MK
          </div>
          <div>
            <h3 className="text-white font-medium text-sm">Marshall</h3>
            <p className="text-white/40 text-xs">Full-Stack Developer</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="text-white/40 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-5 py-4 space-y-4"
      >
        {messages.map((msg) => (
          <MessageBubble 
            key={msg.id} 
            message={msg}
            onOptionClick={handleOptionClick}
          />
        ))}
        
        {isTyping && (
          <div className="flex gap-1.5 items-center">
            <div className="w-2 h-2 bg-white/30 rounded-full animate-bounce" 
                 style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-white/30 rounded-full animate-bounce" 
                 style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-white/30 rounded-full animate-bounce" 
                 style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>

      {/* Input */}
      {currentStep !== 'end' && (
        <form 
          onSubmit={handleSubmit}
          className="px-5 py-4 border-t border-white/10"
        >
          <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-transparent text-white text-sm 
                         placeholder:text-white/30 outline-none"
            />
            <button 
              type="submit"
              disabled={!inputValue.trim()}
              className="text-purple-400 hover:text-purple-300 
                         disabled:text-white/20 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      )}
    </motion.div>
  );
}