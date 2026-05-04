// src/index.tsx
import React from 'react';
import { createRoot } from 'react-dom/client';

const App = () => <h1>Hello from React TSX!</h1>;

const container = document.getElementById('react-root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}