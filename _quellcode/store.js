// Datenhaltung: Firebase Firestore (echt) oder localStorage (Demo-Modus)
import { initializeApp } from 'firebase/app';
import {
  initializeFirestore, persistentLocalCache, collection, doc, onSnapshot, query, orderBy, limit,
  runTransaction, updateDoc, setDoc, deleteDoc, arrayUnion, arrayRemove, increment, deleteField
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
function firestoreStore(cfg, key) {
  const app = initializeApp(cfg);
  let db;
  try { db = initializeFirestore(app, { localCache: persistentLocalCache() }); }
  catch { db = initializeFirestore(app, {}); }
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
  };
}

// ---------- Demo (nur dieser Browser) ----------
function demoStore() {
  const K = 'dk27-demo';
  const load = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } };
  let st = Object.assign({ events: {}, comments: {}, log: {}, slots: {}, fun: {} }, load());
  const subs = { events: [], comments: [], log: [], fun: [] };
  const list = (o) => Object.entries(o).map(([id, v]) => ({ id, ...v }));
  const emit = () => {
    try { localStorage.setItem(K, JSON.stringify(st)); } catch {}
    subs.events.forEach((f) => f(list(st.events)));
    subs.comments.forEach((f) => f(list(st.comments)));
    subs.log.forEach((f) => f(list(st.log).sort((a, b) => b.at - a.at)));
    subs.fun.forEach((f) => f(st.fun));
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
    async setFun(obj) { Object.assign(st.fun, obj); emit(); },
  };
}

export function createStore(cfg, key) {
  if (cfg && cfg.apiKey) return firestoreStore(cfg, key);
  return demoStore();
}
