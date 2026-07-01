// ============================================================================
// COCKPIT SCRIPT — the continuous multi-agent "trading floor" run shown in the
// Live Agentic Cockpit. Loops (the component restarts it on completion) to give
// an always-on feel, with one human-in-the-loop approval per cycle.
// ============================================================================

export function getCockpitScript(scn) {
  const sym = scn.markets[0].sym;
  const ref = scn.deal.ref;
  const buyer = scn.deal.buyer;
  const hedge = scn.deal.hedge;
  const ccy = scn.id === 'gas' ? '€' : '$';

  return [
    { type: 'status', text: `Desk online · ${scn.commodity} · monitoring ${scn.markets.length} instruments` },
    { type: 'reason', agent: 'market-intel', text: `${sym} moved on the open. Re‑reading fundamentals, order flow and news to refresh the desk view and the forward curve.` },
    { type: 'tool', agent: 'market-intel', tool: 'fetch_market_data', args: { scope: 'desk' }, result: `${sym} refreshed · curve re‑marked`, ms: 900 },
    { type: 'tool', agent: 'market-intel', tool: 'summarise_news', args: { topic: scn.commodity }, result: '4 sources · net bullish prompt', ms: 780 },
    { type: 'output', agent: 'market-intel', text: 'Morning view updated and briefed to the desk: prompt supply tighter, curve backwardated at the front.' },

    { type: 'reason', agent: 'risk-credit', text: `The move nudged VaR higher. Recomputing exposure across the book to check we are still comfortably inside limits after ${ref}.` },
    { type: 'tool', agent: 'risk-credit', tool: 'compute_var', args: { book: 'all' }, result: `VaR ${scn.kpis[1].value} · within limit`, ms: 860 },
    { type: 'tool', agent: 'risk-credit', tool: 'check_limits', args: { scope: 'desk' }, result: 'All limits green · nearest 71%', ms: 700 },

    { type: 'reason', agent: 'origination', text: `A short‑term ${hedge.toLowerCase()} top‑up would de‑risk the flat‑price exposure that opened up on the move. Sizing it against the mandate.` },
    { type: 'tool', agent: 'origination', tool: 'run_scenario', args: { adjust: 'hedge +10%' }, result: `Cuts VaR ~9% · cost ${ccy}18k`, ms: 900 },
    { type: 'approval', agent: 'execution', title: 'Approve hedge top‑up', detail: `Add a 10% ${hedge} top‑up to de‑risk the flat‑price exposure. Estimated VaR reduction ~9%, cost ${ccy}18k.`, options: [{ id: 'approve', label: 'Approve', kind: 'primary' }, { id: 'skip', label: 'Skip this cycle' }] },
    { type: 'tool', agent: 'execution', tool: 'route_hedge', args: { size: '+10%' }, result: 'Top‑up filled · exposure netted', ms: 820 },

    { type: 'reason', agent: 'scheduling', text: `Checking the ${ref} logistics leg — vessel ETA, terminal window and any demurrage risk building on the schedule.` },
    { type: 'tool', agent: 'scheduling', tool: 'track_vessel', args: { ref }, result: 'On track · window comfortable', ms: 760 },
    { type: 'tool', agent: 'scheduling', tool: 'optimise_laytime', args: { ref }, result: 'No demurrage exposure', ms: 700 },

    { type: 'reason', agent: 'compliance', text: `Screening the last hour of trades and comms against mandate, sanctions and market‑abuse models for ${buyer} and the desk.` },
    { type: 'tool', agent: 'compliance', tool: 'screen_trade', args: { window: '1h' }, result: '0 flags · all in mandate', ms: 820 },
    { type: 'tool', agent: 'compliance', tool: 'surveil_comms', args: { desk: 'all' }, result: 'Comms clean', ms: 680 },

    { type: 'reason', agent: 'settlement', text: `Any settlements due today? Verifying invoices against contracts and actuals, and reconciling statements straight‑through.` },
    { type: 'tool', agent: 'settlement', tool: 'verify_invoice', args: { due: 'today' }, result: '2 invoices verified · 0 exceptions', ms: 820 },
    { type: 'tool', agent: 'settlement', tool: 'reconcile_statement', args: { venue: 'broker + bank' }, result: 'Reconciled · 0 breaks', ms: 760 },
    { type: 'output', agent: 'settlement', text: 'Cash and positions reconciled, exceptions cleared. Desk is flat to plan and fully in control.' },
    { type: 'wait', ms: 1400 },
  ];
}
