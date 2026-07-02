import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Bootstrap from './Bootstrap.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Bootstrap />
  </StrictMode>,
);
