/*
  Entry point of the React application.
  - Mounts the App component into the DOM
  - Imports global styles (Tailwind CSS)
*/
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root container not found.');
}

createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
