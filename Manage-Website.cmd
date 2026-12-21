@echo off
cd /d "%~dp0"
set "NODE_PATH=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules"
echo MBZ local editor - close this window to stop.
node panel\server.cjs
if errorlevel 1 pause
