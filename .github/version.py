#!/usr/bin/env python3
"""Chooses the next version of the pack and writes its change note.

    version.py [--bump auto|patch|minor|major] [--note TEXT]

Only commits that change Mod/ count. "feat: ..." raises the middle number, "feat!: ..." the first one and any other title
the last one. Without such commits there is no new version, unless --bump names a number. The first version is 1.0.0,
and only a run with --bump makes it.
"""
import argparse
import os
import re
import subprocess

TITLE = re.compile(r"^(?P<type>[a-z]+)(?:\([^)]*\))?(?P<breaking>!)?: (?P<text>.+)$")
LEVELS = ["patch", "minor", "major"]


def git(*args):
    return subprocess.run(["git", *args], check=True, capture_output=True, text=True, encoding="utf-8").stdout


def last_version():
    tags = [re.fullmatch(r"v(\d+)\.(\d+)\.(\d+)", tag) for tag in git("tag").split()]
    return max((tuple(map(int, tag.groups())) for tag in tags if tag), default=None)


def plan(last, titles, bump="auto", note=""):
    """Returns (next version or None, change note)."""
    level, lines = 0, []
    for title in titles:
        match = TITLE.match(title)
        text = match["text"] if match else title
        lines.append(f"- {text[0].upper()}{text[1:]}")
        if match:
            level = max(level, 2 if match["breaking"] else 1 if match["type"] == "feat" else 0)
    if bump != "auto":
        level = LEVELS.index(bump)
    elif not titles or last is None:
        return None, ""
    if last is None:
        version = (1, 0, 0)
    else:
        version = (*last[:2 - level], last[2 - level] + 1, *[0] * level)
    return ".".join(map(str, version)), note.strip() or "\n".join(lines) or "Maintenance update."


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--bump", default="auto", choices=["auto", *LEVELS])
    parser.add_argument("--note", default="")
    args = parser.parse_args()
    last = last_version()
    since = [f"v{'.'.join(map(str, last))}..HEAD"] if last else ["HEAD"]
    titles = git("log", "--reverse", "--no-merges", "--format=%s", *since, "--", "Mod").splitlines()
    version, note = plan(last, titles, args.bump, args.note)
    print(f"Next version: {version or 'none'}\n\n{note}")
    if version and "GITHUB_OUTPUT" in os.environ:
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
            out.write(f"version={version}\nnote<<END_OF_THE_NOTE\n{note}\nEND_OF_THE_NOTE\n")


if __name__ == "__main__":
    main()
