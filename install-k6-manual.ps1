# Script de instalacion manual de K6
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  INSTALANDO K6 - VERSION MANUAL  " -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Paso 1: Crear carpeta local para K6
$k6Path = "$env:USERPROFILE\.k6"
Write-Host "[1/5] Creando carpeta: $k6Path" -ForegroundColor Yellow
if (!(Test-Path $k6Path)) {
    New-Item -ItemType Directory -Path $k6Path -Force | Out-Null
}
Write-Host "      OK - Carpeta creada" -ForegroundColor Green
Write-Host ""

# Paso 2: Descargar K6
$downloadUrl = "https://github.com/grafana/k6/releases/download/v0.54.0/k6-v0.54.0-windows-amd64.zip"
$zipFile = "$env:TEMP\k6.zip"
Write-Host "[2/5] Descargando K6 v0.54.0..." -ForegroundColor Yellow
Write-Host "      URL: $downloadUrl" -ForegroundColor Gray
$ProgressPreference = 'SilentlyContinue'
Invoke-WebRequest -Uri $downloadUrl -OutFile $zipFile -UseBasicParsing
Write-Host "      OK - Descarga completada" -ForegroundColor Green
Write-Host ""

# Paso 3: Extraer ZIP
Write-Host "[3/5] Extrayendo archivos..." -ForegroundColor Yellow
Expand-Archive -Path $zipFile -DestinationPath "$env:TEMP\k6-extract" -Force
Write-Host "      OK - Archivos extraidos" -ForegroundColor Green
Write-Host ""

# Paso 4: Copiar k6.exe
Write-Host "[4/5] Instalando k6.exe..." -ForegroundColor Yellow
$k6Exe = Get-ChildItem -Path "$env:TEMP\k6-extract" -Filter "k6.exe" -Recurse | Select-Object -First 1
if ($k6Exe) {
    Copy-Item -Path $k6Exe.FullName -Destination "$k6Path\k6.exe" -Force
    Write-Host "      OK - k6.exe copiado a: $k6Path\k6.exe" -ForegroundColor Green
}
else {
    Write-Host "      ERROR - No se encontro k6.exe" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Paso 5: Agregar al PATH del usuario
Write-Host "[5/5] Configurando PATH de usuario..." -ForegroundColor Yellow
$currentPath = [Environment]::GetEnvironmentVariable("Path", "User")
if ($currentPath -notlike "*$k6Path*") {
    $newPath = "$currentPath;$k6Path"
    [Environment]::SetEnvironmentVariable("Path", $newPath, "User")
    Write-Host "      OK - PATH actualizado" -ForegroundColor Green
}
else {
    Write-Host "      OK - PATH ya configurado" -ForegroundColor Green
}
Write-Host ""

# Limpiar archivos temporales
Write-Host "Limpiando archivos temporales..." -ForegroundColor Gray
Remove-Item -Path $zipFile -Force -ErrorAction SilentlyContinue
Remove-Item -Path "$env:TEMP\k6-extract" -Recurse -Force -ErrorAction SilentlyContinue
Write-Host ""

# Verificar instalacion
Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  INSTALACION COMPLETADA OK" -ForegroundColor Green
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "K6 instalado en: $k6Path\k6.exe" -ForegroundColor White
Write-Host ""
Write-Host "IMPORTANTE: Para usar k6, cierra y vuelve a abrir PowerShell" -ForegroundColor Yellow
Write-Host ""
Write-Host "Luego verifica con: k6 version" -ForegroundColor White
Write-Host ""
