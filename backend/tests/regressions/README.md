# Regressionstests aus Prüfrunden

Jede Datei sichert die Befunde einer Abnahme- oder Testrunde ab (Trader-Agenten, Fehlersuche, Optimierung).
Die Tests bleiben, damit ein behobener Fehler nicht wiederkommt; neue Tests zu einer Funktion gehören dagegen in
die Datei der Funktion eine Ebene höher (z. B. `tests/test_portfolio.py`).

| Datei | Runde |
|---|---|
| `test_regressions.py` | erste Abnahme |
| `test_round2.py`, `test_round3.py` | Fehlersuche Runde 2 und 3 |
| `test_regressions_r2.py` … `test_regressions_r8.py` | Prüfrunden 2–8 |
| `test_optim2.py` | Optimierung: gleiche Ergebnisse, weniger Rechenzeit |
| `test_traders.py` | Rückmeldungen der Trader-Agenten |
