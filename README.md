# Community Information System — Bar Buoy Village

A full-stack web application for rural community information management, developed as part of a Computer Science dissertation at ULK School of Science and Technology.

**Case study:** Bar Buoy Village, South Sudan

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React.js, React Router, Axios       |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB (Mongoose ODM)              |
| Auth     | JWT (JSON Web Tokens), bcrypt       |

## Features

### Community Members
- Register and login securely
- Browse categorized announcements (Health, Agriculture, Governance, Market)
- Search and filter announcements
- Submit community issue reports
- Receive notifications for announcements and report updates

### Administrators
- Admin dashboard with statistics and activity insights
- Post, edit, and delete announcements (with member notifications)
- Manage community reports (Pending → Reviewed → Resolved)
- Manage registered members
- Manage information categories
- View administrative activity logs

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/try/download/community) running locally (or MongoDB Atlas connection string)

## Deploy online (share a live link)

See **[DEPLOYMENT.md](DEPLOYMENT.md)** for GitHub upload + free hosting (MongoDB Atlas + Render + Vercel).

## Run from VS Code (easiest)

1. Open **`community-village.code-workspace`** in VS Code (double-click the file).
2. Ensure MongoDB is running.
3. **Terminal → Run Task…** → **Run Full App (Backend + Frontend)**.
4. Open **http://localhost:3000** in your browser.

First-time setup and full VS Code instructions: **[VSCODE-GUIDE.md](VSCODE-GUIDE.md)**

---

## Quick Start (manual terminals)

### 1. Start MongoDB

Ensure MongoDB is running on your machine (default: `mongodb://127.0.0.1:27017`).

### 2. Backend Setup

```bash
cd backend
npm install
npm run seed
npm run dev
```

The API runs at **http://localhost:5000**

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The website opens at **http://localhost:3000**

## Demo Accounts (after seeding)

| Role   | Email              | Password   |
|--------|--------------------|------------|
| Admin  | admin@barbuoy.ss   | admin123   |
| Member | member@barbuoy.ss  | member123  |

## Project Structure

```
community-village/
├── backend/
│   ├── config/         # Database connection
│   ├── middleware/     # JWT authentication
│   ├── models/         # Mongoose schemas
│   ├── routes/         # REST API endpoints
│   ├── utils/          # Seed, notifications, activity logs
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── api/        # Axios HTTP client
│       ├── components/ # Navbar, Footer, Admin layout
│       ├── context/    # Auth context
│       ├── pages/      # Public, member, and admin pages
│       └── styles/
└── README.md
```

## Testing

See **[TESTING.md](TESTING.md)** for dissertation-aligned test cases, Table 8 acceptance testing report, security checklist, and screenshot guide for Chapter 4.

## API Endpoints

| Method | Endpoint                        | Description              |
|--------|---------------------------------|--------------------------|
| POST   | /api/auth/member/register       | Member registration      |
| POST   | /api/auth/member/login          | Member login             |
| POST   | /api/auth/admin/login           | Admin login              |
| GET    | /api/announcements              | List announcements       |
| POST   | /api/announcements              | Create (admin)           |
| POST   | /api/reports                    | Submit report (member)   |
| GET    | /api/notifications              | Member notifications     |
| GET    | /api/dashboard/stats            | Admin dashboard stats    |

## Author

**BUOM KUOL CHANGATH** — Roll No. 202211632  
Supervisor: RUTARINDWA JEAN PIERRE  
ULK School of Science and Technology, Department of Computer Science
