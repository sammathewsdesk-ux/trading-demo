// Deterministic pseudo-random series so the demo looks identical every run
// (no Math.random → stable visuals for a live presentation).
export function makeSeries(seed, n = 28, base = 100, vol = 0.9, drift = 0) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const out = [];
  let v = base;
  for (let i = 0; i < n; i++) {
    v += (rnd() - 0.5) * vol + drift;
    out.push(+v.toFixed(4));
  }
  return out;
}
