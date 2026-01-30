# Deployment Guide

## ⚡ Quick Deploy (One-Click)

### Deploy Frontend to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rajavinash123/code4make&project-name=code4make-frontend&root-directory=frontend&env=VITE_API_URL&envDescription=Backend%20API%20URL&envLink=https://code4make-backend.onrender.com)

**Setup:**
1. Click the button above
2. Connect your GitHub repository
3. Set `VITE_API_URL` = `https://code4make-backend.onrender.com` (or your Render backend URL)
4. Deploy!

### Deploy Backend to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/rajavinash123/code4make&branch=main)

**Setup:**
1. Click the button above
2. Connect your GitHub repository
3. Fill in required environment variables (see below)
4. Create PostgreSQL or MySQL database
5. Deploy!

**Required Environment Variables for Backend:**
```
DB_NAME=code4make
DB_USER=your_db_user
DB_PASSWORD=your_strong_password
DB_HOST=your_render_postgres_host
JWT_SECRET=your_jwt_secret_min_32_chars
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password
```

---

## Local Development

Prerequisites:
- Docker and Docker Compose installed

Quick start:

1. Copy `.env.example` to `.env` and edit values:
```bash
cp .env.example .env
```

2. From the repository root run:
```bash
docker compose up --build
```

This starts MySQL, backend (port 5000), and frontend (port 3000).

---

## Production Deployment (Docker + Self-Hosted)

### Prerequisites
- A Linux server (Ubuntu 20.04+ recommended)
- Docker and Docker Compose installed
- Git access to your repository
- A Docker Hub account

### Setup Instructions

**1. Prepare your server:**

```bash
# SSH into your server
ssh user@your-server-ip

# Create deployment directory
mkdir -p ~/code4make && cd ~/code4make

# Clone your repository
git clone https://github.com/rajavinash123/code4make.git .

# Create production .env file
cat > .env << EOF
MYSQL_ROOT_PASSWORD=your_strong_root_password
DB_NAME=code4make
DB_USER=dbuser
DB_PASSWORD=your_strong_db_password
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_strong_admin_password
JWT_SECRET=your_very_long_random_jwt_secret
DOCKER_REGISTRY=docker.io
DOCKER_USERNAME=your_docker_hub_username
EOF

# Set proper permissions
chmod 600 .env
```

**2. Configure GitHub Secrets:**

In your GitHub repository settings → Secrets and Variables → Actions, add:

- `DOCKER_USERNAME`: Your Docker Hub username
- `DOCKER_PASSWORD`: Your Docker Hub personal access token (not your password!)
- `SERVER_HOST`: Your server's IP or domain
- `SERVER_USER`: SSH username (e.g., `ubuntu`, `root`)
- `SERVER_SSH_KEY`: Your private SSH key for the server (generate with `ssh-keygen`)

**3. Push to trigger automatic deployment:**

```bash
git push origin main
```

The workflow will:
1. Build frontend and backend images
2. Push to Docker Hub
3. SSH into your server
4. Pull latest images and restart containers
5. Watchtower auto-updates containers every 30 seconds

---

## Comparing Deployment Options

| Feature | Vercel/Render | Docker Hub + Self-Hosted |
|---------|--------------|--------------------------|
| **Cost** | Free tier available | Pay for server |
| **Setup Time** | 5 minutes | 30 minutes |
| **Scalability** | Limited free tier | Full control |
| **Database** | Managed (limited free) | Your choice |
| **SSL/TLS** | Automatic | Manual or Let's Encrypt |
| **Auto-deploy** | ✅ Yes | ✅ Yes (Watchtower) |
| **Best For** | Startups, small projects | Production, high traffic |

---

## Production Checklist

- [ ] Set strong, unique passwords in `.env`
- [ ] Configure DNS or domain to point to your server
- [ ] Set up SSL/TLS (Let's Encrypt) for HTTPS
- [ ] Configure firewall to allow ports 80, 443 (frontend) and 5000 (backend, internal only)
- [ ] Set up automated backups for database
- [ ] Monitor logs: `docker compose -f docker-compose.prod.yml logs -f`
- [ ] Test deployment: push a code change and verify automatic update
- [ ] Set up monitoring and alerting
