import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Global error handling for fetch assignment issues
window.addEventListener('error', (event) => {
  if (event.message && event.message.includes('Cannot set property fetch')) {
    console.warn('Caught fetch assignment error, attempting to ignore:', event.message);
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
