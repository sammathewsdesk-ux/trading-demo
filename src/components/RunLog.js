// Shared renderer for a simulated agent run (engine.js entries).
// Renders reasoning, tool calls, hand-offs, outputs and human-in-the-loop
// approval gates. Auto-scrolls to the newest entry.
import { html, useRef, useEffect } from '../html.js';
import { Icon } from './icons.js';
import { agentById } from '../data/agents.js';

export function AgentAvatar({ agentId, size = 32, active = false, style }) {
  const a = agentById(agentId);
  if (!a) return null;
  return html`<div class=${'agent__av' + (active ? ' agent__av--halo' : '')}
    style=${{ width: size + 'px', height: size + 'px', background: a.grad, borderRadius: Math.round(size * 0.3) + 'px', ...(style || {}) }}
    title=${a.name}>
    <${Icon} name=${a.icon} size=${Math.round(size * 0.5)} />
  </div>`;
}

function fmtArgs(a) {
  if (!a) return '';
  return Object.entries(a).map(([k, v]) => `${k}: ${v}`).join('  ·  ');
}

const textStyle = { fontSize: '12.8px', color: 'var(--text)', lineHeight: 1.55 };

function Entry({ entry, onResolveApproval }) {
  const a = entry.agent ? agentById(entry.agent) : null;
  const streaming = entry.phase === 'stream';

  if (entry.type === 'status') {
    return html`<div class="row gap-2 anim-fade-in" style=${{ padding: '2px 0' }}>
      <span class="live__dot" style=${{ background: 'var(--c-cyan)', boxShadow: '0 0 8px var(--c-cyan)' }}></span>
      <span class="tiny upper" style=${{ color: 'var(--text-lo)' }}>${entry.text}</span>
    </div>`;
  }

  if (entry.type === 'handoff') {
    return html`<div class="row gap-2 anim-fade-in" style=${{ padding: '4px 0' }}>
      <${AgentAvatar} agentId=${entry.from} size=${22} />
      <${Icon} name="handoff" size=${16} style=${{ color: 'var(--text-lo)' }} />
      <${AgentAvatar} agentId=${entry.to} size=${22} />
      <span class="sm muted" style=${{ marginLeft: '4px' }}>${entry.text}</span>
    </div>`;
  }

  if (entry.type === 'tool') {
    const pending = entry.phase === 'pending';
    return html`<div class="toolcall anim-fade-in">
      <div class="toolcall__ic"><${Icon} name="terminal" size=${14} /></div>
      <div style=${{ flex: 1, minWidth: 0 }}>
        <div class="row between gap-2">
          <span class="toolcall__name">${a ? a.name.split(' ')[0] + '·' : ''}${entry.tool}()</span>
          ${pending
            ? html`<span class="think-dots"><i></i><i></i><i></i></span>`
            : html`<${Icon} name="check" size=${14} style=${{ color: 'var(--ok)' }} />`}
        </div>
        ${entry.args && html`<div class="toolcall__args mono">${fmtArgs(entry.args)}</div>`}
        ${!pending && entry.result && html`<div class="toolcall__result">→ ${entry.result}</div>`}
      </div>
    </div>`;
  }

  if (entry.type === 'output') {
    return html`<div class="card anim-scale-in" style=${{ padding: '13px 15px', borderLeft: `2px solid ${a ? a.color : 'var(--ok)'}`, background: 'linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02))' }}>
      <div class="row gap-2" style=${{ marginBottom: '6px' }}>
        <${AgentAvatar} agentId=${entry.agent} size=${24} />
        <span class="agent__name sm">${a ? a.name : ''}</span>
        <span class="chip chip--ok tiny"><${Icon} name="checkCircle" size=${12} /> complete</span>
      </div>
      <div style=${{ fontSize: '13px', color: 'var(--text-hi)', lineHeight: 1.55 }}>${entry.text}</div>
    </div>`;
  }

  if (entry.type === 'approval') {
    const resolvedOpt = entry.resolved ? (entry.options.find((o) => o.id === entry.resolved) || null) : null;
    return html`<div class="approval anim-scale-in">
      <div class="approval__head"><${Icon} name="user" size=${15} /> Human‑in‑the‑loop · ${entry.title}</div>
      <div class="sm muted" style=${{ margin: '8px 0 12px' }}>${entry.detail}</div>
      ${resolvedOpt
        ? html`<div class="chip chip--ok"><${Icon} name="check" size=${13} /> Decision: ${resolvedOpt.label}</div>`
        : html`<div class="row gap-2 wrap">
            ${entry.options.map((o) => html`<button key=${o.id}
              class=${'btn ' + (o.kind === 'primary' ? 'btn--primary' : '')}
              onClick=${() => onResolveApproval && onResolveApproval(o.id)}>${o.label}</button>`)}
          </div>`}
    </div>`;
  }

  // reason (default)
  return html`<div class="row gap-3 anim-fade-in" style=${{ alignItems: 'flex-start', padding: '2px 0' }}>
    <${AgentAvatar} agentId=${entry.agent} size=${28} active=${streaming} />
    <div style=${{ flex: 1, minWidth: 0 }}>
      <div class="row gap-2" style=${{ marginBottom: '2px' }}>
        <span class="agent__name sm">${a ? a.name : ''}</span>
        <span class="chip chip--violet tiny"><${Icon} name="brain" size=${11} /> reasoning</span>
      </div>
      <div class=${streaming ? 'caret' : ''} style=${textStyle}>${entry.text}</div>
    </div>
  </div>`;
}

export function RunLog({ entries, onResolveApproval, className = '', style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);
  return html`<div ref=${ref} class=${'col gap-2 ' + className} style=${style}>
    ${(entries || []).map((e) => html`<${Entry} key=${e.id} entry=${e} onResolveApproval=${onResolveApproval} />`)}
  </div>`;
}
