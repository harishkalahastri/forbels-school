import json
import bs4
import requests

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

key_urls = [
    "https://www.frobelsschool.com/",
    "https://www.frobelsschool.com/about.php",
    "https://www.frobelsschool.com/life-at-frobels.php"
]

print("Fetching and extracting text content for Home, About, and Life at Frobels...")

for url in key_urls:
    print("\n" + "="*80)
    print(f"PAGE: {url}")
    print("="*80)
    try:
        r = requests.get(url, headers=headers, verify=False, timeout=10)
        soup = bs4.BeautifulSoup(r.text, 'html.parser')
        
        for script in soup(["script", "style"]):
            script.decompose()
            
        body = soup.body
        if not body:
            print("No body tag found")
            continue
            
        for tag in body.find_all(['h1', 'h2', 'h3', 'h4', 'p', 'li']):
            text = tag.get_text().strip()
            if text:
                if tag.name in ['h1', 'h2', 'h3', 'h4']:
                    print(f"\n[{tag.name.upper()}] {text}")
                else:
                    cleaned = " ".join(text.split())
                    if cleaned:
                        if tag.name == 'li':
                            print(f"  * {cleaned}")
                        else:
                            print(cleaned)
    except Exception as e:
        print(f"Error reading {url}: {e}")
