@echo off
echo Starting local server for Shopper Analytics Mockups...
echo Open http://localhost:8080 in your browser
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
pause
