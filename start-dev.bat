@echo off
echo Starting Carbon Footprint Tracker Development Environment...
echo.

echo Starting Backend Server...
cd backend
start "Backend Server" cmd /k "npm run dev"

echo.
echo Starting Frontend Development Server...
cd ../carbon-client
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Development servers are starting...
echo Backend will be available at: http://localhost:5001
echo Frontend will be available at: http://localhost:5173
echo.
pause
