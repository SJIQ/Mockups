# Basic functionality test - validates file structure and content
# Run: .\test-basic.ps1

$baseDir = $PSScriptRoot
$passed = 0
$failed = 0

function Test-Check {
    param([string]$Name, [scriptblock]$Check)
    try {
        & $Check
        Write-Host "  OK: $Name" -ForegroundColor Green
        $script:passed++
    } catch {
        Write-Host "  FAIL: $Name - $_" -ForegroundColor Red
        $script:failed++
    }
}

Write-Host "`n1. File structure" -ForegroundColor Cyan
$requiredFiles = @(
    'index.html', 'gains-loss.html', 'cross-shop.html', 'segment-profiling.html',
    'trial-repeat.html', 'repertoire.html', 'loyalty.html', 'substitutability.html',
    'css\styles.css', 'js\nav.js', 'js\data.js', 'js\charts.js', 'README.md'
)
foreach ($f in $requiredFiles) {
    Test-Check "File exists: $f" { if (-not (Test-Path (Join-Path $baseDir $f))) { throw "Missing" } }
}

Write-Host "`n2. HTML structure" -ForegroundColor Cyan
foreach ($file in @('index.html', 'gains-loss.html', 'cross-shop.html')) {
    $html = Get-Content (Join-Path $baseDir $file) -Raw
    Test-Check "$file has nav placeholder" { if ($html -notmatch 'nav-sidebar-placeholder') { throw "Missing" } }
    Test-Check "$file has data.js" { if ($html -notmatch 'js/data\.js') { throw "Missing" } }
    Test-Check "$file has nav.js" { if ($html -notmatch 'js/nav\.js') { throw "Missing" } }
    Test-Check "$file has initNav" { if ($html -notmatch 'initNav') { throw "Missing" } }
}

Write-Host "`n3. Mock data structure" -ForegroundColor Cyan
$dataJs = Get-Content (Join-Path $baseDir 'js\data.js') -Raw
$requiredKeys = @('dashboard', 'gainsLoss', 'crossShop', 'segmentProfiling', 'trialRepeat', 'repertoire', 'loyalty', 'substitutability')
foreach ($key in $requiredKeys) {
    Test-Check "MOCK_DATA.$key" { if ($dataJs -notmatch "$key\s*:") { throw "Missing $key" } }
}

Write-Host "`n4. CDN dependencies" -ForegroundColor Cyan
$indexHtml = Get-Content (Join-Path $baseDir 'index.html') -Raw
Test-Check "ApexCharts CDN" { if ($indexHtml -notmatch 'apexcharts') { throw "Missing" } }
Test-Check "Tailwind CDN" { if ($indexHtml -notmatch 'tailwindcss') { throw "Missing" } }

Write-Host "`n---" -ForegroundColor Cyan
Write-Host "Passed: $passed, Failed: $failed"
if ($failed -gt 0) { exit 1 }
