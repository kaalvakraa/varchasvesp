param([switch]$Staged)
$ErrorActionPreference='Stop'
if(Get-NetTCPConnection -State Listen -LocalPort 4188 -ErrorAction SilentlyContinue){throw 'Acceptance port occupied'}
. 'E:\varchasverp\.superpowers\sdd\2026-11-22-erp-trust-remediation\env.ps1'
$cfg=Get-Content -LiteralPath 'E:\Varchasv Demo\scripts\config.json'|ConvertFrom-Json
$url=[Uri]$cfg.appUrl
if($url.Host -notin @('localhost','127.0.0.1')){throw 'Local demo database only'}
$appUrl=[UriBuilder]$cfg.appUrl
if($Staged){
 $appUrl.Path='varchasv_api_accept_20261123'
 $owner=[UriBuilder]$cfg.ownerUrl;$owner.Path=$appUrl.Path
 $env:DATABASE_OWNER_URL=$owner.Uri.AbsoluteUri
 & 'E:\Varchasv Demo\runtime\node.exe' 'E:\varchasverp\.cache\demo-readiness-final-stage-20261124\migrate\migrate.mjs'
 if($LASTEXITCODE -ne 0){throw 'Acceptance clone migration failed'}
}
$env:DATABASE_URL=$appUrl.Uri.AbsoluteUri;$env:APP_DATABASE_URL=$env:DATABASE_URL;$env:SECRETS_KEY=$cfg.secretsKey
$env:API_HOST='127.0.0.1';$env:API_PORT='4188';$env:WEB_ORIGIN='http://127.0.0.1:3188';$env:COOKIE_SECURE='false';$env:NODE_ENV='development';$env:IDEMPOTENCY_REQUIRED='all'
foreach($key in @('SMTP_URL','WHATSAPP_TOKEN','WHATSAPP_PHONE_ID','CRON_SECRET')){Remove-Item "Env:$key" -ErrorAction SilentlyContinue}
$entry=if($Staged){'E:\varchasverp\.cache\demo-readiness-final-stage-20261124\server\server.mjs'}else{'E:\Varchasv Demo\server\server.mjs'}
$log='E:\varchasverp\.cache\readiness-installed-acceptance-server'
$p=Start-Process -FilePath 'E:\Varchasv Demo\runtime\node.exe' -ArgumentList ('"'+$entry+'"') -WorkingDirectory 'E:\varchasverp' -WindowStyle Hidden -PassThru -RedirectStandardOutput "$log.log" -RedirectStandardError "$log.err"
@{pid=$p.Id;entry=$entry;port=4188}|ConvertTo-Json|Set-Content 'E:\varchasverp\.cache\readiness-acceptance-pid.json'
for($i=0;$i -lt 50;$i++){try{if((Invoke-RestMethod 'http://127.0.0.1:4188/health' -TimeoutSec 1).ok){'Synthetic acceptance server ready';return}}catch{};if($p.HasExited){throw 'Acceptance server exited'};Start-Sleep -Milliseconds 200}
throw 'Acceptance server not ready'


