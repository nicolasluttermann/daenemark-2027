# Dänemark 2027 · LAN-Woche

Planungs-Website für die LAN-Woche (29.03.–05.04.2027). Läuft auf GitHub Pages, Daten in Firebase Firestore (Projekt `daenemark-2027`).

- `config.js` enthält die öffentlichen Dienstkonfigurationen. Bilder, Intro und Profilvorgaben liegen verschlüsselt in separaten Dokumenten der bestehenden Firestore-Gruppe. Die Anmeldung gilt für den aktuellen Tab. Auch die Gastansicht setzt das Gruppenpasswort voraus.
- Bei einem Passwortwechsel auch Firestore-Daten migrieren, Gruppeninhalte neu verschlüsseln und das Secret aktualisieren. Die einmalige Übernahme aus der früheren Website prüft alle Medien nach dem Speichern. Es werden keine Originale in den aktuellen Projektstand aufgenommen.
- `firestore.rules` muss separat in Firebase veröffentlicht werden. Der frühere Gastbereich ist dort gesperrt. `scripts/retire-public-mirror.mjs` leert ausschließlich die vier alten Kopien. Die Gruppenmitglieder teilen sich den Datenzugang. Die Gastansicht ist innerhalb der Gruppe eine Einschränkung der Bedienoberfläche.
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
- Schalter und Admin: `#admin` (nur für den Admin). Runden legt der Admin unten auf `#power-ranking` bzw. `#spielerkarten` an: Entwurf → Planen → öffnet/schließt sich zur eingestellten Zeit → Prüfen und veröffentlichen (oder automatisch) → Archivieren. Eine gestartete Runde schaltet den Bereich für alle frei.
- Daten (Sammlung `meta`): `pr` und `cards` (Runden, veröffentlichte Ergebnisse), `prb-<runde>-<id>` (Stimmzettel einer Person), `cr-<runde>-<id>` (Kartenbewertungen einer Person), `pic-<id>` (Kartenfoto als Bild-Text, nur für Mitglieder).
- Kartenwerte zentral: `config.js` → optional `cards: { min, cap, weights: { MECH: 20, … }, tiers: [...] }`; sonst gelten die Werte in `community.mjs`.
- Vertraulichkeit: Die Seite zeigt nie einzelne Stimmen. Firestore prüft aber nur das Gruppenpasswort, nicht die Person. Wer das Passwort kennt, kann Rohdaten technisch auslesen.
- Rückgängig: Runde abbrechen/verwerfen im Admin-Bereich; Funktion ausschalten über `#admin`.

## Community: Head-to-Head
- Seite `#duell`, `#duell/<id>` oder `#duell/<id-a>/<id-b>` (Link teilbar, nur für angemeldete Mitglieder). Einstieg über das League-Menü (sobald freigeschaltet) oder „Vergleichen“ auf einer Spielerkarte.
- Rechenlogik: `_quellcode/h2h.mjs` (Kennzahlen, direkte Duelle, Zeiträume), Tests in `scripts/test/h2h.test.mjs`.
- Daten: nur bereits synchronisierte Spiele. Challenge-Zeiträume aus `meta/challenge` (gewertete Solo/Duo- und Flex-Spiele der Hauptaccounts), LAN-Woche aus `stats.matches`. Beides wird nie gemischt. Custom Games sind nicht dabei.
- Seit Etappe 3 speichert der Abgleich pro Challenge-Spiel zusätzlich Dauer, Team, CS, Schaden, Vision, Team-Kills und Position (nur Statistik, die Wertung bleibt unverändert). Wird das Dokument zu groß, lässt `riot-sync.mjs` diese Zusatzwerte für ältere Spiele weg.
- Ein- und ausschalten: `#admin` → Head-to-Head.

## Community: pYo Börse (Prediction Market)
- Seite `#prognosen`. Rechenlogik: `_quellcode/market.mjs` (Guthaben, Tipps, Pool-Abrechnung, Storno, Korrektur, Kontrolle), Tests in `scripts/test/market.test.mjs`.
- Daten in einem Dokument `meta/bank`: `mk` (Märkte), `bets` (je Markt und Person eine aktive Auswahl), `acc` (Startgutschrift 10.000, genau einmal), `jr` (Buchungsjournal als Text, nur anhängen), `sugg` (Vorschläge). Kontostände werden immer daraus abgeleitet.
- Jede Buchung läuft als Firestore-Transaktion mit Vorgangs-ID: doppelte Klicks oder Wiederholungen buchen nie doppelt, zwei Tabs können nicht überziehen.
- Tippschluss: Es zählt der Server-Zeitstempel. Kommt eine Änderung erst nach dem Schluss an, gilt die letzte rechtzeitige Version.
- Ablauf für den Admin: Markt anlegen (Entwurf) → Planen → nach Tippschluss „Abrechnen“ (Antwort, Begründung, Prüfsumme bestätigen). Ohne Gewinner, bei einseitigem oder leerem Pool wird automatisch storniert. Korrektur nur als Gegenbuchung; würde ein Konto ins Minus rutschen, wird blockiert und markiert.
- Sobald ein Markt geplant ist, ist die Börse für alle sichtbar. Ganz aus: alle Märkte stornieren bzw. als Entwurf lassen und den Schalter in `#admin` aus.
- Vertraulichkeit wie oben: Die Seite zeigt keine fremden Einsätze, technisch sind sie hinter dem Gruppenpasswort aber lesbar.
