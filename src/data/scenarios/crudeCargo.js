// ============================================================================
// SCENARIO A — Crude / oil-products cargo (all figures synthetic demo data)
// A Suezmax Forties cargo bought physical, sold to a refiner, hedged on ICE Brent.
// ============================================================================
import { makeSeries } from '../series.js';

export const crudeCargo = {
  id: 'crude',
  label: 'Crude Cargo',
  commodity: 'Crude & products',
  icon: 'ship',
  accent: '#33bff5',
  grad: 'linear-gradient(135deg,#17e1c5,#33bff5,#6b4ce6)',
  tagline: 'A Suezmax Forties cargo — origination to settlement, with agents at every step.',
  synthetic: true,

  deal: {
    ref: 'BRT‑24‑0912',
    title: 'Suezmax crude — Forties · Hound Point → Rotterdam',
    grade: 'Forties (North Sea Dated)',
    side: 'Buy physical · sell hedge',
    volume: '600,000 bbl',
    priceBasis: 'Dated Brent + 0.55 /bbl',
    notional: '$49.7m',
    seller: 'Meridian Trading',
    buyer: 'Helios Refining SA',
    vessel: 'Aegean Star (Suezmax)',
    laycan: '12–14 Jul',
    load: 'Hound Point',
    discharge: 'Rotterdam',
    hedge: 'Sell 600 lots ICE Brent Sep',
  },

  kpis: [
    { label: 'Position mark', value: '+$412k', delta: '+1.9%', dir: 'up' },
    { label: 'VaR (1d, 95%)', value: '$286k', delta: '−4.1%', dir: 'up' },
    { label: 'Credit headroom', value: '$8.2m', delta: 'Helios', dir: 'flat' },
    { label: 'Est. margin call', value: '$1.1m', delta: 'ICE', dir: 'flat' },
  ],

  markets: [
    { sym: 'BRENT Sep', name: 'ICE Brent', unit: '$/bbl', price: 82.44, prev: 81.98, decimals: 2, seed: 41, vol: 0.34 },
    { sym: 'WTI Sep', name: 'NYMEX WTI', unit: '$/bbl', price: 78.65, prev: 78.20, decimals: 2, seed: 77, vol: 0.32 },
    { sym: 'FORTIES', name: 'Forties Dtd diff', unit: '$/bbl', price: 0.55, prev: 0.48, decimals: 2, seed: 12, vol: 0.05 },
    { sym: 'GASOIL', name: 'ICE Gasoil', unit: '$/t', price: 795.5, prev: 802.0, decimals: 1, seed: 90, vol: 3.5 },
    { sym: 'B‑W ARB', name: 'Brent–WTI', unit: '$/bbl', price: 3.79, prev: 3.78, decimals: 2, seed: 33, vol: 0.09 },
    { sym: 'TD7', name: 'N.Sea freight', unit: 'WS', price: 118, prev: 121, decimals: 0, seed: 5, vol: 1.6 },
    { sym: 'DATED', name: 'Dated Brent', unit: '$/bbl', price: 83.10, prev: 82.60, decimals: 2, seed: 61, vol: 0.36 },
    { sym: 'EUR/USD', name: 'FX', unit: '', price: 1.0845, prev: 1.0862, decimals: 4, seed: 8, vol: 0.0018 },
  ].map((m) => ({ ...m, series: makeSeries(m.seed, 30, m.price, m.vol, (m.price - m.prev) / 30) })),

  blotter: [
    { book: 'NWE Crude', instrument: 'Forties cargo (phys)', side: 'Long', qty: '+600,000', unit: 'bbl', price: '83.65', mtm: '+$412k', dir: 'up' },
    { book: 'NWE Crude', instrument: 'ICE Brent Sep', side: 'Short', qty: '−600', unit: 'lots', price: '82.44', mtm: '−$188k', dir: 'down' },
    { book: 'NWE Crude', instrument: 'Brent/WTI arb', side: 'Long', qty: '+250', unit: 'lots', price: '3.79', mtm: '+$96k', dir: 'up' },
    { book: 'Freight', instrument: 'TD7 FFA Jul', side: 'Long', qty: '+8', unit: 'lots', price: '118', mtm: '−$21k', dir: 'down' },
    { book: 'NWE Crude', instrument: 'Gasoil crack', side: 'Long', qty: '+120', unit: 'lots', price: '19.4', mtm: '+$54k', dir: 'up' },
  ],

  counterparties: [
    { name: 'Helios Refining SA', rating: 'A−', exposure: 0.31, note: 'Buyer · discharge Rotterdam' },
    { name: 'Meridian Trading', rating: 'BBB+', exposure: 0.54, note: 'Seller · load Hound Point' },
    { name: 'Northstar Energy', rating: 'A', exposure: 0.18, note: 'Freight counterparty' },
  ],

  alerts: [
    { level: 'warn', text: 'Forties Dtd diff +7c on the day — cargo mark improving vs hedge.' },
    { level: 'info', text: 'Aegean Star ETA Hound Point advanced 6h — laycan comfortable.' },
  ],
};
