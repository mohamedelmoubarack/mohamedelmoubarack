#!/usr/bin/env python3
"""
Serveur HTTP simple pour développement local
Utilisation: python server.py
Puis ouvrez: http://localhost:8000
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

PORT = 8000
DIRECTORY = Path(__file__).parent

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORY), **kwargs)

    def end_headers(self):
        # Ajouter les headers pour éviter la cache
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        super().end_headers()

if __name__ == "__main__":
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        url = f"http://localhost:{PORT}"
        print(f"✅ Serveur lancé sur {url}")
        print(f"📁 Répertoire: {DIRECTORY}")
        print(f"⏹️  Appuyez sur Ctrl+C pour arrêter")
        
        # Ouvrir automatiquement le navigateur
        try:
            webbrowser.open(url)
        except:
            pass
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n❌ Serveur arrêté")
