// Head-to-Head: reine Logik ohne Browser-Abhängigkeiten (auch in Node testbar).
// Ein Spiel: { id, q ('s'|'f'), t (ms), w (0|1), c, k, d, a, dur (s), tm (1|2), cs, dmg, vis, tk, pos } – fehlende Felder = null.

const POSL = { TOP: 'T', JUNGLE: 'J', MIDDLE: 'M', BOTTOM: 'B', UTILITY: 'U' };
// Eintrag aus stats.matches (Array, siehe riot-sync) in dieselbe Form bringen
export function fromStats(id, m) {
  const q = m[5] === 420 ? 's' : m[5] === 440 ? 'f' : null;
  const n = (i) => (m[i] == null || m[i] === '' ? null : m[i]);
  return { id, q, t: m[6] || 0, w: m[1] ? 1 : 0, c: m[0], k: n(2), d: n(3), a: n(4), dur: n(7), tm: m[8] === 100 ? 1 : m[8] === 200 ? 2 : null,
    pos: POSL[m[9]] || '', dmg: n(10), cs: n(11), vis: n(12), tk: n(17) };
}
const num = (x) => typeof x === 'number' && Number.isFinite(x);

// Kennzahlen eines Spielers; fehlende Werte zählen nicht als 0, sondern verringern die Abdeckung (n von N)
export function summary(games) {
  const G = games.slice().sort((a, b) => a.t - b.t || (a.id < b.id ? -1 : 1));
  const g = G.length, w = G.filter((x) => x.w).length;
  const kda = G.filter((x) => num(x.k) && num(x.d) && num(x.a));
  const K = kda.reduce((s, x) => s + x.k, 0), D = kda.reduce((s, x) => s + x.d, 0), A = kda.reduce((s, x) => s + x.a, 0);
  const per = (f) => { const L = G.filter((x) => num(x[f]) && num(x.dur) && x.dur > 0); const min = L.reduce((s, x) => s + x.dur, 0) / 60; return { v: L.length ? L.reduce((s, x) => s + x[f], 0) / min : null, n: L.length }; };
  const kpL = G.filter((x) => num(x.tk) && x.tk > 0 && num(x.k) && num(x.a));
  let best = 0, cur = 0; for (const x of G) { cur = x.w ? cur + 1 : 0; best = Math.max(best, cur); }
  const ch = {}; for (const x of G) { const c = ch[x.c] || (ch[x.c] = { c: x.c, g: 0, w: 0 }); c.g++; c.w += x.w; }
  return {
    g, w, l: g - w, wr: g ? w / g : null,
    kdaN: kda.length, k: kda.length ? K / kda.length : null, d: kda.length ? D / kda.length : null, a: kda.length ? A / kda.length : null,
    ratio: !kda.length ? null : D === 0 ? 'perfect' : (K + A) / D, K, D, A,
    csm: per('cs'), dpm: per('dmg'), vpm: per('vis'),
    kp: { v: kpL.length ? kpL.reduce((s, x) => s + x.k + x.a, 0) / kpL.reduce((s, x) => s + x.tk, 0) : null, n: kpL.length },
    streak: best, last10: G.slice(-10).map((x) => x.w),
    champs: Object.values(ch).sort((a, b) => b.g - a.g || b.w - a.w || String(a.c).localeCompare(String(b.c))).slice(0, 3),
  };
}

// Direkte Duelle: nur Spiele mit identischer Match-ID. Gleiches Ergebnis = gleiches Team (zwei Teams pro Spiel).
// Widersprechen sich Team-Angabe und Ergebnis, wird das Spiel ausgeschlossen und gezählt.
export function duels(A, B) {
  const bm = new Map(B.map((x) => [x.id, x]));
  const seen = new Set(), together = [], against = [];
  let bad = 0;
  for (const a of A) {
    if (seen.has(a.id)) continue; seen.add(a.id);
    const b = bm.get(a.id); if (!b) continue;
    if (a.q !== b.q) { bad++; continue; }
    const same = a.w === b.w;
    if (a.tm != null && b.tm != null && (a.tm === b.tm) !== same) { bad++; continue; }
    (same ? together : against).push({ id: a.id, q: a.q, t: a.t, dur: a.dur ?? b.dur ?? null, a, b });
  }
  const byT = (x, y) => y.t - x.t;
  together.sort(byT); against.sort(byT);
  const tw = together.filter((x) => x.a.w).length, aw = against.filter((x) => x.a.w).length;
  return {
    together: { g: together.length, w: tw, l: together.length - tw, wr: together.length ? tw / together.length : null, list: together },
    against: { g: against.length, a: aw, b: against.length - aw, list: against },
    bad,
  };
}

// Zeiträume; Challenge- und LAN-Daten werden nie gemischt
export function range(key, now, ch, lan, custom) {
  const day = 864e5;
  if (key === 'lan') return { src: 'lan', from: lan.start, to: lan.end };
  if (key === '30') return { src: 'ch', from: Math.max(ch.start, now - 30 * day), to: Math.min(ch.end, now) };
  if (key === '7') return { src: 'ch', from: Math.max(ch.start, now - 7 * day), to: Math.min(ch.end, now) };
  if (key === 'custom' && custom && custom.from < custom.to) return { src: 'ch', from: Math.max(ch.start, custom.from), to: Math.min(ch.end, custom.to) };
  return { src: 'ch', from: ch.start, to: ch.end };
}
export const within = (games, r, q) => games.filter((x) => x.t >= r.from && x.t < r.to && (!q || x.q === q));

// sachlicher Spruch aus den echten Zahlen
export function line(d, an, bn) {
  const parts = [];
  if (d.together.g) parts.push(`Zusammen ${d.together.w} von ${d.together.g} gewonnen.`);
  if (d.against.g) parts.push(d.against.a === d.against.b ? `Gegeneinander steht's ${d.against.a}:${d.against.b}.` : `Gegeneinander steht's ${Math.max(d.against.a, d.against.b)}:${Math.min(d.against.a, d.against.b)} für ${d.against.a > d.against.b ? an : bn}.`);
  return parts.join(' ');
}
