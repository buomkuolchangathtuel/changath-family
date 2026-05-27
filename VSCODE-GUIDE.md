# Run the Project from VS Code

Everything is configured so you can stay inside VS Code — no need to remember folder paths.

## 1. Open the project

**Option A (recommended):** Double-click  
`community-village.code-workspace`

**Option B:** VS Code → **File → Open Folder** → choose `c:\community-village`

---

## 2. First time only

1. Make sure **MongoDB** is running (Windows service or MongoDB Compass).
2. Press **Ctrl + Shift + B** → choose **Install All (Backend + Frontend)**  
   (installs npm packages)
3. **Terminal → Run Task** → **Backend: Seed Database**  
   (creates demo users and announcements)

---

## 3. Run the app every day

### Easiest way

1. **Terminal → Run Task…** (or `Ctrl + Shift + P` → type `Run Task`)
2. Choose **Run Full App (Backend + Frontend)**
3. Wait until you see:
   - Backend: `Community Village API running on port 5000`
   - Frontend: `Compiled successfully`
4. Open your browser: **http://localhost:3000**

### Or use the keyboard

- **Ctrl + Shift + B** → **Run Full App (Backend + Frontend)**  
  (if set as default test task, use **Terminal → Run Test Task**)

---

## 4. All VS Code tasks

| Task | What it does |
|------|----------------|
| **Run Full App (Backend + Frontend)** | Starts API + website (use this most) |
| **Backend: Start API** | Only backend (port 5000) |
| **Frontend: Start Website** | Only React (port 3000) |
| **Backend: Seed Database** | Reset demo data |
| **Install All** | `npm install` in both folders |

**Menu path:** `Terminal` → `Run Task…`

---

## 5. Terminals in VS Code

After **Run Full App**, you will see **two terminals** at the bottom:

- One for **backend** — leave it open  
- One for **frontend** — leave it open  

To stop: click the terminal → **Ctrl + C**, or click the trash icon on the terminal panel.

---

## 6. Browser

VS Code does not replace the browser for using the site.

- **Website:** http://localhost:3000  
- **Admin:** http://localhost:3000/admin/login  

| Role | Email | Password |
|------|--------|----------|
| Member | member@barbuoy.ss | member123 |
| Admin | admin@barbuoy.ss | admin123 |

---

## 7. Optional: Debug

**Run and Debug** panel (Ctrl + Shift + D):

- **Debug Backend (Node.js)** — debug API code  
- **Open Website in Browser** — starts app and opens Chrome (needs Chrome installed)

---

## Quick checklist

1. Open `community-village.code-workspace` in VS Code  
2. MongoDB running  
3. **Terminal → Run Task → Run Full App (Backend + Frontend)**  
4. Browser → http://localhost:3000  
