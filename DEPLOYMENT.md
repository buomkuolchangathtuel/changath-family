# Deploy & Share Your Community Information System

There are **two different links** people can use:

| Link type | Example | What people get |
|-----------|---------|-----------------|
| **GitHub (code)** | `https://github.com/yourname/community-village` | Source code only — they must install and run it themselves |
| **Live website** | `https://your-app.vercel.app` | They open the link and use the app in the browser |

To **send a link your people can click and use**, you need **GitHub + cloud hosting** (free tiers below).

---

## Part 1 — Put code on GitHub

### Step 1: Install Git

Download and install: https://git-scm.com/download/win  
Restart VS Code / PowerShell after installing.

Check:
```powershell
git --version
```

### Step 2: Create a GitHub account and repository

1. Go to https://github.com and sign up / log in.
2. Click **+** → **New repository**.
3. Name: `community-village` (or any name).
4. Choose **Private** (recommended for dissertation) or **Public**.
5. Do **not** add README (you already have one).
6. Click **Create repository**.
7. Copy the repo URL, e.g. `https://github.com/YOUR_USERNAME/community-village.git`

### Step 3: Upload your project

In PowerShell:

```powershell
cd c:\community-village

git init
git add .
git commit -m "Community Information System for Bar Buoy Village"

git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/community-village.git
git push -u origin main
```

GitHub will ask you to log in (browser or token).

**Share code link:** `https://github.com/YOUR_USERNAME/community-village`

> `.env` files are ignored — secrets are **not** uploaded (safe).

---

## Part 2 — Deploy a live website (free)

Stack used here:

| Service | Role | Free tier |
|---------|------|-----------|
| **MongoDB Atlas** | Cloud database | Yes |
| **Render** | Backend API (Node.js) | Yes |
| **Vercel** | Frontend (React) | Yes |

### Step A — MongoDB Atlas (database)

1. https://www.mongodb.com/cloud/atlas/register  
2. Create a **free M0 cluster**.  
3. **Database Access** → Add user (username + password).  
4. **Network Access** → **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`) for deployment.  
5. **Database** → **Connect** → **Drivers** → copy connection string.  
6. Replace `<password>` with your user password. Example:

```text
mongodb+srv://cisuser:YourPassword123@cluster0.xxxxx.mongodb.net/community_village?retryWrites=true&w=majority
```

---

### Step B — Deploy backend on Render

1. https://render.com — sign up (can use GitHub login).  
2. **New +** → **Web Service** → connect your `community-village` repo.  
3. Settings:

| Setting | Value |
|---------|--------|
| **Root Directory** | `backend` |
| **Runtime** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

4. **Environment variables** (Environment tab):

| Key | Value |
|-----|--------|
| `MONGODB_URI` | Your Atlas connection string |
| `JWT_SECRET` | A long random string (e.g. 32+ characters) |
| `JWT_EXPIRE` | `7d` |
| `NODE_ENV` | `production` |
| `FRONTEND_URL` | Leave empty for now; add Vercel URL after Step C |

5. Click **Create Web Service**. Wait until status is **Live**.  
6. Copy your API URL, e.g. `https://community-village-api.onrender.com`  
7. Test in browser: `https://YOUR-API.onrender.com/api/health` → should show `"status":"ok"`.

**Seed production database (once):**

On Render → **Shell** tab (or run locally with Atlas URI):

```bash
npm run seed
```

Or locally:
```powershell
cd backend
$env:MONGODB_URI="your-atlas-connection-string"
npm run seed
```

---

### Step C — Deploy frontend on Vercel

1. https://vercel.com — sign up with GitHub.  
2. **Add New Project** → import `community-village` repo.  
3. Settings:

| Setting | Value |
|---------|--------|
| **Framework Preset** | Create React App |
| **Root Directory** | `frontend` |
| **Build Command** | `npm run build` |
| **Output Directory** | `build` |

4. **Environment variables:**

| Key | Value |
|-----|--------|
| `REACT_APP_API_URL` | `https://YOUR-API.onrender.com/api` |

(use your real Render URL from Step B)

5. Click **Deploy**. Wait for **Ready**.  
6. Copy your site URL, e.g. `https://community-village.vercel.app`

---

### Step D — Connect frontend and backend

1. **Render** → your backend service → **Environment**  
2. Set `FRONTEND_URL` to your Vercel URL (no trailing slash):

```text
https://community-village.vercel.app
```

3. **Save** → Render will redeploy automatically.

---

## Part 3 — Links to send people

| Audience | Send this |
|----------|-----------|
| **Use the app** | `https://your-app.vercel.app` |
| **Supervisor / code review** | `https://github.com/YOUR_USERNAME/community-village` |

**Demo logins** (after `npm run seed` on Atlas):

| Role | Email | Password |
|------|--------|----------|
| Admin | admin@barbuoy.ss | admin123 |
| Member | member@barbuoy.ss | member123 |

---

## Important notes

1. **Render free tier** — API may sleep after ~15 min idle; first visit can take 30–60 seconds to wake up.  
2. **Change passwords** before public launch — update seed or change in database for production.  
3. **GitHub ≠ website** — pushing to GitHub does not deploy the app; you must complete Part 2.  
4. **Dissertation** — GitHub link proves your work; Vercel link is for demos and community testing.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Frontend loads but no data | Check `REACT_APP_API_URL` on Vercel; redeploy frontend |
| CORS error in browser | Set `FRONTEND_URL` on Render to exact Vercel URL |
| Login fails | Run seed on Atlas; check `MONGODB_URI` on Render |
| API slow first time | Normal on Render free tier (cold start) |

---

## Quick checklist

- [ ] Git installed, code pushed to GitHub  
- [ ] MongoDB Atlas cluster + connection string  
- [ ] Backend live on Render + `/api/health` works  
- [ ] Database seeded  
- [ ] Frontend on Vercel with `REACT_APP_API_URL`  
- [ ] `FRONTEND_URL` set on Render  
- [ ] Test login on live URL  

---

*BUOM KUOL CHANGATH — Community Information System, Bar Buoy Village*
