# VNR Dashboard - Panel de Control Local

Dashboard local para monitorear vnriasolutions.com

## Uso Rapido

```bash
# Abrir dashboard (actualiza datos y abre en navegador)
./abrir_dashboard.sh

# Solo actualizar datos
python3 update_dashboard.py
```

## Que muestra

- **Balance Stripe** - Dinero disponible para retirar
- **Revenue mensual** - Total facturado este mes
- **Pagos recientes** - Ultimas transacciones
- **Estado del sitio** - URLs funcionando + tiempos de respuesta
- **Estado afiliados** - Que programas estan activos
- **Links rapidos** - Accesos directos a Stripe, Vercel, GitHub

## Actualizacion automatica

Para actualizar datos cada hora, anade a crontab:

```bash
crontab -e
# Anadir:
0 * * * * /Users/victornavarroroberto/agente-personal/vnriasolutions/dashboard/update_dashboard.py
```

## Archivos

- `index.html` - Dashboard visual
- `update_dashboard.py` - Script que obtiene datos
- `dashboard_data.json` - Datos en tiempo real
- `abrir_dashboard.sh` - Script de lanzamiento

## Requisitos

- Python 3
- requests (`pip3 install requests`)
