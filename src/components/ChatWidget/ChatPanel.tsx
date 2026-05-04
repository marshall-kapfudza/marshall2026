// components/ChatPanel.tsx
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Send, RotateCcw, Moon, Sun } from 'lucide-react';
import MessageBubble from './MessageBubble';
import { useChatFlow } from '../../hooks/useChatFlow';
import { useChatTheme } from '../../hooks/useChatTheme';
import { clearChatState } from '../../hooks/useChatStorage';

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const { messages, currentStep, sendMessage, isTyping, reset } = useChatFlow();
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const theme = useChatTheme();
  const isLight = theme === 'light';

  useEffect(() => {
    scrollRef.current?.scrollTo({ 
      top: scrollRef.current.scrollHeight, 
      behavior: 'smooth' 
    });
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;
    sendMessage(inputValue);
    setInputValue('');
  };

  const handleOptionClick = (option: string) => {
    if (isTyping) return;
    sendMessage(option);
  };

  const handleReset = () => {
    clearChatState();
    reset();
  };

  // Theme classes
  const bg = isLight ? 'bg-white' : 'bg-[#0a0a0a]';
  const border = isLight ? 'border-black/10' : 'border-white/10';
  const text = isLight ? 'text-gray-900' : 'text-white';
  const textMuted = isLight ? 'text-gray-500' : 'text-white/40';
  const inputBg = isLight ? 'bg-gray-100' : 'bg-white/5';
  const inputPlaceholder = isLight ? 'placeholder:text-gray-400' : 'placeholder:text-white/30';
  const botBubble = isLight ? 'bg-gray-100 text-gray-800' : 'bg-white/10 text-white/90';
  const userBubble = 'bg-purple-600 text-white';
  const chipBg = isLight ? 'bg-gray-100 hover:bg-gray-200 text-gray-700' : 'bg-white/5 hover:bg-white/10 text-white/70';
  const chipBorder = isLight ? 'border-gray-200' : 'border-white/10';
  const headerBg = isLight ? 'bg-white' : 'bg-[#0a0a0a]';
  const accent = 'text-purple-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`absolute bottom-20 right-0 w-[380px] h-[520px] ${bg} 
                  border ${border} rounded-2xl shadow-2xl shadow-black/20
                  flex flex-col overflow-hidden`}
    >
      {/* Header */}
      <div className={`flex items-center justify-between px-5 py-4 
                      border-b ${border} ${headerBg}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br 
                          from-purple-500 to-indigo-600 flex items-center 
                          justify-center text-white font-bold text-sm">
            MK
          </div>
          <div>
            <h3 className={`${text} font-medium text-sm`}>Marshall</h3>
            <p className={`${textMuted} text-xs`}>Full-Stack Developer</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {currentStep === 'end' && (
            <button 
              onClick={handleReset}
              title="Start over"
              className={`${textMuted} hover:${text} transition-colors p-1`}
            >
              <RotateCcw size={16} />
            </button>
          )}
          <button 
            onClick={onClose}
            className={`${textMuted} hover:${text} transition-colors`}
          >
            <X size={20} />
          </button>
        </div>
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
            isLight={isLight}
            disabled={isTyping}
          />
        ))}
        
        {isTyping && (
          <div className="flex gap-1.5 items-center ml-2">
            <div className={`w-2 h-2 ${isLight ? 'bg-gray-400' : 'bg-white/30'} rounded-full animate-bounce`} 
                 style={{ animationDelay: '0ms' }} />
            <div className={`w-2 h-2 ${isLight ? 'bg-gray-400' : 'bg-white/30'} rounded-full animate-bounce`} 
                 style={{ animationDelay: '150ms' }} />
            <div className={`w-2 h-2 ${isLight ? 'bg-gray-400' : 'bg-white/30'} rounded-full animate-bounce`} 
                 style={{ animationDelay: '300ms' }} />
          </div>
        )}
      </div>

      {/* Input */}
      {currentStep !== 'end' && (
        <form 
          onSubmit={handleSubmit}
          className={`px-5 py-4 border-t ${border}`}
        >
          <div className={`flex items-center gap-2 ${inputBg} rounded-xl px-4 py-3`}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={isTyping ? "Marshall is typing..." : "Type a message..."}
              disabled={isTyping}
              className={`flex-1 bg-transparent ${text} text-sm 
                         ${inputPlaceholder} outline-none disabled:opacity-50`}
            />
            <button 
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className={`${accent} hover:text-purple-500 
                         disabled:text-gray-300 transition-colors`}
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      )}

      {/* Completed state actions */}
      {currentStep === 'end' && (
        <div className={`px-5 py-4 border-t ${border} text-center`}>
          <button
            onClick={handleReset}
            className={`text-sm ${accent} hover:underline`}
          >
            Start a new conversation
          </button>
        </div>
      )}
    </motion.div>
  );
}