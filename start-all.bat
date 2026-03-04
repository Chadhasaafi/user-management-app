@echo off
echo ========================================
echo User Management System - Quick Start
echo ========================================
echo.

echo [1/3] Starting PostgreSQL with Docker...
docker-compose up -d
timeout /t 5 /nobreak > nul

echo.
echo [2/3] Starting Backend (Spring Boot)...
start cmd /k "cd backend && mvn spring-boot:run"
timeout /t 10 /nobreak > nul

echo.
echo [3/3] Starting Frontend (Angular)...
start cmd /k "cd frontend && npm install && ng serve"

echo.
echo ========================================
echo All services are starting!
echo ========================================
echo Backend will be available at: http://localhost:8080/api
echo Frontend will be available at: http://localhost:4200
echo.
echo Press any key to exit...
pause > nul
