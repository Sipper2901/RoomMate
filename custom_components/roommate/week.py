"""Feriehjem: gør en uges historik til en plan med lys. Uden Home Assistant, så det kan testes."""

from __future__ import annotations

import hashlib
from collections.abc import Iterable
from datetime import datetime, timedelta
from typing import Any

DAY = 86400
WEEK = 7 * DAY
SHIFT = 420  # højst så mange sekunder før eller efter, så det ikke ligner en maskine


def second(local: datetime) -> int:
    """Sekunder siden mandag midnat efter uret på væggen."""
    clock = local.hour * 3600 + local.minute * 60 + local.second
    return local.weekday() * DAY + clock


def changes(states: Iterable[tuple[datetime, str, int | None]]) -> list[dict[str, Any]]:
    """Kun når lyset tændes eller slukkes. Det første er tilstanden ved ugens start."""
    out: list[dict[str, Any]] = []
    last = None
    for when, state, brightness in states:
        if state not in ("on", "off") or state == last:
            continue
        if last is not None:
            event = {"t": second(when), "on": state == "on"}
            if state == "on" and brightness:
                event["b"] = int(brightness)
            out.append(event)
        last = state
    return out


def fill(events: list[dict[str, Any]], now: datetime, oldest: datetime) -> list[dict[str, Any]]:
    """Er der mindre end en uges historik, gentages de dage, der er."""
    known = min(7, (now - oldest) // timedelta(days=1))
    if known < 1:
        return []
    if known == 7:
        return sorted(events, key=lambda e: e["t"])
    end = second(now)  # de kendte dage er de sidste hele døgn op til nu
    out = []
    for event in events:
        age = (end - event["t"]) % WEEK
        if age >= known * DAY:
            continue
        for back in range(0, 7, known):
            if age + back * DAY < WEEK:
                out.append({**event, "t": (event["t"] - back * DAY) % WEEK})
    return sorted(out, key=lambda e: e["t"])


def typical(groups: dict[str, list[str]], dusk: int) -> list[dict[str, Any]]:
    """En almindelig aften, når der ingen historik er: stuen fra mørket falder på, badeværelset et
    øjeblik og soveværelset til sidst. Dagene er lidt forskellige, men ens hver uge."""
    dusk = min(max(dusk, 15 * 3600 + 1800), 21 * 3600 + 1800)
    rows = []
    for day in range(7):
        spans = [
            *((e, dusk + 1500 * n, 81900 - 900 * n) for n, e in enumerate(groups["cosy"][:4])),
            *((e, 80100, 80700) for e in groups["bath"][:1]),
            *((e, 81300, 83400) for e in groups["bed"][:2]),
        ]
        for lamp, start, end in spans:
            digest = hashlib.sha256(f"{lamp} {day}".encode()).digest()
            on = day * DAY + start + int.from_bytes(digest[:2]) % 1200
            off = day * DAY + end + int.from_bytes(digest[2:4]) % 1200
            if off - on >= 300:
                rows += [{"t": on, "on": True, "e": lamp}, {"t": off, "on": False, "e": lamp}]
    return sorted(rows, key=lambda e: e["t"])


def shift(event: dict[str, Any]) -> int:
    """Et fast ryk for hver lampe. Så bytter tænd og sluk aldrig plads."""
    digest = hashlib.sha256(event["e"].encode()).digest()
    return int.from_bytes(digest[:4]) % (2 * SHIFT + 1) - SHIFT


def due(events: list[dict[str, Any]], last: datetime, now: datetime) -> list[dict[str, Any]]:
    """Det, der skal ske efter last og til og med now. Højst det seneste pr. lampe."""
    span = (now - last).total_seconds()
    if not 0 < span < 3600:  # efter en pause springes det glemte over
        return []
    at = second(now)
    hits = []
    for event in events:
        ago = (at - event["t"] - shift(event)) % WEEK
        if ago < span:
            hits.append((ago, event))
    newest: dict[str, dict[str, Any]] = {}
    for _, event in sorted(hits, key=lambda h: -h[0]):
        newest[event["e"]] = event
    return list(newest.values())


def upcoming(events: list[dict[str, Any]], now: datetime) -> datetime | None:
    """Hvornår noget sker næste gang."""
    at = second(now)
    waits = [(e["t"] + shift(e) - at) % WEEK for e in events]
    # Uden mikrosekunder, så svaret er det samme, indtil det er sket
    return now.replace(microsecond=0) + timedelta(seconds=min(waits)) if waits else None
