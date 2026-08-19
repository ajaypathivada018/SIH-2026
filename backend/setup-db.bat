@echo off
echo ===================================================
echo   SmartWard Database Setup ^& Verification (MySQL)
echo ===================================================
cd /d "%~dp0"

echo 1. Generating Prisma Client...
call npx prisma generate
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Prisma generate failed.
    pause
    exit /b %ERRORLEVEL%
)

echo 2. Pushing Schema to MySQL smartward_db...
call npx prisma db push
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Database push failed. Ensure MySQL is running and password in .env is correct.
    pause
    exit /b %ERRORLEVEL%
)

echo 3. Seeding Demo Wards and Users...
call npx prisma db seed
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Database seed failed.
    pause
    exit /b %ERRORLEVEL%
)

echo 4. Running Verification Test Suite...
call npx ts-node src/test-suite.ts

echo ===================================================
echo   SmartWard Backend is Ready!
echo   Start with: npm run dev
echo ===================================================
pause
