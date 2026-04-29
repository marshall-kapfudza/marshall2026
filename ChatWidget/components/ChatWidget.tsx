// components/ChatWidget.tsx
'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatButton from './ChatButton';
import ChatPanel from './ChatPanel';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);

  // Auto-trigger subtle notification after 45s
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) setHasNewMessage(true);
    }, 45000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <ChatPanel 
            onClose={() => setIsOpen(false)} 
            key="panel"
          />
        )}
      </AnimatePresence>
      
      <ChatButton 
        isOpen={isOpen}
        hasNewMessage={hasNewMessage}
        onClick={() => {
          setIsOpen(!isOpen);
          setHasNewMessage(false);
        }}
      />
    </div>
  );
}