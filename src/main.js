// Entry point — mount the React app and clear the boot splash.
import { html, React } from './html.js';
import { createRoot } from 'react-dom/client';
import { App } from './app.js';

const rootEl = document.getElementById('root');
rootEl.innerHTML = '';
const root = createRoot(rootEl);
root.render(html`<${App} />`);

// Signal to index.html's watchdog that the app mounted (so it never shows the
// CDN-fallback message).
window.__APP_MOUNTED__ = true;
