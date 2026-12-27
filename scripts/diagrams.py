"""Render original SVG diagrams for pattern pages."""

from __future__ import annotations

from html import escape


INK = "#1d1914"
MUTED = "#5e564c"
ACCENT = "#8f3b1b"
CARD = "#fffaf1"
RULE = "#d7cfc0"
PAPER = "#f4efe4"


def _wrap_label(label: str, width: int = 16) -> list[str]:
    words = label.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        if len(trial) <= width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines or [label]


def render_diagram(spec: dict) -> str:
    nodes = spec.get("nodes") or []
    edges = spec.get("edges") or []
    if not nodes:
        raise ValueError("diagram needs nodes")

    cols = max(int(node.get("col", 0)) for node in nodes) + 1
    rows = max(int(node.get("row", 0)) for node in nodes) + 1
    cell_w = 236
    cell_h = 112
    pad_x = 28
    pad_y = 32
    box_w = 132
    box_h = 52
    width = pad_x * 2 + cols * cell_w
    height = pad_y * 2 + rows * cell_h + 8

    placed = {}
    for node in nodes:
        col = int(node.get("col", 0))
        row = int(node.get("row", 0))
        x = pad_x + col * cell_w + (cell_w - box_w) / 2
        y = pad_y + row * cell_h + (cell_h - box_h) / 2
        placed[node["id"]] = {
            "x": x,
            "y": y,
            "cx": x + box_w / 2,
            "cy": y + box_h / 2,
            "label": node["label"],
            "kind": node.get("kind", "box"),
        }

    parts = [
        f'<svg class="diagram" viewBox="0 0 {width} {height}" role="img" '
        f'aria-label="{escape(spec.get("caption") or "Pattern diagram")}" '
        f'xmlns="http://www.w3.org/2000/svg">',
        f'<rect width="{width}" height="{height}" fill="{PAPER}"/>',
        "<defs>",
        f'<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" '
        f'markerWidth="7" markerHeight="7" orient="auto-start-reverse">',
        f'<path d="M 0 0 L 10 5 L 0 10 z" fill="{ACCENT}"/>',
        "</marker>",
        "</defs>",
    ]

    for edge in edges:
        start = placed[edge["from"]]
        end = placed[edge["to"]]
        x1, y1 = start["cx"], start["cy"]
        x2, y2 = end["cx"], end["cy"]
        dx, dy = x2 - x1, y2 - y1
        length = max((dx * dx + dy * dy) ** 0.5, 1)
        ux, uy = dx / length, dy / length
        # Stop at box edges rather than centers.
        x1s = x1 + ux * (box_w / 2 + 2)
        y1s = y1 + uy * (box_h / 2 + 2)
        x2s = x2 - ux * (box_w / 2 + 8)
        y2s = y2 - uy * (box_h / 2 + 8)
        parts.append(
            f'<line x1="{x1s:.1f}" y1="{y1s:.1f}" x2="{x2s:.1f}" y2="{y2s:.1f}" '
            f'stroke="{ACCENT}" stroke-width="1.6" marker-end="url(#arrow)"/>'
        )
        label = edge.get("label")
        if label:
            mx = (x1s + x2s) / 2
            my = (y1s + y2s) / 2 - 12
            if abs(dy) < 8:
                my -= 2
            label_w = max(len(label) * 6.1, 18)
            parts.append(
                f'<rect x="{mx - label_w / 2:.1f}" y="{my - 11:.1f}" width="{label_w:.1f}" '
                f'height="14" fill="{PAPER}"/>'
            )
            parts.append(
                f'<text x="{mx:.1f}" y="{my:.1f}" text-anchor="middle" '
                f'fill="{MUTED}" font-size="11" font-family="Source Sans 3, sans-serif">'
                f"{escape(label)}</text>"
            )

    for node in placed.values():
        fill = CARD
        stroke = INK if node["kind"] != "note" else RULE
        dash = ' stroke-dasharray="4 3"' if node["kind"] == "note" else ""
        parts.append(
            f'<rect x="{node["x"]:.1f}" y="{node["y"]:.1f}" width="{box_w}" height="{box_h}" '
            f'rx="4" fill="{fill}" stroke="{stroke}" stroke-width="1.4"{dash}/>'
        )
        lines = _wrap_label(node["label"])
        start_y = node["cy"] - (len(lines) - 1) * 7
        for index, line in enumerate(lines):
            parts.append(
                f'<text x="{node["cx"]:.1f}" y="{start_y + index * 14:.1f}" '
                f'text-anchor="middle" dominant-baseline="middle" fill="{INK}" '
                f'font-size="13" font-family="Source Sans 3, sans-serif">{escape(line)}</text>'
            )

    parts.append("</svg>")
    return "\n".join(parts)
