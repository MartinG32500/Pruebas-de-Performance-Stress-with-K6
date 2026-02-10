# 🚀 GUÍA RÁPIDA - Primeros Pasos

## ✅ Lista de Verificación Inicial

### Paso 1: Instalar K6 ⚙️
1. Haz doble clic en `install-k6.bat`
2. Espera a que termine la instalación
3. Cierra y vuelve a abrir tu terminal (PowerShell o CMD)
4. Verifica: `k6 version`

### Paso 2: Personalizar URL 🌐
1. Abre `scripts/performance-test.js`
2. Busca la línea: `const BASE_URL = 'https://test-api.k6.io';`
3. Cambia por TU URL: `const BASE_URL = 'https://tu-sitio.com';`
4. Guarda el archivo
5. Repite lo mismo en `scripts/stress-test.js`

### Paso 3: Ejecutar un Test Rápido 🏃
1. Ejecuta: `run-performance-test.bat`
2. Espera ~50 segundos
3. ¡Revisa los resultados en pantalla!

### Paso 4: Ver Reportes Detallados 📊
1. Ejecuta: `generate-html-reports.bat`
2. Ve a la carpeta `results/`
3. Abre `performance-report.html` en tu navegador

---

## 🎯 ¿Qué Test Ejecutar?

### 🟢 Test de Performance (Recomendado para empezar)
- **Archivo**: `run-performance-test.bat`
- **Duración**: ~50 segundos
- **Usuarios**: 10 virtuales
- **Objetivo**: Medir tiempos de respuesta normales

### 🔴 Test de Stress (Para saturación)
- **Archivo**: `run-stress-test.bat`  
- **Duración**: ~4 minutos
- **Usuarios**: 0 → 150 progresivamente
- **Objetivo**: Encontrar el límite del servidor

### ⚡ Ejecutar Ambos
- **Archivo**: `run-all-tests.bat`
- **Duración**: ~5 minutos
- **Ejecuta ambos tests seguidos**

---

## 📖 Cómo Leer los Resultados

### Durante la Ejecución
Verás algo como:
```
✓ Status es 200
✓ Responde en menos de 500ms
✓ Tiene contenido

http_req_duration..............: avg=245.32ms min=120ms med=230ms max=450ms p(95)=380ms
http_req_failed................: 0.00%
http_reqs......................: 1500
vus............................: 10
```

### ¿Qué Significa?
- ✅ **http_req_duration**: Tiempo que tarda cada request
  - `avg`: Promedio (ideal < 500ms)
  - `p(95)`: 95% está bajo este valor
  
- ✅ **http_req_failed**: % de errores (ideal < 1%)

- ✅ **http_reqs**: Total de requests enviados

- ✅ **vus**: Usuarios virtuales activos

### ¿Qué es BUENO? ✅
- ✅ Tiempos promedio < 500ms
- ✅ P95 < 1000ms (1 segundo)
- ✅ Errores < 1%
- ✅ No hay timeouts

### ¿Qué es MALO? ❌
- ❌ Tiempos promedio > 2000ms (2 segundos)
- ❌ P95 > 5000ms (5 segundos)
- ❌ Errores > 5%
- ❌ Muchos timeouts o 503/504 errors

---

## 🛠️ Solución de Problemas Rápida

### "k6 no se reconoce como comando"
```powershell
# Solución:
1. Cierra PowerShell/CMD
2. Abre nuevamente
3. Prueba: k6 version
```

### "Errores de conexión"
```javascript
// En el script, verifica:
const BASE_URL = 'https://tu-url-correcta.com'; // ← URL correcta
```

### "El test es muy rápido/lento"
```javascript
// En el script, ajusta:
stages: [
  { duration: '30s', target: 10 }, // ← Cambia la duración
]
```

### "Quiero más/menos usuarios"
```javascript
// En el script, ajusta:
stages: [
  { duration: '30s', target: 20 }, // ← Cambia de 10 a 20 usuarios
]
```

---

## 💡 Tips Importantes

### 🎯 Para Tests de APIs
Si tu API requiere autenticación:
```javascript
const params = {
  headers: {
    'Authorization': 'Bearer TU_TOKEN_AQUI',
    'Content-Type': 'application/json',
  },
};

let response = http.get(BASE_URL, params);
```

### 🎯 Para Tests de Sitios Web
Si quieres probar páginas web completas:
```javascript
let response = http.get('https://tu-sitio.com/pagina-principal');
```

### 🎯 Ejecutar en Producción
⚠️ **CUIDADO**: Los tests de Stress generan MUCHA carga
- ✅ Pide permiso antes de ejecutar
- ✅ Empieza con números bajos de usuarios
- ✅ Incrementa gradualmente
- ❌ NO ejecutes tests de stress en producción sin autorización

### 🎯 Mejores Horarios para Probar
- ✅ Horarios de baja demanda
- ✅ Ambientes de testing/staging
- ✅ Con monitoreo del servidor activo

---

## 📊 Flujo de Trabajo Recomendado

1. **Día 1: Baseline** 📈
   - Ejecuta `performance-test` con 5 usuarios
   - Documenta los resultados
   - Este es tu "punto de referencia"

2. **Día 2: Performance Normal** 📊
   - Ejecuta `performance-test` con 10-20 usuarios
   - Compara con el baseline
   - ¿Los tiempos son similares?

3. **Día 3: Stress Moderado** 💪
   - Ejecuta `stress-test` con máximo 50 usuarios
   - Observa si hay degradación
   - Identifica el punto de quiebre

4. **Día 4: Stress Completo** 💥
   - Ejecuta `stress-test` completo
   - Documenta resultados
   - Identifica mejoras necesarias

5. **Día 5: Análisis y Reportes** 📋
   - Genera reportes HTML
   - Documenta hallazgos
   - Planifica optimizaciones

---

## 🎓 Próximos Pasos

Una vez que domines lo básico:
1. ✅ Personaliza los scripts con tus propios endpoints
2. ✅ Agrega checks específicos para tu aplicación
3. ✅ Crea nuevos escenarios en la carpeta `scripts/`
4. ✅ Integra con tu CI/CD
5. ✅ Explora K6 Cloud para reportes avanzados

---

## 📞 ¿Necesitas Ayuda?

1. **Revisa** [README.md](README.md) - Documentación completa
2. **Revisa** [CONFIG-EXAMPLES.md](CONFIG-EXAMPLES.md) - Ejemplos de configuración
3. **Consulta** la [documentación oficial de K6](https://k6.io/docs/)
4. **Pregunta** en el [foro de K6](https://community.k6.io/)

---

**¡Éxito con tus pruebas! 🚀**
