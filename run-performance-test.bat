@echo off
echo ========================================
echo     TEST DE PERFORMANCE - K6
echo ========================================
echo.
echo Ejecutando test de TIEMPOS DE RESPUESTA...
echo Escenario: 10 usuarios virtuales
echo Duracion: ~50 segundos
echo.
pause

REM Crear carpeta de resultados si no existe
if not exist "results" mkdir results

REM Ejecutar el test con salida a JSON
echo.
echo Iniciando test...
echo.
k6 run --out json=results/performance-results.json scripts/performance-test.js

echo.
echo ========================================
echo     TEST COMPLETADO
echo ========================================
echo.
echo Resultados guardados en: results/performance-results.json
echo.
echo Para ver un resumen, revisa la salida arriba.
echo Los datos detallados estan en el archivo JSON.
echo.

REM Verificar si hubo errores
if %ERRORLEVEL% NEQ 0 (
    echo ADVERTENCIA: El test encontro algunos problemas.
    echo Revisa los errores arriba.
) else (
    echo TEST EXITOSO: Todos los umbrales se cumplieron!
)

echo.
pause
