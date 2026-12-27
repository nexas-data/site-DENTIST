# Publica site-ul model pe dentist.nexas.ro, de pe calculatorul care gazduieste prezentarile.
# Rulare: powershell -ExecutionPolicy Bypass -File scripts/publica.ps1
# -Suprascrie: inlocuieste config.js de pe site chiar daca a fost editat direct acolo.
param([switch]$Suprascrie)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot)
$d = "$env:LOCALAPPDATA\NEXAS\prezentari"
$live = "$d\public\dentist"
$nou = "$d\nou-dentist"
$copie = Join-Path $d ('backup-dentist-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
$ultim = "$d\dentist-config-publicat.js"
$node = 'C:\Program Files\nodejs\node.exe'

function Server { Get-NetTCPConnection -LocalAddress 127.0.0.1 -LocalPort 8351 -State Listen -ErrorAction SilentlyContinue |
  Select-Object -First 1 | ForEach-Object { Get-CimInstance Win32_Process -Filter "ProcessId=$($_.OwningProcess)" } }
function Reporneste {
  $p = Server
  if ($p) { Stop-Process -Id $p.ProcessId -Force; Start-Sleep -Seconds 1 }
  Start-Process -WindowStyle Hidden -FilePath $node -ArgumentList 'serve.cjs' -WorkingDirectory $d
  Start-Sleep -Seconds 2
}
function Cod($gazda, $cale) { curl.exe -s -H "Host: $gazda.nexas.ro" -o NUL -w '%{http_code}' "http://127.0.0.1:8351/$cale" }

# Verificari inainte de orice schimbare
$p = Server
if (!$p -or $p.Name -ne 'node.exe' -or $p.CommandLine -notmatch 'serve\.cjs') { throw 'Pe portul 8351 nu ruleaza serverul prezentarilor (serve.cjs).' }
if (!$Suprascrie) {
  if (!(Test-Path $ultim) -or (Get-FileHash $ultim).Hash -ne (Get-FileHash "$live\config.js").Hash) {
    throw 'config.js de pe site a fost editat direct. Muta schimbarile in public/config.js, apoi ruleaza cu -Suprascrie.'
  }
}

$env:SITE_URL = 'https://dentist.nexas.ro'
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Construirea nu a reusit. Site-ul nu a fost schimbat.' }

if (Test-Path $nou) { Remove-Item -LiteralPath $nou -Recurse -Force }
Copy-Item -LiteralPath artifact -Destination $nou -Recurse
foreach ($f in 'robots.txt', 'sitemap.xml') { if (Test-Path "$live\$f") { Copy-Item -LiteralPath "$live\$f" -Destination $nou } }

# Schimbul: versiunea veche ramane in $copie
Move-Item -LiteralPath $live -Destination $copie
try {
  Move-Item -LiteralPath $nou -Destination $live
  Reporneste
  $cai = Get-ChildItem -LiteralPath $live -Recurse -File | Where-Object { $_.Extension -ne '.php' } |
    ForEach-Object { $_.FullName.Substring($live.Length + 1).Replace('\', '/') }
  foreach ($c in @('') + $cai) { $r = Cod 'dentist' $c; if ($r -ne '200') { throw "dentist/$c raspunde $r" } }
} catch {
  Write-Output "Revin la versiunea veche: $_"
  if (Test-Path $live) { Move-Item -LiteralPath $live -Destination "$d\esuat-dentist-$(Get-Date -Format 'yyyyMMdd-HHmmss')" }
  Move-Item -LiteralPath $copie -Destination $live
  Reporneste
  exit 1
}
Copy-Item -LiteralPath "$live\config.js" -Destination $ultim -Force
foreach ($s in 'electric', 'service', 'electrician', 'barber', 'detailing', 'catalog') { Write-Output "$s $(Cod $s '')" }
Write-Output "Publicat. Versiunea veche: $copie"
