// components/MessageBubble.tsx
import { motion } from 'framer-motion';

type Message = {
  id: string;
  role: 'bot' | 'user';
  text: string;
  options?: string[];
};

export default function MessageBubble({ 
  message, 
  onOptionClick 
}: { 
  message: Message;
  onOptionClick: (opt: string) => void;
}) {
  const isBot = message.role === 'bot';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
    >
      <div className={`max-w-[85%] ${isBot ? '' : ''}`}>
        {/* Bubble */}
        <div className={`
          px-4 py-3 rounded-2xl text-sm leading-relaxed
          ${isBot 
            ? 'bg-white/10 text-white/90 rounded-tl-sm' 
            : 'bg-purple-600 text-white rounded-tr-sm'
          }
        `}>
          {message.text}
        </div>

        {/* Quick-reply chips */}
        {isBot && message.options && message.options.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {message.options.map((opt) => (
              <button
                key={opt}
                onClick={() => onOptionClick(opt)}
                className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 
                           text-white/70 hover:text-white border border-white/10 
                           rounded-full transition-all"
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}