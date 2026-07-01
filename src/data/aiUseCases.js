// ============================================================================
// AI USE CASES  (Reference image 3 — Baringa: "10 key AI capabilities…")
// 6 columns of use cases + the 10 underlying AI enablers.  vendor:true == a
// vendor solution is available today (the pink dot in the source).
// ============================================================================

export const ENABLERS = [
  { n: 1,  name: 'AI‑Powered Contract & Document Intelligence',    short: 'Contract & Doc Intelligence' },
  { n: 2,  name: 'AI‑Enhanced Process Automation',                 short: 'Process Automation' },
  { n: 3,  name: 'Predictive Analytics & Forecasting',             short: 'Predictive Analytics' },
  { n: 4,  name: 'Knowledge Graph & Connected Intelligence',       short: 'Knowledge Graph' },
  { n: 5,  name: 'Intelligent Data Interaction',                   short: 'Data Interaction' },
  { n: 6,  name: 'Contextual Market & Risk Sensing',               short: 'Market & Risk Sensing' },
  { n: 7,  name: 'Advanced Optimisation & Decision Intelligence',  short: 'Optimisation & Decisions' },
  { n: 8,  name: 'AI‑Driven Visual & Geospatial Intelligence',     short: 'Visual & Geospatial' },
  { n: 9,  name: 'Augmented Decision Support & Personalised Coaching', short: 'Augmented Coaching' },
  { n: 10, name: 'Specialised Autonomous Agents',                  short: 'Autonomous Agents' },
];

export const enablerByN = (n) => ENABLERS.find((e) => e.n === n) || null;

// column key -> value definitions
export const AI_COLUMNS = [
  {
    id: 'pre-trade-analytics', name: 'Pre‑Trade Analytics', accent: 'var(--dom-market)',
    cases: [
      { name: 'Market Briefings & Q&A', enablers: [5, 6], value: 'Conversational, sourced morning briefings across fundamentals, prices and news.' },
      { name: 'Trading Activities Summary & Q&A', enablers: [5, 9], value: 'Ask questions of your own desk activity and positions in plain language.' },
      { name: 'Contract Negotiations Sidekick', enablers: [1, 9], value: 'Draft, red‑line and stress terms in real time during negotiation.' },
      { name: 'Data‑Driven Trader Coaching', enablers: [9, 3], value: 'Personalised feedback on decisions, biases and missed edge.' },
      { name: 'Streamlined Desk Shift Reporting', enablers: [5, 2], value: 'Auto‑generated shift hand‑over notes from the day’s activity.' },
      { name: 'Scenario Generation (Trader What‑If)', enablers: [3, 7], value: 'Spin up what‑if price/positions paths and test strategy responses.' },
      { name: 'AI Asset Optimisation', enablers: [7, 3], vendor: true, value: 'Optimise dispatch, storage and asset use against the forward curve.' },
      { name: 'Predictive Analytics and Forecasting', enablers: [3], vendor: true, value: 'Forecast supply, demand, price and volatility across the curve.' },
      { name: 'Satellite Imagery Analysis', enablers: [8, 3], vendor: true, value: 'Read storage, vessels and plant activity straight from imagery.' },
    ],
  },
  {
    id: 'deal-execution', name: 'Deal Execution & Contract Mgmt', accent: 'var(--dom-front)',
    cases: [
      { name: 'Intelligent Deal Capture', enablers: [1, 2], value: 'Capture trades from chat/voice/email into the system, structured & validated.' },
      { name: 'Intelligent Secondary Fee Estimates', enablers: [3, 7], vendor: true, value: 'Estimate demurrage, storage and secondary costs at deal time.' },
      { name: 'Data Quality Sniffer', enablers: [2, 4], vendor: true, value: 'Catch bad reference/price data before it poisons downstream processes.' },
      { name: 'Accelerated Pre‑Trade Approvals', enablers: [2, 10], vendor: true, value: 'Route and clear pre‑trade checks and approvals autonomously.' },
      { name: 'AI CRM: Conversational Intelligence', enablers: [5, 4], value: 'Counterparty intelligence and relationship context on demand.' },
      { name: 'Assisted FX/IR/Freight Inter‑Book Exposure Sweeping', enablers: [7, 2], value: 'Surface and net residual FX/rates/freight exposure across books.' },
      { name: 'Dynamic Contract Optionality Valuation', enablers: [7, 3], value: 'Value embedded optionality (quality, timing, location) continuously.' },
    ],
  },
  {
    id: 'operations', name: 'Operations', accent: 'var(--dom-front-2)',
    cases: [
      { name: 'Contract Comparison & Analysis', enablers: [1, 4], vendor: true, value: 'Compare contract versions and flag deviations from standard terms.' },
      { name: 'Assisted Secondary Fee Management', enablers: [2], vendor: true, value: 'Track and manage demurrage/secondary fees through the lifecycle.' },
      { name: 'Automated Nominations and Scheduling', enablers: [2, 10], vendor: true, value: 'Generate nominations and schedules and reconcile confirmations.' },
      { name: 'Proactive Obligation Management (Contracts)', enablers: [1, 10], vendor: true, value: 'Never miss a contractual obligation, deadline or option window.' },
      { name: 'Intelligent Document Tagging & Object Mapping', enablers: [1, 8], vendor: true, value: 'Extract and map fields from BLs, inspections and shipping docs.' },
      { name: 'Real‑time Demurrage & Dispatch Cost Optimisation', enablers: [7, 2], value: 'Optimise laytime, demurrage and dispatch as events unfold.' },
      { name: 'Automated Claims Processing & Management', enablers: [2, 1], value: 'Assemble, validate and progress claims end‑to‑end.' },
    ],
  },
  {
    id: 'risk', name: 'Risk', accent: 'var(--dom-risk)',
    cases: [
      { name: 'Real‑Time Credit Scoring', enablers: [3, 6], vendor: true, value: 'Continuously re‑score counterparty credit from live signals.' },
      { name: 'Accelerated Model Validation & Docs', enablers: [1, 2], value: 'Speed up model validation and documentation cycles.' },
      { name: 'Real‑Time Risk Oversight', enablers: [6, 3], value: 'Always‑on monitoring of limits, VaR and stress across the book.' },
      { name: 'AI Generated Risk Commentary', enablers: [5, 9], value: 'Narrate the day’s risk moves and drivers automatically.' },
      { name: 'Predictive Multi‑Asset Risk Assessment', enablers: [3, 7], value: 'Forward‑looking, cross‑asset risk and correlation assessment.' },
      { name: 'Enhanced Enterprise Risk Tracking', enablers: [4, 6], value: 'Connect operational, market and credit risk into one picture.' },
    ],
  },
  {
    id: 'compliance', name: 'Compliance', accent: 'var(--dom-risk-2)',
    cases: [
      { name: 'Assisted Carbon Reporting', enablers: [1, 3], vendor: true, value: 'Compile and check carbon and ESG disclosures.' },
      { name: 'Real Time Trade Compliance Monitoring', enablers: [6, 2], value: 'Monitor trades against mandates and regulation as they book.' },
      { name: 'Communication Surveillance', enablers: [1, 6], value: 'Screen comms for conduct and market‑abuse signals.' },
    ],
  },
  {
    id: 'settlements-finance', name: 'Settlements & Finance', accent: 'var(--dom-market-2)',
    cases: [
      { name: 'Enhanced Invoice Settlement Verification', enablers: [1, 2], value: 'Verify invoices against contracts, actuals and prices.' },
      { name: 'Streamlined Broker Statement Reconciliation', enablers: [2, 1], vendor: true, value: 'Auto‑reconcile broker statements to internal records.' },
      { name: 'Efficient Bank Statement Reconciliation', enablers: [2], value: 'Match cash and bank statements automatically.' },
      { name: 'Real Time Working Capital Forecasting', enablers: [3], vendor: true, value: 'Forecast margin, collateral and cash needs in real time.' },
      { name: 'Automated P&L Risk & Finance Variance Analysis', enablers: [2, 3], value: 'Explain P&L/finance variances between systems automatically.' },
      { name: 'Advanced Fraud Detection in Trade Finance Documents', enablers: [1, 6], value: 'Detect anomalies and fraud in trade‑finance documentation.' },
    ],
  },
];

export const ALL_AI_CASES = AI_COLUMNS.flatMap((c) =>
  c.cases.map((k) => ({ ...k, columnId: c.id, columnName: c.name, accent: c.accent }))
);

export const AI_STATS = {
  useCases: ALL_AI_CASES.length,
  enablers: ENABLERS.length,
  vendorReady: ALL_AI_CASES.filter((c) => c.vendor).length,
};
