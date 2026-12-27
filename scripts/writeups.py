"""Load and validate pattern write-ups."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WRITEUP_DIR = ROOT / "data" / "writeups"

REQUIRED = ("definition", "problem", "symptoms", "warnings", "source", "diagram")


def load_writeups() -> dict[str, dict]:
    writeups: dict[str, dict] = {}
    if not WRITEUP_DIR.exists():
        raise SystemExit(f"Missing write-up directory: {WRITEUP_DIR}")
    for path in sorted(WRITEUP_DIR.glob("*.json")):
        payload = json.loads(path.read_text())
        items = payload if isinstance(payload, list) else payload.get("patterns")
        if not isinstance(items, list):
            raise SystemExit(f"{path} must be a list of write-ups")
        for item in items:
            slug = item.get("slug")
            if not slug:
                raise SystemExit(f"{path} has a write-up without a slug")
            if slug in writeups:
                raise SystemExit(f"Duplicate write-up for {slug}")
            writeups[slug] = item
    return writeups


def assert_writeups(patterns: list[dict], writeups: dict[str, dict]) -> None:
    slugs = {pattern["slug"] for pattern in patterns}
    missing = sorted(slugs - set(writeups))
    extra = sorted(set(writeups) - slugs)
    problems = []
    if missing:
        problems.append("Missing write-ups:\n  " + "\n  ".join(missing))
    if extra:
        problems.append("Unknown write-up slugs:\n  " + "\n  ".join(extra))
    for slug, item in writeups.items():
        for field in REQUIRED:
            if not item.get(field):
                problems.append(f"{slug} is missing {field}")
        if not isinstance(item.get("symptoms"), list) or len(item.get("symptoms") or []) < 2:
            problems.append(f"{slug} needs at least two symptoms")
        if not isinstance(item.get("warnings"), list) or len(item.get("warnings") or []) < 2:
            problems.append(f"{slug} needs at least two warnings")
        source = item.get("source") or {}
        for field in ("title", "authors", "year"):
            if not source.get(field):
                problems.append(f"{slug} source is missing {field}")
        diagram = item.get("diagram") or {}
        if not diagram.get("nodes") or not diagram.get("caption"):
            problems.append(f"{slug} diagram needs a caption and nodes")
        node_ids = {node.get("id") for node in diagram.get("nodes") or []}
        for edge in diagram.get("edges") or []:
            if edge.get("from") not in node_ids or edge.get("to") not in node_ids:
                problems.append(f"{slug} diagram edge refers to a missing node")
    if problems:
        raise SystemExit("Write-up validation failed:\n" + "\n".join(problems))
