@echo off
echo ========================================
echo Add OpenAI API Key
echo ========================================
echo.
echo This script will help you add your OpenAI API key.
echo.
echo First, get your API key:
echo 1. Go to: https://platform.openai.com/api-keys
echo 2. Click "Create new secret key"
echo 3. Copy the key (starts with sk-)
echo.
echo ========================================
echo.

set /p apikey="Paste your OpenAI API key here: "

if "%apikey%"=="" (
    echo.
    echo [ERROR] No API key provided!
    pause
    exit /b 1
)

echo.
echo Updating backend/.env file...

powershell -Command "(Get-Content backend\.env) -replace 'OPENAI_API_KEY=.*', 'OPENAI_API_KEY=%apikey%' | Set-Content backend\.env"

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo [SUCCESS] API key added successfully!
    echo ========================================
    echo.
    echo Next steps:
    echo 1. Restart the backend server
    echo 2. The app will now use AI-powered analysis
    echo.
    echo To restart backend:
    echo - Press Ctrl+C in the backend terminal
    echo - Run: start-backend.bat
    echo.
) else (
    echo.
    echo [ERROR] Failed to update .env file
    echo Please manually edit backend/.env
)

pause
