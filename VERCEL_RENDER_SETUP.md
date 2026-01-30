# Quick Vercel Deployment Guide

## Deploy Frontend to Vercel (5 minutes)

### Step 1: Click Deploy Button
Click the button below to start deployment:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rajavinash123/code4make&project-name=code4make-frontend&root-directory=frontend&env=VITE_API_URL&envDescription=Backend%20API%20URL&envLink=https://code4make-backend.onrender.com)

### Step 2: Connect GitHub Account
- Sign in with GitHub
- Authorize Vercel to access your repositories

### Step 3: Configure Deployment
- **Project Name:** `code4make-frontend` (or your choice)
- **Root Directory:** Select `frontend` from dropdown
- **Environment Variable:**
  - **Name:** `VITE_API_URL`
  - **Value:** `https://code4make-backend.onrender.com` (or your backend URL)

### Step 4: Deploy
- Click "Deploy"
- Wait for build to complete (~2-3 minutes)
- Visit your live site at `https://code4make-frontend.vercel.app`

---

## Deploy Backend to Render (5 minutes)

### Step 1: Click Deploy Button
Click the button below:

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/rajavinash123/code4make&branch=main)

### Step 2: Connect GitHub Account
- Sign in with GitHub
- Authorize Render to access your repositories

### Step 3: Configure Services

#### Backend Service
- **Name:** `code4make-backend`
- **Runtime:** Node
- **Build Command:** `npm install`
- **Start Command:** `node server.js`
- **Plan:** Free (or Pro for production)

#### Database Service
- **Name:** `code4make-db`
- **Database:** PostgreSQL or MySQL
- **Plan:** Free (or paid for production)

### Step 4: Set Environment Variables
Add these in Render dashboard:

```
DB_NAME=code4make
DB_USER=dbuser
DB_PASSWORD=your_strong_password
DB_HOST=your_render_postgres_host
DB_PORT=5432
JWT_SECRET=your_jwt_secret_min_32_chars
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=your_strong_password
NODE_ENV=production
```

### Step 5: Deploy
- Click "Create New Service"
- Wait for build (~3-5 minutes)
- Your backend will be live at `https://code4make-backend.onrender.com`

---

## Connect Frontend to Backend

After both are deployed:

1. Go to **Vercel Dashboard** → Your Frontend Project → Settings → Environment Variables
2. Update `VITE_API_URL` to your Render backend URL: `https://code4make-backend.onrender.com`
3. Redeploy frontend (Deployments → Redeploy)

---

## Verify Everything Works

1. Open your Vercel frontend URL
2. Try to:
   - View products (API call test)
   - Sign up / Login
   - Create/view blog posts
3. If any errors, check:
   - Browser console (F12)
   - Render logs: https://dashboard.render.com
   - Vercel logs: https://vercel.com/dashboard

---

## CI/CD Auto-Deploy Setup

To enable auto-deploy on every Git push:

### Add GitHub Secrets
Run this command (requires `gh` CLI):
```bash
bash setup-github-secrets.sh
```

Or manually add in GitHub:
Settings → Secrets and Variables → Actions

### Secrets Needed
- `DOCKER_USERNAME`: Your Docker Hub username
- `DOCKER_PASSWORD`: Your Docker Hub token
- (Optional) `SERVER_HOST`, `SERVER_USER`, `SERVER_SSH_KEY` for self-hosted

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Frontend can't reach backend | Check VITE_API_URL env var, ensure backend is running |
| 502 Bad Gateway | Backend crashed - check Render logs |
| CORS errors | Backend CORS settings may need update |
| Database connection fails | Check DB credentials match in .env |

---

## Cost Estimates (Monthly)

| Service | Free Tier | Pro |
|---------|-----------|-----|
| **Vercel Frontend** | $0 | $20+ |
| **Render Backend** | $0 | $7+ |
| **Render Database** | $0 | $15+ |
| **Total** | $0 | $42+ |

For production: Use Pro tiers + add monitoring/backups
