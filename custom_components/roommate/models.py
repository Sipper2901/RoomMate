"""De hentede 3D-modeller: søgning, hentning og filerne i Home Assistants egen mappe."""

from __future__ import annotations

import asyncio
import hashlib
import json
import time
from pathlib import Path
from typing import Any
from urllib.parse import quote

import aiohttp
from aiohttp import web
from homeassistant.components.http import KEY_HASS, KEY_HASS_USER, HomeAssistantView
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from . import copies, library
from .const import CONF_POLYPIZZA_KEY, CONF_SKETCHFAB_KEY, DOMAIN, MODELS_KEY
from .library import MAX_BYTES, MODEL_ID, ModelError

DAY = 86400


class Models:
    """Filerne ligger i roommate/models og kommer med i sikkerhedskopien."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, agent: str) -> None:
        self.hass = hass
        self.entry = entry
        self.agent = agent
        self.folder = Path(hass.config.path(DOMAIN, "models"))
        self._store: Store[dict[str, Any]] = Store(hass, 1, MODELS_KEY)
        self.items: dict[str, dict[str, Any]] = {}
        self._assets: tuple[float, Any] = (0, None)
        self._seen: dict[str, dict[str, Any]] = {}
        self._lock = asyncio.Lock()
        self._fetching = asyncio.Lock()

    async def load(self) -> None:
        self.items = (await self._store.async_load() or {}).get("models", {})

    def path(self, model_id: str) -> Path:
        if not MODEL_ID.match(model_id):
            raise ModelError("unknown model")
        return self.folder / f"{model_id}.glb"

    @callback
    def listed(self) -> list[dict[str, Any]]:
        return [{"id": k, **v} for k, v in self.items.items()]

    @property
    def keys(self) -> dict[str, bool]:
        return {
            "Sketchfab": bool(self.entry.options.get(CONF_SKETCHFAB_KEY)),
            "Poly Pizza": bool(self.entry.options.get(CONF_POLYPIZZA_KEY)),
        }

    async def _get(self, url: str, key: dict[str, str] | None = None, **params: str) -> bytes:
        """Hent højst MAX_BYTES. Med nøgle følges ingen omdirigering, så den ikke slipper ud."""
        try:
            async with async_get_clientsession(self.hass).get(
                url,
                params=params or None,
                headers={"User-Agent": self.agent, **(key or {})},
                timeout=aiohttp.ClientTimeout(total=120, connect=15),
                allow_redirects=not key,
            ) as response:
                if response.status in (401, 403):
                    raise ModelError("key" if key else "refused")
                if response.status == 429:
                    raise ModelError("busy")
                if response.status != 200:
                    raise ModelError(f"status {response.status}")
                data = bytearray()
                async for chunk in response.content.iter_chunked(262144):
                    data.extend(chunk)
                    if len(data) > MAX_BYTES:
                        raise ModelError("too large")
                return bytes(data)
        except (aiohttp.ClientError, TimeoutError) as err:
            raise ModelError("no answer") from err

    async def _json(self, url: str, key: dict[str, str] | None = None, **params: str) -> Any:
        data = await self._get(url, key, **params)
        try:
            return await self.hass.async_add_executor_job(json.loads, data)
        except ValueError as err:
            raise ModelError("no answer") from err

    async def _polyhaven(self, text: str) -> list[dict[str, Any]]:
        async with self._lock:  # hele listen hentes én gang i døgnet, og der søges i den her
            if self._assets[1] is None or time.time() - self._assets[0] > DAY:
                assets = await self._json(f"{library.POLYHAVEN}/assets", type="models")
                self._assets = (time.time(), assets)
        return library.polyhaven_hits(self._assets[1], text)

    async def _sketchfab(self, text: str) -> list[dict[str, Any]]:
        data = await self._json(
            f"{library.SKETCHFAB}/search",
            type="models",
            q=text,
            downloadable="true",
            count="24",
            max_face_count=str(library.MAX_FACES),
        )
        return library.sketchfab_hits(data)

    async def _polypizza(self, text: str) -> list[dict[str, Any]]:
        if not (key := self.entry.options.get(CONF_POLYPIZZA_KEY)):
            return []
        word = quote(text, safe="")
        return library.polypizza_hits(
            await self._json(
                f"{library.POLYPIZZA}/search/{word}", {"x-auth-token": key}, Limit="24"
            )
        )

    async def search(self, text: str) -> dict[str, Any]:
        """Spørg alle biblioteker på én gang. Svarer ét ikke, vises de andre stadig."""
        names = ("Poly Haven", "Sketchfab", "Poly Pizza")
        answers = await asyncio.gather(
            self._polyhaven(text),
            self._sketchfab(text),
            self._polypizza(text),
            return_exceptions=True,
        )
        hits: list[list[dict[str, Any]]] = []
        errors = {}
        for name, answer in zip(names, answers, strict=True):
            if isinstance(answer, ModelError):
                errors[name] = str(answer)
            elif isinstance(answer, BaseException):
                raise answer
            else:
                hits.append(answer)
        # skiftevis fra hvert bibliotek
        longest = max((len(h) for h in hits), default=0)
        mixed = [h[i] for i in range(longest) for h in hits if i < len(h)]
        if len(self._seen) > 2000:
            self._seen.clear()
        self._seen.update({h["id"]: h for h in mixed})
        return {"results": mixed, "errors": errors, "keys": self.keys}

    async def fetch(self, model_id: str) -> dict[str, Any]:
        """Én ad gangen, så to tryk ikke henter og skriver den samme fil samtidig."""
        async with self._fetching:
            return await self._fetch(model_id)

    async def _fetch(self, model_id: str) -> dict[str, Any]:
        """Hent en model og gem den. Er den her allerede, sker der ikke noget."""
        path = self.path(model_id)
        if model_id in self.items and await self.hass.async_add_executor_job(path.is_file):
            return {"id": model_id, **self.items[model_id]}
        source, name = model_id.split("-", 1)
        info = self._seen.get(model_id)
        if source == "ph":
            main, parts = library.polyhaven_files(
                await self._json(f"{library.POLYHAVEN}/files/{name}")
            )
            files = await asyncio.gather(*(self._get(u) for u in (main, *parts.values())))
            data = await self.hass.async_add_executor_job(
                library.pack, files[0], dict(zip(parts, files[1:], strict=True))
            )
            if info is None:
                await self._polyhaven("")
                hits = library.polyhaven_hits(self._assets[1], "", 10**6)
                info = next((h for h in hits if h["id"] == model_id), None)
        elif source == "sf":
            if not (key := self.entry.options.get(CONF_SKETCHFAB_KEY)):
                raise ModelError("key")
            head = {"Authorization": f"Token {key}"}
            if info is None:
                about = await self._json(f"{library.SKETCHFAB}/models/{name}", head)
                info = next(iter(library.sketchfab_hits({"results": [about]})), None)
            links = await self._json(f"{library.SKETCHFAB}/models/{name}/download", head)
            url = library.secure(((links or {}).get("glb") or {}).get("url"))
            if not url:
                raise ModelError("no GLB file")
            data = await self._get(url)
        elif source == "pp":
            if not (key := self.entry.options.get(CONF_POLYPIZZA_KEY)):
                raise ModelError("key")
            head = {"x-auth-token": key}
            about = await self._json(f"{library.POLYPIZZA}/model/{name}", head)
            info = info or next(iter(library.polypizza_hits({"results": [about]})), None)
            url = library.secure((about or {}).get("Download"))
            if not url or not library.on_host(url, "poly.pizza"):
                raise ModelError("no GLB file")
            try:
                data = await self._get(url, head)
            except ModelError as err:  # filserveren kan afvise, selv om nøglen er god
                raise ModelError("refused" if str(err) == "key" else str(err)) from err
        else:
            raise ModelError("unknown model")
        if info is None:
            raise ModelError("unknown model")
        return await self._keep(model_id, data, {k: v for k, v in info.items() if k != "id"})

    async def upload(self, name: str, data: bytes) -> dict[str, Any]:
        model_id = f"up-{hashlib.sha256(data).hexdigest()[:32]}"
        info = {"name": name[:120] or "Model", "author": "", "license": "", "source": "", "url": ""}
        return await self._keep(model_id, data, info)

    async def _keep(self, model_id: str, data: bytes, info: dict[str, Any]) -> dict[str, Any]:
        path = self.path(model_id)

        def write() -> None:
            library.check_glb(data)
            self.folder.mkdir(parents=True, exist_ok=True)
            part = path.with_suffix(".part")
            part.write_bytes(data)
            part.replace(path)

        try:
            await self.hass.async_add_executor_job(write)
        except OSError as err:
            raise ModelError("no space") from err
        self.items[model_id] = {**info, "size": len(data)}
        await self._store.async_save({"models": self.items})
        return {"id": model_id, **self.items[model_id]}

    async def delete(self, model_id: str) -> None:
        path = self.path(model_id)
        await self.hass.async_add_executor_job(lambda: path.unlink(missing_ok=True))
        self.items.pop(model_id, None)
        await self._store.async_save({"models": self.items})

    # --- backup ---------------------------------------------------------------------------

    def files(self) -> dict[str, Path]:
        return {f"{model_id}.glb": self.path(model_id) for model_id in self.items}

    async def use_backup(self, path: Path, raw: Any) -> None:
        """Læg modellerne fra en backup på plads. En, der mangler eller ikke dur, springes over."""
        new = clean_items(raw)
        wanted = {f"{model_id}.glb": self.path(model_id) for model_id in new}
        async with self._fetching:
            await copies.unpack(self.hass, path, wanted, MAX_BYTES, _good)
            gone = [self.path(model_id) for model_id in self.items.keys() - new.keys()]

            def tidy() -> set[str]:
                for file in gone:
                    file.unlink(missing_ok=True)
                return {name for name, file in wanted.items() if file.is_file()}

            here = await self.hass.async_add_executor_job(tidy)
            self.items = {k: v for k, v in new.items() if f"{k}.glb" in here}
            await self._store.async_save({"models": self.items})


def _good(data: bytes) -> bool:
    try:
        library.check_glb(data)
    except ModelError:
        return False
    return True


def clean_items(raw: Any) -> dict[str, dict[str, Any]]:
    """Kun det om hver model, der bliver vist, og kun rigtige adresser."""
    out: dict[str, dict[str, Any]] = {}
    for model_id, info in raw.items() if isinstance(raw, dict) else ():
        if not MODEL_ID.match(str(model_id)) or not isinstance(info, dict):
            continue
        texts = {k: str(v)[:4000] for k, v in info.items() if isinstance(v, str)}
        links = {k: library.secure(texts.get(k)) for k in ("url", "thumb") if k in texts}
        out[str(model_id)] = {**texts, **links}
        if isinstance(size := info.get("size"), int):
            out[str(model_id)]["size"] = size
    return out


def current(hass: HomeAssistant) -> Models | None:
    room_mate = hass.data.get(DOMAIN, {}).get("current")
    return room_mate.models if room_mate else None


class ModelView(HomeAssistantView):
    """Selve filen. Alle, der er logget ind, må se huset, så de må også hente dens modeller."""

    url = "/api/roommate/model/{model_id}"
    name = "api:roommate:model"

    async def get(self, request: web.Request, model_id: str) -> web.StreamResponse:
        hass = request.app[KEY_HASS]
        models = current(hass)
        if models is None or not MODEL_ID.match(model_id):
            return web.Response(status=404)
        path = models.path(model_id)
        if not await hass.async_add_executor_job(path.is_file):
            return web.Response(status=404)
        return web.FileResponse(
            path,
            headers={
                "Content-Type": "model/gltf-binary",
                "Cache-Control": "private, max-age=31536000, immutable",
                "X-Content-Type-Options": "nosniff",
            },
        )


class UploadView(HomeAssistantView):
    """En GLB-fil fra brugerens egen telefon eller pc. Kun for administratorer."""

    url = "/api/roommate/upload"
    name = "api:roommate:upload"

    async def post(self, request: web.Request) -> web.Response:
        models = current(request.app[KEY_HASS])
        if not request[KEY_HASS_USER].is_admin:
            return web.Response(status=403)
        if models is None:
            return web.Response(status=404)
        data = bytearray()
        async for chunk in request.content.iter_chunked(262144):
            data.extend(chunk)
            if len(data) > MAX_BYTES:
                return self.json({"error": "too large"}, 413)
        try:
            return self.json(await models.upload(request.query.get("name", ""), bytes(data)))
        except ModelError as err:
            return self.json({"error": str(err)}, 400)
