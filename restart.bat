@echo off
echo.
echo 🔄 Restarting Development Server...
echo ================================
echo.

echo Step 1: Stopping any running Node processes...
taskkill /F /IM node.exe >nul 2>&1
if %errorlevel% == 0 (
    echo ✅ Stopped previous server
) else (
    echo ℹ️  No previous server running
)

echo.
echo Step 2: Waiting 2 seconds...
timeout /t 2 /nobreak >nul

echo.
echo Step 3: Starting fresh server...
echo.
echo ▶️  Running: npm run dev
echo.
echo 📌 Your portfolio will be at: http://localhost:3000
echo 📧 Email is configured with Web3Forms!
echo.
echo ⏹️  Press Ctrl+C to stop the server
echo.
echo =====================================
echo.

npm run dev
