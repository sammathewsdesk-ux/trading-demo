// ============================================================================
// Simulated agent-run engine.
// A cooperative async controller plays a scripted list of "steps" with a
// streaming effect (reasoning tokens, tool calls, outputs, approval gates).
// Deterministic, pause-aware, replayable — pure client-side theatre, no network.
//
// Step shapes:
//   { type:'reason',   agent, text }
//   { type:'output',   agent, text }
//   { type:'handoff',  from, to, text }
//   { type:'tool',     agent, tool, args, result, ms }
//   { type:'approval', agent, title, detail, options:[{id,label,kind}] }
//   { type:'status',   text }
//   { type:'wait',     ms }
// ============================================================================
import { useState, useRef, useEffect, useMemo } from '../html.js';

class RunController {
  constructor(steps, emit, opts) {
    this.steps = steps || [];
    this.emit = emit;
    this.opts = opts || {};
    this.speed = this.opts.speed || 1;
    this.entries = [];
    this.i = 0;
    this._id = 0;
    this.status = 'idle';       // idle | running | paused | awaiting | done
    this.paused = false;
    this._cancelled = false;
    this._gateResolvers = [];
    this._approvalResolver = null;
    this._timer = null;
  }

  _snapshot() {
    this.emit({ entries: this.entries, status: this.status, index: this.i, total: this.steps.length });
  }
  _push(entry) { this.entries = this.entries.concat(entry); this._snapshot(); }
  _update(id, patch) {
    this.entries = this.entries.map((e) => (e.id === id ? { ...e, ...patch } : e));
    this._snapshot();
  }

  _wait(ms) {
    return new Promise((res) => {
      const d = Math.max(0, ms) / this.speed;
      this._timer = setTimeout(res, d);
    });
  }
  _gate() {
    if (!this.paused) return Promise.resolve();
    return new Promise((res) => this._gateResolvers.push(res));
  }

  setSpeed(s) { this.speed = s || 1; }
  toggle() { (this.status === 'paused' ? this.resume() : this.pause()); }
  pause() {
    if (this.status !== 'running') return;
    this.paused = true; this.status = 'paused'; this._snapshot();
  }
  resume() {
    if (this.status !== 'paused') return;
    this.paused = false; this.status = 'running'; this._snapshot();
    const r = this._gateResolvers; this._gateResolvers = [];
    r.forEach((fn) => fn());
  }
  resolveApproval(choiceId) {
    if (!this._approvalResolver) return;
    if (this._approvalEntryId != null) this._update(this._approvalEntryId, { resolved: choiceId, phase: 'done' });
    const r = this._approvalResolver; this._approvalResolver = null; this._approvalEntryId = null;
    this.status = 'running'; this._snapshot();
    r(choiceId);
  }
  restart() {
    this.destroy();
    this._cancelled = false; this.entries = []; this.i = 0; this._id = 0;
    this.status = 'idle'; this.paused = false; this._gateResolvers = []; this._approvalResolver = null;
    this._snapshot();
    this.start();
  }
  destroy() {
    this._cancelled = true;
    clearTimeout(this._timer);
    const r = this._gateResolvers; this._gateResolvers = []; r.forEach((fn) => fn());
    if (this._approvalResolver) { const a = this._approvalResolver; this._approvalResolver = null; a(null); }
  }

  async start() {
    if (this.status === 'running' || this.status === 'done') return;
    this.status = 'running'; this._snapshot();
    try {
      for (; this.i < this.steps.length; this.i++) {
        await this._gate(); if (this._cancelled) return;
        await this._play(this.steps[this.i]);
        if (this._cancelled) return;
      }
    } catch (e) { if (!this._cancelled) throw e; }
    if (this._cancelled) return;
    this.status = 'done'; this._snapshot();
    this.opts.onDone && this.opts.onDone();
  }

  async _play(step) {
    const id = ++this._id;

    if (step.type === 'wait') { await this._wait(step.ms || 400); return; }

    if (step.type === 'status') {
      this._push({ id, type: 'status', text: step.text, phase: 'done' });
      await this._wait(step.ms || 320); return;
    }

    if (step.type === 'tool') {
      this._push({ id, type: 'tool', agent: step.agent, tool: step.tool, args: step.args, result: null, phase: 'pending' });
      await this._gate(); if (this._cancelled) return;
      await this._wait(step.ms || 850); if (this._cancelled) return;
      this._update(id, { result: step.result != null ? step.result : 'done', phase: 'done' });
      await this._wait(160);
      return;
    }

    if (step.type === 'approval') {
      this._push({ id, type: 'approval', agent: step.agent, title: step.title, detail: step.detail, options: step.options || [{ id: 'approve', label: 'Approve', kind: 'primary' }, { id: 'hold', label: 'Hold' }], resolved: null, phase: 'await' });
      this.status = 'awaiting'; this._approvalEntryId = id; this._snapshot();
      await new Promise((res) => { this._approvalResolver = res; });
      return;
    }

    // text-bearing steps: reason / output / handoff
    const text = step.text || '';
    this._push({ id, type: step.type, agent: step.agent, from: step.from, to: step.to, text: '', full: text, phase: 'stream' });
    const words = text.split(' ');
    let acc = '';
    const per = step.type === 'reason' ? 20 : 30;
    for (let w = 0; w < words.length; w++) {
      await this._gate(); if (this._cancelled) return;
      acc += (w ? ' ' : '') + words[w];
      this._update(id, { text: acc });
      await this._wait(per + (words[w].length > 8 ? 12 : 0));
    }
    this._update(id, { phase: 'done' });
    await this._wait(step.pause != null ? step.pause : 240);
  }
}

/**
 * React hook wrapping a RunController.
 * @param {Array} steps  script (stable identity ⇒ pass useMemo'd arrays)
 * @param {{speed?:number, autostart?:boolean, onDone?:Function}} opts
 */
export function useAgentRun(steps, opts = {}) {
  const [state, setState] = useState({ entries: [], status: 'idle', index: 0, total: (steps || []).length });
  const ctrlRef = useRef(null);
  const optsRef = useRef(opts);
  optsRef.current = opts;

  useEffect(() => {
    const ctrl = new RunController(steps, setState, {
      speed: optsRef.current.speed ?? 1,
      onDone: () => optsRef.current.onDone && optsRef.current.onDone(),
    });
    ctrlRef.current = ctrl;
    if (optsRef.current.autostart ?? true) ctrl.start();
    return () => ctrl.destroy();
    // eslint-disable-next-line
  }, [steps]);

  useEffect(() => { if (ctrlRef.current) ctrlRef.current.setSpeed(opts.speed ?? 1); }, [opts.speed]);

  const controls = useMemo(() => ({
    play: () => ctrlRef.current && ctrlRef.current.start(),
    pause: () => ctrlRef.current && ctrlRef.current.pause(),
    resume: () => ctrlRef.current && ctrlRef.current.resume(),
    toggle: () => ctrlRef.current && ctrlRef.current.toggle(),
    restart: () => ctrlRef.current && ctrlRef.current.restart(),
    resolveApproval: (c) => ctrlRef.current && ctrlRef.current.resolveApproval(c),
    setSpeed: (s) => ctrlRef.current && ctrlRef.current.setSpeed(s),
  }), []);

  return {
    entries: state.entries,
    status: state.status,
    index: state.index,
    total: state.total,
    running: state.status === 'running',
    paused: state.status === 'paused',
    awaiting: state.status === 'awaiting',
    done: state.status === 'done',
    controls,
  };
}

export const SPEEDS = [
  { v: 0.5, label: '0.5×' },
  { v: 1, label: '1×' },
  { v: 1.5, label: '1.5×' },
  { v: 2.5, label: '2.5×' },
];
