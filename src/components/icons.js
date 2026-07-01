// Inline SVG icon set (lucide-inspired, hand-authored) — no icon-font dependency.
// Each icon's paths are wrapped in a single <g> so it is one unambiguous element.
import { html } from '../html.js';

const P = {
  radar: html`<g><circle cx="12" cy="12" r="8" /><path d="M12 12l5.5-3" /><path d="M4 12a8 8 0 0 1 8-8" /><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" /></g>`,
  sparkle: html`<g><path d="M12 3l1.7 5.1L19 10l-5.3 1.9L12 17l-1.7-5.1L5 10l5.3-1.9z" /><path d="M19 14.5l.6 1.9 1.9.6-1.9.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6z" /></g>`,
  bolt: html`<g><path d="M13 2L4 14h6l-1 8 9-12h-6z" /></g>`,
  ship: html`<g><path d="M3 15l1.6 4.2a2 2 0 0 0 1.9 1.3h11a2 2 0 0 0 1.9-1.3L22 15" /><path d="M5 15V9l7-3 7 3v6" /><path d="M12 3v3" /></g>`,
  shield: html`<g><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" /><path d="M9 12l2 2 4-4" /></g>`,
  receipt: html`<g><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-3-2z" /><path d="M9 8h6M9 12h4" /></g>`,
  scale: html`<g><path d="M12 4v16M7 20h10M5 7h14" /><path d="M5 7l-2 5a3 3 0 0 0 6 0z" /><path d="M19 7l-2 5a3 3 0 0 0 6 0z" /></g>`,
  flow: html`<g><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="12" r="2" /><path d="M7 6h5a4 4 0 0 1 4 4M7 18h5a4 4 0 0 0 4-4" /></g>`,
  map: html`<g><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z" /><path d="M9 4v14M15 6v14" /></g>`,
  film: html`<g><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h4M17 9h4M3 15h4M17 15h4M8 4v16M16 4v16" /></g>`,
  grid: html`<g><rect x="3" y="3" width="8" height="8" rx="1.5" /><rect x="13" y="3" width="8" height="5" rx="1.5" /><rect x="13" y="10" width="8" height="11" rx="1.5" /><rect x="3" y="13" width="8" height="8" rx="1.5" /></g>`,
  terminal: html`<g><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9l3 3-3 3M13 15h4" /></g>`,
  play: html`<g><path d="M7 5l12 7-12 7z" fill="currentColor" stroke="none" /></g>`,
  pause: html`<g><path d="M8 5v14M16 5v14" /></g>`,
  restart: html`<g><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v4h-4" /></g>`,
  arrowRight: html`<g><path d="M5 12h14M13 6l6 6-6 6" /></g>`,
  chevronRight: html`<g><path d="M9 6l6 6-6 6" /></g>`,
  chevronDown: html`<g><path d="M6 9l6 6 6-6" /></g>`,
  close: html`<g><path d="M6 6l12 12M18 6L6 18" /></g>`,
  check: html`<g><path d="M4 12l5 5L20 6" /></g>`,
  checkCircle: html`<g><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></g>`,
  alert: html`<g><path d="M12 3l9 16H3z" /><path d="M12 10v4M12 17h.01" /></g>`,
  gauge: html`<g><path d="M4 18a8 8 0 1 1 16 0" /><path d="M12 18l4-5" /></g>`,
  coins: html`<g><ellipse cx="8" cy="7" rx="5" ry="2.5" /><path d="M3 7v5c0 1.4 2.2 2.5 5 2.5" /><ellipse cx="16" cy="14" rx="5" ry="2.5" /><path d="M11 14v3c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-3" /></g>`,
  search: html`<g><circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" /></g>`,
  network: html`<g><circle cx="12" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="M12 7v3M11 11l-5 6M13 11l5 6" /></g>`,
  globe: html`<g><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></g>`,
  brain: html`<g><path d="M9 4a2.5 2.5 0 0 0-2.5 2.5A3 3 0 0 0 5 12a3 3 0 0 0 1.5 5.5A2.5 2.5 0 0 0 11 18V6.5A2.5 2.5 0 0 0 9 4z" /><path d="M15 4a2.5 2.5 0 0 1 2.5 2.5A3 3 0 0 1 19 12a3 3 0 0 1-1.5 5.5A2.5 2.5 0 0 1 13 18" /></g>`,
  trendUp: html`<g><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></g>`,
  trendDown: html`<g><path d="M3 7l6 6 4-4 8 8" /><path d="M15 17h6v-6" /></g>`,
  clock: html`<g><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></g>`,
  layers: html`<g><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></g>`,
  doc: html`<g><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 13h6M9 17h5" /></g>`,
  user: html`<g><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></g>`,
  robot: html`<g><rect x="5" y="8" width="14" height="10" rx="2.5" /><path d="M12 8V4M8.5 13h.01M15.5 13h.01M3 12v3M21 12v3M10 18v1M14 18v1" /></g>`,
  pulse: html`<g><path d="M3 12h4l2 6 4-14 2 8h6" /></g>`,
  target: html`<g><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /></g>`,
  pin: html`<g><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></g>`,
  book: html`<g><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 0-2 2z" /><path d="M4 19V5M18 17H6" /></g>`,
  logo: html`<g><path d="M6 18l4.5-8 3.5 4.5L17 11l3 6" /></g>`,
  dot: html`<g><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" /></g>`,
  spark: html`<g><path d="M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11" /></g>`,
  compass: html`<g><circle cx="12" cy="12" r="9" /><path d="M15 9l-2 4-4 2 2-4z" fill="currentColor" stroke="none" /></g>`,
  handoff: html`<g><path d="M4 12h11M11 8l4 4-4 4" /><circle cx="19" cy="12" r="2" /></g>`,
};

export function Icon({ name, size = 18, className = '', style }) {
  return html`<svg
    class=${className}
    width=${size}
    height=${size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    style=${style}
    aria-hidden="true"
  >${P[name] || P.dot}</svg>`;
}

export const ICON_NAMES = Object.keys(P);
