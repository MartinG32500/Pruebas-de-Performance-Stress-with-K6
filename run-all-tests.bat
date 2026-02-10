@echo off
echo ========================================
echo   EJECUTAR TODOS LOS TESTS - K6
echo ========================================
echo.
echo Este script ejecutara:
echo  1. Test de Performance (50 segundos)
echo  2. Test de Stress (4 minutos)
echo.
echo Tiempo total estimado: ~5 minutos
echo.
pause

REM Crear carpeta de resultados
if not exist "results" mkdir results

echo.
echo ========================================
echo [1/2] EJECUTANDO TEST DE PERFORMANCE
echo ========================================
echo.
call run-performance-test.bat

echo.
echo.
echo ========================================
echo [2/2] EJECUTANDO TEST DE STRESS
echo ========================================
echo.
call run-stress-test.bat

echo.
echo.
echo ========================================
echo   TODOS LOS TESTS COMPLETADOS
echo ========================================
echo.
echo Revisa la carpeta 'results/' para ver todos los reportes:
echo  - performance-results.json
echo  - stress-results.json
echo.
echo Para analisis detallado, puedes usar herramientas como:
echo  - k6 Cloud (https://k6.io/cloud)
echo  - Grafana
echo  - O revisar los JSON directamente
echo.
pause
