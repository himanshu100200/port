@echo off
cd /d "%~dp0"
if not exist server\.env (echo Run setup.bat first.& pause& exit /b 1)
start "Portfolio API" cmd /k "npm run dev --prefix server"
timeout /t 3 >nul
start "Portfolio Website" cmd /k "npm run dev --prefix client -- --host 0.0.0.0"
timeout /t 3 >nul
start http://localhost:5173
