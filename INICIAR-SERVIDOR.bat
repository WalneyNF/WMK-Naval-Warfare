@echo off
setlocal
cd /d "%~dp0"
title WMK Naval Warfare - 0.3.5 - Servidor local
set "PORT=8035"
where py >nul 2>&1 && (py -3 --version >nul 2>&1 && goto py)
where python >nul 2>&1 && (python --version >nul 2>&1 && goto python)
echo Python 3 nao encontrado. Instale Python e habilite Add Python to PATH.
pause
exit /b 1
:py
py -3 server.py %PORT%
 goto end
:python
python server.py %PORT%
:end
echo Servidor encerrado. Se a porta estiver ocupada, altere PORT neste BAT.
pause
