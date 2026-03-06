# Simple HTTP server using PowerShell - no Python or Node required
$port = 8080
$root = $PSScriptRoot

try {
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://localhost:$port/")
    $listener.Start()
} catch {
    Write-Host "Could not start server: $_" -ForegroundColor Red
    Write-Host "Try: Run as Administrator, or use VS Code Live Server" -ForegroundColor Yellow
    exit 1
}

Write-Host "Shopper Analytics Mockups - Local Server" -ForegroundColor Cyan
Write-Host "Open http://localhost:$port in your browser" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop" -ForegroundColor Gray
Write-Host ""

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $path = $request.Url.LocalPath -replace "/", [System.IO.Path]::DirectorySeparatorChar
    if ($path -eq "" -or $path -eq "\") { $path = "index.html" }
    $filePath = Join-Path $root $path.TrimStart("\")

    if (Test-Path $filePath -PathType Leaf) {
        $content = [System.IO.File]::ReadAllBytes($filePath)
        $ext = [System.IO.Path]::GetExtension($filePath)
        $contentTypes = @{
            ".html" = "text/html; charset=utf-8"
            ".css"  = "text/css; charset=utf-8"
            ".js"   = "application/javascript; charset=utf-8"
            ".json" = "application/json; charset=utf-8"
            ".ico"  = "image/x-icon"
            ".png"  = "image/png"
            ".jpg"  = "image/jpeg"
            ".svg"  = "image/svg+xml"
        }
        $response.ContentType = $contentTypes[$ext]
        if (-not $response.ContentType) { $response.ContentType = "application/octet-stream" }
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
    }
    else {
        $response.StatusCode = 404
        $buffer = [System.Text.Encoding]::UTF8.GetBytes("Not Found")
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
    }
    $response.Close()
}
