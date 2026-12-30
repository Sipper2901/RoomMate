"""Husene: oprette, gemme, slette og gendanne. Uden Home Assistant, så det kan testes for sig."""

from __future__ import annotations

import copy
import re
import secrets
from typing import Any

from .plan import EMPTY, PlanError, check_plan, without_photos

MAX_HOMES = 20
HOME_ID = re.compile(r"[a-z0-9]{1,32}")


def empty_plan() -> dict[str, Any]:
    return copy.deepcopy(EMPTY)


def new_home(name: str, plan: dict[str, Any] | None = None, home_id: str = "") -> dict[str, Any]:
    return {
        "id": home_id or secrets.token_hex(4),
        "name": name,
        "sidebar": False,
        "plan": plan or empty_plan(),
        "previous": None,
    }


def migrate(old: dict[str, Any]) -> dict[str, Any]:
    """Version 0.1 havde kun ét hus."""
    return {"homes": [new_home("RoomMate", old, "main")], "trash": []}


def _drawn(plan: dict[str, Any]) -> bool:
    return any(floor.get("rooms") or floor.get("items") for floor in plan["floors"])


def clean_name(name: str) -> str:
    name = " ".join(name.split())[:60].strip()
    if not name:
        raise PlanError("name is empty")
    return name


def _from_backup(row: dict[str, Any], rev: int) -> dict[str, Any]:
    if not HOME_ID.fullmatch(row["id"]):  # den bliver en del af adressen i sidemenuen
        raise PlanError("unknown home")
    return {
        **new_home(clean_name(row["name"]), check_plan(row["plan"]), row["id"]),
        "sidebar": row.get("sidebar") is True,
        "previous": check_plan(row["previous"]) if row.get("previous") else None,
        "rev": rev,
    }


class ConflictError(PlanError):
    """Huset er ændret af en anden, siden det blev åbnet."""


class Homes:
    """Alle huse og det senest slettede."""

    def __init__(self, data: dict[str, Any] | None) -> None:
        self.homes: list[dict[str, Any]] = (data or {}).get("homes") or [
            new_home("RoomMate", home_id="main")
        ]
        self.trash: list[dict[str, Any]] = (data or {}).get("trash") or []

    def as_dict(self) -> dict[str, Any]:
        return {"homes": self.homes, "trash": self.trash}

    @classmethod
    def from_backup(cls, data: Any, rev: int) -> Homes:
        """Husene fra en fil, man selv har valgt. Alt bliver tjekket, som var det tegnet nu.

        rev er højere end de nuværende, så en åben skærm ikke gemmer en gammel tegning ovenpå."""
        out = cls(None)
        try:
            for what in ("homes", "trash"):
                rows = [_from_backup(row, rev) for row in data[what]]
                if len(rows) > 5 * MAX_HOMES or len({r["id"] for r in rows}) != len(rows):
                    raise PlanError("too many homes")
                setattr(out, what, rows)
        except (AttributeError, KeyError, TypeError) as err:
            raise PlanError("not a RoomMate backup") from err
        out._never_empty()
        return out

    def public(self) -> dict[str, Any]:
        """Det, kortet får at vide."""
        return {
            "homes": [
                {
                    **{k: h[k] for k in ("id", "name", "sidebar")},
                    "plan": without_photos(h["plan"]),
                    "rev": h.get("rev", 0),
                    "previous": bool(h["previous"]),
                }
                for h in self.homes
            ],
            "trash": [h["name"] for h in self.trash],
        }

    def get(self, home_id: str) -> dict[str, Any]:
        for home in self.homes:
            if home["id"] == home_id:
                return home
        raise PlanError("unknown home")

    def save(self, home_id: str, plan: Any, backup: bool = False, rev: int | None = None) -> None:
        home = self.get(home_id)
        if rev is not None and rev != home.get("rev", 0):
            raise ConflictError("changed by someone else")
        plan = check_plan(plan)
        home["rev"] = home.get("rev", 0) + 1
        if backup and _drawn(home["plan"]):
            home["previous"] = home["plan"]
        home["plan"] = plan

    def restore(self, home_id: str) -> None:
        """Byt om på huset nu og det forrige, så man også kan fortryde en gendannelse."""
        home = self.get(home_id)
        if not home["previous"]:
            raise PlanError("nothing to restore")
        current = home["plan"]
        home["rev"] = home.get("rev", 0) + 1
        home["plan"], home["previous"] = home["previous"], current if _drawn(current) else None

    def create(self, name: str, plan: Any = None) -> str:
        if len(self.homes) >= MAX_HOMES:
            raise PlanError("too many homes")
        home = new_home(clean_name(name), check_plan(plan) if plan else None)
        self.homes.append(home)
        return home["id"]

    def update(self, home_id: str, name: str | None = None, sidebar: bool | None = None) -> None:
        home = self.get(home_id)
        if name is not None:
            home["name"] = clean_name(name)
        if sidebar is not None:
            home["sidebar"] = sidebar

    def delete(self, home_id: str) -> None:
        home = self.get(home_id)
        self._bin([home])
        self.homes.remove(home)
        self._never_empty()

    def reset(self) -> None:
        """Slet alt."""
        self._bin(self.homes)
        self.homes = []
        self._never_empty()

    def undelete(self) -> None:
        if not self.trash:
            raise PlanError("nothing to restore")
        blank = [h for h in self.homes if not _drawn(h["plan"]) and not h["previous"]]
        if len(self.homes) == len(blank) == 1:
            self.homes = []  # kun det tomme hus, der blev lavet i stedet
        taken = {h["id"] for h in self.homes}
        for home in self.trash:
            if home["id"] in taken:
                home["id"] = secrets.token_hex(4)
            self.homes.append(home)
        self.trash = []

    def _bin(self, homes: list[dict[str, Any]]) -> None:
        drawn = [h for h in homes if _drawn(h["plan"])]
        if drawn:
            self.trash = drawn

    def _never_empty(self) -> None:
        if not self.homes:
            self.homes = [new_home("RoomMate", home_id="main")]
