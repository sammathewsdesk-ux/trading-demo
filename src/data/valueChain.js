// ============================================================================
// VALUE CHAIN  (Reference image 1 — Domain -> Area -> Activity, verbatim)
// Enriched with illustrative AI/agentic use cases + enabler ids (see aiUseCases.js).
// This is the single source of truth every mode reads from, so nothing floats
// free of the chain. `hot: true` = an activity with a marquee AI use case.
// ============================================================================

/** @typedef {{ label:string, enablers:number[] }} AiUse */

export const DOMAINS = [
  {
    id: 'market-analysis',
    name: 'Market Analysis',
    short: 'Sense the market',
    accent: 'var(--dom-market)',
    accent2: 'var(--dom-market-2)',
    blurb: 'Turn raw signals — prices, flows, fundamentals, satellite & news — into a trading edge.',
    areas: [
      {
        id: 'trading-strategy',
        name: 'Trading Strategy',
        activities: [
          { id: 'define-priorities', name: 'Define Strategic Priorities', desc: 'Set the book’s mandate, risk appetite and target markets for the period.',
            ai: [{ label: 'Scenario Generation (Trader What‑If)', enablers: [3, 7] }] },
          { id: 'gather-performance', name: 'Gather Trading Performance', desc: 'Consolidate realised P&L, hit‑rates and desk KPIs to learn what is working.',
            ai: [{ label: 'Trading Activities Summary & Q&A', enablers: [5, 9] }] },
          { id: 'develop-strategies', name: 'Develop Trading Strategies', desc: 'Design and back‑test strategies across curves, spreads and locations.', hot: true,
            ai: [{ label: 'AI Asset Optimisation', enablers: [7, 3] }, { label: 'Predictive Analytics & Forecasting', enablers: [3] }] },
          { id: 'book-structure', name: 'Book Structure', desc: 'Define the book hierarchy, strategies and mapping that P&L and risk roll up to.',
            ai: [{ label: 'Data‑Driven Trader Coaching', enablers: [9] }] },
        ],
      },
      {
        id: 'pre-trade',
        name: 'Pre‑Trade',
        activities: [
          { id: 'policies', name: 'Maintain Policies and Procedures', desc: 'Keep trading mandates, limits and control procedures current and enforceable.' },
          { id: 'governance-pt', name: 'Manage Governance', desc: 'Approvals, delegations and sign‑off workflows before a trade can be booked.' },
          { id: 'external-data', name: 'Manage External Market Data / Intelligence', desc: 'Ingest exchange, broker, news, weather and satellite feeds into one view.', hot: true,
            ai: [{ label: 'Market Briefings & Q&A', enablers: [5, 6] }, { label: 'Satellite Imagery Analysis', enablers: [8, 3] }] },
          { id: 'internal-price', name: 'Manage Internal Price Data', desc: 'Curate forward curves, marks and proprietary price references.',
            ai: [{ label: 'Data Quality Sniffer', enablers: [2, 4] }] },
          { id: 'trade-data', name: 'Manage Trade Data', desc: 'Maintain reference and master data that every downstream process depends on.',
            ai: [{ label: 'Intelligent Document Tagging & Object Mapping', enablers: [1, 4] }] },
          { id: 'pretrade-setup', name: 'Manage Pre‑Trade Setup', desc: 'Onboard counterparties, instruments and locations ready to trade.',
            ai: [{ label: 'Accelerated Pre‑Trade Approvals', enablers: [2, 10] }] },
        ],
      },
      {
        id: 'insights',
        name: 'Insights',
        activities: [
          { id: 'freight', name: 'Freight & Logistics', desc: 'Vessel positions, routes, port congestion and freight economics.', hot: true,
            ai: [{ label: 'Satellite Imagery Analysis', enablers: [8] }, { label: 'Predictive Analytics & Forecasting', enablers: [3] }] },
          { id: 'supply', name: 'Supply', desc: 'Production, refinery runs, outages and available barrels/MW.',
            ai: [{ label: 'Predictive Analytics & Forecasting', enablers: [3, 6] }] },
          { id: 'demand', name: 'Demand', desc: 'Consumption, load, weather‑driven demand and seasonality.',
            ai: [{ label: 'Predictive Analytics & Forecasting', enablers: [3, 6] }] },
          { id: 'trade-flows', name: 'Trade Flows', desc: 'Import/export arbitrage, cross‑border and inter‑hub movements.',
            ai: [{ label: 'AI Asset Optimisation', enablers: [7] }] },
          { id: 'assets-locations', name: 'Assets & Locations', desc: 'Storage, terminals, pipelines and grid nodes that shape optionality.',
            ai: [{ label: 'AI‑Driven Visual & Geospatial Intelligence', enablers: [8] }] },
          { id: 'order-flow', name: 'Order Flow', desc: 'Live bids/offers and executed volumes revealing market direction.',
            ai: [{ label: 'Contextual Market & Risk Sensing', enablers: [6] }] },
          { id: 'price-physical', name: 'Price — Physical', desc: 'Physical differentials, benchmarks and location premia.',
            ai: [{ label: 'Market Briefings & Q&A', enablers: [5, 6] }] },
          { id: 'price-exchange', name: 'Price — Exchange', desc: 'Screen prices, curves and volatility from exchanges.',
            ai: [{ label: 'Predictive Analytics & Forecasting', enablers: [3] }] },
          { id: 'economics', name: 'Economics', desc: 'Macro, FX, rates and cross‑commodity drivers.',
            ai: [{ label: 'Market Briefings & Q&A', enablers: [5, 6] }] },
          { id: 'business-insights', name: 'Business Insights', desc: 'Curated desk‑ready intelligence and morning briefings.', hot: true,
            ai: [{ label: 'Market Briefings & Q&A', enablers: [5, 9] }, { label: 'Trading Activities Summary & Q&A', enablers: [5] }] },
        ],
      },
    ],
  },

  {
    id: 'front-office',
    name: 'Front‑Office',
    short: 'Trade & operate',
    accent: 'var(--dom-front)',
    accent2: 'var(--dom-front-2)',
    blurb: 'Execute physical and financial trades, then move the molecules and manage the paper.',
    areas: [
      {
        id: 'physical-trading',
        name: 'Physical Trading',
        activities: [
          { id: 'quotes', name: 'Quotes', desc: 'Price and respond to physical enquiries with location and quality adjustments.',
            ai: [{ label: 'Intelligent Secondary Fee Estimates', enablers: [3, 7] }] },
          { id: 'contracts', name: 'Contracts', desc: 'Negotiate and capture physical contract terms — quality, delivery, pricing.', hot: true,
            ai: [{ label: 'Intelligent Deal Capture', enablers: [1, 2] }, { label: 'Contract Negotiations Sidekick', enablers: [1, 9] }, { label: 'Dynamic Contract Optionality Valuation', enablers: [7, 3] }] },
          { id: 'hedging-phys', name: 'Hedging', desc: 'Lay off physical price risk against exchange/OTC instruments.',
            ai: [{ label: 'Assisted FX/IR/Freight Inter‑Book Exposure Sweeping', enablers: [7, 2] }] },
        ],
      },
      {
        id: 'financial-trading',
        name: 'Financial Trading',
        activities: [
          { id: 'otc', name: 'OTC Trades', desc: 'Bilateral swaps, forwards and options with counterparties.', hot: true,
            ai: [{ label: 'Intelligent Deal Capture', enablers: [1, 2] }, { label: 'Simulate future prices for arbitrage', enablers: [3, 7] }] },
          { id: 'exchange', name: 'Exchange Trades', desc: 'Cleared futures and options executed on exchange.',
            ai: [{ label: 'Contextual Market & Risk Sensing', enablers: [6] }] },
          { id: 'derivatives', name: 'Complex Derivatives', desc: 'Structured and multi‑leg products, optionality and exotics.',
            ai: [{ label: 'Dynamic Contract Optionality Valuation', enablers: [7, 3] }] },
        ],
      },
      {
        id: 'physical-ops',
        name: 'Physical Operations',
        activities: [
          { id: 'logistics-scheduling', name: 'Logistics & Scheduling', desc: 'Nominate, schedule and move cargoes, vessels and pipeline parcels.', hot: true,
            ai: [{ label: 'Automated Nominations & Scheduling', enablers: [2, 10] }, { label: 'Real‑time Demurrage & Dispatch Cost Optimisation', enablers: [7, 2] }] },
          { id: 'margining-phys', name: 'Trade Margining and Collateral', desc: 'Manage margin calls and collateral on physical positions.',
            ai: [{ label: 'Real Time Working Capital Forecasting', enablers: [3] }] },
          { id: 'procure-to-pay', name: 'Procure to Pay', desc: 'Third‑party services — storage, inspection, freight — procured and paid.',
            ai: [{ label: 'Automated Claims Processing & Management', enablers: [2, 1] }] },
          { id: 'order-to-cash', name: 'Order to Cash', desc: 'From delivery to invoicing and cash collection.',
            ai: [{ label: 'Enhanced Invoice Settlement Verification', enablers: [1, 2] }] },
          { id: 'services-mgmt', name: 'Services Management', desc: 'Coordinate inspectors, surveyors, agents and terminals.',
            ai: [{ label: 'Assisted Secondary Fee Management', enablers: [2] }] },
          { id: 'washout', name: 'Manage Delivery / Washout / Special Settlement', desc: 'Book‑outs, washouts and non‑standard settlement of physical obligations.',
            ai: [{ label: 'Proactive Obligation Management (Contracts)', enablers: [1, 10] }] },
          { id: 'actuals', name: 'Actuals and Inspections', desc: 'Capture measured quantities/qualities at load and discharge.',
            ai: [{ label: 'Intelligent Document Tagging & Object Mapping', enablers: [1, 8] }] },
        ],
      },
      {
        id: 'financial-ops',
        name: 'Financial Operations',
        activities: [
          { id: 'allocations', name: 'Manage Allocations', desc: 'Allocate and give‑up cleared trades to the correct books/accounts.',
            ai: [{ label: 'AI‑Enhanced Process Automation', enablers: [2] }] },
          { id: 'lifecycle-events', name: 'Manage Life Cycle Events', desc: 'Fixings, expiries, exercises and option events on financial trades.',
            ai: [{ label: 'Proactive Obligation Management', enablers: [10, 2] }] },
          { id: 'margining-fin', name: 'Trade Margining and Collateral', desc: 'Variation/initial margin and collateral on cleared & OTC books.',
            ai: [{ label: 'Real Time Working Capital Forecasting', enablers: [3] }] },
        ],
      },
    ],
  },

  {
    id: 'risk-compliance',
    name: 'Risk & Compliance',
    short: 'Control & report',
    accent: 'var(--dom-risk)',
    accent2: 'var(--dom-risk-2)',
    blurb: 'Measure exposure, keep within limits, settle correctly and satisfy every regulator.',
    areas: [
      {
        id: 'risk-mgmt',
        name: 'Risk Management',
        activities: [
          { id: 'risk-governance', name: 'Governance', desc: 'Limit frameworks, mandates and the risk operating model.' },
          { id: 'position-pnl', name: 'Position and P&L', desc: 'Real‑time positions, mark‑to‑market and P&L attribution.', hot: true,
            ai: [{ label: 'Automated P&L, Risk & Finance Variance Analysis', enablers: [2, 3] }, { label: 'AI‑Generated Risk Commentary', enablers: [5, 9] }] },
          { id: 'market-risk', name: 'Market Risk', desc: 'VaR, greeks, stress and scenario exposure across the book.', hot: true,
            ai: [{ label: 'Real‑Time Risk Oversight', enablers: [6, 3] }, { label: 'Predictive Multi‑Asset Risk Assessment', enablers: [3, 7] }] },
          { id: 'credit-risk', name: 'Credit Risk', desc: 'Counterparty exposure, limits and potential future exposure.', hot: true,
            ai: [{ label: 'Real‑Time Credit Scoring', enablers: [3, 6] }] },
          { id: 'ops-reputation', name: 'Operations, Reputation etc', desc: 'Operational, conduct and reputational risk monitoring.',
            ai: [{ label: 'Enhanced Enterprise Risk Tracking', enablers: [4, 6] }] },
          { id: 'trade-validation', name: 'Trade Validations Data', desc: 'Validate captured trades against source and market data.',
            ai: [{ label: 'Data Quality Sniffer', enablers: [2, 4] }] },
          { id: 'risk-market-data', name: 'Market Data', desc: 'Curated, validated market data feeding all risk calculations.',
            ai: [{ label: 'Contextual Market & Risk Sensing', enablers: [6] }] },
        ],
      },
      {
        id: 'settlement-compliance',
        name: 'Settlement & Compliance',
        activities: [
          { id: 'confirms', name: 'Confirms', desc: 'Match and issue trade confirmations with counterparties.', hot: true,
            ai: [{ label: 'Intelligent Deal Capture', enablers: [1, 2] }, { label: 'Confirmation text synthesis & compare', enablers: [1] }] },
          { id: 'settlement-invoice', name: 'Settlement & Invoice', desc: 'Calculate, issue and settle invoices and payments.', hot: true,
            ai: [{ label: 'Enhanced Invoice Settlement Verification', enablers: [1, 2] }, { label: 'Automate Trade Settlement', enablers: [2, 10] }] },
          { id: 'soa', name: 'SOA (Statement of Account)', desc: 'Reconcile broker/bank statements of account to internal records.',
            ai: [{ label: 'Streamlined Broker Statement Reconciliation', enablers: [2, 1] }, { label: 'Efficient Bank Statement Reconciliation', enablers: [2] }] },
          { id: 'regulatory-reporting', name: 'Regulatory Reporting', desc: 'EMIR/REMIT/Dodd‑Frank and trade‑repository reporting.', hot: true,
            ai: [{ label: 'Summarise & generate regulatory reporting', enablers: [1, 2] }] },
          { id: 'compliance-reporting', name: 'Compliance Reporting', desc: 'Surveillance, market‑abuse and conduct monitoring & reporting.',
            ai: [{ label: 'Real‑Time Trade Compliance Monitoring', enablers: [6, 2] }, { label: 'Communication Surveillance', enablers: [1, 6] }, { label: 'Assisted Carbon Reporting', enablers: [1, 3] }] },
        ],
      },
      {
        id: 'accounting',
        name: 'Accounting',
        activities: [
          { id: 'acc-financial', name: 'Financial', desc: 'Financial accounting, accruals and postings to the ledger.',
            ai: [{ label: 'Automated P&L, Risk & Finance Variance Analysis', enablers: [2, 3] }] },
          { id: 'acc-physical', name: 'Physical', desc: 'Inventory, cost‑of‑goods and physical accounting.',
            ai: [{ label: 'Advanced Fraud Detection in Trade Finance Documents', enablers: [1, 6] }] },
        ],
      },
    ],
  },
];

// ---- Derived helpers -------------------------------------------------------
export const ALL_ACTIVITIES = DOMAINS.flatMap((d) =>
  d.areas.flatMap((a) =>
    a.activities.map((act) => ({ ...act, domainId: d.id, domainName: d.name, areaId: a.id, areaName: a.name, accent: d.accent }))
  )
);

export const activityById = (id) => ALL_ACTIVITIES.find((a) => a.id === id) || null;
export const domainById = (id) => DOMAINS.find((d) => d.id === id) || null;

export const CHAIN_STATS = {
  domains: DOMAINS.length,
  areas: DOMAINS.reduce((n, d) => n + d.areas.length, 0),
  activities: ALL_ACTIVITIES.length,
  aiActivities: ALL_ACTIVITIES.filter((a) => a.ai && a.ai.length).length,
};
