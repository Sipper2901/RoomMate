"""3D-modeller fra åbne biblioteker. Uden Home Assistant, så det kan testes for sig.

Poly Haven: CC0, ingen nøgle. Sketchfab og Poly Pizza: med brugerens egen gratis nøgle.
"""

from __future__ import annotations

import json
import re
import struct
from typing import Any
from urllib.parse import unquote, urlsplit

MODEL_ID = re.compile(r"^(ph|sf|pp|up)-[A-Za-z0-9_-]{1,80}$")
MAX_BYTES = 40_000_000
MAX_FACES = 200_000
POLYHAVEN = "https://api.polyhaven.com"
SKETCHFAB = "https://api.sketchfab.com/v3"
POLYPIZZA = "https://api.poly.pizza/v1.1"
LICENSES = {
    "CC Attribution": "CC BY",
    "CC Attribution-ShareAlike": "CC BY-SA",
    "CC Attribution-NoDerivs": "CC BY-ND",
    "CC Attribution-NonCommercial": "CC BY-NC",
    "CC Attribution-NonCommercial-ShareAlike": "CC BY-NC-SA",
    "CC Attribution-NonCommercial-NoDerivs": "CC BY-NC-ND",
    "CC0 Public Domain": "CC0",
}


class ModelError(ValueError):
    """Modellen kan ikke bruges."""


def _text(value: Any, length: int = 120) -> str:
    return value.strip()[:length].strip() if isinstance(value, str) else ""


def secure(value: Any) -> str:
    """Kun https-adresser må komme videre til browseren eller blive hentet."""
    if not isinstance(value, str) or len(value) > 4000:
        return ""
    parts = urlsplit(value)
    return value if parts.scheme == "https" and parts.hostname else ""


def on_host(url: str, domain: str) -> bool:
    host = urlsplit(url).hostname or ""
    return host == domain or host.endswith(f".{domain}")


def polyhaven_hits(assets: Any, text: str, limit: int = 24) -> list[dict[str, Any]]:
    """Alle ord skal passe på navn, mærkat eller kategori."""
    words = text.lower().split()
    found = []
    for slug, asset in assets.items() if isinstance(assets, dict) else []:
        if not isinstance(asset, dict) or not MODEL_ID.match(f"ph-{slug}"):
            continue
        name = _text(asset.get("name")) or slug
        tags = [str(t).lower() for t in (asset.get("tags") or []) + (asset.get("categories") or [])]
        where = f"{name} {slug.replace('_', ' ')}".lower()
        if not all(w in where or any(w in t for t in tags) for w in words):
            continue
        found.append(
            (sum(w in where for w in words), asset.get("download_count") or 0, slug, asset)
        )
    found.sort(key=lambda f: (-f[0], -f[1]))
    return [
        {
            "id": f"ph-{slug}",
            "name": _text(asset.get("name")) or slug,
            "author": ", ".join(asset.get("authors") or {})[:120],
            "license": "CC0",
            "source": "Poly Haven",
            "url": f"https://polyhaven.com/a/{slug}",
            "thumb": secure(asset.get("thumbnail_url"))
            or f"https://cdn.polyhaven.com/asset_img/thumbs/{slug}.png?width=256&height=256",
        }
        for _, _, slug, asset in found[:limit]
    ]


def sketchfab_hits(data: Any) -> list[dict[str, Any]]:
    out = []
    for hit in data.get("results") or [] if isinstance(data, dict) else []:
        if not isinstance(hit, dict) or hit.get("isAgeRestricted"):
            continue
        model_id = f"sf-{hit.get('uid')}"
        if not MODEL_ID.match(model_id) or (hit.get("faceCount") or 0) > MAX_FACES:
            continue
        size = ((hit.get("archives") or {}).get("glb") or {}).get("size") or 0
        if size > MAX_BYTES:
            continue
        images = (hit.get("thumbnails") or {}).get("images") or []
        images = [i for i in images if secure(i.get("url"))]
        images.sort(key=lambda i: abs((i.get("width") or 0) - 256))
        label = _text((hit.get("license") or {}).get("label"))
        user = hit.get("user") or {}
        out.append(
            {
                "id": model_id,
                "name": _text(hit.get("name")) or "Model",
                "author": _text(user.get("displayName")) or _text(user.get("username")),
                "license": LICENSES.get(label, label) or "?",
                "source": "Sketchfab",
                "url": f"https://sketchfab.com/3d-models/{hit['uid']}",
                "thumb": images[0]["url"] if images else "",
                "size": size,
            }
        )
    return out


def polypizza_hits(data: Any) -> list[dict[str, Any]]:
    out = []
    for hit in data.get("results") or [] if isinstance(data, dict) else []:
        if not isinstance(hit, dict) or not MODEL_ID.match(f"pp-{hit.get('ID')}"):
            continue
        out.append(
            {
                "id": f"pp-{hit['ID']}",
                "name": _text(hit.get("Title")) or "Model",
                "author": _text((hit.get("Creator") or {}).get("Username")),
                "license": _text(hit.get("Licence"), 40) or "?",
                "source": "Poly Pizza",
                "url": f"https://poly.pizza/m/{hit['ID']}",
                "thumb": secure(hit.get("Thumbnail")),
            }
        )
    return out


def polyhaven_files(data: Any) -> tuple[str, dict[str, str]]:
    """Adresserne på den mindste glTF-udgave og de filer, den bruger."""
    try:
        sizes = data["gltf"]
        smallest = min(sizes, key=lambda k: int(k.rstrip("k")))
        main = sizes[smallest]["gltf"]
        include = main.get("include") or {}
        parts = {name: part["url"] for name, part in include.items()}
        total = main.get("size", 0) + sum(p.get("size", 0) for p in include.values())
        urls = [main["url"], *parts.values()]
    except (KeyError, TypeError, ValueError, AttributeError) as err:
        raise ModelError("no glTF file") from err
    if total > MAX_BYTES or len(parts) > 60:
        raise ModelError("too large")
    if not all(secure(u) and on_host(u, "polyhaven.org") for u in urls):
        raise ModelError("unexpected address")
    return main["url"], parts


def pack(gltf: bytes, files: dict[str, bytes]) -> bytes:
    """Saml en glTF og dens filer til én GLB."""
    try:
        doc = json.loads(gltf)
        views = doc.setdefault("bufferViews", [])
        blob = bytearray()
        starts = []

        def add(data: bytes) -> int:
            blob.extend(b"\0" * (-len(blob) % 4))
            start = len(blob)
            blob.extend(data)
            return start

        for buffer in doc.get("buffers", []):
            starts.append(add(files[unquote(buffer["uri"])]))
        for view in views:
            view["byteOffset"] = starts[view["buffer"]] + view.get("byteOffset", 0)
            view["buffer"] = 0
        for image in doc.get("images", []):
            if "uri" not in image:
                continue
            name = unquote(image.pop("uri"))
            data = files[name]
            kind = "image/png" if data[:4] == b"\x89PNG" else "image/jpeg"
            views.append({"buffer": 0, "byteOffset": add(data), "byteLength": len(data)})
            image.update({"bufferView": len(views) - 1, "mimeType": image.get("mimeType") or kind})
        doc["buffers"] = [{"byteLength": len(blob)}]
    except (KeyError, IndexError, TypeError, ValueError, AttributeError) as err:
        raise ModelError("broken glTF") from err
    blob.extend(b"\0" * (-len(blob) % 4))
    text = json.dumps(doc, separators=(",", ":")).encode()
    text += b" " * (-len(text) % 4)
    total = 12 + 8 + len(text) + 8 + len(blob)
    return b"".join(
        (
            struct.pack("<4sII", b"glTF", 2, total),
            struct.pack("<I4s", len(text), b"JSON"),
            text,
            struct.pack("<I4s", len(blob), b"BIN\0"),
            bytes(blob),
        )
    )


def check_glb(data: bytes) -> bytes:
    """Er det en hel GLB, som ikke henter noget udefra?"""
    if len(data) < 20 or data[:4] != b"glTF":
        raise ModelError("not a GLB file")
    version, total = struct.unpack_from("<II", data, 4)
    length, kind = struct.unpack_from("<I4s", data, 12)
    if version != 2 or total > len(data) or kind != b"JSON" or 20 + length > len(data):
        raise ModelError("not a GLB file")
    try:
        doc = json.loads(data[20 : 20 + length])
        parts = [*doc.get("buffers", []), *doc.get("images", [])]
        outside = [p for p in parts if not str(p.get("uri") or "data:").startswith("data:")]
        needed = doc.get("extensionsRequired") or []
    except (ValueError, AttributeError, TypeError) as err:
        raise ModelError("not a GLB file") from err
    if outside:
        raise ModelError("file refers to other files")
    if {"KHR_draco_mesh_compression", "KHR_texture_basisu"} & set(needed):
        raise ModelError("compressed")
    return data
