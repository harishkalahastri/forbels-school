import json
import bs4
import requests

with open("crawl_results.json", "r", encoding="utf-8") as f:
    site_data = json.load(f)

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}

# We want to fetch the content of key pages to examine their actual text content
key_urls = [
    "https://www.frobelsschool.com/",
    "https://www.frobelsschool.com/about.php",
    "https://www.frobelsschool.com/life-at-frobels.php",
    "https://www.frobelsschool.com/admission.php",
    "https://www.frobelsschool.com/careers.php",
    "https://www.frobelsschool.com/contact.php"
]

print("Fetching and extracting key text content...")

for url in key_urls:
    print("\n" + "="*80)
    print(f"PAGE: {url}")
    print("="*80)
    try:
        r = requests.get(url, headers=headers, verify=False, timeout=10)
        soup = bs4.BeautifulSoup(r.text, 'html.parser')
        
        # Remove script and style elements
        for script in soup(["script", "style"]):
            script.decompose()
            
        # Get main content text - print out sections with headings and paragraphs
        # Let's find all heading tags and their immediate next sibling paragraphs or texts
        body = soup.body
        if not body:
            print("No body tag found")
            continue
            
        # Let's print out the text in a structured way
        # Print H1, H2, H3, H4 and standard paragraphs
        for tag in body.find_all(['h1', 'h2', 'h3', 'h4', 'p', 'li']):
            text = tag.get_text().strip()
            if text:
                # print prefix based on tag type
                if tag.name in ['h1', 'h2', 'h3', 'h4']:
                    print(f"\n[{tag.name.upper()}] {text}")
                else:
                    # check if it's too long or short, print it
                    # replace multiple spaces/newlines
                    cleaned = " ".join(text.split())
                    if cleaned:
                        if tag.name == 'li':
                            print(f"  * {cleaned}")
                        else:
                            print(cleaned)
    except Exception as e:
        print(f"Error reading {url}: {e}")
