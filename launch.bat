@echo off
setlocal
cd /d "%~dp0"
set "NEON_ENV_FILE=.env"
if not "%~1"=="" set "NEON_ENV_FILE=%~1"
if exist "%NEON_ENV_FILE%" goto environment_ready
if not "%NEON_ENV_FILE%"==".env" goto missing_config
copy /y ".env.example" ".env" >nul
if errorlevel 1 goto failed
:environment_ready
if exist ".venv\Scripts\python.exe" goto install
py -3.12 -m venv .venv
if not errorlevel 1 goto install
python -c "import sys; assert sys.version_info >= (3,12)"
if errorlevel 1 goto python_missing
python -m venv .venv
if errorlevel 1 goto failed
:install
".venv\Scripts\python.exe" -m pip install --disable-pip-version-check -r requirements.txt
if errorlevel 1 goto failed
if exist "reports\research.json" goto start
".venv\Scripts\python.exe" -m neonquant research
if errorlevel 1 goto failed
:start
".venv\Scripts\python.exe" -m neonquant serve --browser --env-file "%NEON_ENV_FILE%"
if errorlevel 1 goto failed
exit /b 0
:missing_config
echo The selected .env file is missing. No other account keys were loaded.
goto failed
:python_missing
echo Install Python 3.12 from python.org and select Add python.exe to PATH.
:failed
echo Startup stopped. Read the error above. No trading is armed automatically.
pause
exit /b 1
