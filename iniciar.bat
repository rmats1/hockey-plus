@echo off
cd /d "%~dp0"
echo Iniciando Hockey Plus en http://localhost:8000
echo Presiona Ctrl+C para detener el servidor
python -m http.server 8000
start "" "http://localhost:8000/index.html"
pause
