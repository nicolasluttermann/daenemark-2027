// pYo Börse: Pool-Tippspiel mit virtuellen pYo Coins. Reine Logik ohne Browser-Abhängigkeiten (in Node getestet).
// Dokument meta/bank:
//   mk   { mid: { q, opts:[{id,t}], cat, open, close, decide, rule, src, tie, status: draft|planned|settled|cancelled, lockedAt?, result?, cancel?, review? } }
//   bets { mid: { u: { o, a, at, id, p:{o,a,at}|null } } }   – aktive Auswahl je Person und Markt; a=0 = zurückgezogen
//   acc  { u: { s: Startguthaben, at } }                     – genau eine Startgutschrift je Person
//   jr   "JSON-Liste"                                         – Buchungsjournal (nur anhängen), enthält die Vorgangs-IDs
// Kontostände werden immer aus Startgutschrift, aktiven Tipps und Abrechnungen abgeleitet, nie separat hochgezählt.

export const MK = { start: 10000, min: 50, max: 1000, quick: [50, 100, 250, 500, 1000], maxOpts: 20 };
export const STATE_LABEL = { draft: 'Entwurf', planned: 'Geplant', open: 'Offen', closed: 'Geschlossen', settled: 'Ausgewertet', cancelled: 'Storniert' };
export const CANCEL_TXT = { none: 'Es gab keine gültigen Tipps.', onesided: 'Alle Coins lagen auf derselben Antwort.', nowinner: 'Niemand lag richtig.' };
export const ERR = {
  dup: 'Schon erledigt.', nomarket: 'Diesen Markt gibt es nicht.', notopen: 'Der Markt ist noch nicht offen.', closed: 'Tippschluss ist vorbei.',
  member: 'Nur Mitglieder können tippen.', option: 'Diese Antwort gibt es nicht.', int: 'Bitte ganze Coins eingeben.',
  min: `Mindesteinsatz sind ${MK.min} Coins.`, max: `Höchstens ${MK.max.toLocaleString('de-DE')} Coins pro Markt.`, funds: 'So viele Coins hast du nicht frei.',
  same: 'Das ist schon dein Tipp.', nobet: 'Du hast hier keinen Tipp.', state: 'Das geht in diesem Status nicht.', negative: 'Die Korrektur würde ein Konto ins Minus bringen.',
};

// Firestore-Zeitstempel, Zahl oder null → Millisekunden
export const ms = (x) => (x == null ? null : typeof x === 'number' ? x : typeof x.toMillis === 'function' ? x.toMillis() : x.seconds != null ? x.seconds * 1000 + Math.floor((x.nanoseconds || 0) / 1e6) : Number.isFinite(+x) ? +x : null);
export const closeOf = (m) => Math.min(m.close, ms(m.lockedAt) ?? Infinity);
export function mState(m, now) {
  if (!m) return 'none';
  if (['draft', 'settled', 'cancelled'].includes(m.status)) return m.status;
  if (now < m.open) return 'planned';
  return now < closeOf(m) ? 'open' : 'closed';
}

// gültige Version eines Tipps: was vor Tippschluss (Serverzeit) beim Server ankam
export function validBet(b, m) {
  if (!b) return null;
  const c = closeOf(m), at = ms(b.at);
  const v = at != null && at < c ? b : b.p && ms(b.p.at) != null && ms(b.p.at) < c ? b.p : null;
  return v && v.a > 0 ? { o: v.o, a: v.a } : null;
}
export function stakes(bank, mid) {
  const m = ((bank || {}).mk || {})[mid], L = ((bank || {}).bets || {})[mid] || {};
  if (!m) return [];
  return Object.entries(L).map(([u, b]) => { const v = validBet(b, m); return v ? { u, o: v.o, a: v.a, id: (b && b.id) || u } : null; }).filter(Boolean)
    .sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0));
}
export const hasBets = (bank, mid) => Object.keys(((bank || {}).bets || {})[mid] || {}).length > 0;
export function shares(st, opts) {
  const pool = st.reduce((s, x) => s + x.a, 0);
  return { pool, n: new Set(st.map((x) => x.u)).size, opts: opts.map((o) => { const L = st.filter((x) => x.o === o.id), c = L.reduce((s, x) => s + x.a, 0); return { id: o.id, t: o.t, coins: c, n: L.length, pct: pool ? c / pool : null }; }) };
}

// Abrechnung: Brutto = Pool × Einsatz / Gewinnerpool, ganzzahlig abgerundet; Rest-Coins nach größtem Nachkommaanteil, dann stabiler Tipp-ID
export function payout(st, win) {
  if (!st.length) return { cancel: 'none' };
  if (new Set(st.map((s) => s.o)).size < 2) return { cancel: 'onesided' };
  const pool = st.reduce((s, x) => s + x.a, 0), W = st.filter((s) => s.o === win), wpool = W.reduce((s, x) => s + x.a, 0);
  if (!wpool) return { cancel: 'nowinner' };
  let given = 0;
  const rows = W.map((s) => { const num = pool * s.a, base = Math.floor(num / wpool); given += base; return { s, base, rem: num % wpool }; });
  let left = pool - given;
  rows.sort((x, y) => y.rem - x.rem || (x.s.id < y.s.id ? -1 : x.s.id > y.s.id ? 1 : 0));
  for (const r of rows) { if (left <= 0) break; if (r.rem > 0) { r.base++; left--; } }
  const pay = {}; for (const r of rows) pay[r.s.u] = (pay[r.s.u] || 0) + r.base;
  const paid = Object.values(pay).reduce((s, x) => s + x, 0);
  return { pool, wpool, pay, winners: W.length, check: paid === pool };
}
// Vorschau für die eigene Auswahl; der bisherige eigene Tipp wird vorher herausgerechnet
export function estimate(st, u, o, a) {
  const others = st.filter((s) => s.u !== u), pool = others.reduce((s, x) => s + x.a, 0) + a, on = others.filter((s) => s.o === o).reduce((s, x) => s + x.a, 0) + a;
  const gross = a > 0 ? Math.floor(pool * a / on) : 0;
  return { gross, net: gross - a, pool, on, counter: others.some((s) => s.o !== o) };
}

// Kontostände: verfügbar, gebunden, Gesamt = verfügbar + gebunden, Gewinn/Verlust = Gesamt − Start
export function balances(bank, users = []) {
  const B = bank || {}, mk = B.mk || {}, bets = B.bets || {}, acc = B.acc || {}, out = {};
  const get = (u) => out[u] || (out[u] = { u, has: !!acc[u], start: acc[u] ? acc[u].s : MK.start, won: 0, bound: 0 });
  users.forEach(get); Object.keys(acc).forEach(get);
  for (const [mid, m] of Object.entries(mk)) {
    for (const [u, b] of Object.entries(bets[mid] || {})) {
      if (!b) continue;
      const x = get(u), v = validBet(b, m);
      if (m.status === 'settled') x.won += ((m.result && m.result.pay && m.result.pay[u]) || 0) - (v ? v.a : 0);
      else if (m.status !== 'cancelled') x.bound += Math.max(b.a || 0, v ? v.a : 0);
    }
  }
  for (const x of Object.values(out)) { x.total = x.start + x.won; x.avail = x.total - x.bound; x.net = x.total - x.start; }
  return out;
}
export function leaderboard(bal) {
  const L = Object.values(bal).sort((a, b) => b.total - a.total || String(a.u).localeCompare(String(b.u), 'de'));
  L.forEach((x, i) => { x.place = i && L[i - 1].total === x.total ? L[i - 1].place : i + 1; });
  return L;
}
// Kontrolle: Summe aller Konten (inkl. gebundener Coins) = Summe der Startgutschriften; jede Abrechnung zahlt genau den Pool aus
export function audit(bank) {
  const B = bank || {}, bal = balances(B), starts = Object.values(B.acc || {}).reduce((s, x) => s + x.s, 0);
  const totals = Object.values(bal).reduce((s, x) => s + x.total, 0);
  const markets = Object.entries(B.mk || {}).filter(([, m]) => m.status === 'settled').map(([mid, m]) => {
    const pool = stakes(B, mid).reduce((s, x) => s + x.a, 0), paid = Object.values((m.result && m.result.pay) || {}).reduce((s, x) => s + x, 0);
    return { mid, pool, paid, ok: pool === paid };
  });
  const neg = Object.values(bal).filter((x) => x.avail < 0).map((x) => x.u);
  return { ok: starts === totals && markets.every((x) => x.ok) && !neg.length, starts, totals, markets, neg };
}

// Journal
export const journal = (bank) => { try { const j = JSON.parse((bank || {}).jr || '[]'); return Array.isArray(j) ? j : []; } catch { return []; } };
const jrAdd = (bank, entries) => JSON.stringify([...journal(bank), ...entries]);
export const seenOp = (bank, op) => !!op && journal(bank).some((e) => e.id === op || e.op === op);

// Tipp abgeben, ändern (Betrag/Antwort) oder zurückziehen (o = null). Gibt { patch } oder { err } zurück.
export function placeBet(bank, { u, mid, o, a, op, now, stamp, users }) {
  const B = bank || {};
  if (seenOp(B, op)) return { err: 'dup' };
  const m = (B.mk || {})[mid]; if (!m) return { err: 'nomarket' };
  const st = mState(m, now); if (st === 'planned' || st === 'draft') return { err: 'notopen' }; if (st !== 'open') return { err: 'closed' };
  if (!users.includes(u)) return { err: 'member' };
  const cur = ((B.bets || {})[mid] || {})[u] || null, had = cur && cur.a > 0 ? cur.a : 0;
  if (o == null) { if (!had) return { err: 'nobet' }; a = 0; }
  else {
    if (!m.opts.some((x) => x.id === o)) return { err: 'option' };
    if (!Number.isInteger(a)) return { err: 'int' };
    if (a < MK.min) return { err: 'min' };
    if (a > MK.max) return { err: 'max' };
    if (cur && cur.o === o && cur.a === a) return { err: 'same' };
    const bal = balances(B, users)[u];
    if (a - had > bal.avail) return { err: 'funds' };
  }
  const prev = cur ? (ms(cur.at) != null && ms(cur.at) < closeOf(m) ? { o: cur.o ?? null, a: cur.a || 0, at: cur.at } : cur.p || null) : null;
  const patch = { bets: { [mid]: { [u]: { o: o ?? null, a, at: stamp, id: (cur && cur.id) || op, p: prev } } } };
  const E = [];
  if (!(B.acc || {})[u]) { patch.acc = { [u]: { s: MK.start, at: stamp } }; E.push({ id: op + ':s', op, t: now, u, k: 'start', a: MK.start }); }
  E.push({ id: op, t: now, u, m: mid, k: o == null ? 'withdraw' : had ? 'change' : 'bet', o: o ?? null, a, d: a - had });
  patch.jr = jrAdd(B, E);
  return { patch };
}

// Abrechnen (Admin, nach Tippschluss). Ohne Gewinner, bei einseitigem oder leerem Pool wird automatisch storniert.
export function settle(bank, { mid, win, reason, src, by, op, now, stamp }) {
  const B = bank || {};
  if (seenOp(B, op)) return { err: 'dup' };
  const m = (B.mk || {})[mid]; if (!m) return { err: 'nomarket' };
  if (mState(m, now) !== 'closed') return { err: 'state' };
  if (!m.opts.some((x) => x.id === win)) return { err: 'option' };
  const st = stakes(B, mid), r = payout(st, win);
  if (r.cancel) return cancel(B, { mid, reason: CANCEL_TXT[r.cancel], auto: r.cancel, by, op, now, stamp });
  const E = st.map((s) => ({ id: op + ':' + s.u, op, t: now, u: s.u, m: mid, k: s.o === win ? 'win' : 'loss', s: s.a, a: r.pay[s.u] || 0 }));
  E.push({ id: op, t: now, m: mid, k: 'settle', o: win, pool: r.pool });
  return { patch: { mk: { [mid]: { status: 'settled', result: { win, reason: reason || '', src: src || '', by, at: stamp, pool: r.pool, wpool: r.wpool, pay: r.pay } } }, jr: jrAdd(B, E) }, res: r };
}
// Stornieren: alle Einsätze vollständig zurück (auch vor dem Tippschluss möglich). Ausgewertete Märkte nur über correct().
export function cancel(bank, { mid, reason, auto, by, op, now, stamp }) {
  const B = bank || {};
  if (seenOp(B, op)) return { err: 'dup' };
  const m = (B.mk || {})[mid]; if (!m) return { err: 'nomarket' };
  if (['settled', 'cancelled', 'draft'].includes(m.status)) return { err: 'state' };
  const E = Object.entries((B.bets || {})[mid] || {}).map(([u, b]) => { const v = validBet(b, m), a = Math.max((b && b.a) || 0, v ? v.a : 0); return a ? { id: op + ':' + u, op, t: now, u, m: mid, k: 'refund', a } : null; }).filter(Boolean);
  E.push({ id: op, t: now, m: mid, k: 'cancel' });
  return { patch: { mk: { [mid]: { status: 'cancelled', cancel: { reason: reason || '', auto: auto || null, by, at: stamp } } }, jr: jrAdd(B, E) }, cancelled: auto || 'manual' };
}
// Korrektur eines ausgewerteten Markts per Gegenbuchung: neue Gewinnantwort oder (win = null) Storno mit voller Erstattung.
// Würde danach ein Konto ins Minus rutschen, wird nichts gebucht und der Markt zur manuellen Klärung markiert.
export function correct(bank, { mid, win, reason, by, op, now, stamp, users = [] }) {
  const B = bank || {};
  if (seenOp(B, op)) return { err: 'dup' };
  const m = (B.mk || {})[mid]; if (!m || m.status !== 'settled') return { err: 'state' };
  const st = stakes(B, mid);
  let pay, status = 'settled';
  if (win == null) { pay = Object.fromEntries(st.map((s) => [s.u, s.a])); status = 'cancelled'; }
  else { const r = payout(st, win); if (r.cancel) { pay = Object.fromEntries(st.map((s) => [s.u, s.a])); status = 'cancelled'; } else pay = r.pay; }
  const old = m.result.pay || {}, us = [...new Set([...Object.keys(old), ...Object.keys(pay)])];
  pay = { ...Object.fromEntries(us.map((u) => [u, 0])), ...pay }; // Firestore führt Maps zusammen: alte Empfänger ausdrücklich auf 0
  const E = us.map((u) => ({ id: op + ':' + u, op, t: now, u, m: mid, k: 'corr', a: (pay[u] || 0) - (old[u] || 0) })).filter((e) => e.a);
  // Probe: Kontostände nach der Korrektur
  const trial = JSON.parse(JSON.stringify({ ...B, jr: '' }));
  trial.mk[mid].result = { ...m.result, pay };
  const neg = Object.values(balances(trial, users)).filter((x) => x.avail < 0).map((x) => x.u);
  if (neg.length) return { err: 'negative', neg, patch: { mk: { [mid]: { review: { reason: reason || '', neg, at: stamp, by } } } } };
  E.push({ id: op, t: now, m: mid, k: 'correct', o: win ?? null });
  const hist = [...(m.result.hist || []), { win: m.result.win, pay: old, reason: m.result.reason, at: m.result.at }];
  const result = { ...m.result, win: status === 'settled' ? win : m.result.win, pay, reason: reason || '', by, at: stamp, hist, corrected: true };
  const patch = { mk: { [mid]: { status: 'settled', result, review: null } }, jr: jrAdd(B, E) };
  if (status === 'cancelled') patch.mk[mid].result.void = true;
  return { patch };
}
// Vorzeitig sperren (Ergebnis vorzeitig bekannt): Tippschluss sofort
export function lock(bank, { mid, now, stamp }) {
  const m = ((bank || {}).mk || {})[mid]; if (!m || mState(m, now) !== 'open') return { err: 'state' };
  return { patch: { mk: { [mid]: { lockedAt: stamp } } } };
}

// Markt prüfen (Admin-Formular)
export function marketErrors(m, now, planning) {
  const e = [];
  if (!String(m.q || '').trim()) e.push('Frage fehlt.');
  const o = (m.opts || []).map((x) => String(x.t || '').trim());
  if (o.length < 2) e.push('Mindestens zwei Antworten.');
  if (o.length > MK.maxOpts) e.push(`Höchstens ${MK.maxOpts} Antworten.`);
  if (o.some((x) => !x)) e.push('Leere Antwort.');
  if (new Set(o.map((x) => x.toLowerCase())).size !== o.length) e.push('Antworten müssen eindeutig sein.');
  if (!(m.open < m.close)) e.push('Eröffnung muss vor dem Tippschluss liegen.');
  if (!(m.close <= m.decide)) e.push('Tippschluss muss vor dem Ereignis liegen.');
  if (planning && !(m.close > now)) e.push('Tippschluss liegt in der Vergangenheit.');
  return e;
}
