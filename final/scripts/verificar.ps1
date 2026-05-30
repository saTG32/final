# Scripts de verificación - Windows PowerShell
# Uso: .\scripts\verificar.ps1

$ErrorActionPreference = "Stop"

$expressUrl = if ($env:EXPRESS_URL) { $env:EXPRESS_URL } else { "http://localhost:3000" }
$springUrl = if ($env:SPRING_URL) { $env:SPRING_URL } else { "http://localhost:8080" }
$anio = if ($env:ANIO) { $env:ANIO } else { "2024" }

function Test-Endpoint {
    param([string]$Name, [scriptblock]$Action)
    Write-Host ">> $Name" -ForegroundColor Cyan
    & $Action
    Write-Host "   OK" -ForegroundColor Green
}

Write-Host "`n=== Verificacion de Microservicios ===`n" -ForegroundColor Yellow

Test-Endpoint "Express health" {
    Invoke-RestMethod -Uri "$expressUrl/health" | Out-Null
}

Test-Endpoint "Express validar festivo" {
    $r = Invoke-RestMethod -Uri "$expressUrl/api/festivos/validar/$anio-01-01"
    if (-not $r.esFestivo) { throw "Se esperaba esFestivo=true" }
}

Test-Endpoint "Express listar festivos" {
    $r = Invoke-RestMethod -Uri "$expressUrl/api/festivos/$anio"
    if ($r.Count -lt 19) { throw "Se esperaban al menos 19 festivos, se obtuvieron $($r.Count)" }
}

Test-Endpoint "Spring health" {
    Invoke-RestMethod -Uri "$springUrl/health" | Out-Null
}

$token = $null
Test-Endpoint "Spring login" {
    $body = @{ usuario = "admin"; clave = "123" } | ConvertTo-Json
    $login = Invoke-RestMethod -Method Post -Uri "$springUrl/api/usuarios/login" `
        -ContentType "application/json" -Body $body
    if (-not $login.token) { throw "Login no devolvio token" }
    $script:token = $login.token
}

Test-Endpoint "Spring festivos via Express" {
    $headers = @{ Authorization = "Bearer $token" }
    $r = Invoke-RestMethod -Uri "$springUrl/api/calendario/festivos/$anio" -Headers $headers
    if ($r.Count -lt 19) { throw "Festivos incompletos desde Spring" }
}

Test-Endpoint "Spring generar calendario" {
    $headers = @{ Authorization = "Bearer $token" }
    $ok = Invoke-RestMethod -Uri "$springUrl/api/calendario/generar/$anio" -Headers $headers
    if ($ok -ne $true) { throw "generar no retorno true" }
}

Test-Endpoint "Spring listar calendario" {
    $headers = @{ Authorization = "Bearer $token" }
    $r = Invoke-RestMethod -Uri "$springUrl/api/calendario/listar/$anio" -Headers $headers
    if ($r.Count -ne 366 -and $anio -eq "2024") { throw "Se esperaban 366 dias en 2024, hay $($r.Count)" }
}

Write-Host "`n=== Todas las verificaciones pasaron ===`n" -ForegroundColor Green
