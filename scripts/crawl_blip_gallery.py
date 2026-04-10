#!/usr/bin/env python3
import json
import re
import sys
from datetime import datetime, timezone
from html import unescape
from pathlib import Path
from typing import Dict, List, Set
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
CRAWL_DIR = ROOT / "src" / "assets" / "crawl"
LOG_PATH = CRAWL_DIR / "crawl_log.json"
MANIFEST_PATH = CRAWL_DIR / "manifest.json"
SOURCE_URL = "https://blip.kr/artists/NMIXX/gallery"

REQUEST_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0.0.0 Safari/537.36"
    )
}

MEMBER_KEYWORDS = {
    "LILY": ["lily", "릴리", "박진", "진박"],
    "HAEWON": ["haewon", "해원", "오해원"],
    "SULLYOON": ["sullyoon", "설윤", "윤아"],
    "BAE": ["bae", "배이", "배진솔", "진솔"],
    "JIWOO": ["jiwoo", "지우", "김지우", "쮸"],
    "KYUJIN": ["kyujin", "규진", "장규진", "뀨"],
}
MEMBER_KEYS = ["LILY", "HAEWON", "SULLYOON", "BAE", "JIWOO", "KYUJIN", "UNKNOWN"]

GALLERY_LINK_PATTERN = re.compile(r"https://s\.blip\.kr/c/[a-zA-Z0-9]+")
GALLERY_ID_HASH_PATTERN = re.compile(r'idHash\\":\\"([a-fA-F0-9]{8})')
ARTICLE_PATTERN = re.compile(r"<article\b.*?</article>", re.IGNORECASE | re.DOTALL)
IMAGE_DIV_PATTERN = re.compile(
    r'<div[^>]*class="[^"]*collection-image-1[^"]*appInfoPopup[^"]*"[^>]*>',
    re.IGNORECASE | re.DOTALL,
)
BACKGROUND_IMAGE_PATTERN = re.compile(
    r"background-image\s*:\s*url\((https://image\.blip\.kr/v1/file/[a-fA-F0-9]{32})\)",
    re.IGNORECASE,
)
TAG_PATTERN = re.compile(r"<[^>]+>")


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def load_json(path: Path, default):
    if not path.exists():
        return default
    try:
        with path.open("r", encoding="utf-8") as fp:
            return json.load(fp)
    except Exception:
        return default


def save_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as fp:
        json.dump(data, fp, ensure_ascii=False, indent=2)


def fetch_html(url: str) -> str:
    req = Request(url, headers=REQUEST_HEADERS)
    with urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def infer_member(text: str) -> str:
    lowered = (text or "").lower()
    for member, keywords in MEMBER_KEYWORDS.items():
        for keyword in keywords:
            if keyword.lower() in lowered:
                return member
    return "UNKNOWN"


def extract_attribute(tag: str, attr: str) -> str:
    pattern = re.compile(rf'{attr}="([^"]*)"', re.IGNORECASE)
    match = pattern.search(tag)
    if not match:
        return ""
    return unescape(match.group(1))


def normalize_post_url(url: str) -> str:
    return url.split("?", 1)[0]


def unique_keep_order(items: List[str]) -> List[str]:
    seen: Set[str] = set()
    rows: List[str] = []
    for item in items:
        if item in seen:
            continue
        seen.add(item)
        rows.append(item)
    return rows


def extract_post_urls_from_gallery(gallery_html: str) -> List[str]:
    urls: List[str] = []
    urls.extend(GALLERY_LINK_PATTERN.findall(gallery_html))

    for id_hash in GALLERY_ID_HASH_PATTERN.findall(gallery_html):
        urls.append(f"https://s.blip.kr/c/{id_hash.lower()}")

    return unique_keep_order(normalize_post_url(url) for url in urls)


def extract_entries_from_post_html(post_url: str, post_html: str) -> List[Dict[str, str]]:
    articles = ARTICLE_PATTERN.findall(post_html)
    if len(articles) <= 1:
        return []

    rows: List[Dict[str, str]] = []
    seen_file_ids: Set[str] = set()

    # Skip first article by user requirement.
    for article in articles[1:]:
        div_match = IMAGE_DIV_PATTERN.search(article)
        if not div_match:
            continue

        div_tag = div_match.group(0)
        style = extract_attribute(div_tag, "style")
        caption = extract_attribute(div_tag, "aria-label")
        style = unescape(style)
        image_match = BACKGROUND_IMAGE_PATTERN.search(style)
        if not image_match:
            continue

        image_url = image_match.group(1)
        file_id = image_url.rsplit("/", 1)[-1].lower()
        if file_id in seen_file_ids:
            continue
        seen_file_ids.add(file_id)

        article_text = TAG_PATTERN.sub(" ", article)
        member = infer_member(f"{caption} {article_text}")
        rows.append(
            {
                "member": member,
                "postUrl": post_url,
                "imageUrl": image_url,
                "fileId": file_id,
                "caption": caption or "이미지설명",
            }
        )

    return rows


def build_manifest_from_records(records: Dict[str, Dict[str, str]]) -> Dict[str, List[Dict[str, str]]]:
    members: Dict[str, List[Dict[str, str]]] = {key: [] for key in MEMBER_KEYS}
    for row in records.values():
        member = row.get("member", "UNKNOWN")
        if member not in members:
            member = "UNKNOWN"
        members[member].append(
            {
                "fileId": row["fileId"],
                "caption": row.get("caption", "이미지설명"),
                "imageUrl": row["imageUrl"],
                "postUrl": row["postUrl"],
            }
        )

    for member_key, items in members.items():
        items.sort(key=lambda row: (row.get("postUrl", ""), row.get("fileId", "")), reverse=True)
        members[member_key] = items

    return members


def migrate_legacy_seen_to_records(log_data: Dict) -> Dict[str, Dict[str, str]]:
    records: Dict[str, Dict[str, str]] = {}

    raw_records = log_data.get("records")
    if isinstance(raw_records, dict):
        for key, value in raw_records.items():
            if isinstance(value, dict) and value.get("postUrl") and value.get("fileId") and value.get("imageUrl"):
                records[key] = value

    legacy_seen = log_data.get("seen")
    if isinstance(legacy_seen, dict):
        for value in legacy_seen.values():
            if not isinstance(value, dict):
                continue
            post_url = value.get("postUrl")
            file_id = value.get("fileId")
            image_url = value.get("imageUrl")
            if not post_url or not file_id or not image_url:
                continue
            record_key = f"{normalize_post_url(post_url)}|{file_id.lower()}"
            if record_key in records:
                continue
            records[record_key] = {
                "member": value.get("member", "UNKNOWN"),
                "postUrl": normalize_post_url(post_url),
                "imageUrl": image_url,
                "fileId": file_id.lower(),
                "caption": value.get("caption", "이미지설명"),
                "savedAt": value.get("savedAt", utc_now_iso()),
            }
    return records


def main() -> int:
    CRAWL_DIR.mkdir(parents=True, exist_ok=True)

    log_data = load_json(
        LOG_PATH,
        {
            "source": SOURCE_URL,
            "createdAt": utc_now_iso(),
            "updatedAt": utc_now_iso(),
            "seenPosts": {},
            "records": {},
        },
    )

    seen_posts = log_data.get("seenPosts")
    if not isinstance(seen_posts, dict):
        seen_posts = {}

    records = migrate_legacy_seen_to_records(log_data)

    try:
        gallery_html = fetch_html(SOURCE_URL)
    except (URLError, HTTPError, TimeoutError) as exc:
        print(f"[crawl] skipped: fetch failed ({exc})")
        return 0
    except Exception as exc:
        print(f"[crawl] skipped: unexpected fetch error ({exc})")
        return 0

    all_post_urls = extract_post_urls_from_gallery(gallery_html)
    if not all_post_urls:
        print("[crawl] no post links found from gallery page")
        return 0

    to_crawl = [url for url in all_post_urls if normalize_post_url(url) not in seen_posts]
    added_posts = 0
    added_images = 0

    for post_url in to_crawl:
        try:
            post_html = fetch_html(post_url)
        except (URLError, HTTPError, TimeoutError):
            continue
        except Exception:
            continue

        rows = extract_entries_from_post_html(post_url, post_html)
        for row in rows:
            record_key = f"{row['postUrl']}|{row['fileId']}"
            if record_key in records:
                continue
            records[record_key] = {
                "member": row["member"],
                "postUrl": row["postUrl"],
                "imageUrl": row["imageUrl"],
                "fileId": row["fileId"],
                "caption": row["caption"],
                "savedAt": utc_now_iso(),
            }
            added_images += 1

        seen_posts[post_url] = {"crawledAt": utc_now_iso()}
        added_posts += 1

    manifest_data = {
        "generatedAt": utc_now_iso(),
        "source": SOURCE_URL,
        "members": build_manifest_from_records(records),
    }

    log_data["source"] = SOURCE_URL
    log_data["updatedAt"] = utc_now_iso()
    log_data["seenPosts"] = seen_posts
    log_data["records"] = records
    # keep legacy key for backward compatibility, but it is no longer used.
    if "seen" in log_data:
        log_data.pop("seen", None)

    save_json(MANIFEST_PATH, manifest_data)
    save_json(LOG_PATH, log_data)

    total_images = sum(len(v) for v in manifest_data["members"].values())
    print(
        f"[crawl] done: links={len(all_post_urls)} crawled_now={added_posts} "
        f"total_images={total_images} added_images={added_images}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
