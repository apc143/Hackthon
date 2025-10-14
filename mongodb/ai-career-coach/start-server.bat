@echo off
echo Starting AI Career Coach...
cd /d "D:\Projects\hackthon\mongodb\ai-career-coach"
set PORT=3003
set NODE_ENV=development
echo Working directory: %CD%
echo Port: %PORT%
node src/app.js
pause