"""Local preview of public/ that also sends the headers from public/_headers (/* block)
and serves public/404.html for missing paths, like Cloudflare Pages."""
import http.server, os, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8787


def load_headers():
    headers, active = [], False
    with open(os.path.join(ROOT, '_headers'), encoding='utf-8') as f:
        for line in f:
            if not line.strip():
                continue
            if not line.startswith((' ', '\t')):
                active = line.strip() == '/*'
                continue
            if active and ':' in line:
                k, v = line.strip().split(':', 1)
                headers.append((k.strip(), v.strip()))
    # Allow the local origin in place of upgrade-insecure-requests, which breaks http://localhost
    return [(k, v.replace('; upgrade-insecure-requests', '')) for k, v in headers]


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        for k, v in load_headers():
            self.send_header(k, v)
        super().end_headers()

    def send_head(self):
        # Single byte ranges, like Cloudflare: browsers need them to seek inside a video
        rng = self.headers.get('Range', '')
        path = self.translate_path(self.path)
        if not rng.startswith('bytes=') or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        first, _, last = rng[6:].split(',')[0].partition('-')
        start = int(first) if first else max(0, size - int(last))
        end = min(int(last), size - 1) if first and last else size - 1
        if start >= size:
            self.send_response(416)
            self.send_header('Content-Range', f'bytes */{size}')
            self.end_headers()
            return None
        f = open(path, 'rb')
        f.seek(start)
        self._range_left = end - start + 1
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Content-Length', str(self._range_left))
        self.send_header('Accept-Ranges', 'bytes')
        self.end_headers()
        return f

    def copyfile(self, source, outputfile):
        left = getattr(self, '_range_left', None)
        if left is None:
            return super().copyfile(source, outputfile)
        self._range_left = None
        while left > 0:
            chunk = source.read(min(65536, left))
            if not chunk:
                break
            outputfile.write(chunk)
            left -= len(chunk)

    def send_error(self, code, message=None, explain=None):
        if code == 404:
            body = open(os.path.join(ROOT, '404.html'), 'rb').read()
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().send_error(code, message, explain)


http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
