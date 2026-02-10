@echo off
echo ========================================
echo     TEST DE STRESS - K6
echo ========================================
echo.
echo Ejecutando test de SATURACION...
echo Escenario: 0 a 150 usuarios virtuales
echo Duracion: ~4 minutos
echo.
echo ADVERTENCIA: Este test genera ALTA CARGA en el servidor!
echo Asegurate de tener permiso para ejecutarlo.
echo.
pause

REM Crear carpeta de resultados si no existe
if not exist "results" mkdir results

REM Ejecutar el test con salida a JSON
echo.
echo Iniciando test de stress...
echo Por favor espera, esto tomara varios minutos...
echo.
k6 run --out json=results/stress-results.json scripts/stress-test.js

echo.
echo ========================================
echo     TEST DE STRESS COMPLETADO
echo ========================================
echo.
echo Resultados guardados en: results/stress-results.json
echo.
echo Analiza los resultados para identificar:
echo  - Punto de quiebre del sistema
echo  - Degradacion de tiempos de respuesta
echo  - Cantidad maxima de usuarios soportados
echo.

REM Verificar si hubo errores
if %ERRORLEVEL% NEQ 0 (
    echo ADVERTENCIA: El sistema mostro degradacion bajo carga.
    echo Esto es NORMAL en un test de stress.
    echo Revisa los detalles arriba.
) else (
    echo EXCELENTE: El sistema soporto bien la carga!
)

echo.
pause
