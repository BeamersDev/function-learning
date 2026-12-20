import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'katex/dist/katex.min.css';
import './index.css';
import App from './App.tsx';

const BASENAME = import.meta.env.VITE_ROUTER_BASENAME || '/functions';

// 兼容旧的 hash 路由（/functions#/1-2 → /functions/1-2）
if (location.hash.startsWith('#/')) {
  history.replaceState(null, '', BASENAME.replace(/\/$/, '') + '/' + location.hash.slice(2));
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={BASENAME}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
