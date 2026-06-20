import json

with open("crawl_results.json", "r", encoding="utf-8") as f:
    site_data = json.load(f)

print(f"Total crawled pages: {len(site_data)}")
print("="*80)

pages = []
assets = []
pdfs = []

for url, data in site_data.items():
    if "status" in data and data["status"] == 200:
        if url.endswith(".php") or url.endswith("/") or "event_detail.php" in url:
            pages.append((url, data))
        elif url.endswith(".pdf"):
            pdfs.append(url)
        else:
            assets.append(url)
    else:
        if "error" in data:
            print(f"Error page: {url} -> {data['error']}")
        else:
            print(f"Non-200 page: {url} -> {data.get('status')}")

print("\n--- PAGES FOUND ---")
for url, data in pages:
    print(f"URL: {url}")
    print(f"  Title: {data.get('title')}")
    print(f"  Meta Desc: {data.get('meta_description')}")
    print(f"  Headers: {data.get('headers')}")
    print(f"  Forms: {data.get('forms')}")
    print(f"  Number of images: {len(data.get('images', []))}")
    print(f"  Number of PDFs: {len(data.get('pdfs', []))}")
    print(f"  Internal Links: {len(data.get('internal_links', []))}")
    print(f"  External Links: {data.get('external_links', [])}")
    print("-" * 50)

print("\n--- PDFs FOUND ---")
for pdf in sorted(pdfs):
    print(f"PDF: {pdf}")

print("\n--- ASSETS/IMAGES FOUND (Sample) ---")
for asset in sorted(assets)[:20]:
    print(f"Asset: {asset}")
if len(assets) > 20:
    print(f"... and {len(assets) - 20} more assets")
