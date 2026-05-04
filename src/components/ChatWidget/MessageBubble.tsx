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
  onOptionClick,
  isLight,
  disabled,
}: { 
  message: Message;
  onOptionClick: (opt: string) => void;
  isLight: boolean;
  disabled: boolean;
}) {
  const isBot = message.role === 'bot';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
    >
      <div className="max-w-[85%]">
        {/* Bubble */}
        <div className={`
          px-4 py-3 rounded-2xl text-sm leading-relaxed
          ${isBot 
            ? `${isLight ? 'bg-gray-100 text-gray-800' : 'bg-white/10 text-white/90'} rounded-tl-sm` 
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
                disabled={disabled}
                className={`
                  px-3 py-1.5 text-xs border rounded-full transition-all
                  ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                  ${isLight 
                    ? 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-200' 
                    : 'bg-white/5 hover:bg-white/10 text-white/70 border-white/10'
                  }
                `}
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