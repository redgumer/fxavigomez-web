#!/usr/bin/env python3
"""Add a content-based version to every CSS and JS link in public/*.html.

Browsers keep /assets/*.css and *.js for hours. With ?v=<hash of the file>,
any change to a file changes its URL, so visitors get the new version right
after a deploy. Run it after editing CSS or JS, before committing:

    python3 scripts/version-assets.py

It only rewrites links whose file changed, and prints what it updated.
"""
import hashlib
import pathlib
import re
import sys

PUBLIC = pathlib.Path(__file__).resolve().parent.parent / 'public'
LINK = re.compile(r'((?:href|src)=")(/assets/[^"?]+\.(?:css|js))(?:\?v=[0-9a-f]+)?(")')


def version(path, cache={}):
    if path not in cache:
        file = PUBLIC / path.lstrip('/')
        if not file.is_file():
            sys.exit(f'Missing file referenced from HTML: {path}')
        cache[path] = hashlib.sha256(file.read_bytes()).hexdigest()[:10]
    return cache[path]


changed = 0
for page in sorted(PUBLIC.rglob('*.html')):
    text = page.read_text(encoding='utf-8')
    new = LINK.sub(lambda m: f'{m[1]}{m[2]}?v={version(m[2])}{m[3]}', text)
    if new != text:
        page.write_text(new, encoding='utf-8')
        changed += 1
        print(f'updated {page.relative_to(PUBLIC)}')

print(f'{changed} page(s) updated' if changed else 'All links already up to date')
