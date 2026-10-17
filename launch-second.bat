@echo off
setlocal
cd /d "%~dp0"
if exist ".env.second" goto start
copy /y ".env.second.example" ".env.second" >nul
if errorlevel 1 exit /b 1
:start
call launch.bat ".env.second"
exit /b %errorlevel%
