from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os, sys, webbrowser
os.chdir(Path(__file__).resolve().parent)
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8060
class FreshHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, max-age=0')
        super().end_headers()
    def send_head(self):
        # Evita 304 por timestamps preservados no ZIP.
        if 'If-Modified-Since' in self.headers:
            del self.headers['If-Modified-Since']
        return super().send_head()
try:
    server = ThreadingHTTPServer(('127.0.0.1', port), FreshHandler)
except OSError as e:
    print(f'Falha ao abrir a porta {port}: {e}')
    sys.exit(1)
with server:
    url = f'http://127.0.0.1:{port}/'
    print(f'WMK Naval Warfare 0.6.0: {url}\nCtrl+C encerra o servidor.')
    if '--no-browser' not in sys.argv:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\nServidor encerrado.')
