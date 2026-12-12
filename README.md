# Dänemark 2027 · LAN-Woche

Planungs-Website für die LAN-Woche (29.03.–05.04.2027). Läuft auf GitHub Pages, Daten in Firebase Firestore (Projekt `daenemark-2027`).

- `config.js`: Firebase-Verbindung und Prüfwert des Gruppenpassworts (neuen Wert mit `passwort.html` erzeugen; neues Passwort = leerer Kalender).
- `firestore.rules`: Sicherheitsregeln (in der Firebase-Konsole hinterlegt).
- `_quellcode/`: Quellcode; `app.bundle.js` entsteht mit `esbuild _quellcode/app.js --bundle --minify --format=esm --outfile=app.bundle.js` (braucht `npm i firebase esbuild`).

League of Legends und alle Champion-Bilder gehören Riot Games. Diese Seite ist nicht von Riot Games unterstützt.
