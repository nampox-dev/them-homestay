import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('The application root element (#root) was not found.');
}

const app = <App />;

// Production pages contain prerendered HTML for search engines. Hydrate that
// markup instead of clearing it and rendering the page from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  // Keep the normal Vite development experience working with an empty root.
  createRoot(container).render(app);
}
