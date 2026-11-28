@echo off
start "SIS Backend" cmd /k "%~dp0start-backend.bat"
start "SIS Frontend" cmd /k "%~dp0start-frontend.bat"
echo Backend: http://localhost:8080
echo Frontend: http://localhost:5173
