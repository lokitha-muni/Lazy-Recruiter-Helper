@echo off
echo ========================================
echo Lazy Recruiter Helper - Setup Script
echo ========================================
echo.

echo Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Failed to install root dependencies
    exit /b %errorlevel%
)

echo.
echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies
    exit /b %errorlevel%
)
cd ..

echo.
echo Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies
    exit /b %errorlevel%
)
cd ..

echo.
echo ========================================
echo Setup completed successfully!
echo ========================================
echo.
echo Next steps:
echo 1. (Optional) Add your OpenAI API key: run 'add-api-key.bat'
echo 2. Start the application: run 'npm start' or 'start.bat'
echo 3. Open http://localhost:5173 in your browser
echo.
pause
