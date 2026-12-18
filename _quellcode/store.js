// Datenhaltung: Firebase Firestore (echt) oder localStorage (Demo-Modus)
import { initializeApp } from 'firebase/app';
import {
  initializeFirestore, persistentLocalCache, collection, doc, onSnapshot, query, orderBy, limit,
  runTransaction, updateDoc, setDoc, deleteDoc, arrayUnion, arrayRemove, increment, deleteField, writeBatch,
  getDoc, serverTimestamp
} from 'firebase/firestore';

export function overlaps(slots, s, e, ignoreId) {
  for (const [id, r] of Object.entries(slots || {})) {
    if (id === ignoreId) continue;
    if (s < r.e && r.s < e) return id;
  }
  return null;
}

const rid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// ---------- Firestore ----------
let DB = null;
function firestoreStore(cfg, key) {
  // eine Datenbank-Verbindung für alle Schlüssel (Gruppe und Gast-Kopie)
  if (!DB) {
    const app = initializeApp(cfg);
    try { DB = initializeFirestore(app, { localCache: persistentLocalCache() }); }
    catch { DB = initializeFirestore(app, {}); }
  }
  const db = DB;
  const base = ['lan', key];
  const col = (n) => collection(db, ...base, n);
  const d = (n, id) => doc(db, ...base, n, id);
  const sched = d('meta', 'schedule');
  const fun = d('meta', 'fun');
  const snapList = (snap) => snap.docs.map((x) => ({ id: x.id, ...x.data() }));
  const now = () => Date.now();

  return {
    mode: 'firebase',
    onEvents: (cb, err) => onSnapshot(col('events'), (s) => cb(snapList(s)), err),
    onComments: (cb, err) => onSnapshot(col('comments'), (s) => cb(snapList(s)), err),
    onLog: (cb, err) => onSnapshot(query(col('log'), orderBy('at', 'desc'), limit(400)), (s) => cb(snapList(s)), err),
    onFun: (cb, err) => onSnapshot(fun, (s) => cb(s.exists() ? s.data() : {}), err),

    async saveEvent(ev, who, before) {
      const id = ev.id || rid();
      await runTransaction(db, async (t) => {
        const s = await t.get(sched);
        const slots = s.exists() ? s.data().slots || {} : {};
        const hit = overlaps(slots, ev.s, ev.e, id);
        if (hit) { const err = new Error('overlap'); err.code = 'overlap'; err.with = hit; throw err; }
        const data = { title: ev.title, desc: ev.desc || '', s: ev.s, e: ev.e, stern: !!ev.stern,
          updatedAt: now(), updatedBy: who };
        if (!before) Object.assign(data, { creator: ev.creator || who, createdAt: now(), up: [], down: [] });
        t.set(d('events', id), data, { merge: true });
        t.set(sched, { slots: { [id]: { s: ev.s, e: ev.e } } }, { merge: true });
        t.set(d('log', rid()), { at: now(), who, action: before ? 'edit' : 'create', eventId: id,
          before: before || null, after: { title: ev.title, desc: ev.desc || '', s: ev.s, e: ev.e, stern: !!ev.stern, creator: before ? before.creator : who } });
      });
      return id;
    },
    async deleteEvent(ev, who) {
      await runTransaction(db, async (t) => {
        t.delete(d('events', ev.id));
        t.set(sched, { slots: { [ev.id]: deleteField() } }, { merge: true });
        t.set(d('log', rid()), { at: now(), who, action: 'delete', eventId: ev.id,
          before: { title: ev.title, desc: ev.desc || '', s: ev.s, e: ev.e, stern: !!ev.stern, creator: ev.creator } });
      });
    },
    async vote(id, who, dir) {
      const ups = dir === 'up', clear = dir === 'none';
      await updateDoc(d('events', id), {
        up: ups && !clear ? arrayUnion(who) : arrayRemove(who),
        down: !ups && !clear ? arrayUnion(who) : arrayRemove(who),
      });
    },
    async addComment(ev, who, text) {
      await setDoc(d('comments', rid()), { eventId: ev.id, who, text, at: now() });
      await setDoc(d('log', rid()), { at: now(), who, action: 'comment', eventId: ev.id, text, title: ev.title });
    },
    deleteComment: (id) => deleteDoc(d('comments', id)),
    stern: (who, n) => setDoc(fun, { stern: { [who]: increment(n) } }, { merge: true }),
    setMain: (who, champ) => setDoc(fun, { mains: { [who]: champ } }, { merge: true }),
    setFun: (obj) => setDoc(fun, obj, { merge: true }),

    // ---- allgemeine Listen (Einkauf, Kochplan) ----
    onColl: (n, cb, err) => onSnapshot(col(n), (s) => cb(snapList(s)), err),
    onDoc: (n, id, cb, err) => onSnapshot(d(n, id), (s) => cb(s.exists() ? s.data({ serverTimestamps: 'estimate' }) : null), err),
    // einmal lesen (Porträts, Stimmzettel bei der Auswertung)
    async get(n, id) { const s = await getDoc(d(n, id)); return s.exists() ? s.data() : null; },
    // Lesen und Schreiben in einer Transaktion: fn(daten) gibt das zu mergende Objekt zurück oder null (nichts tun)
    async tx(n, id, fn, logEntry) {
      return runTransaction(db, async (t) => {
        const s = await t.get(d(n, id));
        const patch = fn(s.exists() ? s.data() : null);
        if (!patch) return false;
        t.set(d(n, id), patch, { merge: true });
        if (logEntry) t.set(d('log', rid()), { at: now(), ...logEntry, itemId: id });
        return true;
      });
    },
    ts: () => serverTimestamp(),
    async put(n, id, data, logEntry, merge = true) {
      id = id || rid();
      const b = writeBatch(db);
      b.set(d(n, id), data, { merge });
      if (logEntry) b.set(d('log', rid()), { at: now(), ...logEntry, itemId: id });
      await b.commit(); return id;
    },
    async del(n, id, logEntry) {
      const b = writeBatch(db);
      b.delete(d(n, id));
      if (logEntry) b.set(d('log', rid()), { at: now(), ...logEntry, itemId: id });
      await b.commit();
    },
    async voteIn(n, id, who, dir) {
      await updateDoc(d(n, id), {
        up: dir === 'up' ? arrayUnion(who) : arrayRemove(who),
        down: dir === 'down' ? arrayUnion(who) : arrayRemove(who),
      });
    },
    async person(name, who, add) {
      const b = writeBatch(db);
      b.set(fun, { people: add ? arrayUnion(name) : arrayRemove(name) }, { merge: true });
      b.set(d('log', rid()), { at: now(), who, action: add ? 'person-add' : 'person-del', name });
      await b.commit();
    },
    async setFunLogged(obj, logEntry) {
      const b = writeBatch(db);
      b.set(fun, obj, { merge: true });
      if (logEntry) b.set(d('log', rid()), { at: now(), ...logEntry });
      await b.commit();
    },
  };
}

// ---------- Demo (nur dieser Browser) ----------
const deep = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b)) o[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k]) ? deep(a[k], v) : v; return o; };
function demoStore() {
  const K = 'dk27-demo';
  const load = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } };
  let st = Object.assign({ events: {}, comments: {}, log: {}, slots: {}, fun: {}, shop: {}, meals: {}, meta: {} }, load());
  const subs = { events: [], comments: [], log: [], fun: [] }; const csubs = [];
  const list = (o) => Object.entries(o).map(([id, v]) => ({ id, ...v }));
  const emit = () => {
    try { localStorage.setItem(K, JSON.stringify(st)); } catch {}
    subs.events.forEach((f) => f(list(st.events)));
    subs.comments.forEach((f) => f(list(st.comments)));
    subs.log.forEach((f) => f(list(st.log).sort((a, b) => b.at - a.at)));
    subs.fun.forEach((f) => f(st.fun));
    csubs.forEach(([n, id, f]) => (id ? f(st[n][id] || null) : f(list(st[n]))));
  };
  const on = (k) => (cb) => { subs[k].push(cb); setTimeout(emit, 0); return () => {}; };
  const log = (o) => { st.log[rid()] = { at: Date.now(), ...o }; };
  return {
    mode: 'demo',
    onEvents: on('events'), onComments: on('comments'), onLog: on('log'), onFun: on('fun'),
    async saveEvent(ev, who, before) {
      const id = ev.id || rid();
      const hit = overlaps(st.slots, ev.s, ev.e, id);
      if (hit) { const err = new Error('overlap'); err.code = 'overlap'; err.with = hit; throw err; }
      const old = st.events[id] || { creator: ev.creator || who, createdAt: Date.now(), up: [], down: [] };
      st.events[id] = { ...old, title: ev.title, desc: ev.desc || '', s: ev.s, e: ev.e, stern: !!ev.stern, updatedAt: Date.now(), updatedBy: who };
      st.slots[id] = { s: ev.s, e: ev.e };
      log({ who, action: before ? 'edit' : 'create', eventId: id, before: before || null,
        after: { title: ev.title, desc: ev.desc || '', s: ev.s, e: ev.e, stern: !!ev.stern, creator: old.creator } });
      emit(); return id;
    },
    async deleteEvent(ev, who) {
      delete st.events[ev.id]; delete st.slots[ev.id];
      log({ who, action: 'delete', eventId: ev.id, before: { title: ev.title, desc: ev.desc || '', s: ev.s, e: ev.e, stern: !!ev.stern, creator: ev.creator } });
      emit();
    },
    async vote(id, who, dir) {
      const e = st.events[id]; if (!e) return;
      e.up = (e.up || []).filter((x) => x !== who); e.down = (e.down || []).filter((x) => x !== who);
      if (dir === 'up') e.up.push(who); if (dir === 'down') e.down.push(who);
      emit();
    },
    async addComment(ev, who, text) {
      st.comments[rid()] = { eventId: ev.id, who, text, at: Date.now() };
      log({ who, action: 'comment', eventId: ev.id, text, title: ev.title }); emit();
    },
    async deleteComment(id) { delete st.comments[id]; emit(); },
    async stern(who, n) { st.fun.stern = st.fun.stern || {}; st.fun.stern[who] = (st.fun.stern[who] || 0) + n; emit(); },
    async setMain(who, champ) { st.fun.mains = st.fun.mains || {}; st.fun.mains[who] = champ; emit(); },
    async setFun(obj) { Object.assign(st.fun, deep(st.fun, obj)); emit(); },
    onColl: (n, cb) => { st[n] = st[n] || {}; csubs.push([n, null, cb]); setTimeout(emit, 0); return () => {}; },
    onDoc: (n, id, cb) => { st[n] = st[n] || {}; csubs.push([n, id, cb]); setTimeout(emit, 0); return () => {}; },
    async get(n, id) { return st[n] && st[n][id] ? JSON.parse(JSON.stringify(st[n][id])) : null; },
    async tx(n, id, fn, logEntry) {
      st[n] = st[n] || {};
      const patch = fn(st[n][id] ? JSON.parse(JSON.stringify(st[n][id])) : null);
      if (!patch) return false;
      st[n][id] = deep(st[n][id] || {}, patch);
      if (logEntry) log({ ...logEntry, itemId: id }); emit(); return true;
    },
    ts: () => Date.now(),
    async put(n, id, data, logEntry, merge = true) {
      id = id || rid(); st[n] = st[n] || {};
      st[n][id] = merge ? deep(st[n][id] || {}, data) : data;
      if (logEntry) log({ ...logEntry, itemId: id }); emit(); return id;
    },
    async del(n, id, logEntry) { delete st[n][id]; if (logEntry) log({ ...logEntry, itemId: id }); emit(); },
    async voteIn(n, id, who, dir) {
      const e = st[n][id]; if (!e) return;
      e.up = (e.up || []).filter((x) => x !== who); e.down = (e.down || []).filter((x) => x !== who);
      if (dir === 'up') e.up.push(who); if (dir === 'down') e.down.push(who); emit();
    },
    async person(name, who, add) {
      const p = new Set(st.fun.people || []); add ? p.add(name) : p.delete(name); st.fun.people = [...p];
      log({ who, action: add ? 'person-add' : 'person-del', name }); emit();
    },
    async setFunLogged(obj, logEntry) {
      for (const [k, v] of Object.entries(obj)) st.fun[k] = v && typeof v === 'object' && !Array.isArray(v) ? { ...(st.fun[k] || {}), ...v } : v;
      if (logEntry) log(logEntry); emit();
    },
  };
}

export function createStore(cfg, key) {
  if (cfg && cfg.apiKey) return firestoreStore(cfg, key);
  return DEMO || (DEMO = demoStore()); // im Demo-Modus teilen sich alle Schlüssel einen Speicher
}
let DEMO = null;
