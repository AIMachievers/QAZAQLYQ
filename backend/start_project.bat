@echo off
echo =====================================
echo   Qazaqlyq - Starting Project
echo =====================================
echo.

REM Check if PostgreSQL is running
echo Checking PostgreSQL...
sc query postgresql-x64-14 | find "RUNNING" >nul
if errorlevel 1 (
    echo [ERROR] PostgreSQL is not running!
    echo Please start PostgreSQL service first.
    pause
    exit /b 1
)
echo [OK] PostgreSQL is running

echo.
echo Starting Backend Server...
start "Qazaqlyq Backend" cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver"

timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend Server...
start "Qazaqlyq Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo =====================================
echo   Project Started Successfully!
echo =====================================
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:5173
echo.
echo Admin Panel:
echo   Email: admin@qazaqlyq.kz
echo   Password: admin123
echo.
echo Press any key to exit...
pause >nul