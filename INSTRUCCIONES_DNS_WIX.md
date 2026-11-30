# CONFIGURAR DNS WIX → VERCEL (vnriasolutions.com)

**Fecha:** 16 nov 2026 19:05
**Dominio:** vnriasolutions.com
**Desde:** Wix → **Hacia:** Vercel

---

## 🎯 OBJETIVO

Cambiar los DNS de vnriasolutions.com en Wix para que el dominio apunte a Vercel.

---

## 📋 PASOS A SEGUIR

### 1. Acceder al Panel de Wix

**URL:** https://www.wix.com/my-account/domains

**Credenciales:**
- Email: vnr.iasolutions@hotmail.com
- Password: (guardada en Chrome, login automático)

### 2. Seleccionar el Dominio

- En la lista de dominios, hacer click en **vnriasolutions.com**
- O ir directamente a: https://www.wix.com/my-account/domains/vnriasolutions.com

### 3. Cambiar a DNS Externos (Custom DNS)

**Ubicación:** Buscar sección "Name Servers" o "DNS Settings"

**Cambiar de:**
- Wix Name Servers (NS8.WIXDNS.NET, NS9.WIXDNS.NET)

**A:**
- **Custom/External Name Servers**

### 4. Configurar Registros DNS

**Registro A (para dominio raíz):**
```
Tipo: A
Host: @ (o dejar vacío, o "vnriasolutions.com")
Valor: 76.76.21.21
TTL: 3600 (o automático)
```

**Registro CNAME (para www):**
```
Tipo: CNAME
Host: www
Valor: cname.vercel-dns.com
TTL: 3600 (o automático)
```

### 5. Eliminar Registros Antiguos

**IMPORTANTE:** Eliminar cualquier registro A o CNAME existente que apunte a otras IPs o dominios.

### 6. Guardar Cambios

- Click en "Save" / "Guardar"
- Confirmar los cambios si pide confirmación

### 7. Verificar

Esperar 5-10 minutos y verificar con:
```bash
dig vnriasolutions.com
dig www.vnriasolutions.com
```

Debería mostrar:
- vnriasolutions.com → 76.76.21.21
- www.vnriasolutions.com → cname.vercel-dns.com

---

## ⚠️ NOTAS IMPORTANTES

1. **Propagación DNS:** Los cambios pueden tardar 5-30 minutos (máximo 24-48h)
2. **No cerrar sesión** hasta confirmar que se guardó
3. **Si pide verificación email:** Revisar vnr.iasolutions@hotmail.com
4. **Backup:** Los name servers antiguos eran NS8.WIXDNS.NET y NS9.WIXDNS.NET

---

## ✅ CONFIRMACIÓN

Cuando esté completado, verificar:
1. ✅ Registros DNS guardados en Wix
2. ✅ `dig vnriasolutions.com` muestra 76.76.21.21
3. ✅ Sitio accesible en https://vnriasolutions.com

---

**Preparado por:** Nexus (Agente Personal)
**Para:** Víctor - Configuración DNS VNR.IAsolutions
