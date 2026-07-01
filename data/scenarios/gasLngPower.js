// ============================================================================
// SCENARIO B — Gas / LNG / Power (all figures synthetic demo data)
// A DES LNG cargo sold into NW Europe, priced vs TTF, hedged on TTF futures,
// with a UK power / clean-spark angle.
// ============================================================================
import { makeSeries } from '../series.js';

export const gasLngPower = {
  id: 'gas',
  label: 'Gas / LNG / Power',
  commodity: 'Gas, LNG & power',
  icon: 'bolt',
  accent: '#e3008c',
  grad: 'linear-gradient(135deg,#6b4ce6,#9a4dff,#e3008c)',
  tagline: 'A DES LNG cargo into NW Europe — priced on TTF, hedged, scheduled and settled by agents.',
  synthetic: true,

  deal: {
    ref: 'LNG‑24‑0455',
    title: 'DES LNG cargo — NW Europe · Gate (Rotterdam)',
    grade: 'LNG (DES) · 3.4 TBtu',
    side: 'Sell physical · buy hedge',
    volume: '3.4 TBtu',
    priceBasis: 'TTF M+1 − 0.35 €/MWh',
    notional: '€34.0m',
    seller: 'Own book (Portfolio NWE Gas)',
    buyer: 'Aurora Energía',
    vessel: 'LNG Aurora (174k m³)',
    laycan: '18–20 Jul',
    load: 'Sabine Pass',
    discharge: 'Gate LNG, Rotterdam',
    hedge: 'Buy 340 lots TTF Aug',
  },

  kpis: [
    { label: 'Position mark', value: '+€648k', delta: '+3.2%', dir: 'up' },
    { label: 'VaR (1d, 95%)', value: '€511k', delta: '+6.0%', dir: 'down' },
    { label: 'Credit headroom', value: '€12.5m', delta: 'Aurora', dir: 'flat' },
    { label: 'Regas slot', value: 'Gate 19 Jul', delta: 'confirmed', dir: 'flat' },
  ],

  markets: [
    { sym: 'TTF M+1', name: 'Dutch TTF', unit: '€/MWh', price: 34.20, prev: 33.10, decimals: 2, seed: 44, vol: 0.55 },
    { sym: 'NBP M+1', name: 'UK NBP', unit: 'p/th', price: 84.5, prev: 82.9, decimals: 1, seed: 71, vol: 1.1 },
    { sym: 'JKM', name: 'Asia LNG (JKM)', unit: '$/MMBtu', price: 12.35, prev: 12.02, decimals: 2, seed: 19, vol: 0.18 },
    { sym: 'DE Cal‑25', name: 'German power', unit: '€/MWh', price: 92.4, prev: 90.8, decimals: 1, seed: 88, vol: 0.9 },
    { sym: 'UK M+1', name: 'UK power', unit: '£/MWh', price: 78.9, prev: 77.5, decimals: 1, seed: 27, vol: 1.0 },
    { sym: 'EUA', name: 'Carbon (EUA)', unit: '€/t', price: 71.8, prev: 70.9, decimals: 1, seed: 6, vol: 0.7 },
    { sym: 'API2', name: 'ARA coal', unit: '$/t', price: 112, prev: 114, decimals: 0, seed: 52, vol: 1.5 },
    { sym: 'SPARK', name: 'Clean spark', unit: '€/MWh', price: 8.4, prev: 7.6, decimals: 1, seed: 13, vol: 0.5 },
  ].map((m) => ({ ...m, series: makeSeries(m.seed, 30, m.price, m.vol, (m.price - m.prev) / 30) })),

  blotter: [
    { book: 'NWE Gas', instrument: 'LNG cargo DES (phys)', side: 'Short', qty: '−3.4', unit: 'TBtu', price: '33.85', mtm: '+€648k', dir: 'up' },
    { book: 'NWE Gas', instrument: 'TTF Aug', side: 'Long', qty: '+340', unit: 'lots', price: '34.20', mtm: '+€372k', dir: 'up' },
    { book: 'Power', instrument: 'DE Cal‑25 spark', side: 'Long', qty: '+45', unit: 'MW', price: '8.40', mtm: '+€128k', dir: 'up' },
    { book: 'Carbon', instrument: 'EUA Dec', side: 'Long', qty: '+90', unit: 'lots', price: '71.8', mtm: '+€41k', dir: 'up' },
    { book: 'NWE Gas', instrument: 'NBP/TTF spread', side: 'Short', qty: '−60', unit: 'lots', price: '1.9', mtm: '−€33k', dir: 'down' },
  ],

  counterparties: [
    { name: 'Aurora Energía', rating: 'A', exposure: 0.27, note: 'Buyer · DES Gate' },
    { name: 'Britannia Power', rating: 'A−', exposure: 0.44, note: 'Power offtake' },
    { name: 'Nordic Utilities AS', rating: 'AA−', exposure: 0.15, note: 'Spark counterparty' },
  ],

  alerts: [
    { level: 'warn', text: 'TTF +€1.10 on cold NW-Europe weather revision — cargo mark up €0.6m.' },
    { level: 'info', text: 'Gate regas slot for 19 Jul confirmed — schedule locked.' },
  ],
};
