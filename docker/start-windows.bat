@echo off
setlocal

set APP_NAME=portfolio-app
set IMAGE_NAME=portfolio-app
cd /d "%~dp0.."

echo Building Docker image %IMAGE_NAME%...
docker build -t %IMAGE_NAME% .
if errorlevel 1 exit /b 1

docker rm -f %APP_NAME% >nul 2>&1

if exist ".env" (
  echo Using .env file
  docker run --name %APP_NAME% --env-file .env -p 8000:8000 -v "%cd%\.cache\huggingface:/app/.cache/huggingface" %IMAGE_NAME%
) else (
  docker run --name %APP_NAME% -p 8000:8000 -v "%cd%\.cache\huggingface:/app/.cache/huggingface" %IMAGE_NAME%
)

echo.
echo Portfolio: http://localhost:8000
echo AI Chat:   http://localhost:8000/chat
echo Health:    http://localhost:8000/health

endlocal
