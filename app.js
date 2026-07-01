// App shell — top bar, hash routing, scenario switching, and the active mode.
import { html, useState, useEffect, useMemo } from './html.js';
import { Icon } from './components/icons.js';
import { Logo, SyntheticNote } from './components/bits.js';
import { AppCtx } from './store.js';
import { SCENARIOS, scenarioById } from './data/scenarios/index.js';
import { Hero } from './modes/hero.js';
import { Explorer } from './modes/explorer/Explorer.js';
import { Narrative } from './modes/narrative/Narrative.js';
import { Cockpit } from './modes/cockpit/Cockpit.js';

const TABS = [
  { id: 'explorer', label: 'Explore', icon: 'map' },
  { id: 'narrative', label: 'Story', icon: 'film' },
  { id: 'cockpit', label: 'Cockpit', icon: 'grid' },
];
const ROUTES = ['home', 'explorer', 'narrative', 'cockpit'];

function readHash() {
  const r = (window.location.hash || '').replace(/^#\/?/, '').split('/')[0];
  return ROUTES.includes(r) ? r : 'home';
}

function useHashRoute() {
  const [route, setRoute] = useState(readHash);
  useEffect(() => {
    const on = () => setRoute(readHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const nav = (r) => { window.location.hash = r === 'home' ? '#/' : '#/' + r; };
  return [route, nav];
}

function TopBar({ route, nav, scenarioId, setScenarioId }) {
  return html`<header class="topbar">
    <div class="brand" onClick=${() => nav('home')}>
      <${Logo} size=${30} />
      <div>
        <div class="brand__title">Agentic Trading Value Chain</div>
        <div class="brand__sub">AI‑enabled commodities trading · demo</div>
      </div>
    </div>

    <div class="tabs" style=${{ marginLeft: '8px' }}>
      ${TABS.map((t) => html`<button key=${t.id} class=${'tab' + (route === t.id ? ' tab--on' : '')} onClick=${() => nav(t.id)}>
        ${route === t.id && html`<span class="tab__bg"></span>`}
        <${Icon} name=${t.icon} size=${15} /> ${t.label}
      </button>`)}
    </div>

    <div class="spacer"></div>

    <div class="row gap-2">
      <span class="tiny faint upper nowrap" style=${{ marginRight: '2px' }}>Scenario</span>
      <div class="segmented" title="Switch featured commodity scenario">
        ${SCENARIOS.map((s) => html`<button key=${s.id} class=${scenarioId === s.id ? 'on' : ''} onClick=${() => setScenarioId(s.id)}>
          <span class="seg-dot" style=${{ color: s.accent }}></span>${s.label}
        </button>`)}
      </div>
    </div>
  </header>`;
}

export function App() {
  const [route, nav] = useHashRoute();
  const [scenarioId, setScenarioId] = useState('crude');
  const scenario = useMemo(() => scenarioById(scenarioId), [scenarioId]);
  const ctx = useMemo(() => ({ scenario, scenarioId, setScenarioId, nav, route }), [scenario, scenarioId, route]);

  return html`<${AppCtx.Provider} value=${ctx}>
    <div class="app">
      <${TopBar} route=${route} nav=${nav} scenarioId=${scenarioId} setScenarioId=${setScenarioId} />
      <div class="app__body">
        ${route === 'explorer' ? html`<${Explorer} key=${scenarioId} />`
          : route === 'narrative' ? html`<${Narrative} key=${scenarioId} />`
          : route === 'cockpit' ? html`<${Cockpit} key=${scenarioId} />`
          : html`<${Hero} />`}
      </div>
      <${SyntheticNote} />
    </div>
  <//>`;
}
