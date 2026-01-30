#!/bin/bash
# Quick deployment helper script

echo "🚀 Code4Make Deployment Helper"
echo "=============================="
echo ""
echo "Choose deployment option:"
echo "1) Deploy to Vercel (Frontend) + Render (Backend)"
echo "2) Deploy to Docker Hub + Self-Hosted Server"
echo "3) Local Docker Compose"
echo ""
read -p "Enter option (1-3): " option

case $option in
  1)
    echo ""
    echo "📦 Vercel + Render Deployment"
    echo "=============================="
    echo ""
    echo "Step 1: Deploy Frontend to Vercel"
    echo "URL: https://vercel.com/new/clone?repository-url=https://github.com/rajavinash123/code4make&project-name=code4make-frontend&root-directory=frontend&env=VITE_API_URL&envDescription=Backend%20API%20URL&envLink=https://code4make-backend.onrender.com"
    echo ""
    echo "Step 2: Deploy Backend to Render"
    echo "URL: https://render.com/deploy?repo=https://github.com/rajavinash123/code4make"
    echo ""
    echo "Step 3: After Render deployment, update Vercel with your backend URL"
    echo "Set VITE_API_URL environment variable to your Render backend URL"
    ;;
  2)
    echo ""
    echo "🐳 Docker Hub + Self-Hosted Deployment"
    echo "======================================"
    echo ""
    read -p "Enter Docker Hub username: " docker_user
    read -sp "Enter Docker Hub password: " docker_pass
    echo ""
    read -p "Enter server IP/domain: " server_host
    read -p "Enter server SSH user (default: ubuntu): " server_user
    server_user=${server_user:-ubuntu}
    echo ""
    echo "Set these GitHub Secrets:"
    echo "  DOCKER_USERNAME=$docker_user"
    echo "  DOCKER_PASSWORD=<your-token>"
    echo "  SERVER_HOST=$server_host"
    echo "  SERVER_USER=$server_user"
    echo "  SERVER_SSH_KEY=<your-private-key>"
    echo ""
    echo "Then commit and push to main branch to trigger deployment"
    ;;
  3)
    echo ""
    echo "🐳 Local Docker Compose"
    echo "======================"
    if [ ! -f .env ]; then
      echo "Creating .env file from .env.example..."
      cp .env.example .env
      echo "✅ .env created. Edit it with your configuration."
    fi
    echo ""
    echo "Starting containers..."
    docker compose up --build
    ;;
  *)
    echo "Invalid option"
    exit 1
    ;;
esac
