@echo off
echo ====================================
echo Git Push Utility
echo ====================================
echo.

:: Ask for custom commit message
set /p commit_message="Enter commit message (or press Enter for default 'update'): "
if "%commit_message%"=="" set commit_message=update

echo.
echo Adding files...
git add .

echo.
echo Committing changes...
git commit -m "%commit_message%"

echo.
echo Pushing to GitHub...
git push

echo.
echo ====================================
echo Done!
echo ====================================
pause
