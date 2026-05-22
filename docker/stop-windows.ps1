$ErrorActionPreference = "Stop"

$appName = "portfolio-app"

docker rm -f $appName *>$null

Write-Host "Stopped and removed container '$appName'."
