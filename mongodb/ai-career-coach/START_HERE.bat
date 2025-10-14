@echo off
title AI Career Coach Server
echo ===============================================
echo           AI CAREER COACH SERVER
echo ===============================================
echo.

echo Changing to AI Career Coach directory...
cd /d "%~dp0"
echo Current directory: %CD%
echo.

echo Setting environment variables...
set PORT=3003
set NODE_ENV=development
echo Port: %PORT%
echo Environment: %NODE_ENV%
echo.

echo Starting server...
echo Server will be available at: http://localhost:%PORT%
echo Press Ctrl+C to stop the server
echo.

node src/app.js

echo.
echo Server stopped.
pause