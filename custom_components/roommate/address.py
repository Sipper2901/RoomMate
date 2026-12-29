"""Danske adresser og BBR. Uden Home Assistant, så det kan testes for sig.

Adresser: Adressevælgeren (Klimadatastyrelsen). BBR: Datafordeleren, med brugerens egen nøgle.
"""

from __future__ import annotations

import math
import re
from typing import Any

UUID = re.compile(r"^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$", re.IGNORECASE)
GONE = {"4", "10", "11"}  # nedrevet eller bortfaldet
BBR_QUERY = """query Byg($id: String!, $t: DafDateTime!) {
  BBR_Bygning(first: 50, virkningstid: $t, registreringstid: $t,
    where: { husnummer: { eq: $id } }) {
    nodes {
      status
      byg021BygningensAnvendelse
      byg026Opfoerelsesaar
      byg038SamletBygningsareal
      byg039BygningensSamledeBoligAreal
      byg041BebyggetAreal
      byg054AntalEtager
    }
  }
}"""


def suggestions(data: Any) -> list[dict[str, Any]]:
    """Svaret på en søgning. Et vejnavn uden nummer har intet id, så der skal søges videre."""
    out = []
    hits = data.get("fund") if isinstance(data, dict) else None
    for hit in hits if isinstance(hits, list) else []:
        if not isinstance(hit, dict) or not isinstance(hit.get("titel"), str):
            continue
        number = hit.get("type") == "husnummer" and UUID.match(str(hit.get("id") or ""))
        out.append({"id": hit["id"] if number else None, "name": hit["titel"].strip()[:120]})
    return out[:10]


def to_wgs84(east: float, north: float) -> tuple[float, float]:
    """UTM zone 32 (EPSG:25832) til bredde- og længdegrad."""
    a, f = 6378137.0, 1 / 298.257222101
    k0, e2 = 0.9996, f * (2 - f)
    ep2 = e2 / (1 - e2)
    e1 = (1 - math.sqrt(1 - e2)) / (1 + math.sqrt(1 - e2))
    mu = north / k0 / (a * (1 - e2 / 4 - 3 * e2**2 / 64 - 5 * e2**3 / 256))
    p = (
        mu
        + (3 * e1 / 2 - 27 * e1**3 / 32) * math.sin(2 * mu)
        + (21 * e1**2 / 16 - 55 * e1**4 / 32) * math.sin(4 * mu)
        + (151 * e1**3 / 96) * math.sin(6 * mu)
    )
    c, t = ep2 * math.cos(p) ** 2, math.tan(p) ** 2
    n = a / math.sqrt(1 - e2 * math.sin(p) ** 2)
    r = a * (1 - e2) / (1 - e2 * math.sin(p) ** 2) ** 1.5
    d = (east - 500000) / (n * k0)
    lat = p - (n * math.tan(p) / r) * (
        d**2 / 2
        - (5 + 3 * t + 10 * c - 4 * c**2 - 9 * ep2) * d**4 / 24
        + (61 + 90 * t + 298 * c + 45 * t**2 - 252 * ep2 - 3 * c**2) * d**6 / 720
    )
    lon = (
        d
        - (1 + 2 * t + c) * d**3 / 6
        + (5 - 2 * c + 28 * t - 3 * c**2 + 8 * ep2 + 24 * t**2) * d**5 / 120
    ) / math.cos(p)
    return math.degrees(lat), 9 + math.degrees(lon)


def point(data: Any) -> tuple[float, float]:
    """Husnummerets adgangspunkt som bredde- og længdegrad."""
    try:
        at = data["husnummer"]["adgangspunkt"]["koordinater"]
        lat, lon = to_wgs84(float(at["x"]), float(at["y"]))
    except (KeyError, TypeError, ValueError) as err:
        raise ValueError("address without a position") from err
    if not (54 < lat < 58.5 and 7.5 < lon < 15.6):
        raise ValueError("address outside Denmark")
    return lat, lon


def _positive(value: Any) -> int | None:
    try:
        number = int(float(value))
    except (OverflowError, TypeError, ValueError):
        return None
    return number if number > 0 else None


def facts(data: Any) -> dict[str, Any] | None:
    """Boligen på adressen: den største bygning, der ikke er et udhus."""
    for key in ("data", "BBR_Bygning", "nodes"):
        data = data.get(key) if isinstance(data, dict) else None
    nodes = [n for n in data if isinstance(n, dict)] if isinstance(data, list) else []
    alive = [n for n in nodes if str(n.get("status") or "") not in GONE]
    # anvendelse 910 og op er garager, carporte og udhuse
    homes = [n for n in alive if (_positive(n.get("byg021BygningensAnvendelse")) or 0) < 900]
    if not (homes or alive):
        return None
    best = max(homes or alive, key=lambda n: _positive(n.get("byg038SamletBygningsareal")) or 0)
    return {
        "year": _positive(best.get("byg026Opfoerelsesaar")),
        "living": _positive(best.get("byg039BygningensSamledeBoligAreal")),
        "total": _positive(best.get("byg038SamletBygningsareal")),
        "ground": _positive(best.get("byg041BebyggetAreal")),
        "levels": _positive(best.get("byg054AntalEtager")),
    }
