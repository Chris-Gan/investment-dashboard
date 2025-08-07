# Development script for Angular app with hot reloading
Write-Host "Starting Angular development environment with hot reloading..." -ForegroundColor Green

# Build the Docker image
Write-Host "Building Docker image..." -ForegroundColor Yellow
docker-compose build

# Start the development server
Write-Host "Starting development server..." -ForegroundColor Yellow
Write-Host "The app will be available at: http://localhost:4200" -ForegroundColor Cyan
Write-Host "Hot reloading is enabled - your changes will be reflected automatically!" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the development server" -ForegroundColor Red

docker-compose up