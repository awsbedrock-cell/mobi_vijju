# static-site-creation gate — Windows variant. Install as .git/hooks/pre-commit
# content: calls repo-root validate.ps1; FAIL = commit blocked.
$root = git rev-parse --show-toplevel
if ($LASTEXITCODE -ne 0) { exit 1 }
Set-Location (Join-Path $root 'mobi') -ErrorAction Stop
if (-not (Test-Path -LiteralPath './validate.ps1')) {
  Write-Output 'GATE FAIL — validate.ps1 missing from mobi/'
  exit 1
}
& powershell -NoProfile -ExecutionPolicy Bypass -File './validate.ps1'
exit $LASTEXITCODE
