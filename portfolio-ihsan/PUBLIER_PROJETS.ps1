# Cherche tes projets sur ton PC et les publie sur GitHub (compte Ihsan-ha)
# Lance-le, il te montre ce qu'il trouve et te demande confirmation par projet.
$ErrorActionPreference = 'Continue'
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
  if ($choix -notmatch '^[1-9][0-9]*$') { continue }
  $dossier = $trouves[[int]$choix - 1].FullName
  Push-Location $dossier
  if (-not (Test-Path README.md)) {
    "# $($projet.Nom)`n`n$($projet.Desc)`n" | Out-File README.md -Encoding utf8
  }
  git init; git add .; git commit -m "Ajout du projet $($projet.Nom)"; git branch -M main
  git remote remove origin 2>$null
  git remote add origin "https://github.com/Ihsan-ha/$($projet.Nom).git"
  Write-Host "Cree d'abord le depot vide $($projet.Nom) sur github.com/Ihsan-ha, puis appuie sur Entree"
  Read-Host
  git push -u origin main
  Pop-Location
}
Write-Host ""
Write-Host "Termine. Les depots publies apparaitront automatiquement dans ton portfolio."
