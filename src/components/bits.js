// Small shared UI atoms: Logo, Ticker, CountUp, EnablerPill, Delta, SyntheticNote.
import { html, useState, useEffect, useRef } from '../html.js';
import { Icon } from './icons.js';
import { enablerByN } from '../data/aiUseCases.js';

export function Logo({ size = 30 }) {
  return html`<div class="brand__mark" style=${{ width: size + 'px', height: size + 'px' }}>
    <${Icon} name="logo" size=${Math.round(size * 0.56)} />
  </div>`;
}

// Number that eases to its target whenever `value` changes.
export function Ticker({ value, decimals = 2, prefix = '', suffix = '', className = '' }) {
  const [disp, setDisp] = useState(value);
  const toRef = useRef(value);
  useEffect(() => {
    const from = toRef.current;
    toRef.current = value;
    if (from === value) return;
    let raf; let start = 0;
    const dur = 480;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisp(from + (value - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  const n = typeof disp === 'number' ? disp.toFixed(decimals) : disp;
  return html`<span class=${'tabnum ' + className}>${prefix}${n}${suffix}</span>`;
}

// Count from 0 to target once on mount.
export function CountUp({ to, decimals = 0, prefix = '', suffix = '', dur = 1100, className = '' }) {
  const [disp, setDisp] = useState(0);
  useEffect(() => {
    let raf; let start = 0;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisp(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return html`<span class=${'tabnum ' + className}>${prefix}${disp.toFixed(decimals)}${suffix}</span>`;
}

export function EnablerPill({ n, showName = true, title }) {
  const e = enablerByN(n);
  if (!e) return null;
  return html`<span class="enabler" title=${title || e.name}>
    <span class="enabler__n">${n}</span>
    ${showName && html`<span>${e.short}</span>`}
  </span>`;
}

export function Delta({ dir = 'flat', children }) {
  const cls = dir === 'up' ? 'up' : dir === 'down' ? 'down' : 'muted';
  const icon = dir === 'up' ? 'trendUp' : dir === 'down' ? 'trendDown' : null;
  return html`<span class=${'kpi__delta ' + cls}>${icon && html`<${Icon} name=${icon} size=${13} />`}${children}</span>`;
}

export function SyntheticNote() {
  return html`<div class="synthetic-note">Illustrative synthetic data · not real market prices</div>`;
}
