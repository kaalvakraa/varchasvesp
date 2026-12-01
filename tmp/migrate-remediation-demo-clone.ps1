$ErrorActionPreference='Stop'
. 'E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation\env.ps1'
$cfg=Get-Content -LiteralPath 'E:\Varchasv Demo\scripts\config.json' | ConvertFrom-Json
$clone=[UriBuilder]$cfg.ownerUrl
if($clone.Host -notin @('localhost','127.0.0.1')){throw 'Expected local demo cluster'}
$clone.Path='varchasv_remediation_20261122'
$env:DATABASE_OWNER_URL=$clone.Uri.AbsoluteUri
try {
 & 'E:\Varchasv Demo\runtime\node.exe' 'E:\varchasverp\.cache\demo-remediation-stage\migrate\migrate.mjs'
 if($LASTEXITCODE -ne 0){throw 'Clone migration failed'}
} finally {Remove-Item Env:DATABASE_OWNER_URL -ErrorAction SilentlyContinue}
