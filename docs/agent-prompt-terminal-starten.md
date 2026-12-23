Du hilfst mir, das „Market Terminal“ auf meinem Rechner herunterzuladen, zu starten und zu bedienen. Ich bin kein IT-Profi: Erkläre jeden Schritt kurz und auf Deutsch. Frag mich, bevor du etwas installierst oder Dateien außerhalb des Projektordners änderst.

## 1. Was das ist

- Ein Finanzterminal im Stil von Bloomberg (Kurse, Charts, Bilanzen, Makro, News, Depot).
- Es läuft als kleiner Server auf meinem eigenen Rechner (FastAPI-Backend in Python, Oberfläche mit React/Vite) und öffnet sich im Browser bzw. als eigenes Fenster unter http://127.0.0.1:8000.
- Quellcode (öffentlich): https://github.com/Cluster350/market-terminal, Branch `main`.
- Ohne API-Schlüssel startet es im **Demo-Modus** mit erfundenen Firmen und synthetischen Kursen. Das reicht zum Ausprobieren.

## 2. Voraussetzungen prüfen

- **Python 3.11 oder neuer:** prüfen mit `python --version` (Windows) bzw. `python3 --version`. Fehlt Python, sag mir, dass ich es von python.org installieren soll; unter Windows dabei „Add python.exe to PATH“ anhaken.
- **Node.js 18 oder neuer (LTS):** prüfen mit `node --version`. Fehlt Node.js, verweise mich auf nodejs.org.
- **Git** ist praktisch, aber nicht nötig: Ohne Git geht auch auf GitHub „Code → Download ZIP“ und dann entpacken.

## 3. Herunterladen

Mit Git:
```
git clone https://github.com/Cluster350/market-terminal.git
cd market-terminal
```
Gibt es den Ordner schon: dort `git pull` ausführen. Vorher das laufende Terminal beenden (siehe Abschnitt 5).

## 4. Starten

- **Windows:** Im Projektordner `Market Terminal starten.vbs` per Doppelklick starten, oder per Befehl `wscript "Market Terminal starten.vbs"`.
  - Der erste Start richtet alles ein (Python-Umgebung, Pakete, Oberfläche bauen) und dauert einige Minuten.
  - Danach liegt auf dem Desktop das Symbol „Market Terminal“.
  - Zur Fehlersuche gibt es `werkzeuge\Starten mit Fenster.bat`, das alle Meldungen zeigt. Bei Fehlern steht das Protokoll in `market-terminal.log`.
- **Mac/Linux:** Im Projektordner `./start.sh` ausführen. Das Skript legt `backend/.venv` an, installiert die Pakete, baut `frontend/dist` und startet den Server.

**Prüfen, ob der Server läuft:**
- Rufe http://127.0.0.1:8000/api/status auf. Die Antwort muss JSON sein.
- Öffne dann http://127.0.0.1:8000 im Browser.
- Unten rechts in der Statuszeile steht „Stand …“ (derselbe Text wie in http://127.0.0.1:8000/BUILD-VERSION). Er muss zum neuesten Stand auf GitHub passen (Datei `frontend/public/BUILD-VERSION`).

## 5. Beenden

- **Windows:** `Market Terminal beenden.bat` ausführen. Nur das Fenster zu schließen reicht nicht, denn der Server läuft im Hintergrund weiter (wegen der Kursalarme).
- **Mac/Linux:** Den Prozess von `start.sh` beenden (Strg+C).

## 6. Echte Daten (nur wenn ich das möchte)

- **Windows:** Die Datei `.env` legt der erste Start selbst an – nicht überschreiben. **Mac/Linux:** `start.sh` legt sie beim ersten Start ebenfalls aus `.env.example` an.
- Den EODHD-API-Schlüssel trage ich **selbst** hinter `EODHD_API_KEY=` ein. Bitte mich nie, den Schlüssel in den Chat zu schreiben, und lies ihn nicht aus. `.env` darf nie in Git landen.
- Danach `werkzeuge\EODHD pruefen.bat` (Windows) ausführen und das Terminal neu starten.
- **KI (optional):**
  - `LLM_MODE=auto` nutzt LM Studio, wenn es läuft, sonst die regelbasierte Demo-KI.
  - Claude als KI ist in `.env.example` beschrieben.

## 7. Bedienung – das Wichtigste

**Seiten:**

| Taste | Seite | Inhalt |
|---|---|---|
| Alt+1 | AKTIE | Kurschart GP, Firmenprofil DES, Bilanzen FA, Firmen-News CN |
| Alt+2 | MAKRO | Weltkarte WMAP, Weltindizes WEI, Zinskurven GC, Stimmung STIM |
| Alt+3 | SCREENER | Aktien-Screener EQS, Heatmap IMAP, Top-Bewegungen MOST |
| Alt+4 | NEWS | News TOP, Morgenbriefing BRIEF, KI-Fragen ASK |
| Alt+5 | DEPOT | Depot PORT, Risiko RISK (Kursalarme ALRT über die Befehlszeile oder als weiteres Fenster) |

**Befehlszeile:** Die Taste `/` springt hinein. Dann tippen und Enter drücken.

| Eingabe | Wirkung |
|---|---|
| `NWND US` | Wertpapier wählen (Demo-Firma). Echte Ticker sind z. B. `AAPL US` oder `SAP GR`. |
| `NWND US GP` | Kurschart des Werts. Ebenso `FA` (Bilanzen mit Bilanzbild), `DES`, `CN`, `OMON` (Optionen), `TPO` |
| `GC`, `WMAP`, `FCTR`, `RRG`, `ECO`, `STIM`, `FWD` | Makro-Funktionen ohne Wertpapier |
| `HELP` | alle Funktionen mit Erklärung |
| Firmenname + Enter | öffnet die Firma direkt |

**Bedienung im Panel:**
- Alt+M vergrößert ein Panel oder verkleinert es wieder.
- Alt+Pfeiltasten wechseln das aktive Panel.
- Esc führt zurück zur Befehlszeile.
- Jedes Panel hat oben ein Auswahlfeld für die Funktion.
- **CSV** oben rechts speichert alles, was das Panel zeigt, für Excel. Umschalt+Klick legt es in die Zwischenablage.
- **⧉ FENSTER** öffnet die Seite auf einem zweiten Monitor. **◇ FIX** hält ein Panel auf seinem Wertpapier fest.

**Depot (Alt+5):**
- „+ Position“ legt eine Position an. „Import“ nimmt CSV-Zeilen wie `Ticker; Stück; Einstandskurs; Kaufdatum` an, auch direkt aus Excel kopiert.
- „Export CSV“ sichert das Depot, mit Kasse.

**Weitere Hilfe:** Im Terminal erklären Tooltips über jeder Zahl, was sie bedeutet. Ausführliche Doku steht in `README.md` im Projektordner.

## 8. Regeln für dich als Agent

- Nur lokal arbeiten: Der Server bindet an 127.0.0.1. Gib ihn nicht ins Netz frei und öffne keine Firewall-Ports.
- Keine Schlüssel auslesen, ausgeben oder committen.
- Nichts nach GitHub pushen, außer ich bitte ausdrücklich darum.
- Wenn ein Schritt fehlschlägt: Zeig mir die letzten Zeilen aus `market-terminal.log` bzw. aus der Konsole. Erkläre dann in einfachen Worten, was los ist und was ich tun kann.
- Das Terminal gibt keine Anlageberatung. Antworte auch du nicht mit Kauf- oder Verkaufsempfehlungen.
