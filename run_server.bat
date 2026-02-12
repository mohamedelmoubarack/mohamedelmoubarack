@echo off
REM Serveur local pour le portfolio
REM Double-cliquez sur ce fichier pour lancer

title Portfolio Serveur Local

if exist server.py (
    echo ✅ Lancement du serveur...
    python server.py
) else (
    echo ❌ Fichier server.py non trouve
    pause
)
