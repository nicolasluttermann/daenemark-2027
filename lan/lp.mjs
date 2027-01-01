// Jede Warteschlange eines Accounts hat einen eigenen Rang und Spielzähler.
// Erst die Veränderungen zusammenführen, nie die absoluten Rangwerte.
export function uniqueIds(ids, puuid = {}) {
  const names = new Set(), seen = new Set();
  return ids.filter(id => {
    if (typeof id !== 'string') return false;
    const key = id.trim().replace(/\s*#\s*/, '#').toLowerCase(), uid = puuid?.[id];
    if (!key || names.has(key) || (uid && seen.has(uid))) return false;
    names.add(key);
    if (uid) seen.add(uid);
    return true;
  });
}

export function recentGames(matches) {
  return Object.entries(matches || {}).flatMap(([id, m]) => {
    const q = m?.[5] === 420 ? 's' : m?.[5] === 440 ? 'f' : null;
    return q && Number.isFinite(m[6]) && !(m[7] < 300) ? [{ id, q, t: m[6], dur: m[7] }] : [];
  });
}

function queue(history, games, q, start, end) {
  const g = q + 'g', steps = [];
  const samples = history.filter(p => Number.isInteger(p[g]) && p[g] >= 0);
  const eligible = games?.filter(m => m.q === q && m.t >= start && m.t < end);
  let i = 0, known = 0, last;
  const from = samples.length ? Math.max(start, samples[0].t) : Infinity;
  for (const b of samples) {
    const a = last;
    last = b;
    // Ein ungewerteter Rang, ein Zähler-Reset oder der allererste Stand
    // ist kein LP-Verlust. Bereits abgeschlossene Partien bleiben als Lücke sichtbar.
    if (!a || !Number.isFinite(a[q]) || !Number.isFinite(b[q]) || b[g] < a[g] || b.t < start) {
      while (eligible && i < eligible.length && eligible[i].t + (eligible[i].dur || 0) * 1000 <= b.t) i++;
      continue;
    }
    const count = b[g] - a[g], delta = b[q] - a[q];
    if (!count) {
      // Rang und Spielzähler können in zwei aufeinanderfolgenden Abrufen ankommen.
      const prev = steps.at(-1);
      if (delta && prev && prev[0] === a.t && prev[2] === 0 && b.t < end && b.t - a.t <= 3600000) prev[2] = delta;
      continue;
    }
    if (eligible) {
      // Nur bereits begonnene Partien zuordnen. Eine weitere Partie kann beim
      // Abruf noch laufen. Ihr Start bleibt für den nächsten Zähleranstieg übrig.
      const first = i;
      while (i < eligible.length && i - first < count && eligible[i].t <= b.t) i++;
      // Enthält ein Sprung auch Spiele außerhalb des Zeitraums, ist der
      // einzelne LP-Anteil nicht mehr belegbar. Keinen Durchschnitt erfinden.
      if (i - first !== count) continue;
    } else if (b.t >= end) continue;
    steps.push([Math.min(b.t, end), count, delta]);
    known += count;
  }
  return { from, steps, known, total: eligible?.length ?? known };
}

export function account(history, games, { start = -Infinity, end = Infinity } = {}) {
  const h = (history || []).filter(p => Number.isFinite(p?.t)).sort((a,b) => a.t - b.t);
  const unique = games == null ? null : [...new Map(games.map(m => [m.id ?? m, m])).values()].sort((a,b) => a.t - b.t);
  return { solo: queue(h, unique, 's', start, end), flex: queue(h, unique, 'f', start, end) };
}

export function combine(accounts, mode = 'all') {
  const parts = accounts.flatMap(a => mode === 'all' ? [a.solo, a.flex] : [a[mode]]);
  const from = Math.min(...parts.map(p => p.from));
  const total = parts.reduce((s,p) => s + p.total, 0);
  const pts = Number.isFinite(from) ? [[0, 0, from]] : [];
  let known = 0, lp = 0;
  for (const [t, n, gain] of parts.flatMap(p => p.steps).sort((a,b) => a[0] - b[0])) {
    known += n;
    lp += gain;
    if (pts.length > 1 && pts.at(-1)[2] === t) pts.pop();
    pts.push([known, lp, t]);
  }
  const partial = known < total;
  return { pts, total, known, partial, lp: !known && (partial || !pts.length) ? null : lp };
}
