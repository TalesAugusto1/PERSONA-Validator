<#
.SYNOPSIS
  Set up the Validator research scripts on Tales's Windows PC gnome-castle.

.DESCRIPTION
  Creates everything under G:\ai\validator (never on C:):
    G:\ai\validator\repo        clone of this repository (if not already there)
    G:\ai\validator\.venv       Python virtual environment
    G:\ai\validator\pip-cache   pip cache (PIP_CACHE_DIR), so C: caches are not filled
    G:\ai\validator\out         CSV outputs
    G:\ai\validator\tmp         TEMP/TMP for installs
  Needs Python 3.10+ already installed for the user (no admin rights needed or used).
  Does not install Python, does not change system settings, does not touch other G:\ai folders.

.EXAMPLE
  powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup-gnome-castle.ps1
  powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\setup-gnome-castle.ps1 -SmokeTest
#>
param(
    [string]$Root = "G:\ai\validator",
    [string]$RepoUrl = "https://github.com/TalesAugusto1/PERSONA-Validator.git",
    [switch]$SmokeTest
)

$ErrorActionPreference = "Stop"

function Fail($msg) { Write-Host "ERROR: $msg" -ForegroundColor Red; exit 1 }

if (-not (Test-Path "G:\")) { Fail "Drive G: not found. This setup only installs on G:." }

$venv  = Join-Path $Root ".venv"
$cache = Join-Path $Root "pip-cache"
$out   = Join-Path $Root "out"
$tmp   = Join-Path $Root "tmp"
$repo  = Join-Path $Root "repo"

foreach ($d in @($Root, $cache, $out, $tmp)) {
    if (-not (Test-Path $d)) { New-Item -ItemType Directory -Path $d | Out-Null }
}

# Keep caches and temp files on G: for this process only.
$env:PIP_CACHE_DIR = $cache
$env:TEMP = $tmp
$env:TMP = $tmp
$env:PYTHONUTF8 = "1"

# Find Python.
$py = $null
foreach ($cand in @("py", "python", "python3")) {
    $cmd = Get-Command $cand -ErrorAction SilentlyContinue
    if ($cmd) {
        try {
            $ver = & $cand --version 2>&1
            if ("$ver" -match "Python 3\.(\d+)") { $py = $cand; break }
        } catch { }
    }
}
if (-not $py) { Fail "Python 3 not found on PATH. Install Python 3.10+ for the current user, then rerun." }
Write-Host "Using Python: $py ($(& $py --version 2>&1))"

# Repository: use the folder this script lives in when it is inside a clone, else clone to G:\ai\validator\repo.
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$repoRoot = Split-Path -Parent $here
if (Test-Path (Join-Path $repoRoot "requirements.txt")) {
    $src = $repoRoot
} else {
    if (-not (Test-Path (Join-Path $repo "requirements.txt"))) {
        $git = Get-Command git -ErrorAction SilentlyContinue
        if (-not $git) { Fail "git not found and no local clone given." }
        & git clone $RepoUrl $repo
        if ($LASTEXITCODE -ne 0) { Fail "git clone failed." }
    }
    $src = $repo
}
Write-Host "Repository: $src"

# Virtual environment.
$vpy = Join-Path $venv "Scripts\python.exe"
if (-not (Test-Path $vpy)) {
    & $py -m venv $venv
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path $vpy)) { Fail "Could not create venv at $venv." }
}

& $vpy -m pip install --upgrade pip --disable-pip-version-check -q
& $vpy -m pip install -r (Join-Path $src "requirements.txt") --disable-pip-version-check -q
if ($LASTEXITCODE -ne 0) { Fail "pip install failed." }
Write-Host "Dependencies installed in $venv (pip cache: $cache)."

if ($SmokeTest) {
    Write-Host ""
    Write-Host "--- Smoke test: autocomplete ---"
    & $vpy (Join-Path $src "scripts\google_autocomplete.py") "como precificar doces" --format text
    Write-Host ""
    Write-Host "--- Smoke test: Play reviews ---"
    & $vpy (Join-Path $src "scripts\play_reviews.py") "com.mayrinck.receitas" --count 20 -o (Join-Path $out "smoke-play.csv")
    Write-Host ""
    Write-Host "--- Smoke test: Google Trends ---"
    & $vpy (Join-Path $src "scripts\google_trends.py") "precificar doces" "planilha de precificacao" --related --out-dir $out
    if ($LASTEXITCODE -eq 5) { Write-Host "Trends is rate-limited from this IP right now; retry later." -ForegroundColor Yellow }
}

Write-Host ""
Write-Host "Done. Run scripts with: $vpy $src\scripts\<script>.py ..."
