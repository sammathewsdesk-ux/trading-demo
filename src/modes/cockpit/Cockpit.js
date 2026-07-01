// MODE 3 — Live Agentic Cockpit. A trading-desk view where a swarm of agents
// monitor, decide and act in (simulated) real time: live market tiles, a
// position blotter, the agent swarm, a streaming activity feed and human
// approval gates. The cockpit script loops for an always-on feel.
import { html, useState, useMemo, useEffect, useRef } from '../../html.js';
import { Icon } from '../../components/icons.js';
import { Ticker, Delta } from '../../components/bits.js';
import { Sparkline } from '../../components/charts.js';
import { useAgentRun, SPEEDS } from '../../sim/engine.js';
import { RunLog, AgentAvatar } from '../../components/RunLog.js';
import { useApp } from '../../store.js';
import { AGENTS, agentById } from '../../data/agents.js';
import { getCockpitScript } from '../../sim/runs/cockpit.js';

function useLiveMarkets(markets) {
  const [ticks, setTicks] = useState(() => markets.map((m) => ({ price: m.price, dir: 'flat', series: m.series.slice(-24) })));
  useEffect(() => {
    setTicks(markets.map((m) => ({ price: m.price, dir: 'flat', series: m.series.slice(-24) })));
    const id = setInterval(() => {
      setTicks((prev) => prev.map((t, idx) => {
        const m = markets[idx];
        let p = t.price + (Math.random() - 0.5) * m.vol * 0.9;
        p += (m.price - p) * 0.06; // gentle mean reversion to base
        p = +p.toFixed(m.decimals);
        const dir = p > t.price ? 'up' : p < t.price ? 'down' : t.dir;
        return { price: p, dir, series: [...t.series.slice(1), p] };
      }));
    }, 1700);
    return () => clearInterval(id);
  }, [markets]);
  return ticks;
}

export function Cockpit() {
  const { scenario } = useApp();
  const script = useMemo(() => getCockpitScript(scenario), [scenario]);
  const [speed, setSpeed] = useState(1);
  const ticks = useLiveMarkets(scenario.markets);

  const runRef = useRef(null);
  const loopRef = useRef(null);
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; if (loopRef.current) clearTimeout(loopRef.current); }, []);

  const run = useAgentRun(script, {
    speed, autostart: true,
    onDone: () => { loopRef.current = setTimeout(() => { if (mounted.current && runRef.current) runRef.current.controls.restart(); }, 1600); },
  });
  runRef.current = run;

  const activeAgent = useMemo(() => {
    const es = run.entries;
    for (let k = es.length - 1; k >= 0; k--) if (es[k].agent && (es[k].phase === 'stream' || es[k].phase === 'pending' || es[k].phase === 'await')) return es[k].agent;
    for (let k = es.length - 1; k >= 0; k--) if (es[k].agent) return es[k].agent;
    return null;
  }, [run.entries]);

  const onToggle = () => (run.running ? run.controls.pause() : run.paused ? run.controls.resume() : run.controls.restart());

  return html`<div style=${{ height: '100%', display: 'grid', gridTemplateColumns: 'minmax(0,1.12fr) minmax(0,0.88fr)', gridTemplateRows: 'auto minmax(0,1fr)', gap: '14px', padding: '15px 20px', overflow: 'hidden' }}>

    <!-- Header + KPIs (spans both columns) -->
    <div style=${{ gridColumn: '1 / -1' }}>
      <div class="row between" style=${{ marginBottom: '12px' }}>
        <div class="row gap-3">
          <div class="live"><span class="live__dot"></span> Live desk</div>
          <div class="sm muted">${scenario.deal.title}</div>
          <span class="chip tiny"><${Icon} name="pin" size=${12} /> ${scenario.deal.ref}</span>
        </div>
        <div class="row gap-2">
          <button class="iconbtn" onClick=${onToggle} title="Play / pause"><${Icon} name=${run.running ? 'pause' : 'play'} size=${15} /></button>
          <button class="iconbtn" onClick=${run.controls.restart} title="Restart cycle"><${Icon} name="restart" size=${14} /></button>
          <div class="segmented">${SPEEDS.map((s) => html`<button key=${s.v} class=${speed === s.v ? 'on' : ''} onClick=${() => setSpeed(s.v)}>${s.label}</button>`)}</div>
        </div>
      </div>
      <div style=${{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px' }}>
        ${scenario.kpis.map((k, i) => html`<div key=${i} class="kpi">
          <div class="kpi__label">${k.label}</div>
          <div class="row between" style=${{ alignItems: 'flex-end' }}>
            <div class="kpi__val">${k.value}</div>
            <${Delta} dir=${k.dir}>${k.delta}<//>
          </div>
        </div>`)}
      </div>
    </div>

    <!-- Left column: markets + blotter -->
    <div class="col gap-3" style=${{ minHeight: 0, overflowY: 'auto', paddingRight: '4px' }}>
      <div class="glass" style=${{ padding: '15px' }}>
        <div class="row between" style=${{ marginBottom: '12px' }}>
          <div class="panel-title"><${Icon} name="pulse" size=${15} /> Markets</div>
          <span class="tiny faint">streaming · ${scenario.markets.length} instruments</span>
        </div>
        <div style=${{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: '10px' }}>
          ${scenario.markets.map((m, idx) => {
            const t = ticks[idx] || { price: m.price, dir: 'flat', series: m.series };
            const chg = t.price - m.prev;
            const pct = (chg / m.prev) * 100;
            const col = t.dir === 'up' ? 'var(--up)' : t.dir === 'down' ? 'var(--down)' : 'var(--c-cyan)';
            const tint = t.dir === 'up' ? 'rgba(53,224,161,.07)' : t.dir === 'down' ? 'rgba(255,107,129,.07)' : 'transparent';
            return html`<div key=${m.sym} class="mtile" style=${{ background: tint, transition: 'background .6s ease' }}>
              <div class="row between"><span class="mtile__sym">${m.sym}</span><span class="mtile__unit">${m.unit}</span></div>
              <div class="row between" style=${{ alignItems: 'flex-end', marginTop: '3px' }}>
                <span class="mtile__price"><${Ticker} value=${t.price} decimals=${m.decimals} /></span>
                <${Sparkline} data=${t.series} width=${58} height=${22} color=${col} />
              </div>
              <div class="sm" style=${{ color: chg >= 0 ? 'var(--up)' : 'var(--down)', marginTop: '3px' }}>
                ${chg >= 0 ? '▲' : '▼'} ${Math.abs(chg).toFixed(m.decimals)} (${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%)
              </div>
            </div>`;
          })}
        </div>
      </div>

      <div class="glass" style=${{ padding: '15px' }}>
        <div class="panel-title" style=${{ marginBottom: '10px' }}><${Icon} name="layers" size=${15} /> Positions · book blotter</div>
        <div style=${{ overflowX: 'auto' }}>
          <table class="tbl">
            <thead><tr><th>Book</th><th>Instrument</th><th>Side</th><th class="num">Qty</th><th class="num">Price</th><th class="num">MTM</th></tr></thead>
            <tbody>
              ${scenario.blotter.map((r, i) => html`<tr key=${i}>
                <td><span class="tiny faint">${r.book}</span></td>
                <td style=${{ color: 'var(--text-hi)' }}>${r.instrument}</td>
                <td><span class=${'chip tiny ' + (r.side === 'Long' ? 'chip--ok' : r.side === 'Short' ? 'chip--danger' : '')}>${r.side}</span></td>
                <td class="num">${r.qty} <span class="tiny faint">${r.unit}</span></td>
                <td class="num">${r.price}</td>
                <td class=${'num ' + (r.dir === 'up' ? 'up' : 'down')}>${r.mtm}</td>
              </tr>`)}
            </tbody>
          </table>
        </div>
      </div>

      <div class="col gap-2">
        ${scenario.alerts.map((a, i) => html`<div key=${i} class=${'chip ' + (a.level === 'warn' ? 'chip--warn' : 'chip--info')} style=${{ width: '100%', justifyContent: 'flex-start' }}>
          <${Icon} name=${a.level === 'warn' ? 'alert' : 'sparkle'} size=${13} /> ${a.text}
        </div>`)}
      </div>
    </div>

    <!-- Right column: agent swarm + activity feed -->
    <div class="col gap-3" style=${{ minHeight: 0 }}>
      <div class="glass" style=${{ padding: '15px', flex: '0 0 auto' }}>
        <div class="row between" style=${{ marginBottom: '11px' }}>
          <div class="panel-title"><${Icon} name="network" size=${15} /> Agent swarm</div>
          <span class="tiny faint">${AGENTS.length} autonomous agents</span>
        </div>
        <div style=${{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '8px' }}>
          ${AGENTS.map((a) => {
            const on = a.id === activeAgent;
            return html`<div key=${a.id} class=${'agent' + (on ? ' agent--active' : '')} style=${{ padding: '9px', gap: '9px' }}>
              <${AgentAvatar} agentId=${a.id} size=${30} active=${on} />
              <div style=${{ minWidth: 0, flex: 1 }}>
                <div class="agent__name" style=${{ fontSize: '11.5px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>${a.name.replace(' Agent', '')}</div>
                <div class="row gap-1">
                  <span class=${'sdot ' + (on ? 'sdot--think' : 'sdot--idle')}></span>
                  <span class="tiny faint">${on ? 'working' : 'monitoring'}</span>
                </div>
              </div>
            </div>`;
          })}
        </div>
      </div>

      <div class="glass" style=${{ padding: '15px', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <div class="row between" style=${{ marginBottom: '10px' }}>
          <div class="panel-title"><${Icon} name="pulse" size=${15} /> Live activity</div>
          ${run.awaiting
            ? html`<span class="chip chip--warn tiny"><${Icon} name="user" size=${12} /> awaiting you</span>`
            : html`<span class="live tiny"><span class="live__dot"></span> running</span>`}
        </div>
        <${RunLog} entries=${run.entries} onResolveApproval=${run.controls.resolveApproval}
          style=${{ flex: 1, minHeight: 0, overflowY: 'auto', paddingRight: '4px' }} />
      </div>
    </div>
  </div>`;
}
