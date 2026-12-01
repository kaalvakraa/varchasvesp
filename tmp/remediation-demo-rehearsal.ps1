$ErrorActionPreference='Stop'
. 'E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation\env.ps1'
$cfg=Get-Content -LiteralPath 'E:\Varchasv Demo\scripts\config.json' | ConvertFrom-Json
$dbUri=[Uri]$cfg.ownerUrl
if ($dbUri.Host -notin @('localhost','127.0.0.1')) {throw 'Expected local demo'}
$backupReceipt=Get-Content -LiteralPath 'E:\varchasverp\.cache\demo-remediation-backup\receipt.json' | ConvertFrom-Json
if ((Get-FileHash -LiteralPath $backupReceipt.path -Algorithm SHA256).Hash -ne $backupReceipt.sha256) {throw 'Backup hash mismatch'}
$cloneName='varchasv_remediation_20261122'
$pgBin='C:\Program Files\Varchasv-Postgres\bin'
$ownerName=[Uri]::UnescapeDataString($dbUri.UserInfo.Split(':',2)[0])
$env:PGPASSWORD=$cfg.pgSuperPassword
try {
  $existing=& (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d postgres -X -A -t -c "select 1 from pg_database where datname='$cloneName'"
  if ($LASTEXITCODE -ne 0) {throw 'Cannot inspect demo cluster'}
  if ($existing) {throw 'Rehearsal database already exists; retain it for inspection'}
  & (Join-Path $pgBin 'createdb.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -O $ownerName $cloneName
  if ($LASTEXITCODE -ne 0) {throw 'Clone creation failed'}
  & (Join-Path $pgBin 'pg_restore.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $cloneName --exit-on-error $backupReceipt.path
  if ($LASTEXITCODE -ne 0) {throw 'Clone restore failed'}
  $countSql="select 'select ' || quote_literal(tablename) || ', count(*) from ' || quote_ident(schemaname) || '.' || quote_ident(tablename) || ';' from pg_tables where schemaname='public' order by tablename"
  $countQueries=& (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $cloneName -X -A -t -c $countSql
  $countFile='E:\varchasverp\.cache\demo-remediation-backup\clone-counts.sql'
  $countQueries | Set-Content -LiteralPath $countFile
  & (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $cloneName -X -A -t -f $countFile | Set-Content -LiteralPath 'E:\varchasverp\.cache\demo-remediation-backup\clone-counts-before.txt'
  $cloneUri=[UriBuilder]$dbUri
  $cloneUri.Path=$cloneName
  $env:DATABASE_OWNER_URL=$cloneUri.Uri.AbsoluteUri
  & 'E:\Varchasv Demo\runtime\node.exe' 'E:\varchasverp\.cache\demo-remediation-stage\migrate\migrate.mjs'
  if ($LASTEXITCODE -ne 0) {throw 'Rehearsal migration failed'}
  & (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $cloneName -X -A -t -f $countFile | Set-Content -LiteralPath 'E:\varchasverp\.cache\demo-remediation-backup\clone-counts-after.txt'
  & (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $cloneName -X -A -t -c 'select count(*), max(created_at) from drizzle.__drizzle_migrations'
  $diff=Compare-Object (Get-Content -LiteralPath 'E:\varchasverp\.cache\demo-remediation-backup\clone-counts-before.txt') (Get-Content -LiteralPath 'E:\varchasverp\.cache\demo-remediation-backup\clone-counts-after.txt')
  if ($diff) {$diff | Format-Table; throw 'Existing table counts changed; review before deployment'}
  'Rehearsal restore and migration passed; existing table counts preserved.'
} finally {Remove-Item Env:PGPASSWORD; Remove-Item Env:DATABASE_OWNER_URL -ErrorAction SilentlyContinue}
