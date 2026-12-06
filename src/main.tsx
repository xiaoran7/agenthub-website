import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import './styles/icon-motion.css';
import './styles/layout.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/comparison.css';
import './styles/milestones.css';
import './styles/showcase.css';
import './styles/install-footer.css';
import { App } from './App';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (container.hasChildNodes() && container.firstElementChild) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
