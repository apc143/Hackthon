# AI Career Coach Server Startup Script
Write-Host "🚀 Starting AI Career Coach..." -ForegroundColor Green

# Set working directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath
Write-Host "📁 Working directory: $(Get-Location)" -ForegroundColor Cyan

# Set environment variables
$env:PORT = "3003"
$env:NODE_ENV = "development"
Write-Host "🔧 Port: $env:PORT" -ForegroundColor Yellow
Write-Host "🔧 Environment: $env:NODE_ENV" -ForegroundColor Yellow

# Check if Node.js is available
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Start the server
Write-Host "🌟 Starting server..." -ForegroundColor Magenta
try {
    node src/app.js
} catch {
    Write-Host "❌ Failed to start server: $_" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}