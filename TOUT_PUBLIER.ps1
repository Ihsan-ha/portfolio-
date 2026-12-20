# Publie le portfolio, puis propose de publier les projets.
# Les fichiers ne sont jamais deplaces ou supprimes par ce script.
$ErrorActionPreference = "Stop"

Write-Host "=== Etape 1 : publier le portfolio ===" -ForegroundColor Cyan
$dossierPortfolio = $PSScriptRoot
$dossierDuplique = Join-Path $dossierPortfolio "portfolio-ihsan"

if (Test-Path (Join-Path $dossierDuplique "index.html")) {
  Write-Warning "Un ancien dossier portfolio-ihsan existe. Il ne sera pas deplace ni supprime."
}

if (Test-Path (Join-Path $dossierPortfolio "index.html")) {
  & (Join-Path $dossierPortfolio "PUBLIER_GITHUB.ps1")
} else {
  Write-Warning "index.html est introuvable dans le dossier du script."
}

Write-Host ""
Write-Host "=== Etape 2 : publier les projets choisis ===" -ForegroundColor Cyan
& (Join-Path $dossierPortfolio "PUBLIER_PROJETS.ps1")

Write-Host ""
Write-Host "Termine. Les depots publies peuvent apparaitre sur ton portfolio."
