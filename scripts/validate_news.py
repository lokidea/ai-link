#!/usr/bin/env python3
"""Validate news.json, enforce the rolling 30-day window (Asia/Taipei),
automatically archive expired or removed items to archives/news/data.json,
and sync README.md."""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Asia/Taipei")
ROOT = Path(__file__).resolve().parent.parent
NEWS_PATH = ROOT / "news.json"
NEWS_ARCHIVE_PATH = ROOT / "archives" / "news" / "data.json"
README_PATH = ROOT / "README.md"

VALID_CATEGORIES = {
    "cloud-agent": "雲端個人代理",
    "open-cli": "開源代理與 CLI",
    "protocol": "協定與標準",
    "enterprise": "企業與安全治理",
}

NEWS_START_MARKER = "<!-- NEWS:START -->"
NEWS_END_MARKER = "<!-- NEWS:END -->"


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Validate, archive expired/removed items, and sync ai-link news.json")
    parser.add_argument(
        "--prune",
        action="store_true",
        help="Archive items older than window_days (or removed from HEAD:news.json) into archives/news/data.json, sort newest first, and refresh timestamps",
    )
    parser.add_argument(
        "--no-git-diff",
        action="store_true",
        help="When pruning, skip comparing against git HEAD:news.json for manually removed items",
    )
    parser.add_argument(
        "--sync-readme",
        action="store_true",
        help="Regenerate the news block in README.md from news.json",
    )
    return parser.parse_args()


def load_json(path: Path) -> dict:
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def save_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def load_head_news_items() -> list[dict]:
    """Read previously committed news.json items from git HEAD so manually removed items are also archived."""
    try:
        res = subprocess.run(
            ["git", "show", "HEAD:news.json"],
            cwd=ROOT,
            capture_output=True,
            text=True,
            check=False,
        )
        if res.returncode != 0 or not res.stdout.strip():
            return []
        head_data = json.loads(res.stdout)
        items = head_data.get("items")
        return items if isinstance(items, list) else []
    except Exception:
        return []


def merge_into_news_archive(newly_archived: list[dict], now_iso: str) -> tuple[int, int]:
    """Merge expired/removed items into archives/news/data.json without duplicates."""
    archive_data = {"updated_at": now_iso, "items": []}
    if NEWS_ARCHIVE_PATH.is_file():
        archive_data = load_json(NEWS_ARCHIVE_PATH)
        if not isinstance(archive_data.get("items"), list):
            archive_data["items"] = []

    existing = archive_data["items"]
    seen_ids = {str(x.get("id", "")).strip() for x in existing}
    seen_urls = {str(x.get("url", "")).strip() for x in existing}

    added = 0
    for item in newly_archived:
        item_id = str(item.get("id", "")).strip()
        item_url = str(item.get("url", "")).strip()
        if not item_id or not item_url:
            continue
        if item_id in seen_ids or item_url in seen_urls:
            continue
        record = dict(item)
        record.setdefault("archived_at", now_iso)
        record.setdefault("archive_reason", "expired_30d")
        existing.append(record)
        seen_ids.add(item_id)
        seen_urls.add(item_url)
        added += 1

    if added > 0:
        existing.sort(key=lambda x: (str(x.get("date", "")), str(x.get("id", ""))), reverse=True)
        archive_data["items"] = existing
        archive_data["updated_at"] = now_iso
        save_json(NEWS_ARCHIVE_PATH, archive_data)

    return added, len(existing)


def validate_archive_file() -> list[str]:
    if not NEWS_ARCHIVE_PATH.is_file():
        return []
    errors: list[str] = []
    try:
        archive_data = load_json(NEWS_ARCHIVE_PATH)
    except Exception as exc:
        return [f"archives/news/data.json invalid JSON: {exc}"]
    items = archive_data.get("items")
    if not isinstance(items, list):
        return ["archives/news/data.json 'items' must be a list"]
    seen_ids: set[str] = set()
    for idx, item in enumerate(items):
        if not isinstance(item, dict):
            errors.append(f"archive items[{idx}] must be an object")
            continue
        item_id = str(item.get("id", "")).strip()
        if not item_id:
            errors.append(f"archive items[{idx}] missing id")
        elif item_id in seen_ids:
            errors.append(f"archive items[{idx}] duplicate id '{item_id}'")
        seen_ids.add(item_id)
    return errors


def validate_and_process(data: dict, prune: bool, use_git_diff: bool) -> tuple[list[str], int, int]:
    errors: list[str] = []
    now_tpe = datetime.now(TZ)
    now_iso = now_tpe.replace(second=0, microsecond=0).isoformat()
    today = now_tpe.date()

    window_days = int(data.get("window_days", 30))
    if window_days <= 0:
        errors.append("window_days must be positive")
        window_days = 30

    cutoff_date = today - timedelta(days=window_days)

    items = data.get("items")
    if not isinstance(items, list) or len(items) == 0:
        errors.append("items must be a non-empty list")
        return errors, 0, 0

    seen_ids: set[str] = set()
    seen_urls: set[str] = set()
    kept_items: list[dict] = []
    to_archive: list[dict] = []

    for idx, item in enumerate(items):
        prefix = f"items[{idx}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue

        for field in ("id", "date", "category", "title", "summary", "source", "url", "tags"):
            if field not in item or not item[field]:
                errors.append(f"{prefix} missing required field '{field}'")

        item_id = str(item.get("id", "")).strip()
        item_url = str(item.get("url", "")).strip()
        item_cat = str(item.get("category", "")).strip()
        item_date_raw = str(item.get("date", "")).strip()

        if item_id in seen_ids:
            errors.append(f"{prefix} duplicate id '{item_id}'")
        seen_ids.add(item_id)

        if item_url in seen_urls:
            errors.append(f"{prefix} duplicate url '{item_url}'")
        seen_urls.add(item_url)

        if not item_url.startswith("https://"):
            errors.append(f"{prefix} url must start with https:// (got '{item_url}')")

        if item_cat not in VALID_CATEGORIES:
            errors.append(f"{prefix} invalid category '{item_cat}'")

        if not isinstance(item.get("tags"), list) or not all(isinstance(t, str) and t.strip() for t in item["tags"]):
            errors.append(f"{prefix} tags must be a non-empty list of strings")

        try:
            parsed_date = date.fromisoformat(item_date_raw)
        except ValueError:
            errors.append(f"{prefix} invalid ISO date '{item_date_raw}'")
            continue

        if parsed_date > today + timedelta(days=1):
            errors.append(f"{prefix} date '{item_date_raw}' is in the future")
            continue

        if parsed_date < cutoff_date:
            if prune:
                archived_copy = dict(item)
                archived_copy["archived_at"] = now_iso
                archived_copy["archive_reason"] = "expired_30d"
                to_archive.append(archived_copy)
                continue
            errors.append(
                f"{prefix} date '{item_date_raw}' is older than {window_days}-day window (cutoff {cutoff_date.isoformat()})"
            )

        kept_items.append(item)

    archived_added = 0
    archive_total = 0

    if prune:
        if use_git_diff:
            active_ids = {str(x.get("id", "")).strip() for x in kept_items}
            active_urls = {str(x.get("url", "")).strip() for x in kept_items}
            expired_ids = {str(x.get("id", "")).strip() for x in to_archive}
            expired_urls = {str(x.get("url", "")).strip() for x in to_archive}

            for old_item in load_head_news_items():
                if not isinstance(old_item, dict):
                    continue
                old_id = str(old_item.get("id", "")).strip()
                old_url = str(old_item.get("url", "")).strip()
                if old_id in active_ids or old_url in active_urls:
                    continue
                if old_id in expired_ids or old_url in expired_urls:
                    continue
                removed_copy = dict(old_item)
                removed_copy["archived_at"] = now_iso
                try:
                    old_date = date.fromisoformat(str(old_item.get("date", "")).strip())
                    removed_copy["archive_reason"] = (
                        "expired_30d" if old_date < cutoff_date else "removed_from_live"
                    )
                except ValueError:
                    removed_copy["archive_reason"] = "removed_from_live"
                to_archive.append(removed_copy)

        if to_archive:
            archived_added, archive_total = merge_into_news_archive(to_archive, now_iso)
        elif NEWS_ARCHIVE_PATH.is_file():
            archive_total = len(load_json(NEWS_ARCHIVE_PATH).get("items", []))

        kept_items.sort(key=lambda x: (x["date"], x["id"]), reverse=True)
        data["items"] = kept_items
        data["window_start"] = cutoff_date.isoformat()
        data["window_end"] = today.isoformat()
        data["updated_at"] = now_iso
        save_json(NEWS_PATH, data)
    else:
        dates = [item["date"] for item in kept_items]
        if dates != sorted(dates, reverse=True):
            errors.append("items must be sorted newest-first by date")
        if NEWS_ARCHIVE_PATH.is_file():
            archive_total = len(load_json(NEWS_ARCHIVE_PATH).get("items", []))

    errors.extend(validate_archive_file())
    return errors, archived_added, archive_total


def sync_readme(data: dict) -> None:
    content = README_PATH.read_text(encoding="utf-8")
    if NEWS_START_MARKER not in content or NEWS_END_MARKER not in content:
        raise RuntimeError(f"README.md is missing {NEWS_START_MARKER} / {NEWS_END_MARKER} markers")

    updated_dt = datetime.fromisoformat(data["updated_at"]).astimezone(TZ)
    updated_str = updated_dt.strftime("%Y-%m-%d %H:%M (UTC+8)")
    window_start = data["window_start"]
    window_end = data["window_end"]

    lines = [
        NEWS_START_MARKER,
        f"> **滾動收錄區間**：{window_start} ～ {window_end}（過去 {data['window_days']} 天）｜**最後更新**：{updated_str}｜每日 08:30 / 20:30（台灣時間）自動更新",
        "",
    ]

    for item in data["items"][:12]:
        cat_label = VALID_CATEGORIES.get(item["category"], item["category"])
        lines.append(
            f"* `{item['date']}` **【{cat_label}】[{item['title']}]({item['url']})**（{item['source']}）— {item['summary']}"
        )

    if len(data["items"]) > 12:
        lines.append("")
        lines.append(
            f"*完整 {len(data['items'])} 則近一個月新聞與互動篩選請見 [AI-Link 線上網頁新聞專區](https://lokidea.github.io/ai-link/#news)。*"
        )

    lines.append(NEWS_END_MARKER)
    replacement = "\n".join(lines)

    start_idx = content.index(NEWS_START_MARKER)
    end_idx = content.index(NEWS_END_MARKER) + len(NEWS_END_MARKER)
    updated_content = content[:start_idx] + replacement + content[end_idx:]
    README_PATH.write_text(updated_content, encoding="utf-8")


def main() -> int:
    args = parse_args()
    data = load_json(NEWS_PATH)
    errors, archived_added, archive_total = validate_and_process(
        data,
        prune=args.prune,
        use_git_diff=not args.no_git_diff,
    )

    if errors:
        print("Validation failed:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    if args.sync_readme:
        sync_readme(data)
        print(f"Synced README.md with {len(data['items'])} news items.")

    if archived_added > 0:
        print(
            f"Archived {archived_added} removed/expired item(s) -> "
            f"archives/news/data.json (total archived: {archive_total})."
        )

    print(
        f"OK: {len(data['items'])} active news items "
        f"({data['window_start']} to {data['window_end']}, updated {data['updated_at']}); "
        f"{archive_total} archived."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
