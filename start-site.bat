@echo off
setlocal EnableExtensions DisableDelayedExpansion
chcp 65001 >nul
rem Use the bundled site relative to this file, even when launched from another folder.
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\start-site.ps1" %*
set "site_exit=%ERRORLEVEL%"
if not "%site_exit%"=="0" pause
exit /b %site_exit%
