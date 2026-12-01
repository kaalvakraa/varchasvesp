$ErrorActionPreference='Stop'
. 'E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation\env.ps1'
$cfg = Get-Content -LiteralPath 'E:\Varchasv Demo\scripts\config.json' | ConvertFrom-Json
$receipt = Get-ChildItem 'E:\varchasverp\.cache\demo-api-backup\receipt-*.json' | Sort-Object Name | Select-Object -Last 1 | ForEach-Object { Get-Content $_.FullName | ConvertFrom-Json }
if ((Get-FileHash -LiteralPath $receipt.path -Algorithm SHA256).Hash -ne $receipt.sha256) { throw 'Backup hash mismatch' }
$dbUri = [Uri]$cfg.ownerUrl
$clone = 'varchasv_accept_c01c07'
$pgBin = 'C:\Program Files\Varchasv-Postgres\bin'
$ownerName = [Uri]::UnescapeDataString($dbUri.UserInfo.Split(':',2)[0])
$env:PGPASSWORD = $cfg.pgSuperPassword
try {
  $exists = & (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d postgres -X -A -t -c "select 1 from pg_database where datname='$clone'"
  if ($exists) { throw 'Acceptance clone already exists; retain it for inspection' }
  & (Join-Path $pgBin 'createdb.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -O $ownerName $clone
  & (Join-Path $pgBin 'pg_restore.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $clone --exit-on-error $receipt.path
  if ($LASTEXITCODE -ne 0) { throw 'Clone restore failed' }
} finally { Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue }
$ownerU = [UriBuilder]$dbUri; $ownerU.Path = $clone
$appU = [UriBuilder]([Uri]$cfg.appUrl); $appU.Path = $clone
$env:DATABASE_OWNER_URL = $ownerU.Uri.AbsoluteUri
$env:DATABASE_URL = $appU.Uri.AbsoluteUri
$env:SECRETS_KEY = $cfg.secretsKey
$env:API_HOST = '127.0.0.1'; $env:API_PORT = '4188'; $env:WEB_ORIGIN = 'http://127.0.0.1:3188'
$env:NODE_OPTIONS = '--dns-result-order=ipv4first'
$log = 'E:\varchasverp\.cache\accept-c01c07-server.log'
$p = Start-Process -FilePath 'E:\Varchasv Demo\runtime\node.exe' -ArgumentList '"E:\Varchasv Demo\server\server.mjs"' -RedirectStandardOutput $log -RedirectStandardError ($log + '.err') -PassThru -WindowStyle Hidden
@{ pid = $p.Id; port = 4188; clone = $clone } | ConvertTo-Json | Set-Content 'E:\varchasverp\.cache\accept-c01c07-pid.json'
for ($i = 0; $i -lt 40; $i++) { try { if ((Invoke-RestMethod 'http://127.0.0.1:4188/health' -TimeoutSec 2).ok) { break } } catch {}; Start-Sleep -Milliseconds 500 }
'ready pid=' + $p.Id
