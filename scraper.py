#!/usr/bin/env python3
"""
SIH 2026 Problem Statements Scraper
Scrapes all problem statements from sih.gov.in/sih2026PS and saves them as structured data.
"""

import requests
from bs4 import BeautifulSoup
import json
import csv
import time
import re
from datetime import datetime
from pathlib import Path

BASE_URL = "https://sih.gov.in/sih2026PS"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.5",
    "Accept-Encoding": "gzip, deflate, br",
    "Connection": "keep-alive",
    "Upgrade-Insecure-Requests": "1",
}

OUTPUT_DIR = Path("data")

def fetch_page(url):
    """Fetch a page with retry logic."""
    for attempt in range(3):
        try:
            resp = requests.get(url, headers=HEADERS, timeout=30)
            resp.raise_for_status()
            return resp.text
        except Exception as e:
            print(f"Attempt {attempt + 1} failed: {e}")
            time.sleep(2 ** attempt)
    raise Exception(f"Failed to fetch {url} after 3 attempts")

def parse_problem_statements(html):
    """Parse problem statements from the SIH page HTML."""
    soup = BeautifulSoup(html, "html.parser")
    
    tables = soup.find_all("table")
    problem_statements = []
    
    for table in tables:
        rows = table.find_all("tr")
        if len(rows) < 2:
            continue
            
        headers = []
        header_row = rows[0]
        for th in header_row.find_all(["th", "td"]):
            headers.append(th.get_text(strip=True).lower())
        
        header_text = " ".join(headers)
        if any(k in header_text for k in ["problem", "statement", "organization", "theme", "category"]):
            print(f"Found table with headers: {headers}")
            
            for row in rows[1:]:
                ps_data = {}
                
                # The detailed info is hidden inside a modal within the row.
                # Extracting it removes it from the main row so it doesn't pollute the cell text.
                modal = row.find("div", class_="modal")
                if modal:
                    modal = modal.extract()
                    inner_table = modal.find("table")
                    if inner_table:
                        for inner_row in inner_table.find_all("tr"):
                            th = inner_row.find("th")
                            td = inner_row.find("td")
                            if th and td:
                                key = th.get_text(strip=True).lower()
                                val = td.get_text(separator='\n', strip=True)
                                ps_data[key] = val
                
                cells = row.find_all(["td", "th"])
                if len(cells) < 3:
                    continue
                    
                for i, cell in enumerate(cells):
                    if i < len(headers):
                        key = headers[i]
                        text = " ".join(cell.get_text(strip=True).split())
                        # Only use main table data if it's missing from the modal details
                        if key not in ps_data or not ps_data[key]:
                            ps_data[key] = text
                    
                    links = cell.find_all("a", href=True)
                    for link in links:
                        # Skip modal toggle links which just have data-target anchors
                        href = link.get("href", "")
                        if not href or href == "#":
                            continue
                        if href.startswith("/"):
                            href = f"https://sih.gov.in{href}"
                        elif not href.startswith("http"):
                            href = f"https://sih.gov.in/{href}"
                        if "links" not in ps_data:
                            ps_data["links"] = []
                        ps_data["links"].append({
                            "text": link.get_text(strip=True),
                            "url": href
                        })
                
                if ps_data:
                    problem_statements.append(ps_data)
    
    if not problem_statements:
        print("No tables found. Trying alternative selectors...")
        cards = soup.find_all("div", class_=re.compile(r"problem|statement|card|row", re.I))
        for card in cards:
            title = card.find(["h3", "h4", "h5", "strong", "b"])
            if title:
                ps = {"title": title.get_text(strip=True)}
                spans = card.find_all("span")
                for span in spans:
                    text = span.get_text(strip=True)
                    if ":" in text:
                        key, val = text.split(":", 1)
                        ps[key.strip().lower()] = val.strip()
                problem_statements.append(ps)
    
    return problem_statements

def save_data(problem_statements):
    """Save problem statements in multiple formats."""
    OUTPUT_DIR.mkdir(exist_ok=True)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    
    json_path = OUTPUT_DIR / f"sih2026_ps_{timestamp}.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump({
            "source": BASE_URL,
            "scraped_at": datetime.now().isoformat(),
            "count": len(problem_statements),
            "problem_statements": problem_statements
        }, f, indent=2, ensure_ascii=False)
    print(f"Saved JSON: {json_path}")
    
    if problem_statements:
        csv_path = OUTPUT_DIR / f"sih2026_ps_{timestamp}.csv"
        all_keys = set()
        for ps in problem_statements:
            all_keys.update(ps.keys())
        all_keys = sorted(all_keys)
        
        with open(csv_path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=all_keys)
            writer.writeheader()
            for ps in problem_statements:
                row = dict(ps)
                if "links" in row:
                    row["links"] = json.dumps(row["links"])
                writer.writerow(row)
        print(f"Saved CSV: {csv_path}")
        
        md_path = OUTPUT_DIR / f"sih2026_ps_{timestamp}.md"
        with open(md_path, "w", encoding="utf-8") as f:
            f.write("# SIH 2026 Problem Statements\n\n")
            f.write(f"**Source:** {BASE_URL}\n")
            f.write(f"**Scraped:** {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
            f.write(f"**Total:** {len(problem_statements)} problem statements\n\n")
            
            for i, ps in enumerate(problem_statements, 1):
                f.write(f"## {i}. ")
                title = ps.get("problem statement title", ps.get("title", "Untitled"))
                f.write(f"{title}\n\n")
                for key, val in ps.items():
                    if key in ("links", "title"):
                        continue
                    if val:
                        f.write(f"- **{key.title()}:** {val}\n")
                if "links" in ps and ps["links"]:
                    f.write("- **Links:**\n")
                    for link in ps["links"]:
                        f.write(f"  - [{link['text']}]({link['url']})\n")
                f.write("\n---\n\n")
        print(f"Saved Markdown: {md_path}")
    
    return json_path

def main():
    print("=" * 60)
    print("SIH 2026 Problem Statements Scraper")
    print("=" * 60)
    print(f"Fetching: {BASE_URL}")
    
    html = fetch_page(BASE_URL)
    print(f"Page fetched ({len(html)} bytes)")
    
    problem_statements = parse_problem_statements(html)
    print(f"Found {len(problem_statements)} problem statements")
    
    if problem_statements:
        save_data(problem_statements)
        print("\nDone! Check the 'data/' directory.")
    else:
        print("\nNo problem statements found. The page structure may have changed.")
        print("Try running with Playwright (see scraper_playwright.py) for JS-rendered pages.")
        debug_path = OUTPUT_DIR / "debug_page.html"
        OUTPUT_DIR.mkdir(exist_ok=True)
        with open(debug_path, "w", encoding="utf-8") as f:
            f.write(html)
        print(f"Saved raw HTML to {debug_path} for debugging.")

if __name__ == "__main__":
    main()
