$ErrorActionPreference='Stop'
. 'E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation\env.ps1'
$cfg=Get-Content -LiteralPath 'E:\Varchasv Demo\scripts\config.json' | ConvertFrom-Json
if(Get-NetTCPConnection -State Listen -LocalPort 4100,3100 -ErrorAction SilentlyContinue){throw 'Preview ports already in use'}
$cloneUrl=[UriBuilder]$cfg.appUrl
$cloneUrl.Path='varchasv_remediation_20261122'
$env:DATABASE_URL=$cloneUrl.Uri.AbsoluteUri
$env:APP_DATABASE_URL=$env:DATABASE_URL
$env:API_HOST='127.0.0.1'
$env:API_PORT='4100'
$env:WEB_ORIGIN='http://127.0.0.1:3100'
$env:SECRETS_KEY=$cfg.secretsKey
$env:NODE_ENV='development'
$env:COOKIE_SECURE='false'
foreach($key in @('SMTP_URL','WHATSAPP_TOKEN','WHATSAPP_PHONE_ID')){Remove-Item "Env:$key" -ErrorAction SilentlyContinue}
$logRoot='E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation'
$previewApi=Start-Process -FilePath 'E:\Varchasv Demo\runtime\node.exe' -ArgumentList 'E:\varchasverp\.cache\demo-remediation-stage\server\server.mjs' -WindowStyle Hidden -PassThru -WorkingDirectory 'E:\varchasverp' -RedirectStandardOutput (Join-Path $logRoot 'bundle-preview-api.log') -RedirectStandardError (Join-Path $logRoot 'bundle-preview-api-error.log')
$env:PORT='3100'
$env:HOSTNAME='127.0.0.1'
$env:API_URL='http://127.0.0.1:4100'
$previewWeb=Start-Process -FilePath 'E:\Varchasv Demo\runtime\node.exe' -ArgumentList '"E:\Varchasv Demo\web-stage-cd-remediation-20261122\apps\web\server.js"' -WindowStyle Hidden -PassThru -WorkingDirectory 'E:\varchasverp' -RedirectStandardOutput (Join-Path $logRoot 'bundle-preview-web.log') -RedirectStandardError (Join-Path $logRoot 'bundle-preview-web-error.log')
@{api=$previewApi.Id;web=$previewWeb.Id;database='varchasv_remediation_20261122';installedFilesChanged=$false} | ConvertTo-Json | Tee-Object -FilePath (Join-Path $logRoot 'bundle-preview-pids.json')
