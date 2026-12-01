$ErrorActionPreference='Stop'
$sourceRoot=(Resolve-Path -LiteralPath 'E:\varchasverp\apps\web\.next\standalone').Path
$stageRoot='E:\Varchasv Demo\web-stage-cd-readiness-20261124'
if(Test-Path -LiteralPath $stageRoot){throw 'Stage exists; preserve it'}
New-Item -ItemType Directory -Path $stageRoot | Out-Null
foreach($child in Get-ChildItem -LiteralPath $sourceRoot -Force){Copy-Item -LiteralPath $child.FullName -Destination $stageRoot -Recurse -Force}
Copy-Item -LiteralPath 'E:\varchasverp\apps\web\.next\static' -Destination (Join-Path $stageRoot 'apps\web\.next') -Recurse -Force
if(Test-Path -LiteralPath 'E:\varchasverp\apps\web\public'){Copy-Item -LiteralPath 'E:\varchasverp\apps\web\public' -Destination (Join-Path $stageRoot 'apps\web') -Recurse -Force}
'Retry-compatible interface stage prepared'

