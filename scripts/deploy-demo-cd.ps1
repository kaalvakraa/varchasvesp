param(
    [string]$DemoRoot = 'E:\Varchasv Demo',
    [Parameter(Mandatory = $true)][string]$StagedWeb,
    [Parameter(Mandatory = $true)][string]$StagedApi,
    [switch]$Apply
)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $DemoRoot).Path.TrimEnd('\')
if ($root -ne 'E:\Varchasv Demo') { throw 'This delivery is scoped to E:\Varchasv Demo' }
$stage = (Resolve-Path -LiteralPath $StagedWeb).Path.TrimEnd('\')
$api = (Resolve-Path -LiteralPath $StagedApi).Path
if (-not $stage.StartsWith($root + '\web-stage-cd-')) { throw 'Unexpected web staging path' }
$web = [IO.Path]::GetFullPath((Join-Path $root 'web'))
$stamp = [DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss')
$backup = [IO.Path]::GetFullPath((Join-Path $root ('web-backup-cd-' + $stamp)))
foreach ($candidate in @($web, $stage, $backup)) {
    if (-not $candidate.StartsWith($root + '\')) { throw 'Move target escapes installed demo' }
}
if (Test-Path -LiteralPath $backup) { throw 'Backup already exists' }
foreach ($required in @('apps/web/server.js', 'apps/web/.next/BUILD_ID', 'apps/web/.next/server/app-paths-manifest.json')) {
    if (-not (Test-Path -LiteralPath (Join-Path $stage $required))) { throw "Missing staged file: $required" }
}
$manifest = Get-Content -LiteralPath (Join-Path $stage 'apps/web/.next/server/app-paths-manifest.json') | ConvertFrom-Json
if (-not $manifest.'/(app)/inventory/availability/page') { throw 'Availability route missing from stage' }
$config = Get-Content -LiteralPath (Join-Path $root 'scripts/config.json') | ConvertFrom-Json
$busyPorts = Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object { $_.LocalPort -in @($config.apiPort, $config.webPort) }
if ($busyPorts) { throw 'Demo ports are in use. Stop only the verified Varchasv processes before applying.' }
$server = Join-Path $root 'server/server.mjs'
$oldHash = (Get-FileHash -LiteralPath $server -Algorithm SHA256).Hash.ToLowerInvariant()
$newHash = (Get-FileHash -LiteralPath $api -Algorithm SHA256).Hash.ToLowerInvariant()
$apiBackup = $server + '.cd-backup-' + $oldHash.Substring(0, 12)
Write-Output "Web backup: $backup"
Write-Output "API backup: $apiBackup"
Write-Output "Staged API SHA256: $newHash"
if (-not $Apply) { Write-Output 'Dry-run only. No installed files changed.'; exit 0 }
# All recursive move sources and targets were resolved and checked above. Retain the complete prior web tree.
Copy-Item -LiteralPath $server -Destination $apiBackup -Force
Move-Item -LiteralPath $web -Destination $backup
Move-Item -LiteralPath $stage -Destination $web
Copy-Item -LiteralPath $api -Destination $server -Force
$receipt = @{ appliedAtUtc = [DateTime]::UtcNow.ToString('o'); webBackup = $backup; apiBackup = $apiBackup; apiSha256 = $newHash; webBuildId = (Get-Content -LiteralPath (Join-Path $web 'apps/web/.next/BUILD_ID')).Trim() }
$receipt | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $root 'scripts/cd-delivery.json') -Encoding utf8
Write-Output 'Installed files updated. Startup and browser verification are still required.'
