// components/ChatWidget/ChatWidgetPortal.tsx
'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import ChatWidget from './ChatWidget';

export default function ChatWidgetPortal({ targetId = 'chat-mount' }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const target = document.getElementById(targetId);
  
  // Fallback: append to body if ID not found
  if (!target) {
    const fallback = document.createElement('div');
    fallback.id = targetId;
    document.body.appendChild(fallback);
    return createPortal(<ChatWidget />, fallback);
  }

  return createPortal(<ChatWidget />, target);
}