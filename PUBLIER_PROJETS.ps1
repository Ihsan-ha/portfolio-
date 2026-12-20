# Cherche tes projets sur ton PC et les publie sur GitHub (compte Ihsan-ha)
# Lance-le, il te montre ce qu'il trouve et te demande confirmation par projet.
$ErrorActionPreference = 'Stop'
$projets = @(
  @{ Nom='spa-premier-site'; Motifs=@('*spa*'); Desc='Premier site realise en HTML et CSS uniquement (SUPINFO).' },
  @{ Nom='supsimulation';    Motifs=@('*supsimulation*','*1sgbd*'); Desc='Base de donnees 1SGBD : MCD, MLD, MPD, scripts SQL testes.' },
  @{ Nom='zabbix-supervision'; Motifs=@('*zabbix*'); Desc='Supervision Zabbix sur machine virtuelle VMware.' },
  @{ Nom='glpi-gestion-parc';  Motifs=@('*glpi*'); Desc='GLPI sur VMware : gestion de parc et tickets.' }
)
$racines = @("$env:USERPROFILE\Documents","$env:USERPROFILE\Desktop","$env:USERPROFILE\Downloads","C:\IA")
foreach ($projet in $projets) {
  $trouves = @()
  foreach ($racine in $racines) {
    if (Test-Path $racine) {
      foreach ($motif in $projet.Motifs) {
        $trouves += Get-ChildItem $racine -Directory -Recurse -Depth 3 -Filter $motif -ErrorAction SilentlyContinue
      }
    }
  }
  $trouves = $trouves | Sort-Object FullName -Unique
  Write-Host ""
  Write-Host "=== $($projet.Nom) : $($trouves.Count) dossier(s) trouve(s)"
  $trouves | ForEach-Object { Write-Host "  $($_.FullName)" }
  if ($trouves.Count -eq 0) { Write-Host "  Aucun dossier : projet a publier a la main ou dossier ailleurs."; continue }
  $choix = Read-Host "Numero du dossier a publier (0 = passer)"
  if ($choix -notmatch '^[1-9][0-9]*$' -or [int]$choix -gt $trouves.Count) { continue }
  $dossier = $trouves[[int]$choix - 1].FullName
  Push-Location $dossier
  if (-not (Test-Path README.md)) {
    "# $($projet.Nom)`n`n$($projet.Desc)`n" | Out-File README.md -Encoding utf8
  }
  if (-not (Test-Path ".git")) {
    git init
    git branch -M main
  }
  $branche = git branch --show-current
  if (-not $branche) {
    Write-Warning "Aucune branche Git active dans ce dossier."
    Pop-Location
    continue
  }
  $urlDepot = "https://github.com/Ihsan-ha/$($projet.Nom).git"
  $urlExistante = git remote get-url origin 2>$null
  if ($urlExistante -and $urlExistante -ne $urlDepot) {
    Write-Warning "Ce dossier est deja relie a un autre depot. Rien n'a ete remplace."
    Pop-Location
    continue
  }
  if (-not $urlExistante) {
    git remote add origin $urlDepot
    Write-Host "Cree le depot vide $($projet.Nom) sur GitHub, puis appuie sur Entree."
    Read-Host
  }

  git status --short
  $confirmation = Read-Host "Publier le contenu de ce dossier sur $urlDepot ? (oui/non)"
  if ($confirmation -ne "oui") {
    Write-Host "Projet ignore."
    Pop-Location
    continue
  }

  git add -A
  git diff --cached --quiet
  if ($LASTEXITCODE -eq 0) {
    Write-Host "Aucun nouveau changement a publier dans ce dossier."
    Pop-Location
    continue
  }

  git diff --cached --stat
  git commit -m "Ajout du projet $($projet.Nom)"
  git push -u origin $branche
  Pop-Location
}
Write-Host ""
Write-Host "Termine. Les depots publies apparaitront automatiquement dans ton portfolio."
