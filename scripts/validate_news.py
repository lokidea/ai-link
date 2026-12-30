#!/usr/bin/env python3
"""Validate news.json, enforce the rolling 30-day window (Asia/Taipei), and sync README.md."""

from __future__ import annotations

import argparse
import json
import sys
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

TZ = ZoneInfo("Asia/Taipei")
ROOT = Path(__file__).resolve().parent.parent
NEWS_PATH = ROOT / "news.json"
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
    parser = argparse.ArgumentParser(description="Validate and sync ai-link news.json")
    parser.add_argument(
        "--prune",
        action="store_true",
        help="Prune items older than window_days from today (Asia/Taipei), sort newest first, and refresh timestamps",
    )
    parser.add_argument(
        "--sync-readme",
        action="store_true",
        help="Regenerate the news block in README.md from news.json",
    )
    return parser.parse_args()


def load_news() -> dict:
    with NEWS_PATH.open("r", encoding="utf-8") as f:
        return json.load(f)


def save_news(data: dict) -> None:
    with NEWS_PATH.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def validate_and_process(data: dict, prune: bool) -> list[str]:
    errors: list[str] = []
    now_tpe = datetime.now(TZ)
    today = now_tpe.date()

    window_days = int(data.get("window_days", 30))
    if window_days <= 0:
        errors.append("window_days must be positive")
        window_days = 30

    cutoff_date = today - timedelta(days=window_days)

    items = data.get("items")
    if not isinstance(items, list) or len(items) == 0:
        errors.append("items must be a non-empty list")
        return errors

    seen_ids: set[str] = set()
    seen_urls: set[str] = set()
    kept_items: list[dict] = []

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
                continue
            errors.append(
                f"{prefix} date '{item_date_raw}' is older than {window_days}-day window (cutoff {cutoff_date.isoformat()})"
            )

        kept_items.append(item)

    if prune:
        kept_items.sort(key=lambda x: (x["date"], x["id"]), reverse=True)
        data["items"] = kept_items
        data["window_start"] = cutoff_date.isoformat()
        data["window_end"] = today.isoformat()
        data["updated_at"] = now_tpe.replace(second=0, microsecond=0).isoformat()
        save_news(data)
    else:
        dates = [item["date"] for item in kept_items]
        if dates != sorted(dates, reverse=True):
            errors.append("items must be sorted newest-first by date")

    return errors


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
    data = load_news()
    errors = validate_and_process(data, prune=args.prune)

    if errors:
        print("Validation failed:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    if args.sync_readme:
        sync_readme(data)
        print(f"Synced README.md with {len(data['items'])} news items.")

    print(
        f"OK: {len(data['items'])} valid news items "
        f"({data['window_start']} to {data['window_end']}, updated {data['updated_at']})."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
