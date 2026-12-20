# Publie les changements du portfolio sur GitHub.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path ".git")) {
	throw "Ce dossier n'est pas un depot Git. Ouvre le bon dossier puis reessaie."
}

$branche = git branch --show-current
if (-not $branche) {
	throw "Aucune branche Git n'est active."
}

$depotDistant = git remote get-url origin 2>$null
if (-not $depotDistant) {
	throw "Aucun depot distant 'origin' n'est configure."
}

Write-Host "Dossier : $PSScriptRoot"
Write-Host "Branche : $branche"
Write-Host "Depot GitHub : $depotDistant"
git status --short

$confirmation = Read-Host "Publier ces changements sur GitHub ? (oui/non)"
if ($confirmation -ne "oui") {
	Write-Host "Publication annulee."
	return
}

git add -A
if ($LASTEXITCODE -ne 0) {
	throw "Impossible de preparer les fichiers."
}

git diff --cached --quiet
if ($LASTEXITCODE -eq 0) {
	Write-Host "Aucun changement a publier."
	return
}

git diff --cached --stat
git commit -m "Mise a jour du portfolio"
if ($LASTEXITCODE -ne 0) {
	throw "Le commit a echoue."
}

git push -u origin $branche
if ($LASTEXITCODE -ne 0) {
	throw "La publication a echoue. Verifie la connexion et le depot distant."
}

Write-Host "Portfolio publie sur GitHub."
