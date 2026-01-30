#!/bin/bash
# GitHub Setup Helper - Automates GitHub Secrets configuration for deployment

set -e

REPO="rajavinash123/code4make"
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}GitHub Deployment Setup Helper${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Check if gh CLI is installed
if ! command -v gh &> /dev/null; then
    echo -e "${YELLOW}GitHub CLI (gh) not found. Install from: https://cli.github.com${NC}"
    exit 1
fi

# Authenticate if needed
echo -e "${BLUE}Checking GitHub authentication...${NC}"
if ! gh auth status &> /dev/null; then
    echo -e "${YELLOW}Not authenticated. Running gh auth login...${NC}"
    gh auth login
fi

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Step 1: Docker Hub Setup${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
read -p "Enter Docker Hub username: " docker_username
read -sp "Enter Docker Hub password/token: " docker_password
echo ""

echo -e "${BLUE}Setting Docker Hub secrets...${NC}"
gh secret set DOCKER_USERNAME --body "$docker_username" --repo "$REPO"
gh secret set DOCKER_PASSWORD --body "$docker_password" --repo "$REPO"
echo -e "${GREEN}✅ Docker Hub secrets configured${NC}"

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Step 2: Self-Hosted Server Setup (Optional)${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
read -p "Do you have a self-hosted server? (y/n): " has_server

if [[ "$has_server" == "y" || "$has_server" == "Y" ]]; then
    read -p "Enter server IP/domain: " server_host
    read -p "Enter SSH username: " server_user
    read -p "Enter path to private SSH key: " ssh_key_path
    
    if [ ! -f "$ssh_key_path" ]; then
        echo -e "${YELLOW}SSH key not found at $ssh_key_path${NC}"
        exit 1
    fi
    
    ssh_key_content=$(cat "$ssh_key_path")
    
    echo -e "${BLUE}Setting server secrets...${NC}"
    gh secret set SERVER_HOST --body "$server_host" --repo "$REPO"
    gh secret set SERVER_USER --body "$server_user" --repo "$REPO"
    gh secret set SERVER_SSH_KEY --body "$ssh_key_content" --repo "$REPO"
    echo -e "${GREEN}✅ Server secrets configured${NC}"
    
    echo ""
    echo -e "${YELLOW}Next: SSH into your server and run:${NC}"
    echo "mkdir -p ~/code4make && cd ~/code4make"
    echo "git clone https://github.com/$REPO.git ."
    echo "cp .env.prod.example .env"
    echo "nano .env  # Edit with your database credentials"
    echo "docker compose -f docker-compose.prod.yml up -d"
fi

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Step 3: View Secrets${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo -e "${BLUE}Current secrets:${NC}"
gh secret list --repo "$REPO"

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}✅ GitHub Setup Complete!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "1. Push code to trigger GitHub Actions workflow"
echo "2. Images will be built and pushed to Docker Hub"
echo "3. If you have a server, it will auto-deploy"
echo ""
echo -e "${YELLOW}View workflow status:${NC}"
echo "https://github.com/$REPO/actions"
