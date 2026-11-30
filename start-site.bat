@echo off
setlocal
chcp 65001 >nul
rem PhyitE one-click launcher. Close the browser window to stop the server.
rem Optional: start-site.bat -Build
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\start-site.ps1" %*
if errorlevel 1 (
  echo.
  pause
  exit /b 1
)
