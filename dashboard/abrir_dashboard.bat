@echo off
rem Arranca el panel VNR (servidor local en http://127.0.0.1:8765) y lo abre en Chrome (perfil del proyecto)
cd /d "%~dp0"
start "" pythonw "%~dp0server.py"
