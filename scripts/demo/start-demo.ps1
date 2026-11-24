# Every time the person opens "Varchasv Demo" from the Start Menu. PostgreSQL is a Windows service and is
# usually already running; the API and web app are plain background processes started fresh each time
# (so nothing sits running and using memory between visits), and the browser opens once both answer.
# The shortcut runs this with no console window (start-demo.vbs), so any failure must be shown as a
# message box, not printed to a console nobody can see.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Windows.Forms
function Fail($message) {
    [System.Windows.Forms.MessageBox]::Show($message, "Varchasv Demo", "OK", "Error") | Out-Null
    exit 1
}
trap { Fail("Varchasv could not start:`n`n$($_.Exception.Message)") }

$root = Split-Path -Parent $PSScriptRoot
$configPath = Join-Path $root "scripts\config.json"
if (-not (Test-Path $configPath)) { Fail("Varchasv has not finished setting up yet. Wait for the installer to complete, then try again.") }
$cfg = Get-Content $configPath | ConvertFrom-Json
# Keep the bundled localhost API rewrite on the demo IPv4 listener when WSL also exposes these ports.
$env:NODE_OPTIONS = (($env:NODE_OPTIONS + " --dns-result-order=ipv4first").Trim())

$svc = Get-Service -Name "varchasv-postgres" -ErrorAction SilentlyContinue
if ($svc -and $svc.Status -ne "Running") { Start-Service "varchasv-postgres"; Start-Sleep -Seconds 2 }

function Listening($port) { (Test-NetConnection -ComputerName 127.0.0.1 -Port $port -WarningAction SilentlyContinue -InformationLevel Quiet) }

if (-not (Listening $cfg.apiPort)) {
    $env:DATABASE_URL = $cfg.appUrl
    $env:DATABASE_OWNER_URL = $cfg.ownerUrl
    $env:API_PORT = "$($cfg.apiPort)"
    $env:API_HOST = "127.0.0.1"
    $env:IDEMPOTENCY_REQUIRED = 'all'
    $env:WEB_ORIGIN = "http://127.0.0.1:$($cfg.webPort)"
    $env:SECRETS_KEY = $cfg.secretsKey
    Start-Process -FilePath (Join-Path $root "runtime\node.exe") -ArgumentList ('"' + (Join-Path $root "server\server.mjs") + '"') -WindowStyle Hidden
}
if (-not (Listening $cfg.webPort)) {
    $env:PORT = "$($cfg.webPort)"
    $env:HOSTNAME = "127.0.0.1"
    $env:API_URL = "http://127.0.0.1:$($cfg.apiPort)"
    Start-Process -FilePath (Join-Path $root "runtime\node.exe") -ArgumentList ('"' + (Join-Path $root "web\apps\web\server.js") + '"') -WindowStyle Hidden
}

$deadline = (Get-Date).AddSeconds(30)
while (-not ((Listening $cfg.apiPort) -and (Listening $cfg.webPort))) {
    if ((Get-Date) -gt $deadline) { Fail("Varchasv did not start in time. Try again in a moment.") }
    Start-Sleep -Milliseconds 500
}
Start-Process "http://127.0.0.1:$($cfg.webPort)/login"
