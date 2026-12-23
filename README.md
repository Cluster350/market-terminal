# Market Terminal

Finanzterminal im Stil von Bloomberg Terminal und Reuters/LSEG Workspace auf Basis der
[EODHD-API](https://eodhd.com). Fünf Arbeitsbereiche:

| Seite | Panels | Inhalt |
|---|---|---|
| **1 AKTIE** | GP · DES · FA · CN | Kurschart, Firmenprofil mit Kennzahlen, Finanzberichte, Firmen-News |
| **2 MAKRO** | WMAP · WEI · GC · STIM | Weltkarte, Weltindizes, Zinskurven, Stimmung (ECO Wirtschaftskalender, FX, ECST, BWT Bewertungstrend über das Auswahlfeld) |
| **3 SCREENER** | EQS · IMAP · MOST | Aktien-Screener, Markt-Heatmap, Top-Bewegungen |
| **4 NEWS** | TOP · BRIEF · ASK | News-Terminal mit KI-Einordnung, Morgenbriefing, KI-Assistent |
| **5 DEPOT** | PORT · RISK | Eigenes Depot: Wert, Ergebnis, Aufteilung; Risiko mit Schwankung, Beta, VaR, Korrelationen; dazu ALRT (Kursalarme) |

Jedes Panel kann über sein Auswahlfeld oder die Befehlszeile jede Funktion zeigen; das Layout
jeder Seite ist umschaltbar (1, 2, 3 oder 4 Panels). Weitere Funktionen: HP (Kurshistorie),
ERN (Quartalszahlen/Earnings), DVD (Dividenden), ANR (Analysten), RV (Peer-Vergleich), DCF (innerer Wert), SAIS (Saisonalität),
OMON (Optionen), TPO (Market Profile), FWD (Terminkurse), EVTS (Earnings-Kalender), CMDT (Rohstoffe), SPRD (Zinsspreads),
ECST (Länderdaten), BWT (Bewertungstrend), RRG (Sektor-Rotation), FCTR (Faktoren), CRYP (Krypto), NB (Notebook),
ALRT (Kursalarme), W (Watchlist), HELP.

**Mehrere Monitore:** „⧉ FENSTER“ öffnet die aktuelle Seite, „⧉“ im Panelkopf eine einzelne
Funktion in einem eigenen Browserfenster. Wertpapier, Watchlist und Verlauf sind zwischen den
Fenstern verknüpft (über localStorage), „LINK“ löst ein Fenster davon; beim Wiederverknüpfen
übernimmt es das Wertpapier der anderen Fenster. „▬ LAUFBAND“ blendet das Laufband mit Indizes und
Watchlist oben ein oder aus – je Fenster, z. B. auf dem zweiten Monitor ohne Laufband; die Einstellung bleibt
auch nach dem Neuladen.

**Panels fixieren:** „◇ FIX“ im Panelkopf hält ein Panel auf seinem Wertpapier – etwa den Index
neben der Aktie oder BTP neben Bund. Befehle für das aktive, fixierte Panel ändern nur dieses.

**Start:** Beim ersten Öffnen einer Sitzung zeigt ein kurzes Startprotokoll die echten Ladeschritte
(Datenquelle, Indizes, Watchlist, Kalender, News); eine Taste überspringt es, bei „Bewegung
reduzieren“ entfällt es.

## Schnellstart unter Windows (ohne Vorkenntnisse)

Das Terminal ist keine `.exe`. Es läuft als kleiner Server auf dem eigenen Rechner und zeigt sich in einem eigenen
Fenster ohne Adressleiste, mit dem Symbol **MT** (orange auf schwarz) in der Taskleiste. Das gilt, wenn der
Standardbrowser Edge oder Chrome ist, denn dort liegen Watchlist und Layouts. Bei anderen Browsern öffnet sich ein
normaler Tab. Dieselbe Anleitung steht im Ordner in **`LIESMICH - so startest du das Terminal.txt`**.

Einmalig vorbereiten:
1. **Python** installieren: https://www.python.org/downloads/ – im Installer unten
   **„Add python.exe to PATH“** anhaken.
2. **Node.js** (LTS-Version) installieren: https://nodejs.org/ – einfach durchklicken.
3. Dieses Projekt herunterladen: auf GitHub grüner Knopf **„Code“ → „Download ZIP“**,
   ZIP-Datei entpacken (Rechtsklick → „Alle extrahieren“).

Starten:
4. Im entpackten Ordner **`Market Terminal starten`** doppelklicken.
   - Der erste Start richtet alles ein. Ein schwarzes Fenster zeigt den Fortschritt, das dauert einige Minuten.
     Danach öffnet sich das Terminal.
   - Dabei entsteht auf dem **Desktop das Symbol „Market Terminal“** (MT, orange auf schwarz) und im Startmenü der
     Ordner „Market Terminal“. **Ab dann nur noch das Desktop-Symbol doppelklicken.**
   - Warnt Windows („Der Computer wurde durch Windows geschützt“): „Weitere Informationen“ → „Trotzdem ausführen“.
   - Läuft das Terminal schon, öffnet ein Doppelklick nur sein Fenster.
5. Beenden: **`Market Terminal beenden`** doppelklicken (im Ordner oder im Startmenü). Nur das Fenster zu schließen
   reicht nicht: Das Terminal läuft im Hintergrund weiter und prüft die Kursalarme.

Ordner nach dem Entpacken (das Wichtige liegt oben):

| Datei / Ordner | Wofür |
|---|---|
| `Market Terminal starten` | starten (wie das Desktop-Symbol) |
| `Market Terminal beenden` | beenden |
| `LIESMICH - so startest du das Terminal.txt` | Anleitung zum Starten und Bedienen |
| `Market Terminal.ico` | das Symbol |
| `werkzeuge\Starten mit Fenster.bat` | Start mit sichtbarem Fenster, alle Meldungen, zur Fehlersuche |
| `werkzeuge\Desktop-Symbol anlegen.vbs` | Desktop-Symbol neu anlegen (z. B. nach dem Verschieben des Ordners) |
| `werkzeuge\EODHD pruefen.bat` | Datenzugang prüfen |
| `werkzeuge\KI pruefen.bat` | LM Studio prüfen |
| `werkzeuge\Prognose installieren.bat` | Zusatzpaket für die Prognose |
| `werkzeuge\Notebook installieren.bat` | Zusatzpaket für das Notebook (NB) |
| `notebook` | Modul `mt` und Beispiel-Notebook |
| `backend`, `frontend`, `docs` | Programm und Unterlagen – nichts anklicken nötig |

- **Normaler Browser-Tab statt eigenem Fenster:** in `.env` die Zeile `MT_APP_FENSTER=0` eintragen. Die Adresse ist
  http://127.0.0.1:8000.
- **Bei einem Fehler** öffnet sich das Protokoll `market-terminal.log` im Editor.

Echte Daten statt Demo:
6. Die Datei **`.env`** im Ordner mit dem Editor öffnen (Rechtsklick → „Öffnen mit“ → Editor),
   hinter `EODHD_API_KEY=` den Schlüssel von eodhd.com eintragen, speichern.
7. **`werkzeuge\EODHD pruefen.bat`** doppelklicken: prüft, ob alle Datenarten ankommen.
8. Terminal beenden und neu starten.

Mac/Linux: im Terminal in den Projektordner wechseln und `./start.sh` ausführen.

Neue Version installieren:
- Zuerst das laufende Terminal beenden (`Market Terminal beenden`) – sonst öffnet der Doppelklick nur das Fenster
  der alten Version, und die neue richtet sich nicht ein.
- Neue ZIP-Datei herunterladen und entpacken, die Datei **`.env`** aus dem alten Ordner in den
  neuen kopieren (sie enthält den Schlüssel) und dort `Market Terminal starten` doppelklicken.
  Das Desktop-Symbol zeigt danach automatisch auf den neuen Ordner.
- Wer die neue Version über den alten Ordner entpackt: Der Start erkennt die neue Version und baut
  Oberfläche und Pakete selbst neu.
- **Umstieg von älteren Versionen:** `Start-Windows.bat`, `Start-Windows-Hintergrund.vbs` und `Stop-Windows.bat` heißen
  jetzt `Market Terminal starten` bzw. `Market Terminal beenden`. Die Prüf- und Installationsdateien liegen im Ordner
  `werkzeuge`.

## Depot und Risiko (Seite 5 DEPOT)

**PORT** zeigt das eigene Depot: Depotwert, Ergebnis heute und seit Kauf, jede Position mit Kurs,
Wert, Gewicht und Gewinn/Verlust sowie die Aufteilung nach Sektoren, Ländern und Währungen.
- **＋ Position**: Ticker, Stückzahl, Einstandskurs und Kaufdatum (beides freiwillig) eintragen.
  Gibt es den Wert schon, werden Stück und Durchschnittskurs zusammengeführt. Negative Stückzahl
  = Leerverkauf. ✎ bearbeitet, ✕ löscht eine Position.
- **Import**: Liste einfügen, eine Zeile je Position (`SAP GR; 20; 182,50; 15.03.2024`), auch
  direkt aus Excel kopiert. **Export CSV** speichert das Depot als Datei für Excel – mit
  einer letzten Zeile „Kasse; Betrag; …; Basiswährung“. Beim Einlesen mit „Depot ersetzen“ wird die Kasse daraus
  übernommen (wenn sie in der Basiswährung des Depots ist).
- **Basis** wählt die Währung für alle Beträge (EUR, USD, CHF, GBP); Kurse in anderen Währungen
  werden umgerechnet. Mit Kaufdatum zählt das Ergebnis den Währungseffekt seit dem Kauf mit.
- **Kasse**: Bargeld bzw. Verrechnungskonto in Basiswährung.

**RISK** zeigt, wie riskant das Depot ist: Schwankung pro Jahr, Beta zum Vergleichsindex,
größter Rückgang im letzten Jahr, Value at Risk und Expected Shortfall (95 %, ein Tag), Rendite
gegen den Index, den **Risikoanteil** jeder Position (welche Werte das Risiko treiben) und die
Korrelationen der größten Positionen. Gerechnet wird mit den heutigen Stückzahlen über das letzte
Jahr (historische Simulation). Die Begriffe erklären sich per Tooltip und im Glossar (HELP).

Gespeichert wird das Depot auf dem eigenen Rechner im Benutzerordner unter `.market-terminal`
(Windows: `C:\Users\<Name>\.market-terminal\depot-eodhd.json`, im Demo-Modus `depot-demo.json`).
Es bleibt deshalb auch bei einer neuen Programmversion und nach „⟲ STANDARD“ erhalten. Im
Demo-Modus startet ein Muster-Depot zum Ausprobieren. Der KI-Assistent kann das Depot lesen
(„Wie riskant ist mein Depot?“), aber nicht verändern.

## Weltkarte (WMAP)

Die Weltkarte färbt rund 35 Länder nach einer Kennzahl ein; daneben steht die Rangliste.
- **Aktien:** Wertentwicklung des wichtigsten Index je Land heute, über 1 Woche, 1 Monat oder seit
  Jahresbeginn (grün steigend, rot fallend, in Landeswährung).
- **Zinsen:** Rendite der zehnjährigen Staatsanleihe, ihre Veränderung über einen Monat in
  Basispunkten (steigende Renditen rot) und die **Realrendite 10 J.** = Rendite minus letzte Jahresinflation.
  Das ist nicht der „Realzins“ der Weltbank in ECST (Kreditzins minus Teuerung) – die Werte weichen ab.
- **Konjunktur:** BIP-Wachstum, Inflation, Arbeitslosigkeit und Staatsschulden
  (Jahreswerte, Weltbank-Basis; grün = günstig, rot = ungünstig).
- Ausschnitte Welt, Europa, Amerika, Asien/Pazifik. Mit der Maus über ein Land zeigt Wert und
  Index bzw. Anleihe, ein Klick öffnet den Index- bzw. Renditechart (Konjunktur: ECST).
- Mit EODHD zeigt `werkzeuge\EODHD pruefen.bat`, ob alle Länderindizes und Anleihen im Plan
  enthalten sind; fehlende Länder bleiben auf der Karte grau.

## Optionen (OMON)

Für US-Aktien und -ETFs, z. B. `AAPL US OMON` (Demo: `NWND OMON`). Tagesenddaten.
- **Übersicht:** implizite Volatilität 30 Tage gegen die tatsächliche Schwankung (IV/HV: sind
  Optionen teuer?), **erwartete Bewegung** bis zum gewählten Verfall (Straddle-Preis), Put/Call-
  Verhältnis, Skew (25 Delta), Max Pain; Open Interest je Strike (Calls blau nach oben, Puts rosa
  nach unten), Volatilität nach Laufzeit, Strikes mit dem größten Open Interest als Widerstand
  bzw. Unterstützung, auffällige Umsätze (Volumen über Open Interest) und aktivste Kontrakte.
- **Kette:** Calls links, Strike in der Mitte, Puts rechts – Bid, Ask, letzter Preis, Volumen,
  Open Interest, IV und Delta, auf Wunsch alle Greeks; im Geld liegende Optionen hinterlegt,
  die Zeile am Geld markiert, Bereich ±10 %, ±20 % oder alle Strikes.
- **Volatilität:** Smile/Skew des Verfalls und alle Verfälle mit ATM-IV, erwarteter Bewegung,
  Skew, Put/Call und Max Pain (Klick wählt den Verfall).
- **Daten:** Bei EODHD sind Optionen ein **Zusatzprodukt** im Marketplace („US Stock Options
  Data API“, Anbieter Unicorn Bay), nur US-Werte, Tagesendstand; ein Abruf kostet 10 API-Calls
  je 1000 Kontrakte. `werkzeuge\EODHD pruefen.bat` zeigt, ob das Abo aktiv ist. Im Demo-Modus
  sind die Ketten berechnet – amerikanisch bewertet (Barone-Adesi/Whaley: kein Put unter seinem
  inneren Wert), mit Skew und höherer IV vor Quartalszahlen; Verfälle an US-Feiertagen am
  Handelstag davor.
- **Quartalszahlen:** Kachel mit dem nächsten Termin; der erste Verfall danach trägt ein **E**
  (Verfallsliste, Tabelle, Laufzeitkurve) – seine erwartete Bewegung enthält die Ereignisprämie.
- Gewählter Verfall bleibt je Wert gemerkt; Klick auf einen aktiven oder auffälligen Kontrakt
  öffnet dessen Kette, die Kette springt zur Zeile am Geld.
- Der KI-Assistent kann den Optionsmarkt einer Aktie lesen („Was preisen die Optionen für NWND
  ein?“).

## Terminkurse (FWD) und Futures

EODHD liefert keine Börsen-Futures und keine Devisen-Terminkurse. FWD **berechnet** deshalb, was
sich sauber aus Kassakursen und Zinskurven ableiten lässt, und kennzeichnet es so:
- **Devisen:** Terminkurse 1 Woche bis 2 Jahre, Swap-Punkte und Auf-/Abschlag pro Jahr nach der
  Zinsparität (die Währung mit dem niedrigeren Zins notiert per Termin teurer), mit Terminkurve.
- **Absicherung:** Was es pro Jahr kostet (−) oder bringt (+), Fremdwährungsanlagen gegen die
  Heimatwährung (EUR, USD, CHF oder GBP) abzusichern. Das Depot (PORT) zeigt dasselbe für seine
  Fremdwährungen und den Effekt einer vollständigen Absicherung.
- **Zinsen:** Vom Anleihemarkt eingepreiste künftige Zinsen (1Y1Y, 5Y5Y, 10Y10Y und die
  Einjahreszinsen der nächsten 15 Jahre) mit Veränderung zum Vormonat.

Als Zinsen dienen die Renditen kurzlaufender Staatsanleihen (3 Monate bis 2 Jahre). Echte
Futures (Index, Rohstoffe, Zinsen) sind mit der IBKR-Anbindung geplant: `docs/PLAN-FUTURES.md`.

## Echtzeit-Kurse und Intervalle

- **Intervalle:** In 1T und 5T wählt der Kurschart (GP) **1 Min, 5 Min, 15 Min oder 1 Std**
  (15 Minuten aus 5-Minuten-Kerzen gebildet). Die Einstellung bleibt gespeichert.
- **Echtzeit (Paket All-In-One):** Über den EODHD-WebSocket laufen **US-Aktien** (mit Vor- und
  Nachbörse), **europäische Aktien** (Cboe Europe: 18 Börsen, z. B. Xetra, London, Paris,
  Amsterdam, Schweiz), **Devisen** und **Krypto** in Echtzeit. Kopfzeilen, Watchlist, Depot,
  Alarme und die **laufende Kerze** im Chart folgen jedem Abschluss; im Chart steht „● Echtzeit“.
  Standardmäßig höchstens 50 Werte gleichzeitig: zuerst die geöffneten Panels, dann Alarme und
  Depot.
- **Ohne Strom (Indizes, Anleihen, Rohstoffe, Werte über der Grenze):** Das Terminal fragt die
  verzögerten Kurse minütlich ab, die laufende Kerze folgt mit Rückstand („verzögert“). Ist der
  Europa-Strom im Paket nicht enthalten, laufen europäische Werte automatisch verzögert weiter.
- **Minutenkerzen des laufenden Tages** liefert EODHD erst Stunden nach Börsenschluss; was der
  Strom seit dem Start des Terminals gesehen hat, füllt diese Lücke.
- **Demo:** ein simulierter Strom (jede Sekunde ein Kurs) mit denselben Regeln: Aktien, Devisen
  und Krypto live, Indizes verzögert.
- `werkzeuge\EODHD pruefen.bat` zeigt, ob Minutendaten und der WebSocket mit dem eigenen Schlüssel
  freigeschaltet sind (US, Europa, Devisen). `REALTIME=off` in der `.env` schaltet den Strom ab.

## Volumenprofil und Market Profile

- **VP im Kurschart (GP):** Häkchen „VP“ zeigt am rechten Rand, wie viel Umsatz auf jeder
  Preisstufe im gewählten Zeitraum lief (grün aus steigenden, rot aus fallenden Kerzen). Orange
  ist der **POC** (Preis mit dem meisten Umsatz), kräftig die **Value Area** mit 70 % des
  Volumens; POC, VAH und VAL stehen zusätzlich als Linien an der Preisachse. In 1T und 5T aus
  den Intraday-Kerzen des gewählten Intervalls, in längeren Zeiträumen aus Tageskerzen geschätzt.
- **TPO (Market Profile)**, z. B. `SAP GR TPO` oder `MP`: je Handelstag ein Profil aus
  30-Minuten-Buchstaben (A = erste halbe Stunde). Blau die erste Stunde (Initial Balance),
  hinterlegt die Value Area, orange der POC, ◆ der Schlusskurs, grüne Kante die Eröffnung.
  1, 3, 5 oder 10 Tage nebeneinander, Auflösung fein/mittel/grob, umschaltbar auf Volumen je
  Preisstufe. Darunter je Tag Eröffnung, Hoch, Tief, Schluss, erste Stunde, POC, Value Area,
  Volumen und die Lage der Eröffnung zur Value Area des Vortags (über/in/unter).
- Grundlage sind 5-Minuten-Kerzen (mit EODHD bis 10 Handelstage; „nur Haupthandel“ blendet vor-
  und nachbörslichen Handel aus). Echte Tick- oder Orderbuchdaten liefert EODHD nicht; die
  Verteilung innerhalb einer 5-Minuten-Kerze ist deshalb eine Annäherung. Devisen haben bei EODHD
  kein Volumen – dort gibt es nur die Buchstaben-Ansicht.

## Kursmarken und Alarme (ALRT)

Im Kurschart: **„＋ Marke“** setzt eine Marke mit Alarm, **„＋ Linie“** nur
eine Linie ohne Alarm (nach „＋ Marke“ setzt Umschalt+Klick ebenfalls eine Linie). Marken lassen sich mit der Maus **verschieben** (Linie greifen, Zeiger ↕).
Liegen Beschriftungen an der Preisachse zu dicht, bleibt nur die Linie; der Wert steht in der
Markenleiste unter dem Chart.

- **Im Chart (GP):** „＋ Marke“ drücken und in den Chart auf die gewünschte Höhe klicken. Die
  Linie erscheint sofort, mit Alarm (🔔). Liegt die Marke über dem Kurs, meldet sie sich beim
  Steigen darüber, sonst beim Fallen darunter. Unter dem Chart stehen alle Marken des Werts:
  🔔/🔕 schaltet den Alarm an oder aus (die Linie bleibt), ↻ schaltet einen ausgelösten Alarm
  wieder scharf, × löscht. Esc bricht das Setzen ab.
- **In ALRT:** Alarme anlegen („Kurs steigt über“, „Kurs fällt unter“, „Tagesplus/Tagesminus ab
  %“, „Kursmarke ohne Alarm“), mit Notiz. Die Liste zeigt Kurs, Abstand zur Marke und wann ein
  Alarm ausgelöst hat; darunter das Protokoll aller Auslösungen.
- **Meldung:** Der Server prüft im Hintergrund (Demo alle 15 s, EODHD jede Minute, einstellbar
  mit `ALERT_INTERVAL_SECONDS`), solange das schwarze Fenster offen ist. Ein ausgelöster Alarm
  erscheint unten rechts mit Ton, auf Wunsch auch als Windows-Benachrichtigung („Desktop-Hinweise
  erlauben“ in ALRT). Er meldet sich einmal und steht dann auf „ausgelöst“, bis man ihn wieder
  scharf schaltet. In der Statusleiste steht, wie viele Alarme scharf sind.
- Gespeichert wird wie das Depot im Benutzerordner (`.market-terminal\alarme-eodhd.json`).
  Jede Prüfung kostet bei EODHD je Wert mit scharfem Alarm einen API-Call; die Kurse sind meist
  15–20 Minuten verzögert.

## Signal bei wichtigen Nachrichten

Wichtige Meldungen melden sich mit **eigenem Ton** (anders als der Kursalarm) und einem Hinweis
unten rechts – auch wenn TOP gerade nicht offen ist. **„Lesen“** im Hinweis öffnet TOP mit der
Meldung in der Leseansicht. Eingestellt wird das in **TOP** in der Werkzeugleiste unter „🔔 Signal“:

| Einstellung | Bedeutung |
|---|---|
| **aus** | kein Signal |
| **Eilmeldungen** (Standard) | Meldungen mit EIL-Kennzeichen: drei schnelle, helle Töne, roter Hinweis ⚡ |
| **Eil + kursrelevant (KI)** | zusätzlich Meldungen, die die KI als kursrelevant einstuft (Relevanz ab 2 von 3): weicher Gong, Hinweis 📰. Braucht die KI-Einordnung (LM Studio oder Demo-KI) |
| **Watchlist + Depot** (Standard) / **alle Meldungen** | nur Meldungen zu eigenen Werten oder alle; Makro-Eilmeldungen ohne Firmenbezug (Zinsentscheid, Inflation …) klingeln immer |
| **Ton** | Ton an oder aus (der Hinweis kommt trotzdem); ▶ spielt den Ton zur Probe |

- Gemeldet werden nur frische Meldungen (höchstens 30 Minuten alt), jede nur einmal. Beim
  allerersten Start gelten alle vorhandenen Meldungen als bekannt – es gibt keine Flut alter Hinweise.
- Bei mehreren Terminal-Fenstern (Multimonitor) klingelt nur eines.
- Liegt das Terminal im Hintergrund, kommt zusätzlich eine Windows-Benachrichtigung, sofern
  Desktop-Hinweise erlaubt sind (Schaltfläche „Desktop-Hinweise erlauben“ in ALRT).
- Das Terminal fragt jede Minute nach. Mit EODHD holt der Server neue Meldungen höchstens alle
  10 Minuten (EODHD liefert News je Wert, jeder Abruf kostet API-Calls). Ein Signal kann also bis
  zu 10 Minuten nach der Veröffentlichung kommen. News werden je Wert zwischengespeichert: TOP,
  CN, das Signal und weitere Fenster teilen sich dieselben Abrufe.

## Bewertungstrend (BWT): KGVs von Sektoren und Ländern über die Zeit

`BWT` (oder „KGV“, „Bewertung“, „Sektoren“ in die Befehlszeile tippen) zeigt, ob Sektoren und Länder
über die Jahre **teurer oder günstiger** geworden sind und **was die Analysten erwarten**.

| Spalte | Bedeutung |
|---|---|
| **KGV 2021 … 2025** | tatsächliche KGVs der Vorjahre: Kurs am Jahresende ÷ tatsächlicher Gewinn des Jahres |
| **heute** | heutiger Kurs ÷ Gewinn der letzten zwölf Monate |
| **2026e, 2027e** | heutiger Kurs ÷ Analystenkonsens (auf Kalenderjahre umgerechnet) |
| **Median 10 J. / Lage** | übliches KGV der letzten zehn Jahre und wo das KGV heute in dieser Spanne liegt (Kästchen links = günstig, rechts = teuer) |
| **Fair Value** | übliches KGV × Gewinnschätzung nächstes Jahr, verglichen mit dem Kurs (siehe KGV-Bänder) |
| **12 M** | Veränderung des KGV in einem Jahr (Punkte) |
| **Gewinn+** | erwartetes Gewinnwachstum nächstes Jahr |
| **Schätzung 90 T** | wie die Analysten ihre Gewinnschätzung fürs nächste Jahr in 90 Tagen verändert haben – oft der früheste Hinweis |
| **↑ / ↓ 30 T** | Zahl der Anhebungen und Senkungen in 30 Tagen |
| **Abst. Hoch** | Abstand zum 52-Wochen-Hoch; die Tabelle gliedert danach in Bärenmarkt (> 20 %), Korrektur (10–20 %) und nahe am Hoch |

- **Sektoren** für USA, Europa oder beide; **Länder** (USA, Deutschland, Frankreich, Großbritannien, Niederlande,
  Schweiz, Italien, Spanien) nach Region gegliedert.
- **Landkarte:** jede Gruppe als Punkt – waagerecht wie teuer im Vergleich zur eigenen Geschichte, senkrecht ob
  die Schätzungen steigen oder fallen. Vier Felder: Erholungskandidat, eingepreist, billig aus gutem Grund?, Vorsicht.
- **Klick auf eine Zeile:** KGV-Verlauf über zehn Jahre mit Durchschnitt und den Analystenpunkten, die Zerlegung
  „Kurse gegen Gewinne“ (warum das KGV gestiegen oder gefallen ist), der Verlauf des KGV aufs nächste Jahr und
  alle Einzelwerte im gleichen Aufbau.
- **Eigene Aufzeichnung:** Fertige Analystenhistorie gibt es nur für 90 Tage. Das Terminal speichert deshalb jeden
  Tag die Werte je Gruppe (Benutzerordner, `bewertung-verlauf-eodhd.json`); daraus wächst ein eigener Verlauf.

So wird gerechnet: KGV einer Gruppe = Börsenwert aller Firmen ÷ ihr Gesamtgewinn (wie bei Indexanbietern;
Verlustbringer mindern den Gewinn). Einbezogen sind die größten Firmen je Sektor (25) bzw. Börse (30) laut
Screener. Geschäftsjahre (z. B. bis Januar) werden anteilig auf Kalenderjahre verteilt. Die Datenquelle bereinigt
Kurse um Dividenden – für das KGV wird das zurückgerechnet; Splits und abweichende Einheiten (Pence, Bericht in
anderer Währung) werden erkannt und angeglichen.

Grenzen: Die Rückschau nutzt die heutige Zusammensetzung und Aktienzahl, heutige Gewinner sind also stärker
vertreten (gut für die Richtung, nicht auf die Kommastelle). Analysten schätzen nur das laufende und das nächste
Geschäftsjahr. Berechnet wird einmal täglich im Hintergrund (mit EODHD beim ersten Mal ein bis zwei Minuten,
etwa 600 Firmen; das kostet API-Abrufe, bleibt aber deutlich im Tageskontingent). `↻` rechnet sofort neu.
Der KI-Assistent ASK kann die Werte über das Werkzeug „bewertung“ abfragen.

## Relative Rotation (RRG)

`RRG` (oder „Rotation“) zeigt, **wer besser läuft als der Maßstab und ob das zunimmt oder nachlässt** – nach
dem Prinzip der Relative Rotation Graphs (Julius de Kempenaer), auf Wochenbasis.

| Bereich | Werte | Maßstab |
|---|---|---|
| **Sektoren** | elf Sektoren (USA, Europa oder beide), Index aus den größten Firmen wie in BWT | Gesamtmarkt derselben Firmen |
| **Im Sektor** | die Firmen eines Sektors | Sektorindex (Börsenwert-gewichtet) |
| **Länder** | Leitindizes, **in Euro** oder in Landeswährung | Durchschnitt aller Länder |
| **Währungen** | Dollar, Euro, Pfund, Yen, Franken, Renminbi, Austral-, Kanada-, Neuseeland-Dollar … | Währungskorb oder Euro |
| **Krypto** | die 20 Coins aus CRYP | Korb aller Coins oder Bitcoin |
| **Faktoren** | Stil-ETFs aus FCTR (USA oder Europa) | Markt-ETF der Region |

- **Waagerecht: Trend** der relativen Stärke (über 100 = besser als der Maßstab), **senkrecht: Schwung**
  (über 100 = der Vorsprung wächst). Vier Felder: **führend** (oben rechts), **schwächer werdend** (unten rechts),
  **Nachzügler** (unten links), **erholend** (oben links). Typisch ist ein Lauf im Uhrzeigersinn.
- **Takt Wochen oder Tage:** Wochen (klassisch, ruhiger; Schweif 4–20 Wochen, Abspielen über zwei Jahre) oder
  Tage (kurzfristig; Trend gegenüber 30 Handelstagen, Schwung gegenüber 10, Schweif 5–40 Tage, Abspielen über ein
  Jahr). Tabelle und Rückblick passen sich an (4/13 Wochen bzw. 5/20 Handelstage).
- **Schweif** mit Pfeil in Laufrichtung; nach rechts oben ist am stärksten.
  **▶** spielt die Rotation ab, der Regler springt zu einer Woche bzw. einem Tag.
- **Tabelle:** Feld, Trend, Schwung, Richtung, Entwicklung gegenüber dem Maßstab in 4 und 13 Wochen, bei Sektoren
  und Firmen der Abstand zum Fair Value aus BWT. Klick auf einen Sektor zeigt dessen Firmen, sonst den Kurschart.
- **Rückblick:** wie sich die Werte in den 13 Wochen nach einem Stand in jedem Feld entwickelten, und wie oft die
  Wechsel im Uhrzeigersinn liefen. Wichtig: Auch Zufallskurse drehen meist im Uhrzeigersinn (Folge der Rechnung) –
  aussagekräftig ist nur, ob die Felder danach unterschiedlich liefen.

Rechnung: offene Näherung, nicht die geschützte Originalformel. Relative Stärke = Kurs ÷ Maßstab (3 Wochen
geglättet); Trend = deren Abstand zu den letzten 20 Wochen, Schwung = Abstand des Trends zu seinen letzten 10
Wochen (je als z-Wert um 100). Grenzen: nur relativ – „führend“ kann auch heißen „fällt weniger als der Markt“.
Länder ohne Devisenkurs (in Euro) werden genannt und weggelassen. Sektoren brauchen die tägliche Berechnung von BWT.

## Kryptowährungen (CRYP)

`CRYP` (oder „Krypto“, „Bitcoin“) zeigt die 20 größten Kryptowährungen ohne Stablecoins, wahlweise in **Dollar
oder Euro**:

- **Tabelle:** Kurs, Veränderung über die **letzten 24 Stunden** (aus 5-Minuten-Kursen, Hoch/Tief im Tooltip;
  ohne Intraday-Kurse ersatzweise seit 0 Uhr UTC, mit * markiert), 7 und 30 Tage, seit Jahresbeginn, 1 Jahr, Schwankung
  (30 Tage, auf ein Jahr hochgerechnet), Abstand zum Hoch, Gleichlauf mit Bitcoin (Korrelation 90 Tage), über
  oder unter der 200-Tage-Linie, Marktkapitalisierung und Anteil. Klick auf einen Coin öffnet den Kurschart.
- **Kopfzeile:** Marktkapitalisierung, Anteil von Bitcoin und Ethereum, **Breite** (wie viele Coins über ihrer
  200-Tage-Linie stehen).
- **Diagramme:** Bitcoin und Ethereum gegen Nasdaq 100, S&P 500 und Gold – **24 Stunden** (5-Minuten-Kurse),
  **7 Tage** (Stundenkurse) oder 3 Monate bis 5 Jahre (Tageskurse, ab 3 Jahren logarithmisch); Aktien und Gold im
  Tagesverlauf nur zu Börsenzeiten. Dazu der **Gleichlauf** von Bitcoin mit Aktien und Gold über die Zeit
  (Korrelation 90 Börsentage).

Mit EODHD: Kurse aus den Krypto-Kursdaten (`BTC-USD.CC` …), umlaufende Menge und Marktanteil aus den
Krypto-Fundamentaldaten (einmal täglich). Liefert die Quelle keinen Anteil am gesamten Kryptomarkt, bezieht sich
der Anteil auf die gezeigten Coins (steht so in der Anzeige). Jeder Coin geht auch in GP, Watchlist, Alarmen und
Depot, z. B. `ETH-USD Curncy`. Liste der Coins: `backend/app/crypto/universe.py`.

## Stimmungsterminal (STIM): Angst & Gier

`STIM` (oder „Stimmung“, „Angst“, „Gier“, „Mood“) beantwortet eine Frage: **Wie ängstlich oder sorglos ist der Markt
gerade – gemessen an seiner eigenen Geschichte?** Es steht auf der Seite MAKRO unten rechts (ECO bleibt über das
Auswahlfeld erreichbar). Region **USA** oder **Europa**.

- **Rang 0–100 je Baustein:** Jeder Wert wird mit allen früheren Tagen seit 2015 verglichen (nur Vergangenheit). Rang 70
  heißt: an 70 von 100 früheren Tagen war die Stimmung ängstlicher. Bei VIX, ø Schwankung und Put/Call ist die Richtung
  gedreht (hoch = Angst).
- **Gesamtwert „Angst & Gier“:** Mittel der Ränge (jeder Baustein gleich gewichtet), das selbst noch mit allen früheren
  Tagen verglichen wird – ein Mittel ballt sich um 50, erst so stimmt „sorgloser als an X von 100 Tagen“. Farbe: blau =
  Angst, grau = gewöhnlich (Rang 30–70), magenta = Sorglosigkeit; große Marke unter 5 bzw. über 95.
- **Bausteine USA (9):** VIX · ø Schwankung · Marktbreite (Anteil über 200-Tage-Schnitt) · Hochs/Tiefs (52 Wochen) ·
  Anteil steigend (Firmen im Plus) · Sichere Häfen (Aktien gegen Staatsanleihen, 20 Tage) · Put/Call ≈ · Hochzins vs. Staat ≈
  · Nachrichtenton. **Europa (6):** dieselben ohne VIX, Put/Call und Hochzins vs. Staat.
- **Keine Ersatzgrößen:** Was es nur für die USA gibt, steht in Europa sichtbar als „nur USA“ und wird nicht durch etwas
  Ähnliches vertreten. Der Gesamtwert nennt, aus wie vielen Bausteinen er besteht.
- **≈ Näherungen:** Put/Call aus den Optionsumsätzen auf SPY und QQQ, Hochzins vs. Staat aus den ETFs HYG gegen IEF – nicht
  die offiziellen Zahlen. EODHD liefert nur die Optionskette von heute; das Terminal **zeichnet Put/Call deshalb täglich
  auf** (`stimmung/putcall.json` im Datenordner). Bis 250 Tage beisammen sind, steht dort „sammelt noch“ und Put/Call
  zählt noch nicht mit. Der Abruf kostet einmal täglich gut 100 API-Einheiten.
- **Trend (Kontext):** Abstand des Index zum 125-Tage-Schnitt – nur zum Vergleich, nicht im Gesamtwert.
- **Maximiert (Alt+M)**: Verlauf als Farbstreifen über dem Index, Zerlegung des Gesamtwerts, Marktbreite mit
  200-Tage-Index, Hochs/Tiefs, A/D-Linie (markiert Strecken, in denen der Index steigt, die Mehrheit aber nicht mitgeht),
  Anteil steigend, Volumen steigend und TRIN, Wärmebild je Sektor (26 Wochen) und der **Rückblick**: Wie lief der Index nach
  früheren Phasen mit ähnlicher Stimmung (1/3/6 Monate) – neben „alle Tage“, gezählt nach unabhängigen Episoden, mit
  Urteil deutlich/schwach/zu wenig Fälle.
- **Datenbasis:** die Firmen des Bewertungstrends (BWT) der Region; beim ersten Start wartet STIM, bis diese Liste steht.
  Nachrichtenton aus EODHD (Textauswertung der Artikel zu den 30 größten Firmen).

Sehr hohe oder sehr niedrige Werte kippten früher eher ins Gegenteil – oft erst nach Monaten. STIM beschreibt die Lage,
es ist keine Empfehlung. CSV: Gesamtwert und Index je Tag, Ränge und Werte je Baustein, Marktbreite.

## Bilanzbild (FA → „Bilanzbild“)

In `FA` gibt es neben GuV, Bilanz und Cashflow den Reiter **„Bilanzbild“** – die Bilanz auf einen Blick statt als Tabelle:

- **Bilanzsäulen:** links Aktiva (wofür: Liquide Mittel, Forderungen, Vorräte, Sachanlagen, Goodwill & immaterielle Werte
  – gestrichelt, weil nicht greifbar – und Sonstiges), rechts Passiva (woher: kurz- und langfristige Verbindlichkeiten,
  Eigenkapital). Höhe = Anteil an der Bilanzsumme, Beträge daneben. Der helle Streifen zeigt, welcher Teil der
  Verbindlichkeiten Kredite und Anleihen sind. Über die Jahres-Chips jedes Jahr wählbar. Negatives Eigenkapital wird
  ausdrücklich gemeldet.
- **Kennzahlen-Ampeln** mit Verlaufslinie: Eigenkapitalquote (solide ab 30 %), Liquidität 2. Grades (ab 1),
  Goodwill ÷ Eigenkapital (unter 50 %) und Nettoschulden ÷ EBITDA (unter 2; im Quartal mit den letzten vier
  Quartalen). Faustregeln für Industrie- und Handelsfirmen – Banken, Versicherer und Immobilienfirmen sind anders gebaut
  (bei ihnen steht ein deutlicher Hinweis über den Ampeln). Ampeln und Brücke folgen dem gewählten Jahres-Chip;
  bewertet wird der angezeigte, gerundete Wert.
- **Wer finanziert die Firma?** Passiva in Prozent über die Jahre (Zahl = Eigenkapitalquote).
- **Schulden gegen Kasse** je Jahr, darüber die Jahre, in denen der operative Gewinn die Nettoschulden tilgen würde.
- **Eigenkapital-Brücke** (jährlich): Eigenkapital des Vorjahres → Gewinn → Dividenden → Rückkäufe → Sonstiges →
  Eigenkapital heute.

Mauszeiger auf einem Teil zeigt Betrag und Erklärung; CSV liefert Kennzahlen je Jahr und die Aufteilung.

## Saisonalität (SAIS)

`SAIS` (oder „Saison“, „Saisonalität“, „Season“) zeigt für den aktiven Wert – Aktie, Index, Devisen,
Rohstoff, Krypto – ob es **Kalendermuster** gibt, und prüft jedes ehrlich gegen den Zufall:

- **Jahresverlauf:** Kurs je Kalendertag gegenüber dem Jahresschluss des Vorjahres, gemittelt über alle
  vollen Jahre, dazu das laufende Jahr und (blaue Fläche) der Anteil der Jahre, die bis zu diesem Tag im
  Plus lagen.
- **Monate, Wochentage, Monatswechsel** (letzter Handelstag + erste drei des neuen Monats): Durchschnitt,
  Median, Anteil im Plus, Zahl der Fälle und die Richtung in der ersten und zweiten Hälfte der Jahre
  (⇄ = hat gewechselt).
- **Vergleich zum Zufall:** Die Renditen bleiben, nur Wochentag bzw. Monat werden 1000-mal zufällig neu
  verteilt. Das Urteil gilt für das **ganze Muster** – bei 12 Monaten fällt fast immer einer zufällig
  auf: „deutlicher als Zufall“, „schwach“ oder „nicht vom Zufall zu unterscheiden“. Balken sind blass,
  wenn das Muster nicht vom Zufall zu unterscheiden ist.
- Zeitraum **10 oder 25 Jahre** (25 Jahre kostet einen eigenen, längeren Kursabruf). CSV mit dem
  Jahresverlauf; im Notebook `mt.saison("SPY US")`.

Auch ein deutliches Muster der Vergangenheit muss sich nicht wiederholen. SAIS beschreibt, es empfiehlt
nichts.

## Stream Deck (Live-Tasten und Fernsteuerung)

Für das **Stream Deck mit 15 Tasten** (3 × 5) gibt es ein eigenes Plugin. Die Tasten zeigen Live-Daten aus dem
Terminal und steuern es per Druck – auch wenn das Terminal-Fenster im Hintergrund liegt. Alles bleibt **nur lesend**:
Eine Taste kann nichts kaufen, verkaufen, speichern oder löschen, sondern nur das tun, was auch die Befehlszeile kann.

Einrichten (einmalig, Windows):
1. Die Stream-Deck-Software von Elgato installieren (Version 6.5 oder neuer).
2. **`werkzeuge\Stream Deck einrichten.bat`** doppelklicken und die Installation in der Stream-Deck-Software bestätigen.
3. Rechts in der Stream-Deck-Software die Gruppe **„Market Terminal“** öffnen und die Aktion **„Terminal-Taste“** auf
   alle 15 Tasten ziehen. Jede Taste belegt sich nach ihrer Position selbst:

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **Reihe 1** | DAX | S&P 500 | Nasdaq 100 | VIX | EUR/USD |
| **Reihe 2** | Depot heute | Angst & Gier USA | Angst & Gier Europa | Eilmeldungen | Kursalarme |
| **Reihe 3** | Seite AKTIE | Seite MAKRO | Seite NEWS | Morgen-Briefing (BRIEF) | Panel maximieren |

- **Kurs-Tasten:** Kurs, **Tagesspanne** (Balken von Tagestief bis Tageshoch, Punkt = aktueller Kurs, Strich =
  Vortagesschluss, darunter Tief und Hoch) und Tagesveränderung (grün/rot, je kräftiger, desto größer die Bewegung),
  alle 5 Sekunden neu; Druck öffnet den Kurschart.
- **Angst & Gier:** Gesamtwert aus STIM in der STIM-Farbe; Druck öffnet STIM.
- **Eilmeldungen:** Zahl der Eilmeldungen der letzten 3 Stunden, die Taste **blinkt bei einer neuen**; Druck öffnet TOP.
- **Kursalarme:** Zahl der scharfen Alarme, die Taste **blinkt rot, wenn einer auslöst**; Druck öffnet ALRT.
- **Depot heute:** Ergebnis des Tages in % und Betrag; Druck öffnet die Seite DEPOT.
- **Seite, Befehl, Maximieren:** wie Alt+1…5, ein Befehl in der Befehlszeile (z. B. `SAIS`, `SAP GR GP`, `ASK`) bzw. Alt+M.

Ändern: In der Stream-Deck-Software eine Taste anklicken – unten lassen sich Art, Wert (Ticker wie im Terminal, z. B.
`SAP.XETRA`), Beschriftung oder Befehl einstellen. Die Terminal-Adresse (Standard `http://127.0.0.1:8000`) nur ändern,
wenn das Terminal unter einem anderen Port läuft (nur Mac/Linux: `PORT=8010 ./start.sh`; unter Windows immer 8000). Läuft das Terminal nicht, zeigen die Daten-Tasten „Terminal nicht offen“;
ist kein Terminal-Fenster offen, zeigt ein Druck ein Warndreieck. Die Aufträge gehen an das zuletzt benutzte, noch
offene Fenster – auch bei zwei Browser-Tabs nur an einen. Wurde ein Zusatzfenster geschlossen, übernimmt das zuletzt
benutzte andere. Seitenwechsel und Maximieren gehen nie an ein Einzelfenster (FENSTER GP …), sondern an ein
Terminal-Fenster. „Maximieren“ schaltet um (an/aus).

Technik: Das Plugin (`streamdeck/`) spricht die Stream-Deck-Schnittstelle direkt (ohne Elgato-Bibliothek, läuft ab
Stream Deck 6.5 mit Node 20), holt Daten über `GET /api/deck` und schickt Aufträge an `POST /api/remote`; das Terminal
empfängt sie über `GET /api/remote/events`. Beides nur vom eigenen Rechner. Neu bauen: `cd streamdeck && npm install &&
npm run build` (erzeugt `dist/Market Terminal.streamDeckPlugin`), Tests: `npm test`.

## Faktoren (FCTR) und Faktorlast im Depot

`FCTR` (oder „Faktoren“, „Stile“) zeigt, **welcher Anlagestil gerade läuft** – gemessen mit Stil-ETFs:

| Faktor | USA | Europa |
|---|---|---|
| Markt (Maßstab) | SPY (S&P 500) | iShares STOXX Europe 600 |
| Value (günstig bewertet) | VLUE | iShares Edge MSCI Europe Value |
| Wachstum | IWF | – |
| Momentum (Gewinner der letzten Monate) | MTUM | iShares Edge MSCI Europe Momentum |
| Qualität | QUAL | iShares Edge MSCI Europe Quality |
| Kleine Firmen | IWM (Russell 2000) | iShares Edge MSCI Europe Size |
| Niedrige Schwankung | USMV | iShares Edge MSCI Europe Minimum Volatility |
| Dividende | VYM | – |
| Gleichgewichtet (Marktbreite) | RSP | – |

- **Tabelle:** Entwicklung von 1 Tag bis 5 Jahre, **gegenüber dem Markt** (Faktor-ETF geteilt durch Markt-ETF)
  oder absolut; Schwankung, Beta und **Trend** (läuft der Stil derzeit besser als im Schnitt der letzten 200 Tage?).
- **Diagramm:** Faktor ÷ Markt (Start = 100): steigt die Linie, schlägt der Stil den Markt. Zeiträume **Heute**
  (letzter Handelstag, 5-Minuten-Kurse) und **5 Tage** (15-Minuten-Kurse) zeigen, welcher Stil im Tagesverlauf vorn
  liegt; 1 bis 10 Jahre aus Tageskursen.
- **Wie ähnlich laufen die Stile?** Korrelation der wöchentlichen Überrenditen der letzten drei Jahre
  (z. B. Value und Wachstum laufen meist gegeneinander).
- **RRG → Faktoren** zeigt dieselben Stile als Rotation (führend, schwächer werdend …).

**Faktorlast im Depot (RISK, unten):** Wie stark folgt das eigene Depot einem Stil? Gerechnet wird eine Regression
der Wochenrenditen der letzten drei Jahre (heutige Stückzahlen rückwirkend) auf den Markt und die Überrenditen der
Stil-ETFs. **Last +0,3** heißt: Das Depot verhält sich, als hielte es zusätzlich 30 % in diesem Stil; negativ heißt
das Gegenteil (z. B. bei „Kleine Firmen“ eher große Firmen). **t-Wert ab 2 = deutlich, unter 1 = kann Zufall
sein.** Die Region wählt sich nach dem US-Anteil des Depots (umschaltbar). Der KI-Assistent ASK kann beides über
die Werkzeuge „krypto“ und „faktoren“ abfragen.

Grenzen: ETFs sind keine reinen Faktoren (sie enthalten auch Markt und Branchen); Kurse ohne Ausschüttungen, wenn
die Quelle nur Schlusskurse liefert. Europa: Die Börsenkürzel der UCITS-ETFs werden im EODHD-Modus über die ISIN
gesucht (Xetra in Euro bevorzugt) und in `faktor-kuerzel-eodhd.json` gemerkt; die Liste steht in
`backend/app/factors/universe.py` und lässt sich dort anpassen.

## Ehlers-Indikatoren im Kurschart (GP)

John F. Ehlers überträgt Verfahren der Signalverarbeitung (Radartechnik) auf Kurse: Trend, Zyklus und Rauschen
werden getrennt, die Linien reagieren schneller als klassische Durchschnitte. Im Kurschart gibt es dafür zwei
Auswahlfelder (gilt für Tages- und Intraday-Charts, Erklärung im Tooltip und im HELP-Glossar):

**„Ehlers“ – Linie auf dem Kurs**

| Linie | Wofür |
|---|---|
| SuperSmoother 20 (2013) | Glättung wie ein 20-Tage-Durchschnitt, aber mit viel weniger Verzögerung |
| UltimateSmoother 20 (2024) | Kurs minus Hochpass – im Trend praktisch ohne Verzögerung |
| Instantaneous Trendline (2004) | Trendlinie mit Auslöser (gestrichelt); Auslöser darüber = Aufwärtstrend |
| MAMA / FAMA (2001) | passen sich dem gemessenen Zyklus an; MAMA kreuzt FAMA = Trendwechsel |
| FRAMA 16 (2005) | fraktal adaptiv: im Trend schnell, seitwärts fast flach |
| Decycler 60 (2015) | Kurs ohne alle Schwankungen unter 60 Balken – ruhige Trendlinie |

**„Unterfenster“** (statt bisher nur RSI 14; die alte Einstellung wird übernommen)

| Oszillator | Lesart |
|---|---|
| RSI 14 | klassisch, über 70 überkauft, unter 30 überverkauft |
| Fisher Transform 10 (2002) | macht Wendepunkte deutlich; Kreuzung mit dem Auslöser (Vortag) = Signal |
| Laguerre-RSI (2004) | schneller RSI 0–1; über 0,8 überkauft, unter 0,2 überverkauft |
| Roofing-Filter 48/10 (2014) | nur der Zyklus (Trend und Rauschen entfernt), schwingt um null |
| Even Better Sinewave 40 (2013) | Zyklus zwischen −1 und +1; klebt die Linie am Rand, läuft ein Trend |
| Reflex / Trendflex 20 (2020) | fast verzögerungsfrei: Reflex = Zyklus, Trendflex = Trend |
| Correlation Trend 20 (2020) | +1 sauberer Aufwärtstrend, −1 Abwärtstrend, um 0 kein Trend |
| Zykluslänge (MESA) | Länge der vorherrschenden Kursschwingung in Balken |

Die Werte unter dem Fadenkreuz stehen über dem Chart bzw. im Unterfenster; der CSV-Export enthält die gewählten
Ehlers-Linien als eigene Spalten. Gerechnet wird über alle geladenen Kurse (keine Anlaufphase im sichtbaren Bereich).

Umsetzung nach Ehlers' veröffentlichten EasyLanguage-Listings (Winkel dort in Grad – sauber umgerechnet).
Geprüft gegen Referenzbibliotheken: SuperSmoother, Fisher Transform und Correlation Trend stimmen mit pandas-ta auf
Rechengenauigkeit überein, MAMA/FAMA und die Zykluslänge mit TA-Lib (Abweichung unter 0,0001 %); die übrigen über
mathematische Eigenschaften (gleichbleibender Kurs bleibt gleich, Trend wird entfernt, Wertebereiche, Zykluslänge
eines reinen Zyklus). Hinweis: Viele frei verfügbare Umsetzungen enthalten den Grad-/Bogenmaß-Fehler und liefern
andere Werte. Keine Empfehlung – Indikatoren zeigen Vergangenheit, keine Zukunft.

## Trend-Scanning im Kurschart (GP)

Verfahren von Marcos López de Prado („Machine Learning for Asset Managers“, 2020), umgesetzt wie
`trend_scanning_labels` in **mlfinlab** von Hudson & Thames. Für jeden Balken werden Geraden über verschiedene
Längen gelegt (bei Fenster 20: 5, 6, … 19 Balken). Die Länge, deren Steigung den größten t-Wert hat, gewinnt.
Das Vorzeichen zeigt die Richtung, der Betrag, wie sauber der Trend ist. **Nur zur Darstellung**: Das Terminal
testet damit keine Strategien.

Auswahl **„Trend-Scan“** im Kurschart (Tages- und Intraday-Charts):

| Einstellung | Was gezeigt wird |
|---|---|
| Rückblick 20 / 60 | welcher Trend auf jeden Balken **folgte** (5–19 bzw. 5–59 folgende Balken). Nutzt spätere Kurse und zeigt deshalb Hochs und Tiefs im Nachhinein perfekt – nur zum Verstehen der Vergangenheit, **kein Signal**. **Hohle Punkte**, oranger Warnhinweis, wird nach dem Neuladen nicht wieder eingestellt. Die letzten 19 bzw. 59 Balken sind noch offen. |
| laufend 20 / 60 | welcher Trend zu jedem Balken **hinführte** (5–19 bzw. 5–59 vorherige Balken). Nutzt nur frühere Kurse. Beschreibt den bisherigen Verlauf, **keine Prognose**; wechselt erst einige Balken nach einem Wendepunkt die Farbe. |

**Darstellung wie im Buch: an jedem Balken ein Punkt auf dem Schlusskurs.** Solange der Trend-Scan an ist, zeichnet
der Chart den Kurs **nur als Punkte**, ohne Kerzen und ohne Linie („Darstellung: Punkte“). Stellt man ihn auf „aus“,
kommt die vorher gewählte Darstellung zurück. Durchschnitte, Ehlers-Linie, Volumen und Alarme bleiben sichtbar;
Quartalszahlen („E“) erscheinen dann als orange Quadrate, damit sie nicht wie Trendpunkte aussehen.

**Farbe und Größe fließend** (wie Bild 5.2 im Buch, aber gegen den Zufall gemessen):

| Zufallsrang | Punkt | Text |
|---|---|---|
| unter 50 % | grau, klein | kein Trend erkennbar |
| 50–90 % | zunehmend grün / rot und größer | Tendenz, im Zufallsbereich |
| ab 90 % | volle Farbe | deutlich (gerader als 90 von 100 Zufallskursen) |
| ab 99 % | volle Farbe, am größten | sehr deutlich |
| – | klein, dunkelgrau | noch kein Ergebnis |

- **Volle Farbe erst ab 90 %:** Darunter liegt der Bereich, den reiner Zufall oft erzeugt. Die Punkte sind dort nur
  blass, man sieht die Richtung, aber nichts springt ins Auge.
- **Eigene Zeichenschicht:** Die Punkte zeichnet eine eigene Zeichen-Erweiterung, denn die Chart-Bibliothek zeichnet
  wechselnde Punktfarben in einer Reihe unvollständig. Starke Punkte liegen oben, und die Größe folgt dem Zoom.
- **Gerade beim Fadenkreuz:** Für den Balken unter dem Fadenkreuz wird die gefundene Gerade gestrichelt eingezeichnet.
  So sieht man Länge, Steigung (Beta) und im Rückblick, wie weit die Rechnung in spätere Kurse greift.
- **Zeile über dem Chart,** z. B. „Trend bisher ▲ 15 Balken seit 20.10.2026 · t +15,1 · deutlich: so gerade wie nur
  5 von 100 Zufallskursen · Steigung +1,25 % je Balken · gesamt +17,7 % · vorläufig“.
  - Erreicht die gewählte Länge die Fenstergrenze, steht „≥ 19 Balken (Fenstergrenze)“ statt eines Datums, denn
    der Trend kann länger sein.
  - „vorläufig“: Der heutige Balken ist noch nicht abgeschlossen.
  - Bei Renditen (Anleihen) werden Steigung und Veränderung in Basispunkten angegeben.
- **Leiste:** „36 von 251 Punkten deutlich · reiner Zufall ≈ 25“. Bei reinem Zufall wären etwa 10 % der Balken
  „deutlich“. Benachbarte Punkte hängen stark zusammen (eine Strecke von 15 großen Punkten ist kaum mehr als ein bis
  zwei unabhängige Beobachtungen). Deshalb schwankt die Zahl auch bei Zufall stark.
- **Unterfenster** „Trend-Scan t-Wert“: folgt der gewählten Einstellung. Die Hilfslinien liegen beim typischen
  Zufallskurs (grau) und bei „gerader als 90 % Zufall“ (grün/rot).
- **1-Tages-Chart:** Er rechnet mit den Vortagen als Vorlauf, damit schon der Tagesbeginn ein Ergebnis hat. Das gilt
  auch für Unterfenster und Ehlers-Linie.
- **CSV-Export:** t-Wert, „stärker als Zufall [%]“, Länge, Steigung je Balken, Veränderung (bei Renditen in bp) und
  das andere Trendende. Im Rückblick steht dort ausdrücklich „nutzt spätere Kurse“.

**Warum der Vergleich mit dem Zufall:** Bei Kursen ist der t-Wert fast immer groß. Kurse hängen am Vortag, und von
allen Längen wird die beste genommen. Selbst ein reiner Zufallskurs ohne jeden Trend erreicht typisch |t| ≈ 6
(Fenster 20) bzw. ≈ 11 (Fenster 60). Die Lehrbuchgrenze 2 würde fast jeden Tag als Trend einfärben. Deshalb wird
jeder t-Wert mit 20.000 Zufallskursen verglichen (Irrfahrt mit festem Startwert, also immer dieselben Zahlen):

| Fenster | typischer Zufall (50 %) | 75 % | 90 % | 99 % |
|---|---|---|---|---|
| 20 | 6,2 | 9,0 | 12,4 | 21,6 |
| 60 | 11,4 | 16,0 | 21,3 | 33,9 |

Der Vergleich hängt nicht von Kursniveau oder Schwankung ab und gilt vorwärts wie rückwärts.

**Geprüft von einem Agenten aus Sicht von López de Prado (Perspektivübung):**
- Die Rechnung stimmt mit einer unabhängigen Matrix-Nachrechnung überein (Abweichung höchstens 6·10⁻¹⁴).
- Der Zufallsvergleich bleibt bei Kursausreißern, Phasen hoher Schwankung, Nachtlücken und leichter
  Autokorrelation brauchbar: 7–13 % statt der 10 % „deutlichen“ Punkte, die bei Zufall zu erwarten sind.
- Seine Hinweise (Mehrfachtest über viele Balken, Rückblick-Gefahr, Wortlaut, Renditen, Intraday-Vorlauf) sind in
  die Darstellung oben eingeflossen.

**Woher die Darstellung kommt:** López de Prado zeigt im Buch (Bild 5.1 und 5.2) die Kurspunkte farbig: einmal
nur nach Richtung, einmal fließend nach t-Wert. Die mlfinlab-Anleitung von Hudson & Thames verwendet dasselbe Bild.
Die Größe der Punkte als Stärke ist eine Ergänzung für dieses Terminal, weil man auf dem dunklen Kerzenchart
Größen schneller erkennt als feine Farbabstufungen.

Die Rechnung selbst entspricht mlfinlab (look_forward_window 20, min_sample_length 5, step 1). Sie wurde gegen eine
eigene Nachrechnung des mlfinlab-Verfahrens geprüft, die wie dort mit Matrix-Regression arbeitet. t-Werte stimmen
auf 13 Stellen überein, Länge, Trendende und Veränderung exakt. Grundlage war der Quelltext des freien Ablegers
mlfinpy, denn mlfinlab selbst ist inzwischen kostenpflichtig. Bei einer perfekten Geraden wäre der t-Wert
unendlich; er wird bei 999 begrenzt. Keine Empfehlung.

## Innerer Wert nach Damodaran (DCF) mit KI-Persona

Die Funktion **DCF** (Befehl z. B. `QBIT US DCF`, auch `DAMODARAN`, `INNERERWERT`, `FAIRVALUE`) bewertet eine Aktie
nach Aswath Damodarans veröffentlichter Methode. In **DES** steht der Wert als „Innerer Wert (DCF)“; ein Klick öffnet
DCF. Im **BWT-Detail** hat jede Firma einen Verweis „DCF“.

**Grundsatz: Der Code rechnet, die KI denkt und erklärt.** Alle Zahlen kommen aus dem Rechenkern des Terminals. Die
KI-Persona bekommt die fertige Bewertung als Mappe und darf nur deren Zahlen verwenden.

**Was gerechnet wird:**
- **Bereinigung („Buchhaltung ist Rohstoff“):**
  - F&E wird als Investition aktiviert, mit Abschreibungsdauer je Branche (Pharma 10 Jahre, Software 3, sonst meist 5).
    Daraus ergeben sich bereinigtes operatives Ergebnis und Forschungsvermögen.
  - Aktienbasierte Vergütung bleibt Aufwand und wird nicht zurückgerechnet.
  - Leasing wird nicht gesondert bereinigt (IFRS 16 / ASC 842).
- **Kapitalkosten Schritt für Schritt:**
  - risikoloser Zins aus der Zinskurve der Berichtswährung (Euro: Bundesanleihe 10 Jahre)
  - Branchenbeta ohne Verschuldung, mit der Verschuldung der Firma umgerechnet
  - Aktien-Risikoprämie und Länderrisiko
  - Fremdkapitalkosten über die Zinsdeckung und ein synthetisches Rating
- **FCFF-DCF über 10 Jahre mit Story-Hebeln (wie Damodarans Ginzu-Tabelle):**
  - Umsatzwachstum (Jahr 1, Jahre 2–5, danach Übergang)
  - Zielmarge und das Jahr, in dem sie erreicht wird
  - Umsatz je eingesetztem Kapital (bestimmt die Reinvestition)
  - Kapitalkosten
  - Endwachstum, höchstens der risikolose Zins
  - Kapitalrendite im Endwert (Startwert = Kapitalkosten)
  - Ausfallwahrscheinlichkeit
  - Die Reinvestition eines Jahres finanziert das Wachstum des Folgejahres. So ist Wachstum mit Rendite gleich
    Kapitalkosten wertneutral (geprüft).
- **Bandbreite statt Punktwert:** 1.500 Läufe mit gestreuten Hebeln, Ergebnis P10 bis P90 und der Anteil der Läufe über
  dem Kurs.
- **Rückwärts-DCF („Was muss man glauben?“):** welches Umsatzwachstum bzw. welche Zielmarge den heutigen Kurs erklärt.
- **Weitere Prüfungen:** Wachstumsqualität (Rendite auf neues Kapital gegen Kapitalkosten), Lebenszyklus und als
  Gegenprobe die Multiplikatoren. Multiplikatoren sind „Pricing“, nicht Wert.
- **Bedienung:** Hebel im Bildschirm ändern (Enter). Geänderte Hebel sind orange, ↺ setzt zurück. Werte außerhalb des
  erlaubten Bereichs werden begrenzt (mit Hinweis), ein leeres Feld zählt nicht als 0. Der CSV-Export
  enthält die 10-Jahres-Rechnung, die Hebel und alle Tabellen.

**KI-Persona „Damodaran“:**
- **Kennzeichnung:** ausdrücklich *nicht* Aswath Damodaran selbst und keine Anlageberatung.
- **Bewertung einordnen:** in festen Abschnitten – Story und Lebenszyklus, die vier Treiber, Wert gegen Preis, Was
  muss man glauben?, Risiken, Fazit.
- **Story → Zahlen:** Sie schreiben eine Story, die Persona schlägt Story-Hebel vor. Der Rechenkern rechnet den Wert
  unter dieser Story nach, mit Prüfung nach den „3 P“ (möglich, plausibel, wahrscheinlich). Übernommen wird **erst
  per Klick**.
- **Rückfragen** im Chat.
- **Zahlenprüfung:** Zahlen, die nicht aus der Bewertung stammen, werden markiert (wie in ASK). Kauf- oder
  Verkaufsempfehlungen gibt sie nicht.
- **Modelle:** Mit LM Studio antwortet das geladene Sprachmodell, ohne LM Studio die Demo-KI (regelbasiert).
- **Anpassen:** Die Persona-Beschreibung steht in `backend/app/ai/personas/damodaran.md` und kann angepasst werden.
- **ASK:** Auch in ASK lässt sich fragen, z. B. „Was ist der innere Wert von QBIT US?“ (Werkzeug `innerer_wert`).

**Parameter:**
- **Eingebaut:** gerundete Richtwerte, angelehnt an Damodarans frei veröffentlichte Daten (Stand Januar 2025):
  Aktien-Risikoprämie 4,33 %, Länderrisiko, Steuersätze, Rating-Tabelle und Branchenwerte.
- **Aktualisierung:** Im Echtbetrieb lädt das Terminal Damodarans Tabellen (HTML-Fassungen von histimpl, ctryprem,
  Betas, margin, capex) automatisch, wenn sie fehlen oder älter als ein halbes Jahr sind. Manuell geht das mit
  `POST /api/intrinsic/params/refresh`. Gespeichert wird in `PORTFOLIO_DIR/damodaran.json`, übernommen werden nur
  plausible Werte.
- **Woher es kommt:** Im DCF-Bildschirm steht, ob Richtwerte oder geladene Daten gelten.
- **Wichtig:** Von der Entwicklungsumgebung aus war Damodarans Seite nicht erreichbar. Das Lesen der Tabellen ist daher
  nur mit nachgebauten Beispieltabellen getestet. Ändert sich der Aufbau seiner Seiten, bleiben die bisherigen Werte.

**Grenzen:**
- **Finanzfirmen:** Banken, Versicherungen und andere Finanzfirmen werden nicht bewertet. Bei ihnen ist Fremdkapital
  Rohstoff, Damodaran bewertet sie über das Eigenkapital.
- **Fehlende Daten:** Minderheiten und Mitarbeiteroptionen fehlen in den Daten.
- **Basis:** die letzten 12 Monate. F&E-Jahre vor der Datenhistorie werden fortgeschrieben und gekennzeichnet.
- **Kurse in anderer Währung** (z. B. ADRs) werden mit dem Devisenkurs des Terminals in die Berichtswährung umgerechnet.
- **Demo-Modus:** Die Firmen und Kurse sind künstlich, die Werte also nur zum Ausprobieren.

## CSV-Export (für Excel)

Jedes Fenster hat oben rechts den Knopf **CSV**. Ein Klick speichert alles, was das Fenster gerade zeigt, als
Datei (z. B. `GP-QBIT.US-2026-11-08.csv`); **Umschalt + Klick** legt es stattdessen in die Zwischenablage
(zum Einfügen in Excel oder eine Mail).

- **Format für deutsches Excel:** Semikolon als Trenner, Komma als Dezimalzeichen, UTF-8 (Umlaute bleiben).
  Doppelklick auf die Datei öffnet sie in Excel richtig aufgeteilt.
- **Zahlen bleiben Zahlen:** „1,05 Bio. USD“ wird 1050000000000, „+5,4 %“ wird 5,4 – die Einheit steht in der
  Spaltenüberschrift („Tag [%]“), beim Zeilennamen („Bruttomarge [%]“) oder in einer eigenen Spalte
  „… Einheit“, wenn sie je Zeile wechselt (z. B. Kurse in EUR, USD, CHF).
- **Tabellen und Kennzahlen** werden so übernommen, wie sie sichtbar sind (Sortierung, Filter);
  Minicharts und Knöpfe fallen weg. Mehrere Tabellen stehen untereinander, jeweils mit Überschrift.
  Auch die Kennzahl-Kacheln oben im Fenster (Depotwert, Schwankung, VaR …) und die Aufteilungs-Balken
  (Branchen, Länder, Währungen) kommen mit; PORT zusätzlich die Währungsabsicherung.
- **Diagramme liefern ihre Rohdaten mit:**

| Fenster | Zusätzlich in der Datei |
|---|---|
| GP | Tageskurse (Eröffnung, Hoch, Tief, Schluss, Volumen) mit SMA/Bollinger; Vergleich; KGV-Band (je Monat und Zukunft); Schwankungskegel |
| BWT-Detail | KGV je Monat, KGV je Jahr mit Schätzungen, Schätzungsverlauf, Zerlegung, KGV-Bänder |
| RRG | Trend und Schwung jedes Mitglieds für jede Woche |
| SPRD | Tageswerte aller Spreads im gewählten Zeitraum |
| ECST | alle Kennzahlen je Land mit Jahr, dazu der ganze Verlauf |
| Prognosen (ECO, ECST) | Verlauf, Konsens, Prognose mit 50-/80-%-Band |
| IMAP, WMAP | alle Kacheln bzw. Länder mit allen Kennzahlen des Bereichs |
| TOP, CN | angezeigte Meldungen mit Quelle, Kürzeln, Link und KI-Einordnung |
| BRIEF | Punkte des Briefings mit Quellen |
| GC, FWD, OMON, RISK | Kurven- und Diagrammwerte (Zinskurven, Terminkurve, Open Interest, Smile, Wertentwicklung) |

Ohne Daten (z. B. ALRT ohne Alarme, ASK) meldet der Knopf „keine Daten“. Texte, die mit `=`, `+`, `-` oder
`@` beginnen, bekommen ein `'` davor, damit Excel sie nicht als Formel ausführt.

## KGV-Bänder und Fair Value

Welcher Kurs entspräche dem **üblichen KGV**? Aus dem eigenen KGV-Verlauf der letzten zehn Jahre (Monatswerte)
werden Median sowie die Bereiche 25–75 % und 10–90 % bestimmt und als Kurslinien gezeichnet. Nach rechts laufen
sie mit den Gewinnschätzungen der Analysten bis Ende nächsten Jahres weiter.

- **Kurschart (GP), Schalter „KGV-Band“** (Aktien, Tageszeiträume): Median durchgezogen, 25–75 % gestrichelt,
  10–90 % gepunktet; daneben „KGV heute · üblich · Fair Value 2027 (Abstand)“.
- **DES:** „KGV üblich (10 J.)“ und „Fair Value“ im Block Bewertung.
- **BWT:** Spalten „Median 10 J.“ und „Fair Value“ (Plus = Kurs liegt darunter, Minus = darüber); im Detail die
  Ansicht „Kurs + KGV-Bänder“ (Kursindex der Gruppe, heute = 100) bzw. „KGV-Verlauf“ mit schattierten Bereichen,
  und je Einzelwert der Abstand zum Fair Value.

**Fair Value** = übliches KGV (Median) × Gewinnschätzung des nächsten Jahres. Median und Prozentränge statt
Mittelwert ± Standardabweichung, weil Gewinneinbrüche (2009, 2020) einzelne Jahre extrem machen.

**Drei Maßstäbe** (Kurschart-Kurzinfo und DES):

| Fair Value | Rechnung | Gut, wenn … |
|---|---|---|
| **eigenes KGV** | übliches KGV der Aktie × Gewinnschätzung | sich Geschäft und Zinsumfeld kaum geändert haben |
| **nach Sektor-KGV** | KGV des Sektors aufs nächste Jahr × Gewinnschätzung | die Firma dem Sektordurchschnitt ähnelt |
| **relativ zum Sektor** | übliches Verhältnis KGV Aktie ÷ KGV Sektor × heutiges Sektor-KGV × Gewinnschätzung | der ganze Sektor neu bewertet wurde (z. B. durch Zinsen), die Firma aber ihre übliche Prämie behält |

Das Sektor-KGV stammt aus BWT (Region nach Börse, bei zu wenigen Firmen USA + Europa) und wird **ohne die Aktie
selbst** gerechnet – sonst wäre der Sektor bei großen Firmen zum Teil die Firma selbst. Im Kurschart schaltet
„eigenes KGV / relativ zum Sektor“ die Basis der Bänder um. Hat der Sektor weniger als zwei andere Firmen, gibt es
keinen Sektorvergleich.

**Rückblick (Ehrlichkeitsprüfung):** Für jeden früheren Monat prüft das Terminal – nur mit dem bis dahin bekannten
Verlauf –, ob das KGV unten, in der Mitte oder oben lag, und wie sich der Kurs in den zwölf Monaten danach
entwickelte. „Band früher: hilfreich“ heißt: Nach einem Stand unten lief es im Schnitt besser als nach einem Stand
oben. Bei Zyklikern und Firmen im Umbruch taugen Bänder oft wenig; die Zeiträume überlappen sich, die Fallzahl ist
klein. Keine Empfehlung.

Grenzen: Ohne Gewinn (Verlustjahre) gibt es kein KGV und keine Bänder; mindestens zwei Jahre mit Gewinn sind
nötig. Ändern sich Geschäft oder Zinsumfeld dauerhaft, ist die eigene Geschichte ein schlechter Maßstab.

## Prognose mit Unsicherheitsbändern (Chronos-2)

Das Terminal kann Konjunkturdaten, Länderkennzahlen und die Schwankung einer Aktie vorausschätzen,
immer mit Bändern und einer **Ehrlichkeitsprüfung**. Kursrichtungen sagt es bewusst nicht voraus:
Dort schlägt kein Modell verlässlich die Regel „morgen wie heute“.

| Wo | Was |
|---|---|
| **ECST** | Land in der Tabelle anklicken: Verlauf der Kennzahl (Inflation, BIP-Wachstum …) mit Prognose für drei Jahre |
| **ECO** | Termin anklicken: frühere Veröffentlichungen, Prognose der nächsten drei und **Modell gegen Konsens** – samt der Angabe, wer bisher näher lag |
| **GP** | Schalter **Kegel**: erwartete Spanne der nächsten 21 Handelstage (gestrichelt ±1 Standardabweichung ≈ 68 %, gepunktet ±2 ≈ 95 %), ohne Richtung |
| **OMON** | Kennzahl **Schwankung Prognose** neben der impliziten Volatilität: liegt die IV über dem Band, preisen Optionen mehr Schwankung ein, als das Modell erwartet |
| **ASK** | Werkzeug „prognose“, z. B. „Wie entwickelt sich die Inflation in Deutschland?“ |

**So ist sie zu lesen:** gestrichelte Linie = Mittelwert (Median), dunkles Band = 50 %, helles Band =
80 % Wahrscheinlichkeit. Darunter steht das Ergebnis des **Rückblick-Tests**: Das Terminal rechnet an
bis zu 24 früheren Zeitpunkten so, als wäre die Zukunft unbekannt, und vergleicht mit dem, was
tatsächlich kam – gegen die einfache Regel „bleibt wie zuletzt“ und mit der Trefferquote der Bänder.
Waren die Bänder früher zu eng, werden sie verbreitert. „Rückblick: schwach“ heißt: Die Prognose war
früher nicht besser als „bleibt wie zuletzt“ – dann mit Vorsicht lesen.

**Einflussgrößen (ECST und ECO):** Über der Prognose lassen sich bis zu fünf weitere Reihen dazunehmen –
z. B. bei der Inflation der Ölpreis, Gold, der S&P 500 und die Rendite zehnjähriger Anleihen. Zur Wahl
stehen Vorschläge (Rohstoffe, Aktienindex, Zinsen, Devisen, andere Kennzahlen und Konjunkturtermine des
Landes) oder jeder Ticker per Eingabe. Die Auswahl bleibt gespeichert, bis man sie ändert.
- Das Terminal rechnet die Prognose **mit und ohne** die gewählten Reihen im selben Rückblick-Test und sagt
  in Worten, ob sie geholfen hätten („12 % genauer“ oder „helfen hier nicht“), dazu den Nutzen jeder Reihe
  allein. Die gepunktete graue Linie ist die Prognose ohne Einflussgrößen.
- Es zählt nur, was zum jeweiligen Zeitpunkt bekannt war: Kurse gehen als Veränderung in % ein (Jahresschnitt
  gegen Vorjahr bzw. die rund drei Monate vor einem Termin), Renditen und Kennzahlen als Niveau. Jahreswerte
  zählen bei Terminen erst ab Juli des Folgejahres (sie werden erst Monate später veröffentlicht).
- Grenzen: Bei Jahresreihen gibt es wenige Datenpunkte – mit vielen Zusatzreihen passt sich ein Modell
  leicht an Zufall an. Reihen mit weniger als 12 gemeinsamen Zeitpunkten werden nicht genutzt (Hinweis in Rot).
- Für Jahreskennzahlen (ECST) lädt das Terminal für Kursreihen einen **30-jährigen Verlauf** (aus den üblichen
  zehn Jahren entstünden nur neun Jahresvergleiche). Das ist je Ticker ein zusätzlicher EODHD-Abruf; er wird
  zwischengespeichert. Reicht der Verlauf eines Werts nicht so weit zurück, erscheint ein Hinweis.
- Nicht genutzte Reihen sind in der Auswahl durchgestrichen; der Grund steht unter dem Diagramm. Unterschiede
  unter 5 % gelten als „kein klarer Unterschied“, weil sie auch durch Zufall entstehen.

**Zwei Methoden, Auto-Auswahl:** Die eingebaute Statistik (gedämpfter Trend) ist immer da.
**Chronos-2** (Amazon, frei nutzbar, läuft auf dem eigenen Rechner ohne Grafikkarte) ist meist genauer;
je Reihe nimmt das Terminal die Methode, die im Rückblick-Test besser war (Hinweis beim Darüberfahren
über das Kästchen „Chronos-2“/„Statistik“). Chronos-2 läuft nicht in LM Studio, sondern direkt im
Terminal-Server.

Chronos-2 einrichten (einmalig, ca. 1–2 GB Download):
1. Terminal einmal mit `Market Terminal starten` gestartet haben.
2. **`werkzeuge\Prognose installieren.bat`** doppelklicken. Es installiert PyTorch und Chronos-2, lädt
   das Modell (ca. 0,5 GB) und macht eine Probe-Prognose.
3. Terminal neu starten (`Market Terminal beenden`, dann wieder starten). Das Modell lädt beim Start im
   Hintergrund (rund 10 Sekunden); bis dahin rechnet die Statistik.

Danach braucht die Prognose kein Internet mehr. Speicher: etwa 1 GB Arbeitsspeicher, solange das
Terminal läuft. Einstellungen in der `.env`: `FORECAST_MODE=auto` (Standard), `simple` (nur Statistik)
oder `off`. Wird der Programmordner neu angelegt (neue Python-Version), die Installation wiederholen.

Grenzen: Die Modelle kennen nur den bisherigen Verlauf, keine Politik, Nachrichten oder Ereignisse.
Bei Notenbankzinsen ist „bleibt wie zuletzt“ meist schwer zu schlagen; der Analysten-Konsens liegt bei
Konjunkturdaten oft näher als jedes Modell – das zeigt ECO offen an. Keine Anlageberatung.

## Notebook im Terminal (NB) und Daten per Python

Eigene Auswertungen mit Python in einem Jupyter-Notebook – direkt im Terminal. Das Modul **`mt`** holt Kurse,
Makro, Prognosen, Depot und den inneren Wert aus dem laufenden Terminal und gibt sie als Tabellen (pandas) zurück:

```python
import mt
mt.history("SAP GR")                                     # Tageskurse
mt.closes(["SPY US", "GOLD Comdty"]).pct_change().corr()  # Korrelation
mt.countries("Inflation")                                # Länderkennzahl je Jahr und Land
mt.forecast("USA", "Inflation", x=["WTI", "Gold", "US10Y.GBOND"])  # Prognose mit Einflussgrößen
mt.stimmung("us")                                        # Stimmung (STIM): Bausteine mit Rang, Gesamtwert
mt.stimmung("eu", verlauf=True)                          # Gesamtwert und Index je Tag
mt.saison("SPY US")                                      # Saisonalität: Monate, Wochentage, Monatswechsel
mt.portfolio()                                           # Depot
mt.hilfe()                                               # alle Funktionen
```

Einrichten (einmalig, ca. 300 MB): **`werkzeuge\Notebook installieren.bat`** doppelklicken, das Terminal neu
starten, Befehl **NB** eingeben und **Notebook starten** klicken (dauert wenige Sekunden).

- **Im Terminal oder eigenes Fenster:** Das Notebook erscheint im Panel. **⧉ in eigenem Fenster** löst es heraus
  (z. B. für einen zweiten Bildschirm), **↙ zurück ins Terminal** oder Schließen des Fensters holt es zurück.
- **Nur lesend:** `mt` fragt Daten ab, ändert aber nichts im Terminal (keine Alarme, kein Depot). Neue Abfragen
  verbrauchen EODHD-Abrufe wie in der Oberfläche; schon geladene Daten kommen aus dem Zwischenspeicher.
- **Ablage:** Die eigenen Notebooks liegen im Datenordner (wie das Depot, Standard `~/.market-terminal/notebooks`)
  und bleiben bei einer neuen Version erhalten. Beim ersten Start kommt dort `Beispiel.ipynb` hinein.
- **Sicherheit:** Jupyter läuft nur auf dem eigenen Rechner (Port 8890, in der `.env` änderbar mit
  `NOTEBOOK_PORT=…`) und mit einem Zugangsschlüssel, der bei jedem Start neu entsteht. Es endet mit dem Terminal.
  Ein Notebook kann wie jedes Python-Programm alles auf dem Rechner tun – nur eigene oder geprüfte Notebooks öffnen.
- **Demo-Modus:** Dort gibt es nur die fiktiven Firmen der Suche (z. B. `NWND US`); `SAP GR` und andere echte
  Aktien gehen erst mit EODHD. Indizes, Rohstoffe, Zinsen und Länderkennzahlen gibt es in beiden Modi.
- **Länder** gehen als Name oder Kürzel: `mt.forecast("Deutschland", "Inflation")`, ebenso `"DE"` oder `"DEU"`.
- **Ohne Installation im Terminal:** Ein eigenes Jupyter geht auch – `notebook\mt.py` neben das Notebook legen.
  Läuft das Terminal nicht auf 127.0.0.1:8000, die Adresse setzen: `mt.URL = "http://127.0.0.1:8000"`.
- **Alle Abfragen** des Terminals mit Beschreibung zeigt http://127.0.0.1:8000/docs; `mt.get(pfad, …)` ruft jede
  lesende Abfrage auf.

## KI-Helfer mit LM Studio oder Claude

Das Terminal kann ein Sprachmodell nutzen, das auf dem eigenen Rechner in
[LM Studio](https://lmstudio.ai) läuft. Es gibt keinen Cloud-Dienst und keine Kosten pro Anfrage;
die Daten verlassen den Rechner nicht. **Alternativ Claude** über die Anthropic-API (siehe unten).

| Funktion | Was sie tut |
|---|---|
| **KI-Einordnung in TOP/CN** | Zu jeder Meldung: Zusammenfassung, Stimmung (−1 bis +1), Ereignisart, betroffene Werte und Branchen, Relevanz 0–3 (Punkte ●●● in der Liste). Filter „KI: kursrelevant“. Läuft im Hintergrund, die gerade gelesene Meldung zuerst. |
| **BRIEF** | Morgenbriefing: Märkte, Ihre Werte (Watchlist), Termine heute, Zinsen und Devisen. Jeder Punkt nennt seine Quelle; Kürzel wie WEI oder ECO öffnen sie. |
| **ASK** | Fragen in eigenen Worten („Ist SAP teuer im Vergleich zur Branche?“). Die KI holt sich die Zahlen über die Terminal-Funktionen, zeigt unter „Verwendete Daten“, was sie abgefragt hat, und markiert Zahlen ohne Beleg gelb. Vorschläge wie „→ SAP GR GP“ öffnen erst per Klick. |

Einrichten (einmalig):
1. LM Studio installieren und ein Modell laden, das Werkzeuge beherrscht – etwa **Qwen 3 8B**,
   **Llama 3.1 8B Instruct** oder **Mistral Small** (in LM Studio mit Hammer-Symbol gekennzeichnet).
   Faustregel: 8B-Modelle brauchen etwa 6–8 GB Grafik- oder Arbeitsspeicher.
2. In LM Studio links **„Developer“** öffnen und **„Start Server“** einschalten.
3. **`werkzeuge\KI pruefen.bat`** doppelklicken (Mac/Linux:
   `cd backend && .venv/bin/python -m scripts.verify_llm`). Das Programm prüft Server, Modell,
   JSON-Ausgabe und Werkzeuge, misst die Zeiten und gibt Empfehlungen.
4. Terminal starten. In der Statusleiste unten (neben „Aktualisiert“) steht dann **„KI: LM Studio · Modellname“**.

Ohne LM Studio übernimmt im Demo-Modus eine **regelbasierte Demo-KI** (Anzeige „KI: Demo“): Sie
zeigt, wie alles aussieht, versteht aber nur einfache Fragen – zu einem Wert, Optionen, größten
Bewegungen, Zinskurven, Devisenterminen, Terminen, Depot und Alarmen. Begriffsfragen („Was ist
eine Put-Option?“) beantwortet das Glossar. Mit echten EODHD-Daten und ohne
LM Studio steht „KI: offline“, die übrigen Funktionen laufen normal weiter.

Einstellungen in der `.env` (alle optional): `LLM_MODE` (`auto` Standard, `lmstudio`, `claude`, `demo`,
`off`), `LLM_BASE_URL` (Standard `http://localhost:1234/v1`; LM Studio auf einem anderen Rechner:
dessen Adresse eintragen und dort „Serve on Local Network“ aktivieren), `LLM_MODEL` (leer = erstes
geladenes Modell), `LLM_TIMEOUT_SECONDS`, `LLM_MAX_CONCURRENCY`, `LLM_MAX_STEPS`.

### Claude statt LM Studio

Statt eines lokalen Modells kann **Claude** antworten – über die Anthropic-API, abgerechnet nach
Verbrauch. **Das Claude-Abo (Pro/Max) gilt dafür nicht**; die API ist ein eigenes Konto.

1. Auf **platform.claude.com** anmelden, unter **„Billing“** Guthaben aufladen (dort lässt sich auch
   ein Monatslimit setzen) und unter **„API Keys“** einen Schlüssel anlegen.
2. Die Datei `.env` im Terminal-Ordner mit dem Editor öffnen und **die vorhandenen Zeilen ändern**
   (keine zweiten anlegen): `LLM_MODE=auto` wird zu `LLM_MODE=claude`, und hinter das vorhandene
   `ANTHROPIC_API_KEY=` kommt der Schlüssel. Den Schlüssel nirgends sonst einfügen – nicht in Chats,
   nicht in Notebooks. (Steht eine Einstellung doch doppelt da, gilt die letzte Zeile.)
3. Prüfen: **`werkzeuge\KI pruefen.bat`** doppelklicken – es prüft Schlüssel, Modelle und eine winzige
   Probeanfrage (Bruchteile eines Cents) und zeigt den Schlüssel dabei nicht an.
4. Terminal neu starten (das nötige Zusatzpaket installiert es dabei selbst). In der Statusleiste unten
   (neben „Aktualisiert“) steht dann **„KI: Claude · claude-opus-5-5“**; fehlt der Schlüssel, steht dort
   „KI: Schlüssel fehlt“.

Modelle: **Claude Opus 5.5** für ASK, BRIEF und die Damodaran-Persona (`CLAUDE_MODEL`), **Claude
Haiku 5.5** für die laufende News-Einordnung (`CLAUDE_NEWS_MODEL`) – die vielen kleinen Aufgaben
kosten damit nur Bruchteile eines Cents je Meldung. Lehnt ein Sicherheitsfilter eine Anfrage ab,
rechnet die API sie automatisch mit einem passenden anderen Claude-Modell neu. Der Schlüssel bleibt
auf dem eigenen Rechner; das Notebook (NB) bekommt ihn nicht. Die Daten der Abfragen (Kurse,
Meldungen, Depotwerte, wenn danach gefragt wird) gehen dabei an Anthropic.

Grenzen und Sicherheit: Die KI hat nur **lesende** Werkzeuge. Sie kann nichts kaufen, verkaufen
oder im Terminal verändern. Meldungstexte gelten für sie als Daten, nicht als Anweisungen. Ihre
Einschätzungen sind automatische Hilfen, **keine Anlageberatung**. Lokale Modelle irren sich.
Deshalb nennt jede Antwort ihre Datenquellen und markiert unbelegte Zahlen.

## Starten

```bash
./start.sh                 # baut beim ersten Mal das Frontend, dann http://127.0.0.1:8000
```

Ohne API-Key läuft das Terminal im **Demo-Modus**: 44 frei erfundene Unternehmen, echte
Index-, Devisen- und Anleihenamen mit synthetischen Werten, ein "live" laufender Handelstag,
generierte News und Wirtschaftstermine. Alles ist deterministisch und ohne Netz nutzbar.

Für echte Daten:

```bash
cp .env.example .env       # EODHD_API_KEY=... eintragen
./start.sh
cd backend && .venv/bin/python -m scripts.verify_eodhd   # prüft alle Endpunkte mit dem eigenen Key
```

Benötigter EODHD-Plan: für alle Funktionen **All-In-One** (Kurse, Fundamentaldaten,
Screener, News, Kalender, Makro, Anleihen). Mit kleineren Plänen funktionieren die
Kursfunktionen; Panels ohne Planabdeckung zeigen eine klare Meldung.

## Bedienung

- **Befehlszeile**: `/` drücken oder einfach lostippen (auch nach einem Klick in ein Auswahlfeld).
  Erst Ticker, dann Funktion, dann Enter. Beispiele: `AAPL US GP`, `SAP GR DES`, `DAX Index GP`,
  `EURUSD Curncy`, `CL1 Comdty`, `US10Y Govt`, `ECO`, `TOP`, `HELP`. Ticker im EODHD-Format
  (`SAP.XETRA`) oder im Bloomberg-Stil mit Börsenkürzel bzw. gelber Taste; ohne Börse gilt US.
  Firmennamen („northwind“) und deutsche Wörter („watchlist“, „kurschart“, „dividende“) gehen
  ebenfalls. Unbekannte Ticker werden mit Vorschlägen abgewiesen, Tippfehler bei Funktionen
  erkannt (`HLEP` → HELP), ↑ holt frühere Befehle zurück.
- **Länder im Befehl:** `IT GC` (oder `GC IT`), `FWD DE`, `ECO US`, `ECST DE`, `WMAP JP` – die
  Funktion zeigt gleich dieses Land. Ein Klick auf ein Land in der Weltkarte stellt es in GC
  (Zinsen) bzw. ECST (Konjunktur) ein.
- **Seite DEPOT:** Das Depot-Panel bleibt stehen; eine dort eingetippte Funktion öffnet im
  Nachbarpanel.
- **Screener (EQS):** Der zuletzt ausgeführte Screen bleibt nach dem Neuladen erhalten;
  „→ Watchlist“ übernimmt die ersten 20 Treffer.
- **Demo-ETFs:** `XDAX GR` (DAX), `XSX5 GR` (Euro Stoxx 50), `XSPX US` (S&P 500), `XNDX US`
  (Nasdaq 100), `XFTS LN` (FTSE 100) – fiktive Indexfonds, die sich ins Depot legen lassen.
- **Gespeichert wird automatisch** (im Browser): Watchlist, Layouts, Panels, Chart- und
  Filtereinstellungen bleiben nach dem Schließen erhalten. **⟲ STANDARD** oben setzt wahlweise
  die aktuelle Seite, die ganze Ansicht (Watchlist bleibt) oder alles auf den Auslieferungszustand
  zurück.
- **Alt+1–5** Seiten · **Alt+←/→** aktives Panel · **Alt+M** Panel maximieren · **Alt+L** Layout ·
  **Esc** Maximieren beenden bzw. im Panel zurück (z. B. nach HELP).
- **Chart (GP):** Zeiträume 1T–MAX (Rendite gegen den Schluss vor Periodenbeginn), SMA 20/50/200,
  Bollinger 20, RSI 14 als eigener Bereich, Earnings-Marker (E, grün/rot), intraday VWAP und
  Vortagesschluss, Vergleich mit Index oder bis zu vier Werten (Veränderung in %). Der VWAP beginnt an jedem Handelstag neu; ohne
  Umsätze (Devisen, Krypto) steht „VWAP: kein Volumen“. Der RSI hat eine feste Skala 0–100. Die Einstellungen
  bleiben über Seitenwechsel und Neuladen erhalten.
- **Watchlist (W):** sortierbar, mit 1T/1M/YTD, Volumen und Stand.
- Ein Klick auf einen Ticker (Tabellen, News, Heatmap, Laufband) macht ihn zum aktiven
  Wertpapier; alle Aktien-Panels folgen. In WEI/FX/CMDT öffnet der Klick den Chart auf der
  Makroseite. HELP enthält ein Glossar; Kennzahlen in DES erklären sich per Tooltip.

## Farben (einheitliche Palette)

Jede Farbe hat genau eine Aufgabe. Festgelegt in `frontend/src/theme/palette.ts`, dieselben Werte als
CSS-Variablen in `frontend/src/theme/terminal.css`; ein Test prüft, dass beide (und das Stream-Deck-Plugin) gleich sind.

- **Grün / Rot / Gelb** bedeuten nur „gut / schlecht / genauer hinsehen“ bzw. „steigt / fällt“ – nie bloß „Linie Nr. 3“.
- **Linien in Diagrammen** bekommen der Reihe nach Bernstein, Blau, Hellgrau (Bezug, z. B. Markt), Rosa, Petrol,
  Indigo. Ab der siebten Linie wiederholen sich die Farben **gestrichelt** (in FCTR nur, wenn eine Farbe wirklich doppelt
  vorkommt: Ring statt Punkt in der Tabelle).
- **Bilanzbild:** Vermögen kühl (hellblau = Kasse bis dunkelblau = Sachanlagen), Schulden warm (hell = kurzfristig,
  Kupfer = langfristig), Eigenkapital silber, Goodwill schraffiert.
- **Stimmung (STIM):** Blau = Angst, Grau = gewöhnlich, Rosa = Sorglosigkeit.
- **Bedienelemente:** Funktionstasten und Seitenreiter gelb (`--key`), der GO-Knopf grün (`--go`) – eigene Variablen,
  damit sie nie als Signal gelesen werden; in Diagrammen und Tabellen kommen sie nicht vor.
- **Keine Wertung, nur Richtung** (Calls/Puts, Faktorlasten, VWAP, ausgelöste Marke): Reihenfarben, kein Grün/Rot.

## Architektur

```
frontend/  React 18 + TypeScript + Vite · lightweight-charts · ECharts
   │  REST /api/*
backend/   FastAPI · Provider-Schicht (EODHD oder Demo) · TTL-Cache mit Single-Flight
   │       und Stale-Fallback · Call-Budget-Zähler · Kennzahlen (Performance, RSI, Volatilität)
   │  HTTPS (Key nur im Backend)          │  /api/ai/* → OpenAI-kompatibel (lokal)
EODHD API                                  LM Studio (http://localhost:1234/v1)
```

- `backend/app/eodhd/client.py` – Retry mit Backoff (429/5xx/Timeout), Fehlerübersetzung
  (401 Key, 402/403 Plan, 404 Ticker), Tagesbudget.
- `backend/app/eodhd/mapping.py` – tolerante Übersetzung der EODHD-Antworten (Strings als
  Zahlen, fehlende Felder, Split-bereinigte OHLC).
- `backend/app/providers/demo.py` – synthetische Daten im EODHD-Rohformat, laufen durch
  dasselbe Mapping wie echte Daten.
- `backend/app/services/terminal.py` – Caching, Makro-Aggregation, Screener (serverseitige
  EODHD-Filter + lokale Filter für KGV und technische Kennzahlen).
- `backend/app/ai/` – KI-Helfer: `client.py` (LM-Studio-Client, fängt `<think>`-Abschnitte, JSON
  in Codeblöcken und Server ohne JSON-Schema ab), `news.py` (Einordnung mit Hintergrund-
  Warteschlange), `brief.py`, `agent.py` (Werkzeugschleife mit Schrittgrenze und Zahlenprüfung),
  `tools.py` (nur lesende Werkzeuge über die Terminal-Dienste), `demo.py` (regelbasierte Demo-KI),
  `service.py` (Wahl LM Studio / Demo / aus). Plan und Hintergründe: `docs/PLAN-KI-AGENT.md`.
- `backend/app/portfolio/` – Depot: `store.py` (JSON-Datei mit Versionsprüfung gegen Überschreiben
  aus einem zweiten Fenster), `analytics.py` (Wert, Ergebnis, Währungsumrechnung über die
  Devisenkurse, Risiko per historischer Simulation, Muster-Depot). Endpunkte `/api/portfolio`
  und `/api/portfolio/analytics`.
- `backend/app/alerts/service.py` – Kursalarme: Datei, Prüfschleife im Hintergrund, einmaliges
  Auslösen mit Protokoll; Endpunkte `/api/alerts`.

## Datenqualität im Demo-Modus

Der Demo-Datensatz ist synthetisch, aber in sich konsistent:
- Börsenfeiertage je Handelsplatz, Handelszeiten mit Sommerzeit, Devisen bis Freitag 17:00 New York
- arbitragefreie Devisen-Kreuzkurse (auch Eröffnung/Hoch/Tief)
- Quartalszahlen = Geschäftsjahr, Konsens vor und nach dem Bericht gleich, Ist-Werte erst nach der
  Veröffentlichung; der Kurs reagiert auf Überraschung und Prognose (Lücke, Volumenspitze)
- vergangene Kurse, Dividenden und Finanzzahlen ändern sich nicht, wenn neue Tage hinzukommen
- Wirtschaftsdaten mit Bezugsperiode nach Veröffentlichungsverzug, Termine zur Ortszeit der Quelle,
  Vorwert = letzter Ist-Wert
- Beta aus der Kurshistorie, Kennzahlen wie 1M/12M oder 52W überall über Kalenderfenster,
  Marktkapitalisierungen im Screener in USD.

## Tests

```bash
cd backend && .venv/bin/python -m pytest -q
cd frontend && npx tsc -b && npx vitest run
```

`backend/tests/test_ai.py` simuliert LM Studio (feste Antworten, Werkzeugaufrufe, Server ohne
JSON-Schema, Ausfall) und braucht kein Sprachmodell.

Nach Änderungen an der Oberfläche `frontend/public/BUILD-VERSION` anpassen: Daran erkennen die
Startdateien, dass sie die Oberfläche neu bauen müssen.

## Statische Demo

Die REST-API ist unter `/docs` dokumentiert (OpenAPI); `/api/history/{ticker}?from=…&to=…`
liefert einen Zeitraum.

`npm run build:static` (im Ordner frontend) plus
`python -m scripts.export_static ../frontend/dist-static/data` (im Ordner backend) erzeugt
eine Version ohne Backend, die alle Demo-Daten als JSON mitbringt. Die KI-Teile sind dort mit
der Demo-KI vorab berechnet; ASK beantwortet nur die Beispielfragen.

## Grenzen

- EODHD-Kurse sind verzögert (ca. 15–20 Min.); Echtzeit-WebSocket ist nicht angebunden.
- Charts: [TradingView Lightweight Charts](https://www.tradingview.com/) (Apache 2.0), Verweis im Chart-Panel.
- EODHD-Makroindikatoren sind überwiegend Jahreswerte (Weltbank-Basis).
- Rohstoffe werden im EODHD-Modus über ETFs als Stellvertreter abgebildet (`CL1 Comdty` → USO).
- Noch nicht enthalten (Wunschliste der Trader-Tests): Portfolio-/Risiko-Panel, Zeichenwerkzeuge
  und Alarme, MACD/ATR, weitere Länder und Devisenpaare, freie Spreads als Ticker, benannte
  Arbeitsbereiche, Bulk-Export.
- News liefert EODHD je Ticker; der allgemeine Feed setzt sich aus den Standard-Tickern zusammen.
- Die EODHD-Anbindung ist gegen nachgebaute Antworten getestet. Vor dem produktiven Einsatz
  `scripts/verify_eodhd.py` mit dem eigenen Key laufen lassen.
- Nur private Nutzung: eine öffentliche Bereitstellung der Daten erfordert die Klärung der
  EODHD-Lizenzbedingungen.
