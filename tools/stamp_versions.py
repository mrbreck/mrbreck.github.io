#!/usr/bin/env python3
"""Cache-bust HomeworkHelper's scripts.

GitHub Pages lets browsers reuse a file for 10 minutes, and a normal reload
refreshes the page but keeps the saved scripts, so updates to the quiz
files don't show up right away. This adds ?v=<hash of the file> to each
local <script src> in HomeworkHelper/index.html, so any change to a script
changes its URL and a reload fetches the new one.

Run before committing changes to any HomeworkHelper .js file:
    python3 tools/stamp_versions.py
"""
import hashlib
import pathlib
import re

DIR = pathlib.Path(__file__).resolve().parent.parent / "HomeworkHelper"
PAGE = DIR / "index.html"


def stamp(match: re.Match) -> str:
    name = match.group(2)
    path = DIR / name
    if not path.is_file():
        return match.group(0)
    version = hashlib.sha256(path.read_bytes()).hexdigest()[:8]
    return f'{match.group(1)}{name}?v={version}{match.group(3)}'


def main() -> None:
    html = PAGE.read_text()
    new = re.sub(r'(<script src=")([\w.-]+\.js)(?:\?v=[0-9a-f]+)?(")', stamp, html)
    if new != html:
        PAGE.write_text(new)
    for line in new.splitlines():
        if '<script src="' in line:
            print(line.strip())


if __name__ == "__main__":
    main()
