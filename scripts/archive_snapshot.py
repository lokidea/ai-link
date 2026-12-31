#!/usr/bin/env python3
"""Archive the current live ai-link site into archives/<YYYY-MM-DD>/ before a weekly rewrite."""

from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Asia/Taipei")
ROOT = Path(__file__).resolve().parent.parent
ARCHIVES_DIR = ROOT / "archives"
MANIFEST_PATH = ARCHIVES_DIR / "manifest.json"
SNAPSHOT_FILES = ("index.html", "styles.css", "app.js", "news.json")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Create a self-contained archive snapshot of the current site.")
    parser.add_argument(
        "--date",
        help="Snapshot date ID (YYYY-MM-DD). Defaults to today in Asia/Taipei.",
    )
    parser.add_argument(
        "--label",
        help="Human-readable title for the archived edition.",
    )
    parser.add_argument(
        "--summary",
        required=True,
        help="Short Traditional Chinese summary describing what this archived edition covered.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Validate inputs and print planned archive actions without writing files.",
    )
    return parser.parse_args()


def inject_archive_banner(html: str, snap_id: str, label: str) -> str:
    # Ensure search engines do not index archived snapshots
    if 'name="robots"' not in html:
        html = html.replace(
            '<meta name="viewport"',
            '<meta name="robots" content="noindex, nofollow">\n  <meta name="viewport"',
            1,
        )

    # Inject discreet top archive banner right after <body>
    banner = (
        f'\n  <div class="archive-banner" role="note">\n'
        f'    <div class="container archive-banner-inner">\n'
        f'      <span>歷史封存快照（{snap_id} · {label}）</span>\n'
        f'      <span class="archive-banner-links">'
        f'<a href="../../">前往最新版</a> · <a href="../">返回封存列表</a>'
        f'</span>\n'
        f'    </div>\n'
        f'  </div>'
    )
    html = re.sub(r"<body([^>]*)>", rf"<body\1>{banner}", html, count=1)

    # Point footer archive links back to ../news/ and ../ inside snapshot
    html = html.replace('href="./archives/news/"', 'href="../news/"')
    html = html.replace('href="./archives/"', 'href="../"')
    return html


def main() -> int:
    args = parse_args()
    now_tpe = datetime.now(TZ)
    base_date = args.date or now_tpe.date().isoformat()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", base_date):
        print(f"Error: --date must be YYYY-MM-DD (got {base_date})", file=sys.stderr)
        return 1

    for fname in SNAPSHOT_FILES:
        if not (ROOT / fname).is_file():
            print(f"Error: missing required source file {fname}", file=sys.stderr)
            return 1

    snap_id = base_date
    target_dir = ARCHIVES_DIR / snap_id
    suffix = 2
    while target_dir.exists():
        snap_id = f"{base_date}-v{suffix}"
        target_dir = ARCHIVES_DIR / snap_id
        suffix += 1

    label = args.label or f"{base_date} 封存版"
    entry = {
        "id": snap_id,
        "date": base_date,
        "archived_at": now_tpe.replace(second=0, microsecond=0).isoformat(),
        "label": label,
        "summary": args.summary.strip(),
        "path": f"./{snap_id}/index.html",
    }

    if args.dry_run:
        print(f"[DRY RUN] Would snapshot {SNAPSHOT_FILES} -> {target_dir}")
        print(f"[DRY RUN] Would prepend to {MANIFEST_PATH}: {json.dumps(entry, ensure_ascii=False)}")
        return 0

    target_dir.mkdir(parents=True, exist_ok=True)
    for fname in SNAPSHOT_FILES:
        src = ROOT / fname
        dst = target_dir / fname
        if fname == "index.html":
            raw_html = src.read_text(encoding="utf-8")
            dst.write_text(inject_archive_banner(raw_html, snap_id, label), encoding="utf-8")
        else:
            shutil.copy2(src, dst)

    manifest = {"snapshots": []}
    if MANIFEST_PATH.is_file():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    snapshots = [s for s in manifest.get("snapshots", []) if s.get("id") != snap_id]
    snapshots.insert(0, entry)
    manifest["snapshots"] = snapshots

    MANIFEST_PATH.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(f"Archived snapshot '{snap_id}' -> {target_dir} ({len(snapshots)} total snapshots).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
