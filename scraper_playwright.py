#!/usr/bin/env python3
"""
SIH 2026 Problem Statements Scraper (Playwright version)
For pages that require JavaScript rendering.
"""

from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
import json
import csv
from datetime import datetime
from pathlib import Path

BASE_URL = "https://sih.gov.in/sih2026PS"
OUTPUT_DIR = Path("data")

def scrape_with_playwright():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        )
        page = context.new_page()
        
        print(f"Navigating to {BASE_URL}...")
        page.goto(BASE_URL, wait_until="networkidle", timeout=60000)
        
        try:
            page.wait_for_selector("table", timeout=15000)
            print("Table found on page")
        except:
            print("No table found within timeout, proceeding with page content")
        
        last_height = page.evaluate("document.body.scrollHeight")
        while True:
            page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            page.wait_for_timeout(2000)
            new_height = page.evaluate("document.body.scrollHeight")
            if new_height == last_height:
                break
            last_height = new_height
        
        html = page.content()
        browser.close()
        return html

def parse_and_save(html):
    soup = BeautifulSoup(html, "html.parser")
    OUTPUT_DIR.mkdir(exist_ok=True)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    
    tables = soup.find_all("table")
    problem_statements = []
    
    for table in tables:
        rows = table.find_all("tr")
        if len(rows) < 2:
            continue
        
        headers = [th.get_text(strip=True).lower() for th in rows[0].find_all(["th", "td"])]
        
        for row in rows[1:]:
            cells = row.find_all(["td", "th"])
            if len(cells) < len(headers):
                continue
            
            row_data = {}
            for i, cell in enumerate(cells):
                if i < len(headers):
                    text = " ".join(cell.get_text(strip=True).split())
                    row_data[headers[i]] = text
                
                links = cell.find_all("a", href=True)
                for link in links:
                    href = link["href"]
                    if href.startswith("/"):
                        href = f"https://sih.gov.in{href}"
                    elif not href.startswith("http"):
                        href = f"https://sih.gov.in/{href}"
                    if "links" not in row_data:
                        row_data["links"] = []
                    row_data["links"].append({"text": link.get_text(strip=True), "url": href})
            
            problem_statements.append(row_data)
    
    json_path = OUTPUT_DIR / f"sih2026_ps_{timestamp}.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump({
            "source": BASE_URL,
            "scraped_at": datetime.now().isoformat(),
            "count": len(problem_statements),
            "problem_statements": problem_statements
        }, f, indent=2, ensure_ascii=False)
    
    if problem_statements:
        csv_path = OUTPUT_DIR / f"sih2026_ps_{timestamp}.csv"
        all_keys = sorted(set().union(*(ps.keys() for ps in problem_statements)))
        with open(csv_path, "w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=all_keys)
            writer.writeheader()
            for ps in problem_statements:
                row = dict(ps)
                if "links" in row:
                    row["links"] = json.dumps(row["links"])
                writer.writerow(row)
    
    print(f"Saved {len(problem_statements)} problem statements")
    return problem_statements

def main():
    print("SIH 2026 Scraper (Playwright)")
    print("Make sure you have Playwright installed: pip install playwright")
    print("And browsers installed: playwright install chromium")
    
    html = scrape_with_playwright()
    parse_and_save(html)
    print("Done! Check the 'data/' directory.")

if __name__ == "__main__":
    main()
