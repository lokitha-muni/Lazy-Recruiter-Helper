@echo off
echo ========================================
echo Lazy Recruiter Helper - Setup Verification
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
) else (
    echo [OK] Node.js is installed
    node --version
)

echo.
echo Checking npm installation...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed!
    pause
    exit /b 1
) else (
    echo [OK] npm is installed
    npm --version
)

echo.
echo Checking backend folder...
if exist "backend" (
    echo [OK] Backend folder exists
) else (
    echo [ERROR] Backend folder not found!
    pause
    exit /b 1
)

echo.
echo Checking frontend folder...
if exist "frontend" (
    echo [OK] Frontend folder exists
) else (
    echo [ERROR] Frontend folder not found!
    pause
    exit /b 1
)

echo.
echo Checking backend dependencies...
if exist "backend\node_modules" (
    echo [OK] Backend dependencies installed
) else (
    echo [WARNING] Backend dependencies not installed
    echo Run setup.bat to install dependencies
)

echo.
echo Checking frontend dependencies...
if exist "frontend\node_modules" (
    echo [OK] Frontend dependencies installed
) else (
    echo [WARNING] Frontend dependencies not installed
    echo Run setup.bat to install dependencies
)

echo.
echo Checking environment configuration...
if exist "backend\.env" (
    echo [OK] Environment file exists
    findstr /C:"OPENAI_API_KEY" backend\.env >nul
    if %errorlevel% equ 0 (
        findstr /C:"your_openai_api_key_here" backend\.env >nul
        if %errorlevel% equ 0 (
            echo [WARNING] OpenAI API key not configured
            echo Edit backend\.env to add your API key
        ) else (
            echo [OK] OpenAI API key configured
        )
    )
) else (
    echo [WARNING] Environment file not found
    echo Copy backend\.env.example to backend\.env
)

echo.
echo ========================================
echo Verification Complete!
echo ========================================
echo.
echo If all checks passed, you can start the application:
echo 1. Run start-backend.bat
echo 2. Run start-frontend.bat
echo 3. Open http://localhost:5173
echo.
pause
