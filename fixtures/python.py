#!/usr/bin/env python3
"""Module docstring."""

from __future__ import annotations

import asyncio
import re
from dataclasses import dataclass, field
from typing import Iterator, Optional

MAX_RETRIES: int = 3
PATTERN = re.compile(r"^(?P<key>\w+)\s*=\s*(?P<value>.+)$", re.MULTILINE)
NUMBERS = [0, 42, 0x1F, 0o17, 0b1010, 1_000_000, 3.14, 1e-3, 2j]
CONSTANTS = (True, False, None, ...)


@dataclass(frozen=True)
class Point:
    """A point in 2D space."""

    x: float = 0.0
    y: float = 0.0
    tags: list[str] = field(default_factory=list)

    def __add__(self, other: Point) -> Point:
        return Point(self.x + other.x, self.y + other.y)

    @property
    def magnitude(self) -> float:
        return (self.x**2 + self.y**2) ** 0.5

    @classmethod
    def origin(cls) -> "Point":
        return cls()


def parse(text: str, *, strict: bool = False, **kwargs) -> dict[str, str]:
    # Line comment
    result = {}
    for match in PATTERN.finditer(text):
        key, value = match.group("key"), match["value"]
        if strict and key in result:
            raise ValueError(f"Duplicate key {key!r} at {match.start():>4}")
        result[key] = value.strip()
    return result


def fibonacci(limit: int) -> Iterator[int]:
    a, b = 0, 1
    while a < limit:
        yield a
        a, b = b, a + b


async def fetch(url: str, timeout: Optional[float] = None) -> bytes:
    await asyncio.sleep(timeout or 0)
    return b"raw bytes\x00"


def main() -> None:
    squares = {n: n * n for n in range(10) if n % 2 == 0}
    names = sorted(["b", "a"], key=lambda s: s.lower())
    message = "multi" "part" + """triple
    quoted"""

    try:
        with open("config.ini", encoding="utf-8") as handle:
            config = parse(handle.read(), strict=True)
    except (FileNotFoundError, ValueError) as error:
        print(f"Error: {error}", file=__import__("sys").stderr)
        config = {}
    else:
        del config["unused"]
    finally:
        pass

    match config:
        case {"mode": "debug", **rest}:
            print("debug", rest)
        case _:
            print(squares, names, message, sep="\t")

    global MAX_RETRIES
    assert isinstance(MAX_RETRIES, int), "retries must be int"


if __name__ == "__main__":
    main()
