"""Kongruenz-Prüfung: Live-Lücken (EODHD liefert weniger als die Demo), einheitliche Zustände und Rechenregeln."""

import asyncio
import dataclasses
import datetime as dt

from fastapi.testclient import TestClient

from app.ai import tools
from app.cache import TTLCache
from app.config import settings
from app.eodhd import mapping
from app.main import create_app
from app.models import Dividends, Quote, SearchHit
from app.providers.demo import DemoProvider
from app.services import metrics
from app.services.terminal import Terminal

NOW = dt.datetime(2026, 11, 24, 15, 0, tzinfo=dt.timezone.utc)


def test_eodhd_news_eilmeldung_und_kalender_einheit():
    items = mapping.news([
        {"title": "Acme agrees to acquire Widget Corp for $5 billion", "date": "2026-11-24T10:00:00+00:00", "link": "https://x.example/a"},
        {"title": "Fed raises interest rates by 25 basis points", "date": "2026-11-24T10:00:00+00:00", "link": "https://x.example/b"},
        {"title": "Acme shares plunge 18% after profit warning", "date": "2026-11-24T10:00:00+00:00", "link": "https://x.example/c"},
        {"title": "Acme opens new office in Berlin", "date": "2026-11-24T10:00:00+00:00", "link": "https://x.example/d"},
    ])
    assert [n.urgent for n in items] == [True, True, True, False]
    assert mapping.econ_unit("Inflation Rate YoY") == "%" and mapping.econ_unit("Unemployment Rate") == "%"
    assert mapping.econ_unit("ISM Manufacturing PMI") is None and mapping.econ_unit("Nonfarm Payrolls") is None


class _Bare(DemoProvider):
    """Wie EODHD: Kurse ohne Name und Währung, Dividenden ohne Rendite."""

    async def quotes(self, tickers):
        return [q.model_copy(update={"name": None, "currency": None}) for q in await super().quotes(tickers)]

    async def dividends(self, ticker):
        d = await super().dividends(ticker)
        return d.model_copy(update={"yield_ttm": None})

    async def search(self, query, limit=12):
        return [SearchHit(ticker="NWND.US", name="Northwind Systems Inc", exchange="US", currency="USD")] if query == "NWND" else []


def test_terminal_ergaenzt_name_waehrung_und_dividendenrendite():
    t = Terminal(_Bare(now_fn=lambda: NOW), TTLCache())
    q = asyncio.run(t.quotes(["NWND.US"]))[0]
    assert (q.name, q.currency) == ("Northwind Systems Inc", "USD")
    d: Dividends = asyncio.run(t.dividends("NWND.US"))
    if d.ttm:
        assert d.yield_ttm == round(d.ttm / q.last, 5)


def test_schwankung_rechnet_mit_kursen_pro_jahr():
    days = [(dt.date(2025, 1, 1) + dt.timedelta(days=i)).isoformat() for i in range(400)]
    weekdays = [d for d in days if dt.date.fromisoformat(d).weekday() < 5]
    assert metrics.obs_per_year(days) == 365
    assert 255 <= metrics.obs_per_year(weekdays) <= 262


def test_alarmzaehlung_und_ki_status_wie_im_terminal(tmp_path):
    cfg = dataclasses.replace(settings, llm_mode="demo", portfolio_dir=str(tmp_path), alert_interval=3600)
    with TestClient(create_app(DemoProvider(now_fn=lambda: NOW), cfg)) as c:
        p = c.get("/api/quotes?tickers=NWND.US").json()[0]["last"]
        c.post("/api/alerts", json={"ticker": "NWND US", "level": p * 2, "alarm": False})  # Marke
        a = c.post("/api/alerts", json={"ticker": "NWND US", "level": p * 3}).json()  # Alarm
        assert c.get("/api/deck", params={"parts": "alerts"}).json()["alerts"]["active"] == 1
        c.patch(f"/api/alerts/{a['id']}", json={"active": False})
        res = asyncio.run(tools._alarme(c.app.state.terminal, {}))
        assert sorted(x["status"] for x in res["alarme"]) == ["Marke ohne Alarm", "aus"]


def test_ki_laender_einheitlich():
    assert tools._land_iso("UK") == "GB" and tools._land_iso("Großbritannien".upper()) == "GB" and tools._land_iso("de") == "DE"
    assert tools._land_iso("") is None


def test_sektornamen_wie_im_terminal():
    import pathlib
    import re

    from app.sectors import SECTOR_DE

    src = (pathlib.Path(__file__).resolve().parents[2] / "frontend/src/lib/format.ts").read_text(encoding="utf-8")
    block = src[src.index("export const SECTOR_DE"):]
    block = block[: block.index("};")]
    pairs = dict(re.findall(r'"?([A-Za-z ]+?)"?: "([^"]+)"', block.split("{", 1)[1]))
    assert {k.strip(): v for k, v in pairs.items()} == SECTOR_DE


def test_fehlermeldungen_deutsch_und_hebel_geprueft():
    with TestClient(create_app(DemoProvider(now_fn=lambda: NOW))) as c:
        r = c.get("/api/search", params={"limit": "abc"})
        assert r.status_code == 422 and "keine ganze Zahl" in r.json()["error"]["message"]
        bad = c.post("/api/intrinsic/QBIT.US", json={"levers": {"wachstum": 0.2}})
        assert bad.status_code == 400 and "growth_next" in bad.json()["error"]["message"]
        camel = c.post("/api/intrinsic/QBIT.US", json={"levers": {"growthNext": 0.2}, "simulate": False})
        assert camel.status_code == 200


def test_fernsteuerung_erlaubt_ticker_mit_unterstrich():
    from app.deck import RemoteCommand

    assert RemoteCommand(command="ABC_D.US GP").command == "ABC_D.US GP"
