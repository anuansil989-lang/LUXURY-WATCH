@echo off
echo Starting LUXURY WATCH Portfolio...
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Launching dev server at http://localhost:5173
call npm run dev
pause
