#!/bin/bash

# Georgia Hiking Club - Build and Run Script
# This script helps you quickly build and test the application

set -e  # Exit on error

echo "🥾 Georgia Hiking Club - Demo Application"
echo "=========================================="
echo ""

# Function to check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        echo "❌ Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        echo "❌ Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    echo "✅ Docker and Docker Compose are installed"
}

# Function to check if Node.js is installed
check_node() {
    if ! command -v node &> /dev/null; then
        echo "⚠️  Node.js is not installed. You can still use Docker mode."
        return 1
    fi
    
    NODE_VERSION=$(node -v)
    echo "✅ Node.js $NODE_VERSION is installed"
    return 0
}

# Function to build and run with Docker
docker_mode() {
    echo ""
    echo "🐳 Building and running with Docker..."
    echo "======================================"
    
    # Stop any running containers
    docker-compose down 2>/dev/null || true
    
    # Build and start
    docker-compose up --build -d
    
    echo ""
    echo "✅ Application is running!"
    echo ""
    echo "📍 Access the application at: http://localhost:8080"
    echo ""
    echo "Demo Credentials (password: password123):"
    echo "  👤 Admin:  admin@hikingclub.com"
    echo "  👤 Leader: leader@hikingclub.com"
    echo "  👤 Member: member@hikingclub.com"
    echo ""
    echo "📝 To view logs: docker-compose logs -f"
    echo "🛑 To stop: docker-compose down"
    echo ""
}

# Function to run in development mode
dev_mode() {
    echo ""
    echo "💻 Running in development mode..."
    echo "================================="
    
    cd frontend
    
    # Check if node_modules exists
    if [ ! -d "node_modules" ]; then
        echo "📦 Installing dependencies..."
        npm install
    fi
    
    echo "🚀 Starting development server..."
    npm start
}

# Main menu
show_menu() {
    echo ""
    echo "Choose an option:"
    echo "  1) Docker mode (recommended for testing)"
    echo "  2) Development mode (requires Node.js)"
    echo "  3) Check status"
    echo "  4) Stop Docker containers"
    echo "  5) View logs"
    echo "  6) Clean Docker resources"
    echo "  0) Exit"
    echo ""
    read -p "Enter your choice [0-6]: " choice
    
    case $choice in
        1)
            check_docker
            docker_mode
            ;;
        2)
            if check_node; then
                dev_mode
            else
                echo "❌ Node.js is required for development mode"
                exit 1
            fi
            ;;
        3)
            echo ""
            echo "📊 Checking status..."
            docker-compose ps
            ;;
        4)
            echo ""
            echo "🛑 Stopping containers..."
            docker-compose down
            echo "✅ Containers stopped"
            ;;
        5)
            echo ""
            echo "📋 Viewing logs (Ctrl+C to exit)..."
            docker-compose logs -f
            ;;
        6)
            echo ""
            echo "🧹 Cleaning Docker resources..."
            docker-compose down -v
            docker system prune -f
            echo "✅ Cleanup complete"
            ;;
        0)
            echo "👋 Goodbye!"
            exit 0
            ;;
        *)
            echo "❌ Invalid choice"
            exit 1
            ;;
    esac
}

# Run the menu
show_menu
