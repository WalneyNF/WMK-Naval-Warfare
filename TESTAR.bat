@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Instale Node.js 18 ou superior. & pause & exit /b 1)
node --test tests/*.test.js
pause
