"""JSON dataset utilities for the learning engine."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any


def load_json(path: str | Path, default: Any = None) -> Any:
    file = Path(path)

    if not file.exists():
        return [] if default is None else default

    return json.loads(file.read_text(encoding="utf-8"))


def save_json(path: str | Path, data: Any) -> None:
    file = Path(path)
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_text(
        json.dumps(data, indent=2, ensure_ascii=False),
        encoding="utf-8",
    )


if __name__ == "__main__":
    print(load_json("database/knowledge/knowledge.json", []))
