// Gemeinsame Grundlage für die Community-Funktionen: Event-Konfiguration, Funktionsschalter, Teilnehmer-IDs, Profile.
// Reine Logik ohne Browser-Abhängigkeiten (auch in Node testbar).

export const EVENT_DEFAULTS = {
  id: 'dk2027',
  tz: 'Europe/Berlin',
  // alle Funktionen starten ausgeschaltet; der Admin schaltet sie einzeln frei (oder ein Meilenstein tut es)
  features: { power: false, cards: false, h2h: false, market: false, milestones: false },
  allOpen: false, // „Alle fünf Bereiche sofort verfügbar“: betrifft nur die Sichtbarkeit
};
export const FEATURES = [
  { id: 'power', t: 'Power Rankings', route: 'power-ranking', d: 'Wen würdest du zuerst ins Team holen? Die Gruppe sortiert sich gegenseitig.' },
  { id: 'cards', t: 'Spielerkarten', route: 'spielerkarten', d: 'Eigene pYo-Sammelkarten mit Werten, die ihr euch gegenseitig gebt.' },
  { id: 'h2h', t: 'Head-to-Head', route: 'duell', d: 'Zwei Spieler, dieselben Daten. Wer carried hier eigentlich wen?' },
  { id: 'market', t: 'pYo Börse', route: 'prognosen', d: 'Prediction Market: Tipps mit virtuellen pYo Coins, ohne echtes Geld.' },
  { id: 'milestones', t: 'Road to Houstrup', route: 'meilensteine', d: 'Bis zur Anreise schalten sich Schritt für Schritt neue Inhalte frei.' },
];
export const ROLES = [
  { id: 'TOP', t: 'Top' }, { id: 'JGL', t: 'Jungle' }, { id: 'MID', t: 'Mid' }, { id: 'ADC', t: 'Bot/ADC' }, { id: 'SUP', t: 'Support' },
];
export const ROLE_IDS = ROLES.map((r) => r.id);
export const roleName = (id) => (ROLES.find((r) => r.id === id) || {}).t || '';
export const FLAGS = ['🇩🇪', '🇩🇰', '🇦🇹', '🇨🇭', '🇳🇱', '🇵🇱', '🇹🇷', '🇮🇹', '🇪🇸', '🇬🇷', '🇭🇷', '🇷🇺', '🇺🇦', '🇬🇧', '🇺🇸', '🏴‍☠️'];

export function eventCfg(doc) {
  const d = doc && typeof doc === 'object' ? doc : {};
  return { ...EVENT_DEFAULTS, ...d, features: { ...EVENT_DEFAULTS.features, ...(d.features || {}) } };
}

// URL-sichere, stabile Kennung aus dem Namen (Name ändert sich bei uns nie, neue Leute bekommen automatisch eine)
export function slug(name) {
  return String(name || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
}
// Namen -> IDs, eindeutig auch bei gleichem Slug
export function idMap(names) {
  const byName = {}, byId = {};
  for (const n of names) { let id = slug(n), k = 2; while (byId[id]) id = slug(n) + '-' + k++; byName[n] = id; byId[id] = n; }
  return { byName, byId };
}

// Profil prüfen und bereinigen (nur bekannte Felder, Rollen ohne Widersprüche)
export function cleanProfile(p) {
  const x = p && typeof p === 'object' ? p : {};
  const r = (v) => (ROLE_IDS.includes(v) ? v : '');
  const main = r(x.main), second = r(x.second) !== main ? r(x.second) : '';
  const list = (a) => [...new Set((Array.isArray(a) ? a : []).filter((v) => ROLE_IDS.includes(v)))];
  const no = list(x.no).filter((v) => v !== main && v !== second);
  const also = list(x.also).filter((v) => v !== main && v !== second && !no.includes(v));
  return {
    main, second, fill: !!x.fill, also, no,
    flag: FLAGS.includes(x.flag) ? x.flag : '',
    nick: String(x.nick || '').replace(/\s+/g, ' ').trim().slice(0, 24),
    hideFun: !!x.hideFun,
  };
}
export function profileErrors(p) {
  const e = [];
  if (p.main && p.second && p.main === p.second) e.push('Haupt- und Nebenrolle müssen verschieden sein.');
  if ((p.no || []).some((v) => v === p.main || v === p.second)) e.push('Eine ausgeschlossene Rolle kann nicht Haupt- oder Nebenrolle sein.');
  if ((p.no || []).length >= 5) e.push('Mindestens eine Rolle muss möglich bleiben.');
  return e;
}
