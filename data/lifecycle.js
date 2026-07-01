// ============================================================================
// TRADE LIFECYCLE  (Reference image 2 — "Application of GenAI in Energy Markets")
// 5 phases, each with key activities + GenAI use cases, cross-linked to the
// value-chain domains/areas (grounding) and to the agents that work the phase.
// ============================================================================

export const PHASES = [
  {
    id: 'pre-trade-intel',
    n: 1,
    name: 'Pre‑Trade Intelligence & Decisioning',
    accent: 'var(--dom-market)',
    maps: { domains: ['market-analysis'], areas: ['trading-strategy', 'pre-trade', 'insights'] },
    agents: ['market-intel', 'origination'],
    keyActivities: [
      'Market Modelling & Analysis',
      'Portfolio Analysis & Strategy',
      'Arbs & Trading Decisions',
      'Market Data & Internal Data Analysis',
      'Price Forecasting',
      'Contract Structuring & Origination',
    ],
    genAi: [
      'Generate synthetic data to simulate portfolio strategy development & testing',
      'Synthetic data to impute data and forecast',
      'Text generation, comparison & synthesis of news, social media and contracts',
    ],
  },
  {
    id: 'trading-contract',
    n: 2,
    name: 'Trading & Contract Management',
    accent: 'var(--dom-front)',
    maps: { domains: ['front-office'], areas: ['physical-trading', 'financial-trading'] },
    agents: ['execution', 'origination'],
    keyActivities: [
      'Counterparty Selection & Trade Execution',
      'Contracts & Confirmations',
      'Trading P&L Management',
      'Long / Short Position Management',
    ],
    genAi: [
      'Anomaly detection of unusual trading volumes & spreads to detect counterparty risk',
      'Text generation, comparison & synthesis of trade confirmations',
      'Simulate future prices and derive probabilities for arbitrage & trade decisions',
    ],
  },
  {
    id: 'scheduling-logistics',
    n: 3,
    name: 'Scheduling & Logistics Optimisation',
    accent: 'var(--dom-front-2)',
    maps: { domains: ['front-office'], areas: ['physical-ops'] },
    agents: ['scheduling'],
    keyActivities: [
      'Nomination & Scheduling',
      'Inland / Freight Operations Management',
      'Secondary Cost / Demurrage Management',
      'Inventory Management',
      'Supply Chain Network Optimisation',
    ],
    genAi: [
      'Use synthetic data to simulate historical & future inventory levels (supply–demand)',
      'Forecast supply–demand for end‑to‑end value‑chain optimisation',
    ],
  },
  {
    id: 'risk-mgmt',
    n: 4,
    name: 'Risk Management',
    accent: 'var(--dom-risk)',
    maps: { domains: ['risk-compliance'], areas: ['risk-mgmt'] },
    agents: ['risk-credit', 'compliance'],
    keyActivities: [
      'Market Risk Monitoring & Control',
      'Credit Risk Monitoring & Reporting',
      'Regulatory Risk Monitoring & Reporting',
    ],
    genAi: [
      'Use synthetic data to simulate & predict risk levels and risk indices',
      'Summarise & generate regulatory reporting',
    ],
  },
  {
    id: 'post-trade',
    n: 5,
    name: 'Post‑Trade Ops, Accounting & Reporting',
    accent: 'var(--dom-market-2)',
    maps: { domains: ['risk-compliance', 'front-office'], areas: ['settlement-compliance', 'accounting', 'financial-ops'] },
    agents: ['settlement', 'compliance'],
    keyActivities: [
      'Invoicing',
      'Settlement',
      'Accruals / Postings',
      'PnL Reconciliation',
      'Other post‑trade processing & control',
    ],
    genAi: [
      'Automate trade settlement',
      'Use anomaly detection to detect anomalous accounting entries',
      'Generate, compare & summarise invoices and link to financial data',
    ],
  },
];

export const phaseById = (id) => PHASES.find((p) => p.id === id) || null;
