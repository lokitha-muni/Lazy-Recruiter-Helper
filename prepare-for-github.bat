@echo off
echo ========================================
echo Preparing Project for GitHub
echo ========================================
echo.

echo Checking for sensitive files...
echo.

REM Check if .env exists and warn
if exist "backend\.env" (
    echo [WARNING] backend\.env file found!
    echo This file contains secrets and should NOT be committed.
    echo.
    findstr /C:"OPENAI_API_KEY" backend\.env >nul
    if %errorlevel% equ 0 (
        findstr /C:"your_openai_api_key_here" backend\.env >nul
        if %errorlevel% neq 0 (
            echo [ALERT] Real API key detected in backend\.env
            echo This file is in .gitignore and will NOT be committed.
            echo.
        )
    )
    
    findstr /C:"AWS_ACCESS_KEY_ID" backend\.env >nul
    if %errorlevel% equ 0 (
        findstr /C:"your_aws_access_key_here" backend\.env >nul
        if %errorlevel% neq 0 (
            echo [ALERT] Real AWS credentials detected in backend\.env
            echo This file is in .gitignore and will NOT be committed.
            echo.
        )
    )
)

echo Verifying .gitignore...
if exist ".gitignore" (
    findstr /C:".env" .gitignore >nul
    if %errorlevel% equ 0 (
        echo [OK] .gitignore contains .env
    ) else (
        echo [ERROR] .gitignore missing .env entry!
        pause
        exit /b 1
    )
) else (
    echo [ERROR] .gitignore file not found!
    pause
    exit /b 1
)

echo.
echo Checking .env.example...
if exist "backend\.env.example" (
    findstr /C:"your_openai_api_key_here" backend\.env.example >nul
    if %errorlevel% equ 0 (
        echo [OK] .env.example has placeholder values
    ) else (
        echo [WARNING] .env.example may contain real values!
    )
) else (
    echo [WARNING] backend\.env.example not found
)

echo.
echo ========================================
echo Security Check Complete
echo ========================================
echo.

echo Files that WILL be committed:
echo   ✓ Source code (.js, .jsx, .css)
echo   ✓ Documentation (.md files)
echo   ✓ Configuration templates (.env.example)
echo   ✓ Scripts (.bat files)
echo   ✓ .kiro/ folder (project settings)
echo.

echo Files that will NOT be committed:
echo   ✗ .env files (secrets)
echo   ✗ node_modules/ (dependencies)
echo   ✗ AWS credentials
echo   ✗ API keys
echo.

echo ========================================
echo Next Steps:
echo ========================================
echo.
echo 1. Review files to commit:
echo    git status
echo.
echo 2. Verify no secrets:
echo    git status ^| findstr ".env"
echo    (should show nothing)
echo.
echo 3. Initialize Git (if not done):
echo    git init
echo.
echo 4. Add files:
echo    git add .
echo.
echo 5. Commit:
echo    git commit -m "Initial commit"
echo.
echo 6. Create GitHub repo and push:
echo    git remote add origin https://github.com/YOUR_USERNAME/lazy-recruiter-helper.git
echo    git branch -M main
echo    git push -u origin main
echo.
echo ========================================
echo.

pause
