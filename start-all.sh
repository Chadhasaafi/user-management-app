#!/bin/bash

echo "========================================"
echo "User Management System - Quick Start"
echo "========================================"
echo ""

echo "[1/3] Starting PostgreSQL with Docker..."
docker-compose up -d
sleep 5

echo ""
echo "[2/3] Starting Backend (Spring Boot)..."
cd backend
gnome-terminal -- bash -c "mvn spring-boot:run; exec bash" 2>/dev/null || \
xterm -e "mvn spring-boot:run" 2>/dev/null || \
osascript -e 'tell app "Terminal" to do script "cd '"$(pwd)"' && mvn spring-boot:run"' 2>/dev/null &
cd ..
sleep 10

echo ""
echo "[3/3] Starting Frontend (Angular)..."
cd frontend
gnome-terminal -- bash -c "npm install && ng serve; exec bash" 2>/dev/null || \
xterm -e "npm install && ng serve" 2>/dev/null || \
osascript -e 'tell app "Terminal" to do script "cd '"$(pwd)"' && npm install && ng serve"' 2>/dev/null &
cd ..

echo ""
echo "========================================"
echo "All services are starting!"
echo "========================================"
echo "Backend will be available at: http://localhost:8080/api"
echo "Frontend will be available at: http://localhost:4200"
echo ""
echo "Press Ctrl+C to exit..."
