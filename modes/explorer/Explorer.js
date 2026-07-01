// MODE 1 — Value-Chain Explorer.
// The grounding backbone: the full Domain → Area → Activity map on the left,
// a context-aware inspector on the right. Pick any activity to watch an agent
// work it; pick a hero journey to light up an end-to-end path across the chain.
import { html, useState, useMemo } from '../../html.js';
import { Icon } from '../../components/icons.js';
import { EnablerPill } from '../../components/bits.js';
import { RunPanel } from '../../components/RunPanel.js';
import { AgentAvatar } from '../../components/RunLog.js';
import { useApp } from '../../store.js';
import { DOMAINS, CHAIN_STATS, activityById } from '../../data/valueChain.js';
import { AI_STATS, ENABLERS } from '../../data/aiUseCases.js';
import { getJourneys } from '../../sim/runs/journeys.js';
import { microRun, pickAgentFor } from '../../sim/runs/micro.js';

export function Explorer() {
  const { scenarioId } = useApp();
  const journeys = useMemo(() => getJourneys(scenarioId), [scenarioId]);
  const [sel, setSel] = useState({ type: null, id: null });

  const journey = sel.type === 'journey' ? journeys.find((j) => j.id === sel.id) : null;
  const highlight = useMemo(() => {
    if (journey) return { set: new Set(journey.path), order: journey.path };
    if (sel.type === 'activity') return { set: new Set([sel.id]), order: [] };
    return { set: new Set(), order: [] };
  }, [sel, journey]);

  const selectActivity = (id) => setSel({ type: 'activity', id });
  const selectJourney = (id) => setSel((s) => (s.type === 'journey' && s.id === id ? { type: null, id: null } : { type: 'journey', id }));

  return html`<div class="explorer">
    <div class="explorer__map">
      <div class="row between" style=${{ marginBottom: '16px' }}>
        <div>
          <div class="eyebrow">The trading value chain</div>
          <div class="sec-title">Explore every step — and watch AI work it</div>
        </div>
        <div class="row gap-2 sm muted">
          <span class="chip"><b style=${{ color: 'var(--text)' }}>${CHAIN_STATS.domains}</b> domains</span>
          <span class="chip"><b style=${{ color: 'var(--text)' }}>${CHAIN_STATS.areas}</b> areas</span>
          <span class="chip"><b style=${{ color: 'var(--text)' }}>${CHAIN_STATS.activities}</b> activities</span>
        </div>
      </div>

      <div class="eyebrow" style=${{ marginBottom: '9px' }}>Hero journeys — light up an end‑to‑end path</div>
      <div class="journeys">
        ${journeys.map((j) => html`<div key=${j.id} class=${'journey-chip' + (journey && journey.id === j.id ? ' journey-chip--on' : '')} onClick=${() => selectJourney(j.id)}>
          <div class="journey-chip__ic" style=${{ background: 'var(--grad-cool)' }}><${Icon} name=${j.icon} size=${16} /></div>
          <div>
            <div class="sm" style=${{ fontWeight: 600, color: 'var(--text-hi)' }}>${j.name}</div>
            <div class="tiny faint">${j.path.length} steps · ${j.phases.length} lifecycle phases</div>
          </div>
        </div>`)}
      </div>

      ${DOMAINS.map((d) => html`<${DomainBlock} key=${d.id} domain=${d} highlight=${highlight} selId=${sel.type === 'activity' ? sel.id : null} onPick=${selectActivity} />`)}
    </div>

    <aside class="explorer__aside">
      ${journey
        ? html`<${AsideJourney} journey=${journey} onClose=${() => setSel({ type: null, id: null })} />`
        : sel.type === 'activity'
          ? html`<${AsideActivity} id=${sel.id} onClose=${() => setSel({ type: null, id: null })} />`
          : html`<${AsideOverview} />`}
    </aside>
  </div>`;
}

function DomainBlock({ domain, highlight, selId, onPick }) {
  const nAct = domain.areas.reduce((n, a) => n + a.activities.length, 0);
  return html`<div class="domain">
    <div class="domain__head">
      <div class="domain__tag" style=${{ background: domain.accent }}></div>
      <div>
        <div class="domain__name">${domain.name}</div>
        <div class="domain__meta">${domain.blurb}</div>
      </div>
      <div class="spacer"></div>
      <span class="badge">${domain.areas.length} areas · ${nAct} activities</span>
    </div>
    <div class="areas">
      ${domain.areas.map((area) => html`<div key=${area.id} class="area">
        <div class="area__head">
          <div class="area__name">${area.name}</div>
          <span class="tiny faint">${area.activities.length}</span>
        </div>
        <div class="acts">
          ${area.activities.map((act) => {
            const hot = highlight.set.has(act.id);
            const idx = highlight.order.indexOf(act.id);
            const on = selId === act.id;
            return html`<div key=${act.id} class=${'act' + (on ? ' act--on' : '') + (hot && idx >= 0 ? ' act--hot' : '')}
              style=${hot ? { borderColor: 'var(--stroke-hi)', background: 'var(--glass-hi)', color: 'var(--text-hi)' } : null}
              onClick=${() => onPick(act.id)}>
              <span class="row gap-2" style=${{ minWidth: 0 }}>
                ${idx >= 0 && html`<span class="enabler__n" style=${{ width: '16px', height: '16px', fontSize: '9px', background: 'var(--grad-cool)' }}>${idx + 1}</span>`}
                <span class="nowrap" style=${{ overflow: 'hidden', textOverflow: 'ellipsis' }}>${act.name}</span>
              </span>
              ${act.ai && act.ai.length
                ? html`<span class="act__ai">${act.hot ? html`<${Icon} name="sparkle" size=${12} />` : html`<${Icon} name="dot" size=${8} />`}</span>`
                : null}
            </div>`;
          })}
        </div>
      </div>`)}
    </div>
  </div>`;
}

function AsideOverview() {
  return html`<div>
    <div class="aside-hero">
      <div class="eyebrow">Inspector</div>
      <div class="sec-title" style=${{ fontSize: '17px', marginTop: '4px' }}>Pick an activity or a journey</div>
      <div class="sm muted" style=${{ marginTop: '8px', lineHeight: 1.55 }}>
        Select any activity on the left to see the AI use cases that apply and watch an agent perform it.
        Or choose a hero journey to light up an end‑to‑end path across the chain.
      </div>
    </div>
    <div class="aside-pad col gap-3">
      <div class="grid-2">
        <div class="kpi"><div class="kpi__label">AI use cases</div><div class="kpi__val">${AI_STATS.useCases}</div></div>
        <div class="kpi"><div class="kpi__label">Vendor‑ready</div><div class="kpi__val">${AI_STATS.vendorReady}</div></div>
      </div>
      <div class="panel-title" style=${{ marginTop: '6px' }}><${Icon} name="layers" size=${15} /> The 10 AI enablers</div>
      <div class="row wrap gap-2">
        ${ENABLERS.map((e) => html`<${EnablerPill} key=${e.n} n=${e.n} />`)}
      </div>
      <div class="card card--pad col gap-2" style=${{ marginTop: '6px' }}>
        <div class="row gap-2 sm"><span class="chip chip--info"><${Icon} name="sparkle" size=${12} /></span> Marquee AI activity</div>
        <div class="row gap-2 sm"><span class="chip"><${Icon} name="dot" size=${8} /></span> Has AI use cases</div>
        <div class="tiny faint" style=${{ marginTop: '2px' }}>Every mapping is illustrative and grounded in the reference material.</div>
      </div>
    </div>
  </div>`;
}

function AsideActivity({ id, onClose }) {
  const act = activityById(id);
  const agent = act ? pickAgentFor(act) : null;
  const steps = useMemo(() => (act ? microRun(act) : []), [id]);
  if (!act) return null;
  return html`<div class="col" style=${{ minHeight: 0 }}>
    <div class="aside-hero">
      <div class="row between">
        <div class="eyebrow">${act.domainName} · ${act.areaName}</div>
        <button class="iconbtn" onClick=${onClose}><${Icon} name="close" size=${15} /></button>
      </div>
      <div class="sec-title" style=${{ fontSize: '19px', marginTop: '6px' }}>${act.name}</div>
      <div class="sm muted" style=${{ marginTop: '8px', lineHeight: 1.55 }}>${act.desc}</div>
    </div>
    <div class="aside-pad col gap-3" style=${{ minHeight: 0, flex: 1 }}>
      ${act.ai && act.ai.length ? html`<div class="col gap-2">
        <div class="panel-title"><${Icon} name="sparkle" size=${15} /> AI use cases here</div>
        ${act.ai.map((u, i) => html`<div key=${i} class="card card--pad col gap-2">
          <div class="sm" style=${{ color: 'var(--text-hi)', fontWeight: 560 }}>${u.label}</div>
          <div class="row wrap gap-2">${u.enablers.map((n) => html`<${EnablerPill} key=${n} n=${n} showName=${false} />`)}</div>
        </div>`)}
      </div>` : html`<div class="sm faint">A core control/process step — the agents keep it fast, accurate and auditable.</div>`}

      ${agent && html`<div class="card card--pad row gap-3" style=${{ alignItems: 'center' }}>
        <${AgentAvatar} agentId=${agent.id} size=${38} />
        <div><div class="sm" style=${{ color: 'var(--text-hi)', fontWeight: 600 }}>${agent.name}</div>
        <div class="tiny faint">${agent.role} · owns this step</div></div>
      </div>`}

      <div class="hairline"></div>
      <${RunPanel} key=${id} steps=${steps} title="Watch an agent do this" logStyle=${{ maxHeight: '40vh', overflowY: 'auto', paddingRight: '4px' }} />
    </div>
  </div>`;
}

function AsideJourney({ journey, onClose }) {
  return html`<div class="col" style=${{ minHeight: 0 }}>
    <div class="aside-hero">
      <div class="row between">
        <div class="eyebrow">Hero journey</div>
        <button class="iconbtn" onClick=${onClose}><${Icon} name="close" size=${15} /></button>
      </div>
      <div class="sec-title" style=${{ fontSize: '18px', marginTop: '6px' }}>${journey.name}</div>
      <div class="sm muted" style=${{ marginTop: '8px', lineHeight: 1.55 }}>${journey.subtitle}</div>
      <div class="row wrap gap-2" style=${{ marginTop: '12px' }}>
        ${journey.path.map((p, i) => html`<span key=${i} class="chip tiny"><span class="enabler__n" style=${{ width: '15px', height: '15px', fontSize: '9px' }}>${i + 1}</span>${(activityById(p) || {}).name || p}</span>`)}
      </div>
    </div>
    <div class="aside-pad col" style=${{ minHeight: 0, flex: 1 }}>
      <${RunPanel} key=${journey.id} steps=${journey.steps} title="End‑to‑end agent run" logStyle=${{ maxHeight: '52vh', overflowY: 'auto', paddingRight: '4px' }} />
    </div>
  </div>`;
}
