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
