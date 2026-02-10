@echo off
echo ========================================
echo INSTALADOR DE K6 - WINDOWS
echo ========================================
echo.
echo Este script instalara K6 en tu sistema
echo usando Chocolatey (gestor de paquetes de Windows)
echo.
pause

echo.
echo [1/3] Verificando si Chocolatey esta instalado...
where choco >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Chocolatey NO esta instalado.
    echo Instalando Chocolatey...
    echo Por favor espera, esto puede tomar unos minutos...
    echo.
    
    @powershell -NoProfile -ExecutionPolicy Bypass -Command "Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))"
    
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ERROR: No se pudo instalar Chocolatey.
        echo Por favor, instala K6 manualmente desde: https://k6.io/docs/getting-started/installation/
        pause
        exit /b 1
    )
    
    echo.
    echo Chocolatey instalado correctamente!
) else (
    echo Chocolatey ya esta instalado!
)

echo.
echo [2/3] Instalando K6...
choco install k6 -y

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: No se pudo instalar K6.
    echo Intenta instalarlo manualmente: choco install k6
    pause
    exit /b 1
)

echo.
echo [3/3] Verificando instalacion...
k6 version

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ADVERTENCIA: K6 se instalo, pero no se encuentra en el PATH.
    echo Cierra y abre nuevamente la terminal, luego ejecuta: k6 version
) else (
    echo.
    echo ========================================
    echo   K6 INSTALADO CORRECTAMENTE!
    echo ========================================
    echo.
    echo Ya puedes ejecutar los tests de performance!
    echo Usa los archivos .bat para ejecutar los tests.
    echo.
)

echo.
pause
