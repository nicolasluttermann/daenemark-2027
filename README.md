# Dänemark 2027 · LAN-Woche

Planungs-Website für die LAN-Woche (29.03.–05.04.2027). Läuft auf GitHub Pages, Daten in Firebase Firestore (Projekt `daenemark-2027`).

- `config.js`: Firebase-Verbindung und Prüfwert des Gruppenpassworts (neuen Wert mit `passwort.html` erzeugen; neues Passwort = leerer Kalender).
- `firestore.rules`: Sicherheitsregeln (in der Firebase-Konsole hinterlegt).
- `_quellcode/`: Quellcode; `app.bundle.js` entsteht mit `esbuild _quellcode/app.js --bundle --minify --format=esm --outfile=app.bundle.js` (braucht `npm i firebase esbuild`).

League of Legends und alle Champion-Bilder gehören Riot Games. Diese Seite ist nicht von Riot Games unterstützt.

## Rangliste (Riot-Daten)
- `scripts/riot-sync.mjs` holt Rang, LP und Ranked-Spiele von der Riot-API und schreibt sie nach Firestore (`meta/stats`).
- `scripts/riot-live.mjs` + `.github/workflows/live.yml`: prüft alle 3 Minuten, wer gerade im Spiel ist (meta/live).
- `.github/workflows/riot.yml` startet das stündlich (vor der LAN effektiv alle 6 Stunden).
- Benötigte Repo-Secrets: `RIOT_KEY` (Personal API Key von developer.riotgames.com) und `LAN_PASSWORD` (das Gruppenpasswort; bei Passwortwechsel mitändern).
- Riot-IDs trägt jeder selbst auf der Seite unter „Rangliste“ ein.

## pYo-Score-Challenge
- Rechenlogik: `_quellcode/challenge.mjs` (wird von der Website und von `scripts/riot-sync.mjs` benutzt).
- Einstellungen: `config.js` → `challenge` (Zeitraum, `virtualWins`, `virtualGames`, `minGames`). Danach in `index.html` die Zahl bei `config.js?v=` erhöhen.
- Daten: Firestore `meta/challenge` (alle gewerteten Solo/Flex-Spiele der Hauptaccounts, Höchst- und aktueller Rang, Tagesstände).
- Tests: `node --test scripts/test/*.test.mjs` (laufen auch automatisch als GitHub Action „Tests“).

## Community: Power Rankings und Spielerkarten
- Rechenlogik: `_quellcode/community.mjs` (Borda-Wertung, Rundenstatus, Kartenwerte, OVR, Stufen), Oberfläche in `_quellcode/app.js`.
- Schalter und Admin: `#admin` (nur Nicolas). Runden legt der Admin unten auf `#power-ranking` bzw. `#spielerkarten` an: Entwurf → Planen → öffnet/schließt sich zur eingestellten Zeit → Prüfen und veröffentlichen (oder automatisch) → Archivieren. Eine gestartete Runde schaltet den Bereich für alle frei.
- Daten (Sammlung `meta`): `pr` und `cards` (Runden, veröffentlichte Ergebnisse), `prb-<runde>-<id>` (Stimmzettel einer Person), `cr-<runde>-<id>` (Kartenbewertungen einer Person), `pic-<id>` (Kartenfoto als Bild-Text, nur für Mitglieder).
- Kartenwerte zentral: `config.js` → optional `cards: { min, cap, weights: { MECH: 20, … }, tiers: [...] }`; sonst gelten die Werte in `community.mjs`.
- Vertraulichkeit: Die Seite zeigt nie einzelne Stimmen. Firestore prüft aber nur das Gruppenpasswort, nicht die Person. Wer das Passwort kennt, kann Rohdaten technisch auslesen.
- Rückgängig: Runde abbrechen/verwerfen im Admin-Bereich; Funktion ausschalten über `#admin`.
