@echo off
cd /d "%~dp0"
setlocal
title Himanshu Portfolio Setup
where node >nul 2>nul || (echo Install Node.js LTS first.& pause & exit /b 1)
set /p ADMIN_USER=Admin username [admin]:
if "%ADMIN_USER%"=="" set ADMIN_USER=admin
set /p ADMIN_PASS=Choose admin password (at least 10 characters):
if "%ADMIN_PASS:~9,1%"=="" (echo Password must be at least 10 characters.& pause& exit /b 1)
set /p JWT_SECRET=Private JWT secret (press Enter to generate one):
if "%JWT_SECRET%"=="" set JWT_SECRET=%RANDOM%%RANDOM%%RANDOM%%RANDOM%PortfolioSecret%RANDOM%%RANDOM%
(
echo PORT=5000
echo JWT_SECRET=%JWT_SECRET%
echo ADMIN_USERNAME=%ADMIN_USER%
echo ADMIN_PASSWORD=%ADMIN_PASS%
echo CLIENT_ORIGIN=http://localhost:5173
) > server\.env
call npm install || goto failed
call npm --prefix server install || goto failed
call npm --prefix client install || goto failed
echo Setup complete. Double-click start.bat.
pause
exit /b 0
:failed
echo Setup failed. Check internet connection and Node.js installation.
pause
exit /b 1
