param([switch]$Installed)
$ErrorActionPreference='Stop'
. 'E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation\env.ps1'
if(Get-NetTCPConnection -State Listen -LocalPort 4100 -ErrorAction SilentlyContinue){throw 'API port is already occupied; inspect its owner before continuing'}
$cfg=Get-Content -LiteralPath 'E:\Varchasv Demo\scripts\config.json' | ConvertFrom-Json
$database=[UriBuilder]$cfg.appUrl
if($database.Host -notin @('localhost','127.0.0.1')){throw 'Expected local database'}
if(-not $Installed){$database.Path='varchasv_remediation_20261122'}
$env:DATABASE_URL=$database.Uri.AbsoluteUri
$env:APP_DATABASE_URL=$env:DATABASE_URL
$env:API_HOST='127.0.0.1';$env:API_PORT='4100';$env:WEB_ORIGIN='http://127.0.0.1:3100'
$env:NODE_ENV='development';$env:COOKIE_SECURE='false';$env:SECRETS_KEY=$cfg.secretsKey
foreach($key in @('SMTP_URL','WHATSAPP_TOKEN','WHATSAPP_PHONE_ID')){Remove-Item "Env:$key" -ErrorAction SilentlyContinue}
$name=if($Installed){'installed'}else{'staged'}
$entry=if($Installed){'E:\Varchasv Demo\server\server.mjs'}else{'E:\varchasverp\.cache\demo-remediation-stage\server\server.mjs'}
$logRoot='E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation'
$started=Start-Process -FilePath 'E:\Varchasv Demo\runtime\node.exe' -ArgumentList ('"'+$entry+'"') -WorkingDirectory 'E:\varchasverp' -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $logRoot ($name+'-api.log')) -RedirectStandardError (Join-Path $logRoot ($name+'-api-error.log'))
@{pid=$started.Id;entry=$entry;database=if($Installed){'installed-demo'}else{'restored-demo-copy'};externalSenders='disabled'} | ConvertTo-Json | Tee-Object -FilePath (Join-Path $logRoot ($name+'-api-pid.json'))
$deadline=(Get-Date).AddSeconds(30)
do {
 try {Invoke-RestMethod -Uri 'http://127.0.0.1:4100/health' -TimeoutSec 1 | Out-Null; return} catch {if($started.HasExited){throw 'API exited before readiness; inspect its error log'}}
 Start-Sleep -Milliseconds 200
} while((Get-Date) -lt $deadline)
throw 'API did not become ready within30seconds'
