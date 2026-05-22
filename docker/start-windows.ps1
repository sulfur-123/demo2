$ErrorActionPreference = "Stop"

$appName = "portfolio-app"
$imageName = "portfolio-app"
$rootDir = Resolve-Path "$PSScriptRoot\.."
$envFile = Join-Path $rootDir ".env"

Write-Host "Building Docker image '$imageName'..."
docker build -t $imageName $rootDir

docker rm -f $appName *>$null

$runArgs = @(
    "run",
    "--name", $appName,
    "-p", "8000:8000",
    "-v", "${rootDir}\.cache\huggingface:/app/.cache/huggingface"
)

if (Test-Path $envFile) {
    Write-Host "Using env file: $envFile"
    $runArgs += @("--env-file", $envFile)
}

$runArgs += $imageName

Write-Host "Starting container '$appName' on http://localhost:8000 ..."
docker @runArgs

Write-Host ""
Write-Host "Portfolio: http://localhost:8000"
Write-Host "AI Chat:   http://localhost:8000/chat"
Write-Host "Health:    http://localhost:8000/health"
