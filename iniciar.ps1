# Hockey Plus - Servidor local
Set-Location $PSScriptRoot
Write-Host "Iniciando Hockey Plus en http://localhost:8000" -ForegroundColor Green
Write-Host "Presiona Ctrl+C para detener el servidor" -ForegroundColor Gray
Start-Process "http://localhost:8000/index.html"
python -m http.server 8000
