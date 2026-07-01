// Reusable "agent run" panel: presenter controls (play / pause / restart / speed)
// + the streaming RunLog. NOTE: pass a *stable* (useMemo'd) `steps` array —
// a fresh array each render would restart the run on every tick.
import { html, useState } from '../html.js';
import { useAgentRun, SPEEDS } from '../sim/engine.js';
import { RunLog } from './RunLog.js';
import { Icon } from './icons.js';

export function RunPanel({ steps, autostart = true, title = 'Agent run', onDone, logClassName = '', logStyle }) {
  const [speed, setSpeed] = useState(1);
  const run = useAgentRun(steps, { speed, autostart, onDone });

  const onToggle = () => {
    if (run.done) return run.controls.restart();
    if (run.running) return run.controls.pause();
    if (run.paused) return run.controls.resume();
    return run.controls.play();
  };

  return html`<div class="col gap-3" style=${{ minHeight: 0, flex: 1 }}>
    <div class="row between">
      <div class="panel-title"><${Icon} name="robot" size=${15} /> ${title}</div>
      <div class="row gap-2">
        <button class="iconbtn" onClick=${onToggle} title="Play / pause">
          <${Icon} name=${run.running ? 'pause' : run.done ? 'restart' : 'play'} size=${15} />
        </button>
        <button class="iconbtn" onClick=${run.controls.restart} title="Restart"><${Icon} name="restart" size=${14} /></button>
        <div class="segmented">
          ${SPEEDS.map((s) => html`<button key=${s.v} class=${speed === s.v ? 'on' : ''} onClick=${() => setSpeed(s.v)}>${s.label}</button>`)}
        </div>
      </div>
    </div>
    <${RunLog} entries=${run.entries} onResolveApproval=${run.controls.resolveApproval} className=${logClassName} style=${logStyle} />
    ${run.done && html`<div class="chip chip--ok anim-fade-in" style=${{ alignSelf: 'flex-start' }}><${Icon} name="checkCircle" size=${13} /> Run complete</div>`}
  </div>`;
}
