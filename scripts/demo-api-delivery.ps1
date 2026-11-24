# API delivery to the installed demo: validated database backup, application backup, optional additive migration rehearsed on an isolated restored copy,
# replacement of server.mjs (and the migration bundle), parity check, rollback of the application files on failure.
# Use when a pass changes backend code (and at most additive migrations), not the web interface. Refuses to run while the demo's API or web port is occupied.
# Never prints configuration.
param(
 [Parameter(Mandatory)][string]$StagedApi,
 [string]$StagedMigrator,
 [string]$StagedMigrations,
 [string]$DemoRoot='E:\Varchasv Demo',
 [switch]$Apply
)
$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath $DemoRoot).Path.TrimEnd('\')
if($root -ne 'E:\Varchasv Demo'){throw 'Unexpected demo root'}
$api=(Resolve-Path -LiteralPath $StagedApi).Path
$source='E:\varchasverp'
if((& git -C $source branch --show-current).Trim() -ne 'main'){throw 'Delivery requires the main checkout'}
$cfg=Get-Content -LiteralPath (Join-Path $root 'scripts\config.json') | ConvertFrom-Json
if(Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object {$_.LocalPort -in @($cfg.apiPort,$cfg.webPort)}){throw 'Demo API or web port is occupied; stop only the verified demo processes first'}
$journal=Get-Content -LiteralPath (Join-Path $root 'migrations\meta\_journal.json') | ConvertFrom-Json
$sourceJournal=Get-Content -LiteralPath (Join-Path $source 'packages\db\migrations\meta\_journal.json') | ConvertFrom-Json
$migrating=($journal.entries[-1].tag -ne $sourceJournal.entries[-1].tag)
if($migrating){
 if(-not $StagedMigrator -or -not $StagedMigrations){throw 'Schema differs: pass -StagedMigrator and -StagedMigrations built from this source'}
 $migrator=(Resolve-Path -LiteralPath $StagedMigrator).Path
 $migrations=(Resolve-Path -LiteralPath $StagedMigrations).Path
 $stagedJournal=Get-Content -LiteralPath (Join-Path $migrations 'meta\_journal.json') | ConvertFrom-Json
 if($stagedJournal.entries[-1].tag -ne $sourceJournal.entries[-1].tag){throw 'Staged migrations do not match source'}
}
$stamp=[DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss')
$hash=(Get-FileHash -LiteralPath $api -Algorithm SHA256).Hash
$before=(Get-FileHash -LiteralPath (Join-Path $root 'server\server.mjs') -Algorithm SHA256).Hash
@{mode=if($Apply){'apply'}else{'dry-run'};installedApiSha256=$before;newApiSha256=$hash;installedSchema=$journal.entries[-1].tag;sourceSchema=$sourceJournal.entries[-1].tag;migrating=$migrating} | ConvertTo-Json
if(-not $Apply){return}

$dbUri=[Uri]$cfg.ownerUrl
if($dbUri.Host -notin @('localhost','127.0.0.1')){throw 'Expected local demo database'}
$dbName=$dbUri.AbsolutePath.TrimStart('/')
$pgBin='C:\Program Files\Varchasv-Postgres\bin'
$backupDir=Join-Path $source '.cache\demo-api-backup'
New-Item -ItemType Directory -Force -Path $backupDir | Out-Null
$dump=Join-Path $backupDir ("demo-before-api-$stamp.dump")
$ownerName=[Uri]::UnescapeDataString($dbUri.UserInfo.Split(':',2)[0])
$env:PGPASSWORD=$cfg.pgSuperPassword
$rehearsalEvidence=$null
try{
 & (Join-Path $pgBin 'pg_dump.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $dbName -Fc -f $dump
 if($LASTEXITCODE -ne 0){throw 'Database backup failed'}
 & (Join-Path $pgBin 'pg_restore.exe') --list $dump | Out-Null
 if($LASTEXITCODE -ne 0){throw 'Database backup is not a readable archive'}
 $dumpHash=(Get-FileHash -LiteralPath $dump -Algorithm SHA256).Hash
 @{path=$dump;bytes=(Get-Item -LiteralPath $dump).Length;sha256=$dumpHash;validatedArchive=$true} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $backupDir "receipt-$stamp.json") -Encoding utf8

 if($migrating){
  # Rehearsal: restore the backup into a separate database, migrate it, and require every existing table's row count to be unchanged.
  $rehearsal="varchasv_rehearsal_$($stamp.Replace('-',''))"
  & (Join-Path $pgBin 'createdb.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -O $ownerName $rehearsal
  if($LASTEXITCODE -ne 0){throw 'Rehearsal database could not be created'}
  & (Join-Path $pgBin 'pg_restore.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $rehearsal --exit-on-error $dump
  if($LASTEXITCODE -ne 0){throw 'Rehearsal restore failed'}
  $countSql="select 'select ' || quote_literal(tablename) || ', count(*) from ' || quote_ident(schemaname) || '.' || quote_ident(tablename) || ';' from pg_tables where schemaname='public' order by tablename"
  $queries=& (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $rehearsal -X -A -t -v ON_ERROR_STOP=1 -c $countSql
  if($LASTEXITCODE -ne 0 -or -not $queries){throw 'Rehearsal table inventory failed'}
  $countFile=Join-Path $backupDir "counts-$stamp.sql"; $queries | Set-Content -LiteralPath $countFile
  $countsBefore=& (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $rehearsal -X -A -t -v ON_ERROR_STOP=1 -f $countFile
  if($LASTEXITCODE -ne 0 -or @($countsBefore).Count -ne @($queries).Count){throw 'Rehearsal before-count evidence failed'}
  $rehearsalUri=[UriBuilder]$dbUri; $rehearsalUri.Path=$rehearsal
  $prev=$env:DATABASE_OWNER_URL
  try{ $env:DATABASE_OWNER_URL=$rehearsalUri.Uri.AbsoluteUri; & (Join-Path $root 'runtime\node.exe') $migrator; if($LASTEXITCODE -ne 0){throw 'Rehearsal migration failed; the installed database was not touched'} } finally { if($prev){$env:DATABASE_OWNER_URL=$prev}else{Remove-Item Env:DATABASE_OWNER_URL -ErrorAction SilentlyContinue} }
  $countsAfter=& (Join-Path $pgBin 'psql.exe') -h $dbUri.Host -p $dbUri.Port -U postgres -d $rehearsal -X -A -t -v ON_ERROR_STOP=1 -f $countFile
  if($LASTEXITCODE -ne 0 -or @($countsAfter).Count -ne @($countsBefore).Count){throw 'Rehearsal after-count evidence failed'}
  if(Compare-Object $countsBefore $countsAfter){throw 'Rehearsal changed existing table row counts; review before delivery'}
  $rehearsalEvidence=Join-Path $backupDir "rehearsal-$stamp.json"
  @{database=$rehearsal;schema=$sourceJournal.entries[-1].tag;existingTableCountsPreserved=$true;before=@($countsBefore);after=@($countsAfter)} | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $rehearsalEvidence -Encoding utf8
  "Rehearsal passed on $rehearsal (kept for inspection); existing table counts preserved."
 }
} finally {Remove-Item Env:PGPASSWORD -ErrorAction SilentlyContinue}

$appBackup=Join-Path $root ("delivery-backup-api-$stamp")
New-Item -ItemType Directory -Path $appBackup | Out-Null
Copy-Item -LiteralPath (Join-Path $root 'server\server.mjs') -Destination (Join-Path $appBackup 'server.mjs')
if($migrating){ Copy-Item -LiteralPath (Join-Path $root 'migrate') -Destination (Join-Path $appBackup 'migrate') -Recurse; Copy-Item -LiteralPath (Join-Path $root 'migrations') -Destination (Join-Path $appBackup 'migrations') -Recurse }
try{
 if($migrating){
  $hadOwner=Test-Path Env:DATABASE_OWNER_URL; $previousOwner=$env:DATABASE_OWNER_URL
  try{ $env:DATABASE_OWNER_URL=$cfg.ownerUrl; & (Join-Path $root 'runtime\node.exe') $migrator; if($LASTEXITCODE -ne 0){throw 'Installed demo migration failed; application files remain unchanged'} } finally { if($hadOwner){$env:DATABASE_OWNER_URL=$previousOwner}else{Remove-Item Env:DATABASE_OWNER_URL -ErrorAction SilentlyContinue} }
  Copy-Item -LiteralPath $migrator -Destination (Join-Path $root 'migrate\migrate.mjs') -Force
  foreach($child in Get-ChildItem -LiteralPath $migrations -Force){Copy-Item -LiteralPath $child.FullName -Destination (Join-Path $root 'migrations') -Recurse -Force}
 }
 Copy-Item -LiteralPath $api -Destination (Join-Path $root 'server\server.mjs') -Force
 if((Get-FileHash -LiteralPath (Join-Path $root 'server\server.mjs') -Algorithm SHA256).Hash -ne $hash){throw 'Installed API hash mismatch'}
} catch {
 Copy-Item -LiteralPath (Join-Path $appBackup 'server.mjs') -Destination (Join-Path $root 'server\server.mjs') -Force
 if($migrating){ Copy-Item -LiteralPath (Join-Path $appBackup 'migrate\migrate.mjs') -Destination (Join-Path $root 'migrate\migrate.mjs') -Force; foreach($child in Get-ChildItem -LiteralPath (Join-Path $appBackup 'migrations') -Force){Copy-Item -LiteralPath $child.FullName -Destination (Join-Path $root 'migrations') -Recurse -Force} }
 throw 'Delivery failed; previous application files restored. The database keeps any additive schema already applied; the validated backup is retained.'
}
@{appliedAt=[DateTime]::UtcNow.ToString('o');databaseBackup=$dump;databaseBackupSha256=$dumpHash;appBackup=$appBackup;previousApiSha256=$before;apiSha256=$hash;schema=$sourceJournal.entries[-1].tag;migrated=$migrating;rehearsalEvidence=$rehearsalEvidence;backendAcceptance='pending'} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $root 'scripts\api-delivery.json') -Encoding utf8
'Installed API delivered. Backend acceptance must still be recorded.'
