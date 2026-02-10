# 📁 Carpeta de Resultados

Esta carpeta almacenará todos los reportes generados por tus tests de K6.

## 📊 Archivos que se generarán aquí:

### Después de ejecutar tests:
- `performance-results.json` - Datos raw del test de performance
- `stress-results.json` - Datos raw del test de stress

### Después de generar reportes HTML:
- `performance-report.html` - Reporte visual del test de performance
- `stress-report.html` - Reporte visual del test de stress

## 🔍 Cómo ver los reportes:

1. Ejecuta tus tests con los archivos `.bat`
2. Ejecuta `generate-html-reports.bat` para crear reportes HTML
3. Abre los archivos `.html` en tu navegador favorito

## 📝 Nota:
Los archivos de esta carpeta son temporales y no se suben al repositorio (ver `.gitignore`).
Puedes borrarlos y se regenerarán al ejecutar nuevos tests.

---
**¡Aquí encontrarás todos tus resultados!** 🎉
