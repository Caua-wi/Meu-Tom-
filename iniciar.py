from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

if __name__ == "__main__":
    handler = partial(SimpleHTTPRequestHandler, directory=str(Path(__file__).resolve().parent))
    with ThreadingHTTPServer(("127.0.0.1", 8765), handler) as server:
        address = "http://127.0.0.1:8765"
        print("Meu Tom em", address, "· Ctrl+C para encerrar", flush=True)
        webbrowser.open(address)
        server.serve_forever()
