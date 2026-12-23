# Entwicklung – Aufbau, Regeln, Prüfungen

Für alle, die am Code arbeiten. Bedienung und Start stehen in der [README](../README.md).

## Aufbau in einem Bild

```
Browser (frontend/)                 React 18 · TypeScript (strict) · Vite · lightweight-charts · ECharts
  shell/     Kopfzeile, Befehlszeile, Statuszeile, Startprotokoll, Alarm- und News-Signal
  screens/   eine Datei je Themenbereich; jede Funktion (GP, FA, STIM …) ist eine Komponente
  lib/       Datenabruf (React Query), Rechenfunktionen ohne React, Formate, Glossar
  state/     Arbeitsbereiche, Panels, Verknüpfung mehrerer Fenster (localStorage)
  theme/     palette.ts + terminal.css – die einzigen Stellen mit Farbwerten
     │  REST /api/* · Server-Sent Events /api/stream (Echtzeitkurse) und /api/remote/events (Stream Deck)
Server (backend/app/)               FastAPI · Python 3.11+
  api/          *_routes.py – dünne Endpunkte: Eingaben prüfen, Dienst aufrufen, Modell zurückgeben
  services/     terminal.py (Cache, Kurse, Makro, Screener), metrics.py (Rendite, Schwankung, RSI …), tickers.py
  providers/    demo.py (synthetische Daten im EODHD-Rohformat) · eodhd.py (echte Daten) · base.py (Kataloge)
  eodhd/        client.py (Wiederholung, Tagesbudget, Fehlerübersetzung) · mapping.py (Rohdaten → Modelle)
  Fachpakete    portfolio, alerts, valuation, intrinsic (DCF), forecast, sentiment, rotation, seasonality,
                crypto, factors, realtime, ai (KI-Werkzeuge, LM Studio / Claude / Demo-KI)
  deck.py       Stream Deck: Datenpaket für Tasten, Fernsteuerung des offenen Terminals
  notebook.py   Jupyter-Server für NB (liest über das Modul notebook/mt.py nur lesend)
     │  HTTPS, Schlüssel nur im Server
EODHD-API                           LM Studio (lokal) · Claude (über das Abo)
streamdeck/                         Plugin (Node 20): src/ → gebaut nach *.sdPlugin/bin/plugin.js
```

Demo- und Live-Modus laufen durch **dieselbe** Übersetzung (`eodhd/mapping.py`). Was die Demo zusätzlich weiß
(Name, Währung, Eilmeldung …), ergänzt `services/terminal.py` für beide Modi gleich – sonst sieht das Terminal mit
echten Daten anders aus als in der Demo.

## Regeln, die überall gelten

| Thema | Regel | Wo |
|---|---|---|
| Sprache | Oberfläche, Fehlermeldungen, Kommentare deutsch, Anrede „Sie“. Code-Namen englisch, Felder der KI-Werkzeuge deutsch (`veraenderung_prozent`). | – |
| Zahlen | Nur über `lib/format.ts` (`fmt`, `fmtPct`, `fmtPrice`, `fmtBig`, `DASH`). Minus ist „−“, auf null Gerundetes ohne Vorzeichen. Python-Texte über `de()` (KI) bzw. `.replace(".", ",")`. | `lib/format.ts` |
| Einheiten | API liefert Prozent als Prozentzahl (`1.5` = 1,5 %), Anteile heißen `…Ratio`/`share` (0,015), Zinsänderungen in bp. Prozentpunkte heißen „Pp“. | `models.py` |
| Begriffe | Schwankung (nicht Vola), 1J (nicht 12M), Sektor (nicht Branche, außer Industry), Basiswährung = Depotwährung. | `lib/glossary.ts` |
| Farben | Grün/Rot/Gelb nur gut/schlecht/genauer hinsehen. Linien: `seriesStyle()` (c1–c6). Keine Hex-Werte in Ansichten – ein Test prüft das. | `theme/palette.ts` |
| Länder | ISO2 (`DE`, `GB`, `US`) in Kalender und Prognose, `UK` nur bei Zinskurven (EODHD-Kürzel), ISO3 in der Weltbank-Statistik. KI-Werkzeuge normalisieren über `_land_iso`. | `ai/tools.py` |
| Börsenzeiten | Eine Tabelle `HOURS` für Uhren, „Börse zu“ und Marktprofil. | `lib/session.ts` |
| Sektornamen | `app/sectors.py` und `SECTOR_DE` in `lib/format.ts` – ein Test hält beide gleich. | – |
| Fehler | Server wirft `TerminalError`-Unterklassen (`errors.py`) → `{error: {code, message}}`. Oberfläche zeigt sie mit `ErrorState`, Hinweise je `code` in `ERROR_HINTS`. | `components/ui.tsx` |
| Laden | `<Q q={query}>…</Q>`: Fehler beim Nachladen lassen vorhandene Daten stehen. | `components/ui.tsx` |
| Export | Jede Tabelle/Grafik ist über `useCsvExport` bzw. `data-csv` exportierbar; Zahlen werden für Excel zurückgewandelt. | `lib/exporter.ts` |
| Sicherheit | Nur `127.0.0.1`; schreibende Endpunkte nur von der eigenen Seite (`main.py: access_problem`). KI und Notebook nur lesend. Schlüssel nie ins Repository, nie in Antworten. | `main.py` |

## Neue Funktion einbauen (Checkliste)

1. **Server:** Fachpaket `backend/app/<thema>/` (`models.py`, `service.py`, `calc.py` für reine Rechnung),
   Endpunkte in `api/<thema>_routes.py`, in `main.py` einhängen. Daten über `Terminal`/`Provider`, nie direkt EODHD.
2. **Demo:** dieselben Rohdaten in `providers/demo.py` erzeugen, damit Tests und statische Demo laufen.
3. **Oberfläche:** `lib/<thema>.ts` (Typen + `xxxApi` + `useXxx`-Hooks), Ansicht in `screens/<thema>.tsx`
   (benannter Export mit dem Funktionskürzel), Eintrag in `FUNCTIONS` (`lib/commands.ts`) und `SCREENS`
   (`screens/index.ts`), Platz im `pool` einer Seite (`state/workspace.tsx`).
4. **Texte:** Hilfe-Zeile in `FUNCTIONS`, Fachbegriffe ins Glossar, Abschnitt in der README.
5. **KI (optional):** lesendes Werkzeug in `ai/tools.py`, Verweis auf die Funktion in `agent.py` (`fn_for`).
6. **Tests:** `backend/tests/test_<thema>.py` und `frontend/src/lib/<thema>.test.ts` neben dem Modul.
7. **Stand:** `frontend/public/BUILD-VERSION` hochsetzen – die Startdateien bauen die Oberfläche dann neu,
   die Statuszeile zeigt den Stand.

## Prüfen vor dem Hochladen

```bash
cd backend  && .venv/bin/ruff check . && .venv/bin/pytest          # Prüfregeln + Tests (Demo-Daten)
cd frontend && npm run typecheck && npm run lint && npm test && npx vite build
cd streamdeck && npm test && node build.mjs                        # nur wenn das Plugin geändert wurde
```

Dieselben Schritte laufen bei jedem Hochladen auf GitHub (`.github/workflows/tests.yml`).
Werkzeuge: `pip install -r backend/requirements-dev.txt` (pytest, ruff), im Frontend `npm ci`.

## Tests

- Neben dem Modul: `lib/x.test.ts`, `backend/tests/test_<thema>.py`.
- `backend/tests/regressions/` sichert Befunde aus Prüfrunden ab (siehe dortige README).
- `test_kongruenz.py` prüft, dass Demo- und Live-Weg dieselben Felder füllen und Tabellen in Server und
  Oberfläche gleich sind.

## Bewusst (noch) nicht vereinheitlicht

- **Datenabruf im Frontend:** Ältere Kernfunktionen liegen gesammelt in `lib/api.ts` + `lib/queries.ts`, neuere
  Fachbereiche haben `xxxApi` und Hooks in `lib/<thema>.ts`. Neue Funktionen bitte nach dem zweiten Muster.
- **`providers/demo.py`** ist groß (ein Generator für alle Rohdaten); Aufteilen lohnt erst bei größeren Umbauten.
- **Formatierung:** `ruff format` ist eingerichtet, aber nicht auf den Bestand angewandt (kompakte Tabellenzeilen).
