"""Bygninger fra OpenStreetMap: mål, retning og omrids. Uden Home Assistant, så det kan testes."""

from __future__ import annotations

import math
from typing import Any

RADIUS = 40


def query(lat: float, lon: float) -> str:
    around = f"{RADIUS},{lat:.6f},{lon:.6f}"
    return f'[out:json][timeout:20];way(around:{around})["building"];out tags geom 40;'


def _inside(points: list[tuple[float, float]]) -> bool:
    """Ligger (0, 0) inde i bygningen?"""
    hit = False
    for (x1, y1), (x2, y2) in zip(points, points[1:] + points[:1], strict=True):
        if (y1 > 0) != (y2 > 0) and 0 < (x2 - x1) * -y1 / (y2 - y1) + x1:
            hit = not hit
    return hit


def _distance(points: list[tuple[float, float]]) -> float:
    best = math.inf
    for (x1, y1), (x2, y2) in zip(points, points[1:] + points[:1], strict=True):
        dx, dy = x2 - x1, y2 - y1
        length = dx * dx + dy * dy
        t = max(0.0, min(1.0, -(x1 * dx + y1 * dy) / length)) if length else 0.0
        best = min(best, math.hypot(x1 + t * dx, y1 + t * dy))
    return best


def _number(text: Any) -> float | None:
    try:
        value = float(str(text).replace(",", "."))
    except ValueError:
        return None
    return value if 0 < value < 200 else None


def buildings(data: Any, lat: float, lon: float) -> list[dict[str, Any]]:
    """Gør svaret til bygninger set lige oppefra, den nærmeste først."""
    out = []
    ky = 111_320.0
    kx = ky * math.cos(math.radians(lat))
    for way in data.get("elements", []) if isinstance(data, dict) else []:
        try:
            # øst og nord i meter fra stedet
            east_north = [
                ((p["lon"] - lon) * kx, (p["lat"] - lat) * ky) for p in way.get("geometry") or []
            ]
        except (KeyError, TypeError):
            continue
        if len(east_north) > 1 and east_north[0] == east_north[-1]:
            east_north.pop()
        if len(east_north) < 3:
            continue
        best = None
        for (x1, y1), (x2, y2) in zip(east_north, east_north[1:] + east_north[:1], strict=True):
            if math.hypot(x2 - x1, y2 - y1) < 0.5:
                continue
            # den retning, der er op på tegningen, holdes inden for 45 grader fra nord
            up = (math.degrees(math.atan2(x2 - x1, y2 - y1)) + 45) % 90 - 45
            sin, cos = math.sin(math.radians(up)), math.cos(math.radians(up))
            turned = [(e * cos - n * sin, -(e * sin + n * cos)) for e, n in east_north]
            xs, ys = [p[0] for p in turned], [p[1] for p in turned]
            w, d = max(xs) - min(xs), max(ys) - min(ys)
            if best is None or w * d < best[0]:
                mid = ((max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2)
                best = (w * d, w, d, up, [[x - mid[0], y - mid[1]] for x, y in turned])
        if best is None:
            continue
        _, w, d, up, poly = best
        area = abs(
            sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(poly, poly[1:] + poly[:1], strict=True))
            / 2
        )
        tags = way.get("tags") or {}
        year = str(tags.get("start_date", ""))[:4]
        address = " ".join(str(tags[k]) for k in ("addr:street", "addr:housenumber") if tags.get(k))
        out.append(
            {
                "w": round(w, 1),
                "d": round(d, 1),
                "up": round(up) % 360,
                "area": round(area),
                "poly": [[round(x, 2), round(y, 2)] for x, y in poly],
                "levels": _number(tags.get("building:levels")),
                "year": year if year.isdigit() else None,
                "name": str(tags.get("name") or address)[:80] or None,
                "dist": 0 if _inside(east_north) else round(_distance(east_north)),
            }
        )
    return sorted(out, key=lambda b: (b["dist"], b["area"]))[:12]
