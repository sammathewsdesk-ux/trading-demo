// MODE 2 — Cinematic Narrative. A guided, scene-by-scene "day in the life" of a
// trade. Each scene is grounded in a lifecycle phase and plays a live agent run.
import { html, useState, useMemo, useEffect, useRef } from '../../html.js';
import { Icon } from '../../components/icons.js';
import { RunPanel } from '../../components/RunPanel.js';
import { AgentAvatar } from '../../components/RunLog.js';
import { useApp } from '../../store.js';
import { AGENTS } from '../../data/agents.js';
import { phaseById } from '../../data/lifecycle.js';
import { getScenes } from './scenes.js';

export function Narrative() {
  const { scenario, nav } = useApp();
  const scenes = useMemo(() => getScenes(scenario), [scenario]);
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const timer = useRef(null);

  const n = scenes.length;
  const scene = scenes[i];
  const phase = scene.phaseId ? phaseById(scene.phaseId) : null;

  const clearTimer = () => { if (timer.current) { clearTimeout(timer.current); timer.current = null; } };
  const goto = (x) => { clearTimer(); setI(Math.max(0, Math.min(n - 1, x))); };
  const next = () => goto(i + 1);
  const prev = () => goto(i - 1);

  // Auto-advance the cover scene (which has no run to signal completion).
  useEffect(() => {
    clearTimer();
    if (auto && scene.steps.length === 0 && i < n - 1) {
      timer.current = setTimeout(() => setI((v) => Math.min(n - 1, v + 1)), 3400);
    }
    return clearTimer;
  }, [i, auto, scene, n]);

  const onSceneDone = () => {
    if (auto && i < n - 1) {
      clearTimer();
      timer.current = setTimeout(() => setI((v) => Math.min(n - 1, v + 1)), 1700);
    }
  };

  return html`<div class="rel" style=${{ height: '100%' }}>
    <div class="narr-progress" style=${{ width: ((i + 1) / n) * 100 + '%' }}></div>

    <div class="scene anim-fade-in" key=${scene.id}>
      <div class="scene__left">
        <div class="row gap-2" style=${{ marginBottom: '10px' }}>
          <span class="badge badge--grad">${scene.kicker}</span>
          ${phase && html`<span class="chip tiny"><span class="seg-dot" style=${{ color: phase.accent }}></span>${phase.name}</span>`}
        </div>
        <div class="scene__num grad-text">${String(i).padStart(2, '0')} / ${String(n - 1).padStart(2, '0')}</div>
        <h1 class="scene__title">${scene.title}</h1>
        <p class="scene__body">${scene.body}</p>
        <div class="row gap-2 sm muted" style=${{ marginTop: '20px' }}>
          <${Icon} name="map" size=${15} /> Value chain: <b style=${{ color: 'var(--text)' }}>${scene.node}</b>
        </div>
      </div>

      <div class="scene__right">
        <div class="col" style=${{ position: 'absolute', inset: 0, padding: '46px 40px 96px', minHeight: 0 }}>
          ${scene.steps.length === 0
            ? html`<${CoverVisual} scenario=${scenario} />`
            : html`<div class="glass" style=${{ padding: '18px', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
                <div class="row gap-2" style=${{ marginBottom: '10px' }}>
                  <${AgentAvatar} agentId=${scene.agent} size=${34} />
                  <div class="live"><span class="live__dot"></span> agent working</div>
                </div>
                <${RunPanel} key=${scene.id + scenario.id} steps=${scene.steps} title="Live agent run" onDone=${onSceneDone}
                  logStyle=${{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: '4px' }} />
              </div>`}
        </div>
      </div>
    </div>

    <div style=${{ position: 'absolute', bottom: '22px', left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 6 }}>
      <div class="glass row gap-2" style=${{ padding: '8px 10px', borderRadius: 'var(--r-pill)' }}>
        <button class="iconbtn" onClick=${prev} disabled=${i === 0}><${Icon} name="chevronRight" size=${16} style=${{ transform: 'rotate(180deg)' }} /></button>
        <div class="scene-dots" style=${{ padding: '0 6px' }}>
          ${scenes.map((s, x) => html`<i key=${s.id} class=${x === i ? 'on' : ''} onClick=${() => goto(x)}></i>`)}
        </div>
        <button class="iconbtn" onClick=${next} disabled=${i === n - 1}><${Icon} name="chevronRight" size=${16} /></button>
        <div class="vline" style=${{ margin: '0 4px' }}></div>
        <button class=${'btn btn--sm ' + (auto ? 'btn--primary' : '')} onClick=${() => setAuto((a) => !a)}>
          <${Icon} name=${auto ? 'pause' : 'play'} size=${14} /> ${auto ? 'Auto‑play on' : 'Auto‑play'}
        </button>
        ${i === n - 1
          ? html`<button class="btn btn--sm" onClick=${() => goto(0)}><${Icon} name="restart" size=${14} /> Replay</button>`
          : html`<button class="btn btn--sm" onClick=${() => nav('cockpit')}><${Icon} name="grid" size=${14} /> To cockpit</button>`}
      </div>
    </div>
  </div>`;
}

function CoverVisual({ scenario }) {
  return html`<div class="col center" style=${{ flex: 1, gap: '22px', textAlign: 'center' }}>
    <div class="eyebrow">Meet the desk</div>
    <div class="grid-3" style=${{ gap: '14px', maxWidth: '460px' }}>
      ${AGENTS.map((a, x) => html`<div key=${a.id} class="card card--pad col center gap-2 anim-fade-up" style=${{ animationDelay: (x * 0.06) + 's' }}>
        <${AgentAvatar} agentId=${a.id} size=${40} />
        <div class="tiny" style=${{ color: 'var(--text-hi)', fontWeight: 600, lineHeight: 1.2 }}>${a.name.replace(' Agent', '')}</div>
        <div class="tiny faint">${a.role}</div>
      </div>`)}
    </div>
    <div class="chip"><${Icon} name="pin" size=${13} /> ${scenario.deal.ref} · ${scenario.commodity}</div>
  </div>`;
}
