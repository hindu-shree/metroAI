@echo off
echo ========================================================
echo   Starting MetroAI Platform (Backend + Frontend)
echo ========================================================
echo.

cd /d "%~dp0"

echo [1/3] Starting FastAPI Backend on port 8000...
start "MetroAI Backend (Port 8000)" cmd /k "cd /d %~dp0backend && python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"

timeout /t 2 /nobreak >nul

echo [2/3] Starting Vite Frontend on port 5173...
start "MetroAI Frontend (Port 5173)" cmd /k "cd /d %~dp0frontend && npm run dev"

timeout /t 3 /nobreak >nul

echo [3/3] Opening browser...
start http://127.0.0.1:5173/

echo.
echo ========================================================
echo   MetroAI is running!
echo   Frontend: http://127.0.0.1:5173/
echo   Backend:  http://127.0.0.1:8000/docs
echo ========================================================
echo Keep the backend and frontend terminal windows open.
pause
