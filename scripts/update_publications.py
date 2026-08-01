#!/usr/bin/env python3
"""Refresh publications.json from Google Scholar.

Run by .github/workflows/update-scholar.yml on a weekly schedule.
Uses the `scholarly` package (pip install scholarly). If Scholar cannot be
reached (rate limiting), the script exits non-zero and the existing
publications.json is left untouched.
"""

import datetime
import json
import pathlib
import sys

from scholarly import scholarly

SCHOLAR_ID = "_ZuGWFoAAAAJ"
OUT_PATH = pathlib.Path(__file__).resolve().parent.parent / "publications.json"
MAX_PUBS = 10


def format_authors(raw: str) -> str:
    # scholarly returns "First Last and First Last and ..."
    return ", ".join(a.strip() for a in raw.split(" and "))


def main() -> int:
    author = scholarly.search_author_id(SCHOLAR_ID)
    author = scholarly.fill(author, sections=["publications"])

    pubs = []
    for pub in author.get("publications", []):
        pub = scholarly.fill(pub)
        bib = pub.get("bib", {})
        year = bib.get("pub_year")
        pubs.append(
            {
                "title": bib.get("title", "Untitled"),
                "authors": format_authors(bib.get("author", "")),
                "venue": bib.get("citation") or bib.get("journal") or "",
                "year": int(year) if year else None,
                "url": pub.get("pub_url")
                or f"https://scholar.google.com/citations?user={SCHOLAR_ID}&hl=en",
                "citations": pub.get("num_citations", 0),
            }
        )

    if not pubs:
        print("No publications returned — keeping existing publications.json")
        return 1

    # Newest first, citations as tiebreaker
    pubs.sort(key=lambda p: (p["year"] or 0, p["citations"]), reverse=True)

    data = {
        "updated": datetime.date.today().isoformat(),
        "scholar_url": f"https://scholar.google.com/citations?user={SCHOLAR_ID}&hl=en",
        "publications": pubs[:MAX_PUBS],
    }

    OUT_PATH.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(f"Wrote {len(data['publications'])} publications to {OUT_PATH}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
