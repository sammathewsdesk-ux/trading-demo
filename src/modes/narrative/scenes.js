// Scene script for the Cinematic Narrative — a "day-in-the-life" of one trade,
// grounded in the lifecycle phases. Adapts wording to the active scenario.
export function getScenes(scn) {
  const d = scn.deal;
  const gas = scn.id === 'gas';
  const ccy = gas ? '€' : '$';

  return [
    {
      id: 'cover',
      kicker: 'A day on the desk',
      phaseId: null,
      node: 'The whole value chain',
      title: gas ? 'One LNG cargo, one AI‑augmented desk' : 'One crude cargo, one AI‑augmented desk',
      body: `Follow ${d.ref} — ${d.title} — as the desk takes it from a market signal to a settled trade. Every scene maps to the trading value chain; the agents do the heavy lifting, the humans stay in control.`,
      agent: null,
      steps: [],
    },
    {
      id: 'sense',
      kicker: 'Scene 01 · Pre‑Trade Intelligence',
      phaseId: 'pre-trade-intel',
      node: 'Market Analysis → Insights',
      title: 'The market speaks first',
      body: gas
        ? 'Overnight the Market Intelligence Agent reads prices, flows and weather. A colder NW‑Europe revision lifts TTF while Asia holds — delivering the prompt cargo into Gate beats diverting East.'
        : 'Overnight the Market Intelligence Agent reads prices, flows, satellite imagery and news. It spots tightening North Sea supply and a firm refiner bid — a prompt Forties cargo looks economic.',
      agent: 'market-intel',
      steps: [
        { type: 'reason', agent: 'market-intel', text: gas
          ? 'Cold weather revision + firm Atlantic demand. The arb favours a DES delivery into Gate over an Eastern diversion.'
          : 'North Sea maintenance is tightening prompt barrels and the refiner bid is firm. A prompt Forties cargo into Rotterdam clears against the ARA margin.' },
        { type: 'tool', agent: 'market-intel', tool: 'summarise_news', args: { topic: scn.commodity }, result: '4 sources · net bullish prompt', ms: 800 },
        { type: 'tool', agent: 'market-intel', tool: gas ? 'forecast_curve' : 'read_satellite_feed', args: gas ? { hub: 'TTF' } : { region: 'North Sea' }, result: gas ? 'TTF +1.10 · cold skew' : 'Hound Point storage draw −0.4 Mbbl', ms: 860 },
        { type: 'output', agent: 'market-intel', text: 'Desk briefed with a sourced, quantified view — and a concrete opportunity to act on.' },
      ],
    },
    {
      id: 'shape',
      kicker: 'Scene 02 · Trading & Contract',
      phaseId: 'trading-contract',
      node: 'Front‑Office → Physical Trading',
      title: 'Shaping the deal',
      body: `The Origination Agent turns the view into a structured trade — ${d.volume} at ${d.priceBasis} — values the optionality and checks it against the desk mandate before anyone commits capital.`,
      agent: 'origination',
      steps: [
        { type: 'reason', agent: 'origination', text: `Structuring ${d.volume} at ${d.priceBasis}, hedged on ${gas ? 'TTF' : 'ICE Brent'}. Testing the P&L against a ±price shock and valuing the timing option.` },
        { type: 'tool', agent: 'origination', tool: 'run_scenario', args: { shock: gas ? '±€2 TTF' : '±$2 Brent' }, result: `Base P&L +${ccy}${gas ? '0.61' : '0.41'}m`, ms: 900 },
        { type: 'tool', agent: 'origination', tool: 'check_mandate', args: { book: gas ? 'NWE Gas' : 'NWE Crude' }, result: 'Within VaR + tenor mandate ✓', ms: 680 },
        { type: 'output', agent: 'origination', text: 'A shaped, valued, mandate‑clear deal — ready to execute.' },
      ],
    },
    {
      id: 'execute',
      kicker: 'Scene 03 · Execution',
      phaseId: 'trading-contract',
      node: 'Front‑Office → Financial Trading',
      title: 'Human in the loop',
      body: 'The Execution Agent has everything ready — but capital only moves on a human decision. One click approves the trade and its hedge; the agent captures, hedges and books it clean.',
      agent: 'execution',
      steps: [
        { type: 'approval', agent: 'execution', title: gas ? 'Approve LNG sale + TTF hedge' : 'Approve cargo + Brent hedge', detail: `${d.side} · notional ${d.notional}. ${d.hedge}.`, options: [{ id: 'approve', label: 'Approve & execute', kind: 'primary' }, { id: 'hold', label: 'Hold' }] },
        { type: 'tool', agent: 'execution', tool: 'capture_trade', args: { ref: d.ref }, result: 'Booked to the book', ms: 760 },
        { type: 'tool', agent: 'execution', tool: 'route_hedge', args: { hedge: d.hedge }, result: 'Hedge filled', ms: 820 },
        { type: 'output', agent: 'execution', text: 'Trade and hedge live — captured, netted and booked with zero re‑keying.' },
      ],
    },
    {
      id: 'move',
      kicker: 'Scene 04 · Scheduling & Logistics',
      phaseId: 'scheduling-logistics',
      node: 'Front‑Office → Physical Operations',
      title: 'Moving the molecules',
      body: `The Scheduling Agent nominates ${d.vessel}, locks the ${gas ? 'regas slot' : 'load window'} and optimises laytime — quietly removing avoidable demurrage and imbalance cost.`,
      agent: 'scheduling',
      steps: [
        { type: 'reason', agent: 'scheduling', text: `Nominating ${d.vessel}, ${gas ? 'discharge ' + d.discharge : 'load ' + d.load + ' → ' + d.discharge}, laycan ${d.laycan}. Optimising the window against cost.` },
        { type: 'tool', agent: 'scheduling', tool: 'create_nomination', args: { vessel: d.vessel }, result: gas ? 'Regas slot 19 Jul confirmed' : 'Nomination sent', ms: 820 },
        { type: 'tool', agent: 'scheduling', tool: 'optimise_laytime', args: { laycan: d.laycan }, result: 'Demurrage risk low', ms: 760 },
        { type: 'output', agent: 'scheduling', text: `Cargo scheduled and cost‑optimised — ${ccy}118k of avoidable cost removed.` },
      ],
    },
    {
      id: 'guard',
      kicker: 'Scene 05 · Risk & Compliance',
      phaseId: 'risk-mgmt',
      node: 'Risk & Compliance → Risk Management',
      title: 'Guardrails that never sleep',
      body: 'While the trade lives, the Risk and Compliance Agents watch continuously — VaR, limits, live counterparty credit and every trade and comm screened against mandate and regulation.',
      agent: 'risk-credit',
      steps: [
        { type: 'tool', agent: 'risk-credit', tool: 'compute_var', args: { book: gas ? 'NWE Gas' : 'NWE Crude' }, result: `VaR ${scn.kpis[1].value} · within limit`, ms: 820 },
        { type: 'tool', agent: 'risk-credit', tool: 'score_credit', args: { cp: d.buyer }, result: `${scn.counterparties[0].rating} · headroom ${scn.kpis[2].value}`, ms: 720 },
        { type: 'handoff', from: 'risk-credit', to: 'compliance', text: 'All green — screening trades & comms.' },
        { type: 'tool', agent: 'compliance', tool: 'screen_trade', args: { ref: d.ref }, result: '0 flags · in mandate', ms: 760 },
        { type: 'output', agent: 'compliance', text: 'Book inside every limit, comms clean, regulator‑ready — with the narrative written for you.' },
      ],
    },
    {
      id: 'settle',
      kicker: 'Scene 06 · Post‑Trade',
      phaseId: 'post-trade',
      node: 'Risk & Compliance → Settlement & Accounting',
      title: 'Straight‑through to settled',
      body: 'The Settlement Agent verifies the invoice against contract and actuals, reconciles the statements and posts the ledger — the trade closes with a full audit trail and no manual breaks.',
      agent: 'settlement',
      steps: [
        { type: 'tool', agent: 'settlement', tool: 'verify_invoice', args: { ref: d.ref }, result: 'Matches contract + actuals', ms: 840 },
        { type: 'tool', agent: 'settlement', tool: 'reconcile_statement', args: { venue: 'broker + bank' }, result: '0 breaks', ms: 760 },
        { type: 'output', agent: 'settlement', text: `${d.ref} complete — delivered, settled and reconciled, net desk P&L +${ccy}${gas ? '0.61' : '0.39'}m, straight‑through end to end.` },
      ],
    },
  ];
}
