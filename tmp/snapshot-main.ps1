$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath 'E:\varchasverp').Path.TrimEnd('\')
if((& git -C $root branch --show-current).Trim() -ne 'main'){throw 'Expected main'}
$tracked=(& git -c core.safecrlf=false -C $root diff --name-only -z HEAD) -join "`n"
$untracked=(& git -C $root ls-files --others --exclude-standard -z) -join "`n"
$paths=@(($tracked+$([char]0)+$untracked).Split([char]0) | Where-Object {$_} | Sort-Object -Unique)
$stamp=[DateTime]::UtcNow.ToString('yyyyMMdd-HHmmss')
$target=Join-Path $root ".cache\source-safety-main-$stamp.zip"
Add-Type -AssemblyName System.IO.Compression
$stream=[IO.File]::Open($target,[IO.FileMode]::CreateNew)
$archive=[IO.Compression.ZipArchive]::new($stream,[IO.Compression.ZipArchiveMode]::Create)
$saved=0;$deleted=@()
try{
 foreach($path in $paths){
  $absolute=[IO.Path]::GetFullPath((Join-Path $root $path))
  if(-not $absolute.StartsWith($root+'\') -or $path.StartsWith('.git/')){throw 'Snapshot path outside source tree'}
  if(-not [IO.File]::Exists($absolute)){$deleted+=$path;continue}
  [IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,$absolute,$path,[IO.Compression.CompressionLevel]::Optimal)|Out-Null
  $saved++
 }
 $entry=$archive.CreateEntry('SOURCE-SAFETY-MANIFEST.json')
 $writer=[IO.StreamWriter]::new($entry.Open())
 try{$writer.Write((@{head=(& git -C $root rev-parse HEAD).Trim();branch='main';savedFiles=$saved;deletedPaths=$deleted;createdAt=[DateTime]::UtcNow.ToString('o');scope='Modified tracked and untracked non-ignored files; dependencies, ignored configuration/caches and git history are not included'}|ConvertTo-Json -Depth 5))}finally{$writer.Dispose()}
}finally{$archive.Dispose();$stream.Dispose()}
$read=[IO.Compression.ZipFile]::OpenRead($target)
try{if($read.Entries.Count -ne $saved+1){throw 'Archive entry count mismatch'}}finally{$read.Dispose()}
$receipt=@{path=$target;files=$saved;bytes=(Get-Item -LiteralPath $target).Length;sha256=(Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash;validatedArchive=$true}
$receipt|ConvertTo-Json|Set-Content (Join-Path $root '.cache\source-safety-latest.json') -Encoding utf8
$receipt|ConvertTo-Json
