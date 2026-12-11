@echo off
title Dashboard VNR
cd /d "%~dp0"
echo Actualizando datos (Stripe, sitio, CJ)...
python update_dashboard.py
rem Se abre en el perfil de Chrome del proyecto (Profile 1, cuenta de VNR)
set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%CHROME%" (
  start "" "%CHROME%" --profile-directory="Profile 1" "%~dp0index.html"
) else (
  start "" "%~dp0index.html"
)
