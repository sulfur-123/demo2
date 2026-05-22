@echo off
setlocal
cd /d "%~dp0.."

set "PY_CMD=python"
where python >nul 2>&1 || set "PY_CMD=C:\Users\Munisricharan\.local\bin\python3.11.exe"

if not exist ".venv\Scripts\python.exe" (
  echo Creating virtual environment .venv ...
  "%PY_CMD%" -m venv .venv
  if errorlevel 1 exit /b 1
)

echo Installing backend dependencies...
.venv\Scripts\python.exe -m pip install --upgrade pip
.venv\Scripts\pip.exe install -r backend\requirements.txt
if errorlevel 1 exit /b 1

echo.
echo Done. Select interpreter in Cursor/VS Code:
echo   .venv\Scripts\python.exe
echo.
endlocal
