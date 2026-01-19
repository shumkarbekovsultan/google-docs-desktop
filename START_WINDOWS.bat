@echo off
echo ========================================
echo Google Docs Desktop - Windows Setup
echo ========================================
echo.

echo Checking Node.js...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js not found!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Checking Rust...
where rustc >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Rust not found!
    echo Please install Rust from https://rustup.rs/
    pause
    exit /b 1
)

echo.
echo Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ========================================
echo Setup complete!
echo ========================================
echo.
echo To run in development mode:
echo   npm run tauri:dev
echo.
echo To build for Windows:
echo   npm run tauri:build:windows
echo.
pause
