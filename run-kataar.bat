@echo off
:: Kataar Virtual Queue Manager - Phase 1 + Multi-Store
:: ====================================================
:: Run this batch file to build and start the project.
:: 
:: Prerequisites (already in this environment):
::   - JDK 17 at C:\Users\soham\AppData\Local\Temp\opencode\jdk17\jdk-17.0.21.1+2
::   - Maven 3.9.9 at C:\Users\soham\AppData\Local\Temp\opencode\maven\apache-maven-3.9.9\bin

set "PROJECT_DIR=D:\PROJECT DEV\Kataar---A-Smart-Virtual-Queue-Management-System"
set "JAVA_HOME=C:\Users\soham\AppData\Local\Temp\opencode\jdk17\jdk-17.0.21.1+2"
set "PATH=%JAVA_HOME%\bin;C:\Users\soham\AppData\Local\Temp\opencode\maven\apache-maven-3.9.9\bin;%PATH%"

echo.
echo ====================================================================
echo Kataar - Virtual Queue Management System
echo ====================================================================
echo.

:: Step 1: Build the project
echo Building Kataar...
cd /d "%PROJECT_DIR%"
call mvn -q -DskipTests package
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Build failed.
    echo.
    pause
    exit /b 1
)
echo.
echo Build successful.
echo.

:: Step 2: Start the server
echo Starting Kataar server...
echo The app will be available at http://localhost:8080
echo.
java -jar "%PROJECT_DIR%\target\kataar-0.0.1-SNAPSHOT.jar"

echo.
echo ====================================================================
echo Kataar has stopped.
echo ====================================================================
pause