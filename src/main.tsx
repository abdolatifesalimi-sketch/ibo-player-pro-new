import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { preloadRoute } from './routeLoader.ts';
import './index.css';

const rootEl = document.getElementById('root')!;
const rawPath = window.location.pathname;

function renderApp(initialPath: string) {
  if (rootEl.hasChildNodes()) {
    hydrateRoot(rootEl, <App initialPath={initialPath} />);
  } else {
    createRoot(rootEl).render(<App initialPath={initialPath} />);
  }
}

if (rawPath === '/' || rawPath === '/index.html') {
  renderApp('/');
} else {
  preloadRoute(rawPath).then((resolvedPath) => renderApp(resolvedPath));
}
