# 📂 Estructura del Proyecto

```
ProyectoWithK5_VSCODE/
│
├── 📄 README.md                    # 📖 Documentación principal (LEER PRIMERO)
├── 📄 GUIA-RAPIDA.md              # 🚀 Guía de inicio rápido
├── 📄 CONFIG-EXAMPLES.md          # 🔧 Ejemplos de configuración avanzada
├── 📄 TEST-LOG.md                 # 📋 Registro de tests ejecutados
├── 📄 package.json                # 📦 Configuración del proyecto Node.js
├── 📄 .gitignore                  # 🚫 Archivos a ignorar en Git
│
├── 🔧 install-k6.bat              # ⚙️ Instalador automático de K6
├── ▶️ run-performance-test.bat    # 🏃 Ejecutar test de performance
├── ▶️ run-stress-test.bat         # 💥 Ejecutar test de stress
├── ▶️ run-all-tests.bat           # ⚡ Ejecutar todos los tests
├── 📊 generate-html-reports.bat   # 📈 Generar reportes HTML
├── 🐍 generate-reports.py         # 🐍 Script Python para reportes
│
├── 📁 scripts/                    # 📜 Scripts de K6
│   ├── performance-test.js        #    ├─ Test de Performance (tiempos)
│   ├── stress-test.js             #    ├─ Test de Stress (saturación)
│   └── advanced-examples.js       #    └─ Ejemplos avanzados
│
├── 📁 results/                    # 📊 Resultados de los tests
│   ├── README.md                  #    ├─ Información sobre resultados
│   ├── performance-results.json   #    ├─ Datos raw performance (auto-generado)
│   ├── performance-report.html    #    ├─ Reporte HTML performance (auto-generado)
│   ├── stress-results.json        #    ├─ Datos raw stress (auto-generado)
│   └── stress-report.html         #    └─ Reporte HTML stress (auto-generado)
│
└── 📁 .vscode/                    # ⚙️ Configuración de VS Code
    ├── settings.json              #    ├─ Configuración del editor
    └── extensions.json            #    └─ Extensiones recomendadas
```

---

## 🎯 Archivos Clave para Empezar

### 1️⃣ Instalación
- **`install-k6.bat`** → Doble clic para instalar K6

### 2️⃣ Lectura Obligatoria
- **`README.md`** → Documentación completa  
- **`GUIA-RAPIDA.md`** → Para empezar en 5 minutos

### 3️⃣ Ejecución
- **`run-performance-test.bat`** → Tu primer test
- **`run-stress-test.bat`** → Test de saturación

### 4️⃣ Personalización
- **`scripts/performance-test.js`** → Modifica la URL aquí
- **`scripts/stress-test.js`** → Ajusta usuarios y duración

### 5️⃣ Resultados
- **`results/`** → Aquí se guardan todos los reportes

---

## 📝 Flujo de Trabajo Típico

```mermaid
graph TD
    A[👤 Usuario] --> B{K6 Instalado?}
    B -->|No| C[Ejecutar install-k6.bat]
    B -->|Sí| D[Editar URL en scripts/]
    C --> D
    D --> E[Ejecutar run-performance-test.bat]
    E --> F[Ver resultados en consola]
    F --> G[Generar reportes HTML]
    G --> H[Abrir results/*.html]
    H --> I[Analizar métricas]
    I --> J{¿Todo OK?}
    J -->|Sí| K[✅ Documentar en TEST-LOG.md]
    J -->|No| L[❌ Investigar y optimizar]
    L --> E
```

---

## 🔍 ¿Qué archivo modificar según tu necesidad?

| Necesidad | Archivo a Modificar |
|-----------|---------------------|
| Cambiar URL a probar | `scripts/performance-test.js` o `scripts/stress-test.js` |
| Cambiar cantidad de usuarios | `scripts/*.js` → Sección `stages:` |
| Cambiar duración del test | `scripts/*.js` → Sección `stages:` |
| Agregar autenticación | `scripts/*.js` → Ver `advanced-examples.js` |
| Agregar nuevos checks | `scripts/*.js` → Función `check()` |
| Cambiar umbrales de éxito | `scripts/*.js` → Sección `thresholds:` |
| Ver ejemplos avanzados | `scripts/advanced-examples.js` |
| Documentar configuraciones | `CONFIG-EXAMPLES.md` |
| Registrar resultados | `TEST-LOG.md` |

---

## 📦 Tipos de Archivos

### 🟢 Scripts Ejecutables
- **`.bat`** → Scripts de Windows (doble clic para ejecutar)
- **`.py`** → Scripts Python (ejecutados por los .bat)

### 🟡 Scripts de K6
- **`.js`** → Tests escritos en JavaScript para K6

### 🔵 Documentación
- **`.md`** → Markdown (documentación legible)

### 🟠 Resultados
- **`.json`** → Datos raw de los tests
- **`.html`** → Reportes visuales

### ⚙️ Configuración
- **`.json`** → Archivos de configuración
- **`.gitignore`** → Control de versiones

---

## 🎨 Código de Colores

- 🟢 **Verde** → Listo para usar, no requiere cambios
- 🟡 **Amarillo** → Debes personalizarlo (URL, usuarios, etc.)
- 🔵 **Azul** → Documentación de referencia
- 🟠 **Naranja** → Auto-generado, no editar manualmente
- 🔴 **Rojo** → Cuidado: genera alta carga

---

## 📊 Peso aproximado de archivos

```
Scripts de test:     ~10-15 KB cada uno
Documentación:       ~5-20 KB cada uno
Results JSON:        ~500 KB - 5 MB (dependiendo del test)
Results HTML:        ~50-200 KB
Total sin results:   < 1 MB
```

---

## 🚀 Comandos Rápidos desde Terminal

```powershell
# Verificar instalación de K6
k6 version

# Ejecutar test rápido
k6 run scripts/performance-test.js

# Ejecutar test con salida JSON
k6 run --out json=results/my-test.json scripts/performance-test.js

# Ver ayuda de K6
k6 --help

# Ejecutar con más usuarios
k6 run --vus 20 --duration 30s scripts/performance-test.js
```

---

## 💡 Tips de Organización

1. **No modifiques nombres de archivos** → Los .bat dependen de estos nombres
2. **Mantén `results/` limpio** → Borra resultados viejos regularmente
3. **Documenta en TEST-LOG.md** → Registra cada test ejecutado
4. **Usa Git** → Versiona tus cambios (results/ ya está en .gitignore)
5. **Crea copias** → Antes de modificar scripts, guarda una copia

---

## 🎓 Para Aprender Más

1. **Empieza con**: `README.md`
2. **Luego lee**: `GUIA-RAPIDA.md`  
3. **Cuando domines lo básico**: `CONFIG-EXAMPLES.md`
4. **Para casos avanzados**: `scripts/advanced-examples.js`
5. **Documentación oficial**: https://k6.io/docs/

---

**¡Todo listo para empezar con tus pruebas de performance! 🚀**
