# Agentic Trading Value Chain — Interactive Demo

A slick, customer‑facing demo of a **modern AI‑ and Agentic‑AI‑enabled energy & commodities
trading value chain** — built as a **single‑page React app** that hosts on **GitHub Pages**
with **no build step**.

Everything is grounded in the real trading value chain (domains → areas → activities → lifecycle
phases → AI use cases → the 10 AI enablers). The "agents" are fully **simulated on the client** —
convincing streaming reasoning, tool calls and human‑in‑the‑loop approvals — so there is **no
backend, no API keys, no internet connection required and nothing to fail on stage**.

---

## Three experiences, one app (switch from the top bar)

| Mode | What it shows |
|------|----------------|
| **Explore** — Value‑Chain Explorer | The full navigable value chain. Click any activity to see the AI use cases + enablers that apply and **watch an agent perform it**. Pick a **hero journey** to light up an end‑to‑end path across the chain. |
| **Story** — Cinematic Narrative | A guided, scene‑by‑scene "day‑in‑the‑life" of one trade, each scene grounded in a lifecycle phase, with a live agent run and a human approval moment. |
| **Cockpit** — Live Agentic Cockpit | A trading‑desk view: live market tiles, a position blotter, the **agent swarm**, a streaming activity feed and **approval gates** — the agents monitor, decide and act in (simulated) real time. |

Two grounded scenarios (switch in the top bar): a **crude / oil‑products cargo** and a
**gas / LNG / power** position.

> **Note on data:** every number, counterparty, vessel and price is **illustrative synthetic
> data** for demonstration — not real market data.

---

## Host it on GitHub Pages (2 minutes, no build)

1. Create a new GitHub repository (e.g. `agentic-trading-demo`).
2. Upload the **contents of this folder** to the repo (drag‑and‑drop in the GitHub UI, or
   `git push` — see below). `index.html` must sit at the repo root.
3. In the repo: **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Branch: **`main`**, folder: **`/ (root)`** → **Save**.
6. Wait ~1 minute, then open **`https://<your-username>.github.io/<repo-name>/`**.

That's it — no Actions, no `npm install`, no build.

### Pushing with git (optional)
This folder is already a git repo with an initial commit. Just add your remote and push:
```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

---

## Preview locally before you present

From this folder, run any static server and open the printed URL:
```bash
python3 -m http.server 8080
# then open http://localhost:8080
```
(or `npx serve` if you prefer). No internet connection is required — React is bundled into the app.

---

## Fully self‑contained — works on any network

There are **no external dependencies at runtime**. React 19 and React‑DOM are **bundled locally into
the `libs/` folder** and served from the same site as everything else, so the demo works on a
normal network, a locked‑down corporate network, or even fully offline. There is **no CDN that a
firewall could block** and no pre‑demo network check to worry about — if the page loads at all, the
whole demo works.

---

## Presenter cheat‑sheet

- **Top bar:** switch modes (Explore / Story / Cockpit) and switch scenario (Crude ↔ Gas/LNG/Power) at any time.
- **Explore:** click an activity → right panel shows AI use cases + a live agent run; click a **hero journey** chip to run the full end‑to‑end flow.
- **Story:** use **Next / Prev** or the dots; **Auto‑play** advances scenes automatically; **Replay** restarts.
- **Cockpit:** the cycle loops on its own; when an **"awaiting you"** approval appears, click **Approve** to show human‑in‑the‑loop. Markets tick live.
- Every run panel has **play / pause / restart** and a **speed** control (0.5×–2.5×) — handy for pacing a talk.

---

## How it's structured (for whoever maintains it)

```
index.html                 import map (→ ./libs) + boot splash
libs/                      React 19 + React-DOM bundled locally (no CDN, no network)
src/
  html.js                  self-written JSX-in-template-literals engine (bound to React.createElement)
  app.js  main.js  store.js  shell, entry, shared context
  styles/                  hand-written CSS design system (tokens/global/components/animations)
  data/                    ← the grounded source of truth
    valueChain.js          Image 1: domains → areas → activities (+ AI mappings)
    lifecycle.js           Image 2: 5 lifecycle phases + GenAI use cases
    aiUseCases.js          Image 3: 38 AI use cases + 10 enablers
    agents.js              7 agent personas mapped to the chain
    scenarios/             crude cargo + gas/LNG/power (synthetic data)
  sim/                     simulated agent engine + scripted runs (journeys, cockpit, micro)
  components/              icons, charts, RunLog, RunPanel, bits
  modes/                   explorer/ · narrative/ · cockpit/ · hero
```

**To customise:** edit the data files to change the chain, use cases, agents or scenario numbers;
edit `src/styles/tokens.css` for colours/branding; scripted agent runs live in `src/sim/runs/`.

---

*Built as a demonstration of AI & Agentic AI applied to the energy & commodities trading value chain.*
