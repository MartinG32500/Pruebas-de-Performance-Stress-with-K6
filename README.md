# 🚀 Proyecto de Pruebas de Performance y Stress con K6

## 📋 Descripción
Este proyecto contiene pruebas automatizadas de **Performance** y **Stress** usando K6, una herramienta moderna y potente para testing de carga.

## 🎯 ¿Qué incluye?

### 1. **Test de Performance** 📊
- Mide tiempos de respuesta
- Simula usuarios concurrentes
- Valida que el servidor responda en tiempos aceptables
- **Escenario**: 10 usuarios virtuales durante 30 segundos

### 2. **Test de Stress** 💥
- Prueba de saturación del servidor
- Incrementa la carga progresivamente
- Identifica el punto de quiebre
- **Escenario**: De 0 a 100 usuarios en 2 minutos

### 3. **Reportes Detallados** 📈
- Reportes en HTML con gráficos
- Métricas detalladas (tiempos, errores, throughput)
- Exportación a JSON

---

## 🔧 Instalación

### Opción 1: Instalación Automática (Recomendada)
1. Ejecuta el archivo `install-k6.bat`
2. Espera a que termine la instalación
3. ¡Listo!

### Opción 2: Instalación Manual

#### Usando Chocolatey (Windows):
```powershell
# 1. Instala Chocolatey si no lo tienes
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# 2. Instala K6
choco install k6 -y
```

#### Descarga Directa:
1. Ve a: https://k6.io/docs/getting-started/installation/
2. Descarga el instalador para Windows
3. Ejecuta el instalador

---

## ▶️ Cómo Ejecutar los Tests

### Forma Rápida - Usando Scripts BAT:

#### 1️⃣ Test de Performance:
```powershell
.\run-performance-test.bat
```

#### 2️⃣ Test de Stress:
```powershell
.\run-stress-test.bat
```

#### 3️⃣ Ejecutar TODOS los tests:
```powershell
.\run-all-tests.bat
```

### Forma Manual - Línea de Comandos:

#### Test de Performance:
```powershell
k6 run --out json=results/performance-results.json scripts/performance-test.js
```

#### Test de Stress:
```powershell
k6 run --out json=results/stress-results.json scripts/stress-test.js
```

---

## 📊 Ver los Reportes

Después de ejecutar los tests, encontrarás los reportes en la carpeta `results/`:
- `performance-report.html` - Reporte del test de performance
- `stress-report.html` - Reporte del test de stress
- `performance-results.json` - Datos raw en JSON (performance)
- `stress-results.json` - Datos raw en JSON (stress)

**Para ver los reportes HTML:**
1. Ve a la carpeta `results/`
2. Haz doble clic en el archivo `.html`
3. Se abrirá en tu navegador

---

## 🎨 Personalizar los Tests

### Cambiar la URL a probar:
Edita el archivo que necesites en la carpeta `scripts/`:
- `scripts/performance-test.js`
- `scripts/stress-test.js`

Busca la línea:
```javascript
const BASE_URL = 'https://test-api.k6.io'; // 👈 Cambia esta URL
```

### Ajustar la cantidad de usuarios:
En cada script, encontrarás secciones como:
```javascript
stages: [
  { duration: '30s', target: 10 }, // 10 usuarios durante 30 segundos
]
```

Modifica los números según tus necesidades.

---

## 📖 Interpretando los Resultados

### Métricas Principales:

| Métrica | Descripción | Valor Ideal |
|---------|-------------|-------------|
| **http_req_duration** | Tiempo de respuesta promedio | < 500ms |
| **http_req_failed** | Porcentaje de errores | < 1% |
| **http_reqs** | Requests por segundo | Mayor es mejor |
| **vus** | Usuarios virtuales activos | Según tu test |
| **iteration_duration** | Tiempo por iteración completa | Depende del test |

### Umbrales (Thresholds):
Los tests ya vienen configurados con umbrales automáticos:
- ✅ **PASS**: Si cumple los criterios
- ❌ **FAIL**: Si no cumple (tiempos muy altos, muchos errores)

---

## 🆘 Solución de Problemas

### "k6 no se reconoce como comando"
- Cierra y abre nuevamente PowerShell/CMD
- Verifica la instalación: `k6 version`
- Reinstala K6

### "No se generan los reportes HTML"
- Los reportes JSON se generan automáticamente
- Para HTML, necesitas convertirlos (instrucciones próximamente)

### "Errores de conexión durante el test"
- Verifica tu conexión a internet
- Cambia la URL por una que esté disponible
- Ajusta los timeouts en el script

---

## 📞 Soporte

Si tienes dudas:
1. Revisa la documentación oficial de K6: https://k6.io/docs/
2. Consulta los ejemplos en: https://k6.io/docs/examples/

---

## 🎯 Próximos Pasos

Una vez que domines estos tests básicos, puedes:
- ✅ Agregar más escenarios de prueba
- ✅ Integrar con CI/CD
- ✅ Probar APIs con autenticación
- ✅ Hacer pruebas de Spike (picos repentinos de carga)
- ✅ Configurar monitoreo en tiempo real

---

**¡Felices Pruebas! 🎉**
