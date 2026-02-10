@echo off
echo ========================================
echo   GENERADOR DE REPORTES HTML
echo ========================================
echo.
echo Este script generara reportes HTML visuales
echo a partir de los resultados JSON de los tests.
echo.

REM Verificar si Python está instalado
python --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Python no esta instalado.
    echo.
    echo Por favor instala Python desde: https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)

echo Python encontrado!
echo.
echo Generando reportes...
echo.

python generate-reports.py

echo.
echo ========================================
echo   REPORTES GENERADOS
echo ========================================
echo.
echo Los reportes HTML estan en la carpeta 'results/'
echo Abrelos en tu navegador para verlos.
echo.
pause
