# FASTEST DEPLOYMENT CHECKLIST (Copy-Paste These)

## 1️⃣ RENDER BACKEND (Create at render.com/dashboard)
```
Repo: buomkuolchangathtuel/changath-family
Branch: main
Root Dir: backend
Build Cmd: npm install
Start Cmd: npm start

ENV VARS (Copy-Paste All):
MONGODB_URI=mongodb+srv://buomkuolchangathtuel_db_user:ZQ3rg2wOy5Nek1s@cluster0.trv9x7w.mongodb.net/?appName=Cluster0
JWT_SECRET=f7d9e3c8a2b5f1d4c6e9a7b3f2d8c5e1a4b9f2d7e3c8a1b5f9d2e6c3a7b4
JWT_EXPIRE=7d
NODE_ENV=production
FRONTEND_URL=https://changath-family.vercel.app
PORT=5000
```
⏱️ WAIT: 3-5 min for Render URL → Copy it

---

## 2️⃣ SEED DATABASE (Run in VS Code terminal after Render deploys)
```powershell
$env:MONGODB_URI="mongodb+srv://buomkuolchangathtuel_db_user:ZQ3rg2wOy5Nek1s@cluster0.trv9x7w.mongodb.net/?appName=Cluster0"
cd c:\changath-family\backend
npm run seed
```

---

## 3️⃣ VERCEL FRONTEND (Create at vercel.com)
```
Repo: buomkuolchangathtuel/changath-family
Root Dir: frontend
Build: npm run build
Output: dist

ENV VAR:
VITE_API_URL=https://[YOUR-RENDER-URL]/api
```
⏱️ WAIT: 2-3 min for Vercel URL

---

## 4️⃣ LINK THEM (Update Render → Environment)
```
FRONTEND_URL=https://[YOUR-VERCEL-URL]
```

---

## ✅ TEST LOGIN
- Admin: `admin@family.cg` / `admin123`
- Member: `member@family.cg` / `member123`

