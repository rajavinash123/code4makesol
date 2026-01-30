# 🚀 Code4Make Deployment Quick Start

## Choose Your Deployment Path

### Path 1: Free Cloud Hosting (Vercel + Render) ⭐ Easiest
Best for: Startups, small projects, no server costs
- **Frontend:** Vercel (free tier available)
- **Backend:** Render (free tier available)
- **Time:** 10 minutes
- **Cost:** $0/month (free tier) or $42+/month (pro)

**👉 [Complete Guide → VERCEL_RENDER_SETUP.md](VERCEL_RENDER_SETUP.md)**

### Path 2: Docker Hub + Self-Hosted Server
Best for: Full control, production-ready, unlimited scaling
- **Containerization:** Docker
- **Image Registry:** Docker Hub
- **CI/CD:** GitHub Actions
- **Auto-Deploy:** Watchtower
- **Time:** 30 minutes
- **Cost:** Server fees ($5-50+/month depending on provider)

**👉 [Complete Guide → DEPLOYMENT.md](DEPLOYMENT.md)**

### Path 3: Local Development
Best for: Testing locally before deployment
- **Setup:** Docker Compose
- **Time:** 5 minutes
- **Cost:** $0

**Steps:**
```bash
# 1. Copy environment file
cp .env.example .env

# 2. Start containers
docker compose up --build

# 3. Access application
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# MySQL: localhost:3306
```

---

## Recommended: Path 1 (Vercel + Render)

### 1️⃣ Deploy Frontend to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rajavinash123/code4make&project-name=code4make-frontend&root-directory=frontend&env=VITE_API_URL&envDescription=Backend%20API%20URL&envLink=https://code4make-backend.onrender.com)

**Takes ~3 minutes**

### 2️⃣ Deploy Backend to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/rajavinash123/code4make&branch=main)

**Takes ~5 minutes**

### 3️⃣ Connect Them Together

After both deploy:
- Copy Render backend URL
- Update Vercel environment variable `VITE_API_URL`
- Redeploy frontend

**Total time: 10-15 minutes** ✅

---

## Setup CI/CD (Auto-Deploy on Git Push)

For automated deployments on every code push:

### Option A: Using GitHub CLI (Easiest)
```bash
bash setup-github-secrets.sh
```

### Option B: Manual Setup
1. Go to GitHub → Settings → Secrets and Variables → Actions
2. Add these secrets:
   - `DOCKER_USERNAME` - Docker Hub username
   - `DOCKER_PASSWORD` - Docker Hub token
   - (Optional) `SERVER_HOST`, `SERVER_USER`, `SERVER_SSH_KEY` - for self-hosted

---

## Next Steps Checklist

- [ ] **Choose deployment path** (Vercel+Render recommended)
- [ ] **Deploy frontend** to Vercel (5 min)
- [ ] **Deploy backend** to Render (5 min)
- [ ] **Connect them** by updating environment variable (1 min)
- [ ] **Test the app** - check frontend can reach backend
- [ ] (Optional) **Set up CI/CD** for auto-deploy
- [ ] (Optional) **Add custom domain**
- [ ] (Optional) **Set up monitoring & backups**

---

## Troubleshooting

**Frontend deployed but shows blank page?**
- Check browser console (F12) for errors
- Verify `VITE_API_URL` environment variable is set correctly
- Check Vercel logs

**Backend deployed but frontend can't connect?**
- Verify Render backend URL is accessible
- Check CORS is enabled in backend
- Check `VITE_API_URL` matches your Render URL

**Need help?**
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for detailed guide
- Check [VERCEL_RENDER_SETUP.md](VERCEL_RENDER_SETUP.md) for step-by-step
- View GitHub workflow logs: https://github.com/rajavinash123/code4make/actions

---

## What's Configured for You

✅ Docker containerization (frontend & backend)
✅ GitHub Actions CI/CD pipeline
✅ Vercel configuration for frontend
✅ Render configuration for backend
✅ Auto-deployment with Watchtower (self-hosted)
✅ Environment templates (.env.example)
✅ Nginx reverse proxy for frontend
✅ MySQL/PostgreSQL database ready

---

**Ready to deploy? Start with [VERCEL_RENDER_SETUP.md](VERCEL_RENDER_SETUP.md)** 🎯
