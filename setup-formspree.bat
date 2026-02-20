@echo off
echo.
echo 🆓 Formspree Setup (100%% FREE - No Credit Card!)
echo ================================================
echo.
echo Formspree is COMPLETELY FREE with no payment required!
echo.
echo Quick Setup Steps:
echo 1. Go to: https://formspree.io/
echo 2. Click "Sign Up" (FREE account)
echo 3. Verify your email: tripthee.k.dev@gmail.com
echo 4. Click "+ New Form"
echo 5. Name: "Portfolio Contact"
echo 6. Copy your form endpoint URL
echo    (looks like: https://formspree.io/f/xyzabc123)
echo.
set /p FORMSPREE_URL="Paste your Formspree endpoint URL here: "
echo.

if "%FORMSPREE_URL%"=="" (
    echo ❌ No endpoint provided. Exiting.
    pause
    exit /b 1
)

echo NEXT_PUBLIC_FORMSPREE_ENDPOINT=%FORMSPREE_URL%> .env.local

echo.
echo ✅ Configuration saved to .env.local
echo.
echo Next steps:
echo 1. Restart your dev server:
echo    - Press Ctrl+C to stop
echo    - Run: npm run dev
echo 2. Test your contact form at http://localhost:3000
echo 3. Messages will arrive at tripthee.k.dev@gmail.com
echo.
echo Benefits:
echo ✅ 50 FREE submissions/month
echo ✅ No credit card required
echo ✅ Forever FREE
echo ✅ Spam protection included
echo.
echo 🎉 Setup complete!
echo.
pause
