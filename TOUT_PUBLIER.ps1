# 1) Corrige le portfolio (fichiers a la racine) et le pousse
# 2) Cherche SPA, SupSimulation, Zabbix, GLPI sur ton PC et les publie sur GitHub
$ErrorActionPreference = 'Continue'

Write-Host "=== Etape 1 : portfolio ===" -ForegroundColor Cyan
$pf = "$env:USERPROFILE\Downloads\portfolio-ihsan"
if (Test-Path "$pf\portfolio-ihsan\index.html") {
  Move-Item "$pf\portfolio-ihsan\*" $pf -Force
  if (Test-Path "$pf\portfolio-ihsan\.vscode") { Move-Item "$pf\portfolio-ihsan\.vscode" $pf -Force }
  Remove-Item "$pf\portfolio-ihsan" -Recurse -Force
  Write-Host "Fichiers remontes a la racine."
}
if (Test-Path "$pf\index.html") {
  Push-Location $pf
  git add -A
  git commit -m "Portfolio a la racine du depot"
  git push -f origin main
  Pop-Location
  Write-Host "Portfolio pousse. Active Pages : depot portfolio- > Settings > Pages > main > Save"
  Write-Host "Site : https://ihsan-ha.github.io/portfolio-/"
} else { Write-Host "Portfolio introuvable dans Downloads, etape sautee." }

Write-Host ""
Write-Host "=== Etape 2 : recherche de tes projets sur ton PC ===" -ForegroundColor Cyan
$projets = @(
  @{ Nom='spa-premier-site'; Motifs=@('*spa*'); Desc='Premier site realise en HTML et CSS uniquement (SUPINFO).' },
  @{ Nom='supsimulation'; Motifs=@('*supsimulation*','*1sgbd*'); Desc='Base de donnees 1SGBD : MCD, MLD, MPD, scripts SQL testes.' },
  @{ Nom='zabbix-supervision'; Motifs=@('*zabbix*'); Desc='Supervision Zabbix sur machine virtuelle VMware.' },
  @{ Nom='glpi-gestion-parc'; Motifs=@('*glpi*'); Desc='GLPI sur VMware : gestion de parc et tickets.' }
)
$racines = @("$env:USERPROFILE\Documents","$env:USERPROFILE\Desktop","$env:USERPROFILE\Downloads","C:\IA") |
  Where-Object { Test-Path $_ }
foreach ($projet in $projets) {
  $trouves = @()
  foreach ($racine in $racines) {
    foreach ($motif in $projet.Motifs) {
      $trouves += Get-ChildItem $racine -Directory -Recurse -Depth 4 -Filter $motif -ErrorAction SilentlyContinue |
        Where-Object { $_.FullName -notmatch '\\.git(\\|$)' }
    }
  }
  $trouves = @($trouves | Sort-Object FullName -Unique)
  Write-Host ""
  Write-Host "--- $($projet.Nom) : $($trouves.Count) dossier(s)" -ForegroundColor Yellow
  for ($i=0; $i -lt $trouves.Count; $i++) {
    $nb = (Get-ChildItem $trouves[$i].FullName -Recurse -File -ErrorAction SilentlyContinue | Measure-Object).Count
    Write-Host "  [$($i+1)] $($trouves[$i].FullName)  ($nb fichiers)"
  }
  if ($trouves.Count -eq 0) { Write-Host "  Rien trouve : dis a Muse ou est ce projet."; continue }
  $choix = Read-Host "Numero du dossier avec ton code complet a publier (0 = passer)"
  if ($choix -notmatch '^[1-9][0-9]*$' -or [int]$choix -gt $trouves.Count) { continue }
  $dossier = $trouves[[int]$choix - 1].FullName
  Write-Host "Cree le depot vide '$($projet.Nom)' sur github.com/Ihsan-ha (New, public, sans README), puis Entree"
  Read-Host
  Push-Location $dossier
  if (-not (Test-Path README.md)) {
    "# $($projet.Nom)`n`n$($projet.Desc)`n`nProjet realise en premiere annee a SUPINFO par Ihsan Bachir.`n" |
      Out-File README.md -Encoding utf8
  }
  git init; git add .; git commit -m "Ajout du projet $($projet.Nom)"; git branch -M main
  git remote remove origin 2>$null
  git remote add origin "https://github.com/Ihsan-ha/$($projet.Nom).git"
  git push -u origin main
  Pop-Location
  Write-Host "Publie : https://github.com/Ihsan-ha/$($projet.Nom)" -ForegroundColor Green
}
Write-Host ""
Write-Host "Termine. Chaque depot publie apparait automatiquement dans ton portfolio."
