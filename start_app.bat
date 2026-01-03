@echo off
echo Stopping old processes...
taskkill /F /IM python.exe >nul 2>&1
taskkill /F /IM node.exe >nul 2>&1
echo Starting AeroFlare System...

:: 1. Start Backend in a new window
start "AeroFlare Backend" cmd /k "cd backend && pip install -r requirements.txt && python main.py"

:: 2. Wait a few seconds for backend to init
timeout /t 5

:: 3. Start Frontend in a new window
start "AeroFlare Frontend" cmd /k "cd frontend && npm install && npm run dev"

echo.
echo ========================================================
echo App launched!
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173
echo.
echo If windows closed immediately, there was an error.
echo ========================================================
pause
