import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/jost';
import './styles/global.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initObservability, reportError } from './utils/observability';

initObservability(import.meta.env.VITE_SENTRY_DSN);

const root = document.getElementById('root');
if (!root) throw new Error('Elemento #root não encontrado');

createRoot(root, {
  onCaughtError: (error) => reportError(error, { kind: 'render-caught' }),
  onUncaughtError: (error) => reportError(error, { kind: 'render-uncaught' }),
}).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
