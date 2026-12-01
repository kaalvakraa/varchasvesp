# Starts the installed API bundle against the migrated rehearsal copy (a restore of the pre-delivery backup, never the live demo database). Prints no configuration.
$ErrorActionPreference = 'Stop'
$cfg = Get-Content -LiteralPath 'E:\Varchasv Demo\scripts\config.json' | ConvertFrom-Json
$dbUri = [Uri]$cfg.ownerUrl
$pgBin = 'C:\Program Files\Varchasv-Postgres\bin'
$env:PGPASSWORD = $cfg.pgSuperPassword
try {
  $query = "select datname from pg_database where datname like 'varchasv_rehearsal_%' order by datname desc limit 1"
  $clone = (& (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d postgres -X -A -t -c $query)
} finally { Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue }
if (-not $clone) { throw 'No rehearsal database' }
$ownerUri = [UriBuilder]$dbUri; $ownerUri.Path = $clone
$appUri = [UriBuilder]([Uri]$cfg.appUrl); $appUri.Path = $clone
$env:DATABASE_OWNER_URL = $ownerUri.Uri.AbsoluteUri
$env:DATABASE_URL = $appUri.Uri.AbsoluteUri
$env:SECRETS_KEY = $cfg.secretsKey
$env:API_HOST = '127.0.0.1'; $env:API_PORT = '4187'; $env:WEB_ORIGIN = 'http://127.0.0.1:3187'
$env:NODE_OPTIONS = '--dns-result-order=ipv4first'
$log = 'E:\varchasverp\.cache\api-accept-server.log'
$p = Start-Process -FilePath 'E:\Varchasv Demo\runtime\node.exe' -ArgumentList '"E:\Varchasv Demo\server\server.mjs"' -RedirectStandardOutput $log -RedirectStandardError ($log + '.err') -PassThru -WindowStyle Hidden
@{ pid = $p.Id; port = 4187; clone = $clone } | ConvertTo-Json | Set-Content 'E:\varchasverp\.cache\api-accept-pid.json'
for ($i = 0; $i -lt 40; $i++) { try { if ((Invoke-RestMethod 'http://127.0.0.1:4187/health' -TimeoutSec 2).ok) { break } } catch { }; Start-Sleep -Milliseconds 500 }
'ready pid=' + $p.Id
