@echo off
cd /d "%~dp0"
set "PATH=%CD%\work\node-v22.16.0-win-x64;%PATH%"
if not exist "node_modules\vite\bin\vite.js" (
  call npm.cmd ci --no-audit --no-fund
  if errorlevel 1 goto failed
)
call npm.cmd run dev -- --open --host localhost
if not errorlevel 1 exit /b
:failed
pause
