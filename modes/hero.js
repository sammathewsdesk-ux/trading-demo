// Landing / hero — the entry point that sets the tone and routes into the 3 modes.
import { html } from '../html.js';
import { Icon } from '../components/icons.js';
import { CountUp } from '../components/bits.js';
import { useApp } from '../store.js';
import { CHAIN_STATS } from '../data/valueChain.js';
import { AI_STATS } from '../data/aiUseCases.js';
import { AGENTS } from '../data/agents.js';

const MODE_CARDS = [
  { id: 'explorer', icon: 'map', title: 'Value‑Chain Explorer', grad: 'linear-gradient(135deg,#17e1c5,#33bff5)',
    desc: 'Navigate the full trading value chain — domains, areas and activities — and watch an agent work any step.' },
  { id: 'narrative', icon: 'film', title: 'Cinematic Story', grad: 'linear-gradient(135deg,#6b4ce6,#9a4dff)',
    desc: 'A guided “day‑in‑the‑life” walkthrough of a live trade, scene by scene, with agents in the loop.' },
  { id: 'cockpit', icon: 'grid', title: 'Live Agentic Cockpit', grad: 'linear-gradient(135deg,#9a4dff,#e3008c)',
    desc: 'A trading‑desk cockpit where a swarm of autonomous agents monitor, decide and act in real time.' },
];

export function Hero() {
  const { nav, scenario } = useApp();
  return html`<div class="view-scroll">
    <div class="hero">
      <div class="hero__eyebrow anim-fade-in">
        <span class="live__dot"></span> AI &amp; Agentic AI · Energy &amp; Commodities Trading
      </div>
      <h1 class="hero__title anim-fade-up">
        The modern trading value chain, <span class="grad-text">run by agents</span>
      </h1>
      <p class="hero__sub anim-fade-up" style=${{ animationDelay: '.06s' }}>
        A working picture of how AI and autonomous agents transform every step of energy &amp; commodities
        trading — grounded in the real value chain, from market sensing to settlement.
      </p>
      <div class="hero__cta anim-fade-up" style=${{ animationDelay: '.12s' }}>
        <button class="btn btn--primary btn--lg" onClick=${() => nav('explorer')}>
          <${Icon} name="map" size=${17} /> Explore the value chain
        </button>
        <button class="btn btn--lg" onClick=${() => nav('cockpit')}>
          <${Icon} name="grid" size=${17} /> Enter the live cockpit
        </button>
      </div>

      <div class="hero__cards stagger">
        ${MODE_CARDS.map((c) => html`<div key=${c.id} class="hero-card grad-border" onClick=${() => nav(c.id)}>
          <div class="hero-card__ic" style=${{ background: c.grad }}><${Icon} name=${c.icon} size=${22} /></div>
          <div class="hero-card__title">${c.title}</div>
          <div class="hero-card__desc">${c.desc}</div>
          <div class="row gap-1 sm" style=${{ color: 'var(--c-cyan)', marginTop: '14px' }}>
            Open <${Icon} name="arrowRight" size=${14} />
          </div>
        </div>`)}
      </div>

      <div class="hero-stats anim-fade-up" style=${{ animationDelay: '.2s' }}>
        ${[
          { to: CHAIN_STATS.activities, label: 'Value‑chain activities' },
          { to: AI_STATS.useCases, label: 'AI use cases' },
          { to: AGENTS.length, label: 'Autonomous agents' },
          { to: AI_STATS.enablers, label: 'AI enablers' },
        ].map((s, i) => html`<div key=${i} class="col center">
          <div class="hero-stat__val grad-text"><${CountUp} to=${s.to} /></div>
          <div class="hero-stat__label">${s.label}</div>
        </div>`)}
      </div>

      <div class="row gap-2 sm muted" style=${{ marginTop: '46px' }}>
        <${Icon} name="pin" size=${14} /> Featured scenario: <b style=${{ color: 'var(--text)' }}>${scenario.deal.title}</b>
        <span class="faint">· switch scenarios in the top bar</span>
      </div>
    </div>
  </div>`;
}
