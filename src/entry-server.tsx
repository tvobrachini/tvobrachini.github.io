import { renderToString } from 'react-dom/server';
import App from './App.tsx';

// Build-time only entry: scripts/prerender.mjs renders the same React tree
// that the browser hydrates, so there is a single source of truth for content.
export function render(): string {
  return renderToString(<App />);
}
