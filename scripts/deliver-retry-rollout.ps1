# Coordinate the tested API migration/delivery with its retry-compatible installed interface and launcher.
param(
 [switch]$Apply,
 [string]$InterfaceStage='E:\Varchasv Demo\web-stage-cd-retry-20261124',
 [string]$ApiStage='E:\varchasverp\.cache\demo-retry-stage-20261124',
 [string]$ReportPath='E:\varchasverp\reports\panel-review-2026-11-22\retry-rollout-delivery.json'
)
$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath 'E:\Varchasv Demo').Path.TrimEnd('\')
$stage=(Resolve-Path -LiteralPath $InterfaceStage).Path.TrimEnd('\')
$bundle=(Resolve-Path -LiteralPath $ApiStage).Path
foreach($file in @('apps\web\server.js','apps\web\.next\BUILD_ID','apps\web\.next\server\app-paths-manifest.json')){
 if(-not(Test-Path -LiteralPath (Join-Path $stage $file))){throw 'Interface stage incomplete'}
}
$buildId=(Get-Content -LiteralPath (Join-Path $stage 'apps\web\.next\BUILD_ID')).Trim()
$stamp=[DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss')
$backup=[IO.Path]::GetFullPath((Join-Path $root "delivery-backup-retry-$stamp"))
$web=[IO.Path]::GetFullPath((Join-Path $root 'web'))
$oldWeb=[IO.Path]::GetFullPath((Join-Path $backup 'web'))
$failedWeb=[IO.Path]::GetFullPath((Join-Path $backup 'failed-web'))
foreach($path in @($stage,$backup,$web,$oldWeb,$failedWeb)){
 if(-not $path.StartsWith($root+'\')){throw 'Delivery target outside demo root'}
}
$starter='E:\varchasverp\scripts\demo\start-demo.ps1'
if((Get-Content -LiteralPath $starter -Raw) -notmatch "IDEMPOTENCY_REQUIRED = 'all'"){throw 'Launcher must require retry keys'}
& (Join-Path $PSScriptRoot 'demo-api-delivery.ps1') -StagedApi (Join-Path $bundle 'server\server.mjs') -StagedMigrator (Join-Path $bundle 'migrate\migrate.mjs') -StagedMigrations (Join-Path $bundle 'migrations') -Apply:$Apply
if(-not $Apply){'Dry run passed; compatible interface and mandatory-key launcher ready';return}
$apiReceipt=Get-Content -LiteralPath (Join-Path $root 'scripts\api-delivery.json') | ConvertFrom-Json
New-Item -ItemType Directory -Path $backup | Out-Null
Copy-Item -LiteralPath (Join-Path $root 'scripts\start-demo.ps1') -Destination (Join-Path $backup 'start-demo.ps1')
$moved=$false
try{
 Move-Item -LiteralPath $web -Destination $oldWeb
 $moved=$true
 Move-Item -LiteralPath $stage -Destination $web
 Copy-Item -LiteralPath $starter -Destination (Join-Path $root 'scripts\start-demo.ps1') -Force
 if((Get-FileHash -LiteralPath $starter).Hash -ne (Get-FileHash -LiteralPath (Join-Path $root 'scripts\start-demo.ps1')).Hash){throw 'Launcher parity mismatch'}
}catch{
 if($moved){if(Test-Path -LiteralPath $web){Move-Item -LiteralPath $web -Destination $failedWeb};Move-Item -LiteralPath $oldWeb -Destination $web}
 Copy-Item -LiteralPath (Join-Path $backup 'start-demo.ps1') -Destination (Join-Path $root 'scripts\start-demo.ps1') -Force
 Copy-Item -LiteralPath (Join-Path $apiReceipt.appBackup 'server.mjs') -Destination (Join-Path $root 'server\server.mjs') -Force
 throw 'Interface delivery failed; prior interface/API/launcher restored, additive schema and database backup retained'
}
$receipt=@{appliedAt=[DateTime]::UtcNow.ToString('o');apiSha256=$apiReceipt.apiSha256;schema=$apiReceipt.schema;databaseBackup=$apiReceipt.databaseBackup;databaseBackupSha256=$apiReceipt.databaseBackupSha256;apiBackup=$apiReceipt.appBackup;interfaceBackup=$backup;webBuildId=$buildId;rehearsalEvidence=$apiReceipt.rehearsalEvidence;mandatoryKeys='all_on_normal_launcher';browserChecks='excluded_by_owner';backendAcceptance='pending'}
$json=$receipt|ConvertTo-Json
$json|Set-Content -LiteralPath (Join-Path $root 'scripts\retry-rollout-delivery.json') -Encoding utf8
$json|Set-Content -LiteralPath $ReportPath -Encoding utf8
'Installed API, interface and mandatory-key launcher delivered; synthetic backend acceptance pending'
