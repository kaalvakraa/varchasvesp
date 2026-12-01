$ErrorActionPreference='Stop'
$sourceRoot=(Resolve-Path -LiteralPath 'E:\varchasverp\apps\web\.next\standalone').Path
$stageRoot='E:\Varchasv Demo\web-stage-cd-remediation-20261123'
if (Test-Path -LiteralPath $stageRoot) {throw 'Stage already exists; retain for inspection'}
if (-not $stageRoot.StartsWith('E:\Varchasv Demo\web-stage-cd-')) {throw 'Unexpected stage'}
New-Item -ItemType Directory -Path $stageRoot | Out-Null
foreach($child in Get-ChildItem -LiteralPath $sourceRoot -Force){Copy-Item -LiteralPath $child.FullName -Destination $stageRoot -Recurse -Force}
$stageNext=Join-Path $stageRoot 'apps\web\.next'
Copy-Item -LiteralPath 'E:\varchasverp\apps\web\.next\static' -Destination $stageNext -Recurse -Force
if(Test-Path -LiteralPath 'E:\varchasverp\apps\web\public'){Copy-Item -LiteralPath 'E:\varchasverp\apps\web\public' -Destination (Join-Path $stageRoot 'apps\web') -Recurse -Force}
Get-Content -LiteralPath (Join-Path $stageNext 'BUILD_ID')
'Web stage prepared; installed web unchanged.'
