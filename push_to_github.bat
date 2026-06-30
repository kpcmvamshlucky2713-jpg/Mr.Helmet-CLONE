@echo off
echo =========================================
echo Git Push Automator
echo =========================================
echo.

echo 1. Staging and committing changes...
git add .
git commit -m "Update categories, add home to navbar, and fix contact form dropdowns"
git branch -M main
echo.

echo 2. Linking remote repository...
git remote add origin https://github.com/kpcmvamshlucky2713-jpg/Mr.Helmet-CLONE.git 2>nul
if %errorlevel% neq 0 (
    echo Remote 'origin' already exists. Updating its URL...
    git remote set-url origin https://github.com/kpcmvamshlucky2713-jpg/Mr.Helmet-CLONE.git
)
echo.

echo 3. Pushing code to GitHub...
git push -u origin main
echo.

echo =========================================
echo Process complete! Press any key to exit.
echo =========================================
pause
