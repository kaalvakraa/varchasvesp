param(
 [string]$DemoRoot='E:\Varchasv Demo',
 [string]$StagedWeb='E:\Varchasv Demo\web-stage-cd-remediation-20261123',
 [switch]$Apply
)
$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath $DemoRoot).Path.TrimEnd('\')
if($root -ne 'E:\Varchasv Demo'){throw 'Unexpected demo root'}
$stage=(Resolve-Path -LiteralPath $StagedWeb).Path.TrimEnd('\')
if(-not $stage.StartsWith($root+'\web-stage-cd-')){throw 'Unexpected staged interface path'}
$source='E:\varchasverp'
if((& git -C $source branch --show-current).Trim() -ne 'main'){throw 'Delivery requires the main checkout'}
$bundle=Join-Path $source '.cache\demo-remediation-stage'
$api=(Resolve-Path -LiteralPath (Join-Path $bundle 'server\server.mjs')).Path
$migrator=(Resolve-Path -LiteralPath (Join-Path $bundle 'migrate\migrate.mjs')).Path
$migrations=(Resolve-Path -LiteralPath (Join-Path $bundle 'migrations')).Path
$journal=Get-Content -LiteralPath (Join-Path $migrations 'meta\_journal.json') | ConvertFrom-Json
if($journal.entries[-1].tag -ne '0192_stock_reporting_policy'){throw 'Unexpected migration manifest'}
foreach($required in @('apps\web\server.js','apps\web\.next\BUILD_ID','apps\web\.next\server\app-paths-manifest.json')){
 if(-not(Test-Path -LiteralPath (Join-Path $stage $required))){throw "Missing staged interface artifact: $required"}
}
$cfg=Get-Content -LiteralPath (Join-Path $root 'scripts\config.json') | ConvertFrom-Json
if(Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object {$_.LocalPort -in @($cfg.apiPort,$cfg.webPort)}){throw 'Demo ports are occupied; inspect and stop only verified demo processes first'}
$backupReceipt=Get-Content -LiteralPath (Join-Path $source '.cache\demo-remediation-backup\receipt.json') | ConvertFrom-Json
if((Get-FileHash -LiteralPath $backupReceipt.path -Algorithm SHA256).Hash -ne $backupReceipt.sha256){throw 'Database backup hash mismatch'}
$stamp=[DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss')
$backup=[IO.Path]::GetFullPath((Join-Path $root ('delivery-backup-remediation-'+$stamp)))
$web=[IO.Path]::GetFullPath((Join-Path $root 'web'))
$oldWeb=[IO.Path]::GetFullPath((Join-Path $backup 'web'))
$failedWeb=[IO.Path]::GetFullPath((Join-Path $backup 'failed-web'))
foreach($target in @($backup,$web,$oldWeb,$failedWeb,$stage)){
 if(-not $target.StartsWith($root+'\')){throw 'Move target escapes installed demo'}
}
$hash=(Get-FileHash -LiteralPath $api -Algorithm SHA256).Hash
$build=(Get-Content -LiteralPath (Join-Path $stage 'apps\web\.next\BUILD_ID')).Trim()
@{mode=if($Apply){'apply'}else{'dry-run'};backup=$backup;databaseBackup=$backupReceipt.path;apiSha256=$hash;buildId=$build;schema=$journal.entries[-1].tag} | ConvertTo-Json
if(-not $Apply){return}
New-Item -ItemType Directory -Path $backup | Out-Null
Copy-Item -LiteralPath (Join-Path $root 'server\server.mjs') -Destination (Join-Path $backup 'server.mjs')
Copy-Item -LiteralPath (Join-Path $root 'migrate') -Destination (Join-Path $backup 'migrate') -Recurse
Copy-Item -LiteralPath (Join-Path $root 'migrations') -Destination (Join-Path $backup 'migrations') -Recurse
Copy-Item -LiteralPath (Join-Path $root 'scripts\start-demo.ps1') -Destination (Join-Path $backup 'start-demo.ps1')
$hadOwner=Test-Path Env:DATABASE_OWNER_URL
$previousOwner=$env:DATABASE_OWNER_URL
try{
 $env:DATABASE_OWNER_URL=$cfg.ownerUrl
 & (Join-Path $root 'runtime\node.exe') $migrator
 if($LASTEXITCODE -ne 0){throw 'Installed demo migration failed; application files remain unchanged'}
} finally {
 if($hadOwner){$env:DATABASE_OWNER_URL=$previousOwner}else{Remove-Item Env:DATABASE_OWNER_URL -ErrorAction SilentlyContinue}
}
$moved=$false
try{
 # All recursive move sources/targets are resolved and bounded above; old trees are retained.
 Move-Item -LiteralPath $web -Destination $oldWeb
 $moved=$true
 Move-Item -LiteralPath $stage -Destination $web
 Copy-Item -LiteralPath $api -Destination (Join-Path $root 'server\server.mjs') -Force
 Copy-Item -LiteralPath $migrator -Destination (Join-Path $root 'migrate\migrate.mjs') -Force
 foreach($child in Get-ChildItem -LiteralPath $migrations -Force){Copy-Item -LiteralPath $child.FullName -Destination (Join-Path $root 'migrations') -Recurse -Force}
 Copy-Item -LiteralPath (Join-Path $source 'scripts\demo\start-demo.ps1') -Destination (Join-Path $root 'scripts\start-demo.ps1') -Force
 if((Get-FileHash -LiteralPath (Join-Path $root 'server\server.mjs') -Algorithm SHA256).Hash -ne $hash){throw 'Installed API hash mismatch'}
 $receipt=@{appliedAt=[DateTime]::UtcNow.ToString('o');backup=$backup;databaseBackup=$backupReceipt.path;databaseBackupSha256=$backupReceipt.sha256;apiSha256=$hash;webBuildId=$build;schema=$journal.entries[-1].tag;backendAcceptance='pending';browserChecks='excluded_by_owner'}
 $receipt | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $root 'scripts\remediation-delivery.json') -Encoding utf8
 'Installed demo updated; backend acceptance must still be recorded.'
}catch{
 if($moved){
  if(Test-Path -LiteralPath $web){Move-Item -LiteralPath $web -Destination $failedWeb}
  Move-Item -LiteralPath $oldWeb -Destination $web
 }
 Copy-Item -LiteralPath (Join-Path $backup 'server.mjs') -Destination (Join-Path $root 'server\server.mjs') -Force
 Copy-Item -LiteralPath (Join-Path $backup 'start-demo.ps1') -Destination (Join-Path $root 'scripts\start-demo.ps1') -Force
 Copy-Item -LiteralPath (Join-Path $backup 'migrate\migrate.mjs') -Destination (Join-Path $root 'migrate\migrate.mjs') -Force
 foreach($child in Get-ChildItem -LiteralPath (Join-Path $backup 'migrations') -Force){Copy-Item -LiteralPath $child.FullName -Destination (Join-Path $root 'migrations') -Recurse -Force}
 throw 'Application delivery failed; previous app files restored. Database retains its additive schema; the validated database backup is retained.'
}
