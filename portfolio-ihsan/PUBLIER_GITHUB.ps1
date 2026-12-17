# Publie le portfolio sur GitHub (compte Ihsan-ha) + GitHub Pages
# Prerequis : creer d'abord le depot vide "portfolio" sur github.com/Ihsan-ha
$ErrorActionPreference = 'Continue'
git init
git add .
git commit -m "Portfolio Ihsan Bachir"
git branch -M main
git remote remove origin 2>$null
git remote add origin https://github.com/Ihsan-ha/portfolio-.git
git push -u origin main
Write-Host ""
Write-Host "Ensuite sur GitHub : depot portfolio > Settings > Pages > Branch main > Save"
Write-Host "Site en ligne : https://ihsan-ha.github.io/portfolio-/"
