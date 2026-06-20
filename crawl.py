import requests
from bs4 import BeautifulSoup
import urllib.parse
import time
import os
import json

base_url = "https://www.frobelsschool.com/"
visited = set()
to_visit = [base_url]
site_data = {}

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

print("Starting crawl of Frobels School website...")

while to_visit:
    url = to_visit.pop(0)
    if url in visited:
        continue
    
    print(f"Crawling: {url}")
    visited.add(url)
    
    try:
        response = requests.get(url, headers=headers, timeout=15, verify=False) # Disable verify just in case of SSL issues
        if response.status_code != 200:
            print(f"Failed to fetch {url}: Status {response.status_code}")
            site_data[url] = {"status": response.status_code, "error": "Non-200 status"}
            continue
            
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Extract title and meta
        title = soup.title.string.strip() if soup.title else ""
        meta_desc = ""
        meta_desc_tag = soup.find("meta", attrs={"name": "description"})
        if meta_desc_tag:
            meta_desc = meta_desc_tag.get("content", "").strip()
            
        # Find all navigation links
        links = []
        for a in soup.find_all('a', href=True):
            href = a['href']
            full_url = urllib.parse.urljoin(url, href)
            # Normalize url (remove fragments)
            full_url = urllib.parse.urlsplit(full_url)._replace(fragment="").geturl()
            
            # Check if internal
            if full_url.startswith(base_url):
                links.append(full_url)
                if full_url not in visited and full_url not in to_visit:
                    to_visit.append(full_url)
            else:
                links.append(full_url) # keep external links for reference
                
        # Find images, downloads, etc.
        images = []
        for img in soup.find_all('img', src=True):
            images.append(urllib.parse.urljoin(url, img['src']))
            
        pdfs = []
        for a in soup.find_all('a', href=True):
            href = a['href']
            if href.endswith('.pdf') or '.pdf' in href:
                pdfs.append(urllib.parse.urljoin(url, href))
                
        # Forms
        forms = []
        for form in soup.find_all('form'):
            forms.append({
                "action": form.get("action", ""),
                "method": form.get("method", "get"),
                "inputs": [inp.get("name", "") for inp in form.find_all("input") if inp.get("name")]
            })
            
        # Get page structure (headers, main text snippet)
        headers_struct = {}
        for h_type in ['h1', 'h2', 'h3', 'h4']:
            headers_struct[h_type] = [h.text.strip() for h in soup.find_all(h_type) if h.text]
            
        site_data[url] = {
            "status": response.status_code,
            "title": title,
            "meta_description": meta_desc,
            "headers": headers_struct,
            "internal_links": [l for l in set(links) if l.startswith(base_url)],
            "external_links": [l for l in set(links) if not l.startswith(base_url)],
            "images": list(set(images)),
            "pdfs": list(set(pdfs)),
            "forms": forms,
            "html_length": len(response.text)
        }
        
        # Be nice to the server
        time.sleep(0.5)
        
    except Exception as e:
        print(f"Error crawling {url}: {e}")
        site_data[url] = {"error": str(e)}

# Save results to a json file
with open("crawl_results.json", "w", encoding="utf-8") as f:
    json.dump(site_data, f, indent=2)
    
print("Crawl completed! Data saved to crawl_results.json")
