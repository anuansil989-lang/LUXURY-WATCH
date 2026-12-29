@echo off
title Push LUXURY WATCH Portfolio to GitHub
echo ========================================================
echo  Pushing LUXURY WATCH Portfolio to GitHub
echo  Repository: https://github.com/anuansil989-lang/LUXURY-WATCH.git
echo ========================================================
echo.
set "PATH=C:\Users\Ansil\AppData\Local\Microsoft\WinGet\Packages\Git.MinGit_Microsoft.Winget.Source_8wekyb3d8bbwe\cmd;%PATH%"
cd /d "%~dp0"

git push -u origin main

echo.
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] LUXURY WATCH was pushed to GitHub!
) else (
    echo [NOTE] Sign in via the GitHub browser prompt or enter your Personal Access Token.
)
echo.
pause
