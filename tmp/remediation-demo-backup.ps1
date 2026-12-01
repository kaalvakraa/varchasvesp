$ErrorActionPreference = 'Stop'
. 'E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation\env.ps1'
$demoRoot = (Resolve-Path -LiteralPath 'E:\Varchasv Demo').Path
$cfg = Get-Content -LiteralPath (Join-Path $demoRoot 'scripts/config.json') | ConvertFrom-Json
$dbUri = [Uri]$cfg.ownerUrl
if ($dbUri.Host -notin @('localhost','127.0.0.1')) { throw 'Expected local installed demo database' }
$dbAuth = $dbUri.UserInfo.Split(':',2)
$env:PGPASSWORD = [Uri]::UnescapeDataString($dbAuth[1])
$backupDir = 'E:\varchasverp\.cache\demo-remediation-backup'
New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
$backupFile = Join-Path $backupDir ('demo-before-' + [DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss') + '.dump')
try {
  & 'C:\Program Files\Varchasv-Postgres\bin\pg_dump.exe' -h $dbUri.Host -p $dbUri.Port -U ([Uri]::UnescapeDataString($dbAuth[0])) -d $dbUri.AbsolutePath.TrimStart('/') -Fc -f $backupFile
  if ($LASTEXITCODE -ne 0) { throw 'Demo backup failed' }
  & 'C:\Program Files\Varchasv-Postgres\bin\pg_restore.exe' --list $backupFile | Set-Content -LiteralPath (Join-Path $backupDir 'backup-contents.txt')
  if ($LASTEXITCODE -ne 0) { throw 'Demo backup archive validation failed' }
  & 'C:\Program Files\Varchasv-Postgres\bin\psql.exe' -h $dbUri.Host -p $dbUri.Port -U ([Uri]::UnescapeDataString($dbAuth[0])) -d $dbUri.AbsolutePath.TrimStart('/') -X -A -t -c 'select count(*) as migrations, max(created_at) as latest from drizzle.__drizzle_migrations' | Set-Content -LiteralPath (Join-Path $backupDir 'migration-before.txt')
  [ordered]@{path=$backupFile;bytes=(Get-Item -LiteralPath $backupFile).Length;sha256=(Get-FileHash -LiteralPath $backupFile -Algorithm SHA256).Hash;validatedArchive=$true} | ConvertTo-Json | Tee-Object -FilePath (Join-Path $backupDir 'receipt.json')
} finally { Remove-Item Env:PGPASSWORD }
