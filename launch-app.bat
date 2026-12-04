@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to run DzidzoEduPath.
  echo Install Node.js 18 or newer, then run this launcher again.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 exit /b 1
)

start "" http://localhost:3000
call npm run dev
pause
