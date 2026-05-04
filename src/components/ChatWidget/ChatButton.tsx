// components/ChatButton.tsx
import { motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

export default function ChatButton({ 
  isOpen, 
  hasNewMessage, 
  onClick 
}: {
  isOpen: boolean;
  hasNewMessage: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative w-14 h-14 rounded-full bg-gradient-to-br 
                 from-purple-600 to-indigo-700 shadow-lg shadow-purple-900/30 
                 flex items-center justify-center text-white"
    >
      {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      
      {/* Pulse ring for new message */}
      {hasNewMessage && !isOpen && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 
                         rounded-full animate-ping" />
      )}
      
      {/* Badge */}
      {hasNewMessage && !isOpen && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 
                         rounded-full text-[10px] font-bold flex items-center 
                         justify-center">
          1
        </span>
      )}
    </motion.button>
  );
}