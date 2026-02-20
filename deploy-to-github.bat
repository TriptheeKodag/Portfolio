@echo off
echo.
echo 🚀 Deploy Portfolio to GitHub
echo ===============================
echo.
echo This script will push your portfolio to GitHub
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing Git repository...
    git init
    echo ✅ Git initialized
    echo.
)

echo Step 1: Checking for changes...
git status
echo.

echo Step 2: Adding all files...
git add .
echo ✅ Files staged
echo.

echo Step 3: Creating commit...
git commit -m "Portfolio deployment - Tripthee Kodag"
echo ✅ Commit created
echo.

echo Step 4: Setting up GitHub remote...
echo.
echo 📌 IMPORTANT: First create a repository on GitHub!
echo    1. Go to: https://github.com/new
echo    2. Name: portfolio
echo    3. Keep it Public
echo    4. Don't initialize with README
echo    5. Click "Create repository"
echo.
pause
echo.

set /p GITHUB_URL="Paste your GitHub repository URL (e.g., https://github.com/TriptheeKodag/portfolio.git): "

if "%GITHUB_URL%"=="" (
    echo ❌ No URL provided. Exiting.
    pause
    exit /b 1
)

REM Remove existing origin if it exists
git remote remove origin 2>nul

echo Adding remote origin...
git remote add origin %GITHUB_URL%
echo ✅ Remote added
echo.

echo Step 5: Pushing to GitHub...
git branch -M main
git push -u origin main
echo.

if %errorlevel% == 0 (
    echo.
    echo ✅ SUCCESS! Your portfolio is on GitHub!
    echo.
    echo 📋 Next Steps:
    echo 1. Go to: https://vercel.com/signup
    echo 2. Sign up with GitHub
    echo 3. Click "Add New..." → "Project"
    echo 4. Import your portfolio repository
    echo 5. Add environment variable:
    echo    Name: NEXT_PUBLIC_WEB3FORMS_KEY
    echo    Value: 7089b125-93fa-46e8-8e6c-ffc2eb603eca
    echo 6. Click "Deploy"
    echo.
    echo 🎉 Your portfolio will be live in 2 minutes!
    echo.
) else (
    echo.
    echo ❌ Push failed. Common issues:
    echo - Make sure you created the GitHub repository first
    echo - Check your GitHub username/password
    echo - Verify the repository URL is correct
    echo.
)

pause
