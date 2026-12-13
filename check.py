from html.parser import HTMLParser
from pathlib import Path

root=Path(__file__).parent/'public'
class Check(HTMLParser):
    def handle_starttag(self,tag,attrs):
        values=dict(attrs)
        for attr in ['href','src']:
            path=values.get(attr,'')
            if path.startswith('/'):
                file=root/path[1:]
                if file.is_dir():
                    file=file/'index.html'
                assert file.is_file(),file
pages=[p for p in root.rglob('index.html') if 'review' not in p.parts]
assert len(pages)==11
for page in pages:
    Check().feed(page.read_text())
print('Local link and asset checks passed for 11 pages.')
