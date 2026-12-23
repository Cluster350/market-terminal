"""REST-Endpunkte für den inneren Wert (Funktion DCF, Methode nach Damodaran). Nur lesend: Es wird gerechnet,
nichts gespeichert oder gehandelt."""

from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, Request
from pydantic import BaseModel

from ..intrinsic.models import IntrinsicResult
from ..errors import BadRequest
from ..intrinsic.service import LEVER_SPECS, IntrinsicService
from ..services.tickers import normalize

router = APIRouter(prefix="/api/intrinsic")


def _svc(request: Request) -> IntrinsicService:
    return request.app.state.intrinsic


class LeverRequest(BaseModel):
    levers: dict[str, float] = {}
    simulate: bool = True


@router.get("/params")
async def params_status(request: Request):
    """Woher Risikoprämie, Länder- und Branchenwerte stammen (eingebaut oder von Damodarans Seite geladen)."""
    return _svc(request).params_status()


@router.post("/params/refresh")
async def params_refresh(request: Request):
    ok, msg = await _svc(request).refresh_params()
    return {"ok": ok, "message": msg, **_svc(request).params_status()}


@router.get("/{ticker}", response_model=IntrinsicResult)
async def intrinsic(request: Request, ticker: str):
    return await _svc(request).value(normalize(ticker))


@router.post("/{ticker}", response_model=IntrinsicResult)
async def intrinsic_levers(request: Request, ticker: str, body: Optional[LeverRequest] = None):
    body = body or LeverRequest()
    return await _svc(request).value(normalize(ticker), _lever_keys(body.levers), simulate=body.simulate)


def _camel(key: str) -> str:
    head, *rest = key.split("_")
    return head + "".join(p[:1].upper() + p[1:] for p in rest)


def _lever_keys(levers: dict[str, float]) -> dict[str, float]:
    """Hebel unter ihrem Namen (growth_next) oder in der JSON-Schreibweise (growthNext); unbekannte Namen sind ein
    Fehler – sonst rechnete z. B. mt.dcf(..., {"wachstum": 0.2}) still mit den Startwerten."""
    known = {k for k, *_ in LEVER_SPECS}
    alias = {_camel(k): k for k in known}
    out: dict[str, float] = {}
    for k, v in levers.items():
        name = k if k in known else alias.get(k)
        if name is None:
            raise BadRequest(f"Unbekannter Hebel „{k}“. Erlaubt: {', '.join(sorted(known))}.")
        out[name] = v
    return out
