// Hand-rolled SVG chart primitives — no charting library.
import { html, useRef } from '../html.js';

let _uid = 0;
function useUid(prefix) {
  const r = useRef(null);
  if (!r.current) r.current = prefix + '-' + ++_uid;
  return r.current;
}

export function Sparkline({ data, width = 96, height = 30, color = 'var(--c-cyan)', fill = true, strokeWidth = 1.6 }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const rng = max - min || 1;
  const stepX = width / (data.length - 1);
  const pts = data.map((v, i) => [i * stepX, height - ((v - min) / rng) * (height - 5) - 3]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const areaD = `${d} L ${width} ${height} L 0 ${height} Z`;
  const id = useUid('spark');
  return html`<svg width=${width} height=${height} viewBox=${`0 0 ${width} ${height}`} fill="none" style=${{ display: 'block' }}>
    <defs>
      <linearGradient id=${id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color=${color} stop-opacity="0.28" />
        <stop offset="100%" stop-color=${color} stop-opacity="0" />
      </linearGradient>
    </defs>
    ${fill && html`<path d=${areaD} fill=${`url(#${id})`} />`}
    <path d=${d} stroke=${color} stroke-width=${strokeWidth} stroke-linecap="round" stroke-linejoin="round" />
    <circle cx=${pts[pts.length - 1][0]} cy=${pts[pts.length - 1][1]} r="2.1" fill=${color} />
  </svg>`;
}

// Circular progress ring (0..1)
export function Ring({ value = 0, size = 56, stroke = 5, color = 'var(--c-cyan)', track = 'rgba(255,255,255,.09)', children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return html`<div style=${{ position: 'relative', width: size + 'px', height: size + 'px' }}>
    <svg width=${size} height=${size} style=${{ transform: 'rotate(-90deg)' }}>
      <circle cx=${size / 2} cy=${size / 2} r=${r} fill="none" stroke=${track} stroke-width=${stroke} />
      <circle cx=${size / 2} cy=${size / 2} r=${r} fill="none" stroke=${color} stroke-width=${stroke}
        stroke-linecap="round" stroke-dasharray=${c} stroke-dashoffset=${c * (1 - v)}
        style=${{ transition: 'stroke-dashoffset .7s var(--ease-out)' }} />
    </svg>
    <div style=${{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>${children}</div>
  </div>`;
}

// 180° gauge (0..1)
export function Gauge({ value = 0, size = 120, color = 'var(--c-cyan)', track = 'rgba(255,255,255,.08)', stroke = 9 }) {
  const w = size;
  const h = size / 2 + stroke;
  const r = (size - stroke) / 2;
  const cx = w / 2;
  const cy = size / 2 + stroke / 2;
  const v = Math.max(0, Math.min(1, value));
  const arc = (frac) => {
    const a = Math.PI * (1 - frac);
    return [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  };
  const [sx, sy] = arc(0);
  const [ex, ey] = arc(1);
  const [vx, vy] = arc(v);
  return html`<svg width=${w} height=${h} viewBox=${`0 0 ${w} ${h}`} fill="none">
    <path d=${`M ${sx} ${sy} A ${r} ${r} 0 0 1 ${ex} ${ey}`} stroke=${track} stroke-width=${stroke} stroke-linecap="round" />
    <path d=${`M ${sx} ${sy} A ${r} ${r} 0 ${v > 0.5 ? 1 : 0} 1 ${vx} ${vy}`} stroke=${color} stroke-width=${stroke} stroke-linecap="round"
      style=${{ transition: 'all .7s var(--ease-out)' }} />
  </svg>`;
}

// small vertical bars
export function Bars({ data, width = 90, height = 30, color = 'var(--c-cyan)', gap = 2 }) {
  if (!data || !data.length) return null;
  const max = Math.max(...data) || 1;
  const bw = (width - gap * (data.length - 1)) / data.length;
  return html`<svg width=${width} height=${height} fill="none">
    ${data.map((v, i) => {
      const bh = Math.max(2, (v / max) * (height - 2));
      return html`<rect key=${i} x=${i * (bw + gap)} y=${height - bh} width=${bw} height=${bh} rx=${Math.min(2, bw / 2)} fill=${color} opacity=${0.55 + 0.45 * (v / max)} />`;
    })}
  </svg>`;
}

// stacked donut
export function Donut({ segments, size = 96, stroke = 12, track = 'rgba(255,255,255,.06)' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  let acc = 0;
  return html`<svg width=${size} height=${size} style=${{ transform: 'rotate(-90deg)' }}>
    <circle cx=${size / 2} cy=${size / 2} r=${r} fill="none" stroke=${track} stroke-width=${stroke} />
    ${segments.map((s, i) => {
      const frac = s.value / total;
      const dash = `${(frac * c).toFixed(2)} ${(c - frac * c).toFixed(2)}`;
      const off = -acc * c;
      acc += frac;
      return html`<circle key=${i} cx=${size / 2} cy=${size / 2} r=${r} fill="none" stroke=${s.color}
        stroke-width=${stroke} stroke-dasharray=${dash} stroke-dashoffset=${off} />`;
    })}
  </svg>`;
}
