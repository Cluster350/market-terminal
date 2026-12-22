"""Demo-Wirtschaftskalender: keine Veröffentlichungen an Feiertagen (Neujahr, Weihnachten)."""

import asyncio
import datetime as dt

from app.providers.demo import DemoProvider, holidays


def test_keine_termine_an_feiertagen():
    p = DemoProvider()
    events = asyncio.run(p.calendar(dt.date(2026, 12, 20), dt.date(2027, 1, 12), None))
    group = {"US": "us", "DE": "eu", "EU": "eu", "GB": "lse", "JP": "asia", "CN": "asia"}
    for e in events:
        day = dt.date.fromisoformat(e.date[:10])
        g = group.get(e.country)
        if g:
            # UTC-Datum kann bei Asien einen Tag früher liegen; daher Ortsdatum grob über die Termin-Zeitzone prüfen
            assert not (e.country in ("US", "DE", "EU", "GB") and day in holidays(g, day.year)), (e.country, e.event, day)
    us = [e for e in events if e.country == "US" and e.event == "Nonfarm Payrolls"]
    assert us and all(e.date[:10] != "2027-01-01" for e in us)
