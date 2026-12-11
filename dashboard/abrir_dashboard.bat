@echo off
title Dashboard VNR
cd /d "%~dp0"
echo Actualizando datos (Stripe, sitio, CJ)...
python update_dashboard.py
start "" "%~dp0index.html"
