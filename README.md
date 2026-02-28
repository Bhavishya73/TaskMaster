# TaskMaster

<div align="center">

# ◫ TASKMASTER

**Full-stack task management — built with Flask, React & JWT auth**

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.x-000000?style=flat-square&logo=flask&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![SQLite](https://img.shields.io/badge/SQLite-PostgreSQL--ready-003B57?style=flat-square&logo=sqlite&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-F7B93E?style=flat-square&logo=jsonwebtokens&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-e8ff47?style=flat-square)

</div>

---

## 🎯 Features

- ✅ **Full CRUD** — create, read, update and delete tasks with inline editing
- 🔐 **JWT Authentication** — secure token-based login flow
- ⚡ **Real-time state** — UI updates instantly on every action
- 🛡️ **Error handling** — RESTful responses with proper status codes
- 🗄️ **SQLAlchemy ORM** — clean, database-agnostic data layer
- 🌐 **CORS configured** — frontend and backend talk seamlessly

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Backend** | Python · Flask · SQLAlchemy · Flask-JWT-Extended · Flask-CORS |
| **Frontend** | React · Axios · CSS |
| **Database** | SQLite *(PostgreSQL ready — one line swap)* |

---

## 🚀 Getting Started

### Prerequisites

```bash
# Required versions
Python  3.10+
Node.js 18+
Git

# Windows → Git Bash or PowerShell
# macOS / Linux → Terminal
```

### 1 — Clone

```bash
git clone https://github.com/username/taskmaster.git
cd taskmaster
```

### 2 — Backend

Open **Terminal 1:**

```bash
cd backend
pip install -r requirements.txt
python app.py
```

> API running at `http://localhost:5000`

### 3 — Frontend

Open **Terminal 2:**

```bash
cd frontend
npm install
npm start
```

> App running at `http://localhost:3000`

### 4 — Login

```
Username: admin
Password: password
```

---

## 📁 Project Structure

```
taskmaster/
├── backend/                    # Flask REST API
│   ├── app.py                  # Routes + JWT auth
│   ├── models.py               # SQLAlchemy Task model
│   ├── requirements.txt        # pip dependencies
│   └── taskmaster.db           # SQLite database (auto-created)
│
├── frontend/                   # React SPA
│   ├── public/
│   └── src/
│       ├── App.js              # Root component
│       └── components/
│           └── TaskList.js     # Task CRUD interface
│
└── README.md
```

---

## 🌐 API Reference

All protected routes require the header:

```
Authorization: Bearer <jwt_token>
```

| Endpoint | Method | Description | Auth | Body |
|---|---|---|---|---|
| `/login` | `POST` | Obtain JWT token | ✗ | `{"username": "admin", "password": "password"}` |
| `/tasks` | `GET` | Fetch all tasks | ✓ | — |
| `/tasks` | `POST` | Create a task | ✓ | `{"title": "...", "description": "..."}` |
| `/tasks/:id` | `PUT` | Update a task | ✓ | `{"title": "...", "completed": true}` |
| `/tasks/:id` | `DELETE` | Delete a task | ✓ | — |

---

## 🏗️ Architecture

```
┌─────────────────────┐        Axios + JWT       ┌──────────────────────┐
│   React Frontend    │ ──────────────────────▶  │     Flask API        │
│   localhost:3000    │ ◀──────────────────────  │    localhost:5000    │
└─────────────────────┘      CORS Headers         └──────────┬───────────┘
                                                             │ SQLAlchemy ORM
                                                             ▼
                                                  ┌──────────────────────┐
                                                  │  SQLite / PostgreSQL │
                                                  │    taskmaster.db     │
                                                  └──────────────────────┘
```

---

## ⚙️ Configuration

**Backend** — create a `.env` file in `/backend`:

```env
JWT_SECRET_KEY=your-super-secret-key-change-in-production
SQLALCHEMY_DATABASE_URI=sqlite:///taskmaster.db
```

**Switch to PostgreSQL** — one line in `app.py`:

```python
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://user:pass@localhost/taskmaster'
```

---

## 🔧 Development Workflow

| Task | Command |
|---|---|
| Backend changes | Edit `app.py` / `models.py` → auto-reloads |
| Frontend changes | Edit React files → hot-reloads via `npm start` |
| Reset database | Delete `taskmaster.db` → restart backend |
| Test API | Postman · Insomnia · browser DevTools |

---

## 🧪 Manual Test Checklist

```
 1. Login          →  receive JWT token
 2. Create task    →  enter title + description
 3. Edit inline    →  click Edit → modify → Save
 4. Toggle done    →  click checkbox
 5. Delete task    →  click Delete
 6. Refresh page   →  data persists ✓
```

---

## 🚨 Troubleshooting

| Error | Cause | Fix |
|---|---|---|
| `unable to open database file` | Windows path issue | Use `sqlite:///taskmaster.db` (3 slashes) |
| `Module not found: axios` | Missing dependency | Run `npm install axios` |
| `npm run dev` fails | Wrong script name | Use `npm start` instead |
| `CORS error` | Backend not running | Start `python app.py` first |
| `401 Unauthorized` | Expired / wrong JWT | Log in again with `admin` / `password` |

---

## 🚀 Deployment

**Backend** — Heroku · Render · Railway

```bash
# Procfile
web: python app.py

# Set environment variables
JWT_SECRET_KEY=<secret>
DATABASE_URL=<postgres-connection-string>
```

**Frontend** — Vercel · Netlify

```bash
npm run build
# Set API base URL to your deployed backend domain
```

---

<div align="center">

Built with Flask · React · SQLite &nbsp;·&nbsp; MIT License

</div>
