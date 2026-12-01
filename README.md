# Fixora - Campus Complaint & Maintenance Management System

A centralized MERN-stack platform for students, faculty, and college administrators to report, categorize, assign, and track campus maintenance issues from submission to resolution.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Minimum Viable Features (Team of 4)](#minimum-viable-features-team-of-4)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Project](#running-the-project)
- [API Endpoints](#api-endpoints)
- [Demo Credentials](#demo-credentials)
- [Code Overview](#code-overview)
- [Workflow Diagram](#workflow-diagram)
- [Future Enhancements](#future-enhancements)

---

## 🎯 Overview

Fixora replaces manual complaint-handling (paperwork, emails, department hopping) with a single digital platform. Students and faculty register complaints with descriptions, categories, location details, and photos. Each complaint gets a unique ID (e.g. `C-1001`). Administrators review, prioritize, and assign complaints to maintenance staff. Staff update progress, and users track status in real time.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| **Role-based Auth** | Student and Admin login with JWT + bcrypt password hashing |
| **Complaint Submission** | Title, description, category, location, optional photos |
| **Unique IDs** | Auto-generated complaint codes (C-1001, C-1002, ...) |
| **Auto Priority** | Keyword-based priority detection (High/Medium/Low) |
| **Status Workflow** | Pending → In progress → Resolved |
| **Staff Assignment** | Admin assigns complaints to maintenance personnel |
| **Escalation** | Admin can escalate priority to High |
| **Duplicate Detection** | Warns if an open complaint already exists at a location |
| **Admin Dashboard** | Stats, recent complaints, category bars, recurring issues |
| **Staff Workload** | View which staff are busy and their open complaints |
| **Reports & Analytics** | Category/priority/status breakdown, repeat locations, CSV export |
| **Complaint Tracking** | Timeline view with status history |
| **Responsive UI** | Sidebar navigation, mobile-friendly layout |

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router DOM |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose ODM) |
| Authentication | JWT (jsonwebtoken) + bcryptjs |
| File Upload | Multer |
| Styling | Custom CSS (no large hero sections or AI images) |

---

## 📁 Project Structure

```
Fixora/
├── fixora-backend/                 # Express API server (Node.js + MongoDB)
│   ├── .env                        # Environment variables (PORT, MONGO_URI, JWT_SECRET)
│   ├── app.js                      # Express app setup, CORS, routes, static uploads
│   ├── index.js                    # Server entry point (connects DB then listens)
│   ├── db.js                       # Mongoose connection helper
│   ├── seed.js                     # Seeds demo users & maintenance staff
│   ├── models/
│   │   ├── User.js                 # User schema (name, email, password, role)
│   │   ├── Complaint.js            # Complaint schema (code, title, category, status, etc.)
│   │   └── Staff.js                # Staff schema (name, trade, phone, key)
│   ├── middleware/
│   │   ├── auth.js                 # JWT verification + role-based access control
│   │   └── errorHandler.js         # Async wrapper + centralized error handler
│   ├── features/
│   │   ├── auth/                   # Login, profile routes & service
│   │   ├── complaints/             # CRUD, assign, status, escalate, duplicate
│   │   ├── staff/                  # Staff list route & service
│   │   └── reports/                # Recurring issues report route & service
│   └── uploads/                    # Stored complaint photos (gitignored)
├── fixora-react/                   # React frontend (Vite)
│   ├── index.html
│   ├── vite.config.js              # Vite dev server on port 5173
│   ├── src/
│   │   ├── main.jsx                # React entry point with AuthProvider + Router
│   │   ├── App.jsx                 # Route definitions + ProtectedRoute wrapper
│   │   ├── styles.css              # Global styles, hover effects, responsive
│   │   ├── utils.js                # Helpers (countBy, homePath, suggestPriority)
│   │   ├── api/
│   │   │   └── api.js              # API layer (login, complaints, staff, reports)
│   │   ├── context/
│   │   │   └── AuthContext.jsx     # JWT/user context + login/logout
│   │   ├── components/
│   │   │   ├── Layout.jsx          # Sidebar + page header (shared by all pages)
│   │   │   ├── ProtectedRoute.jsx  # Role-based route protection
│   │   │   ├── Badge.jsx           # Priority/status coloured labels
│   │   │   ├── Bars.jsx            # Simple horizontal bar chart
│   │   │   ├── ComplaintsTable.jsx # Complaint listing table
│   │   │   └── StatCards.jsx       # Statistic cards
│   │   ├── pages/
│   │   │   ├── Login.jsx           # Role selection + sign in
│   │   │   ├── StudentDashboard.jsx# My complaints + stats
│   │   │   ├── NewComplaint.jsx    # Submit complaint form + duplicate check
│   │   │   ├── TrackComplaint.jsx  # Complaint timeline + admin actions
│   │   │   ├── AdminDashboard.jsx  # Overview stats + recent complaints
│   │   │   ├── AdminStaff.jsx      # Staff workload table
│   │   │   └── AdminReports.jsx    # Analytics + CSV export
│   └── public/
│       └── fixora-logo.jpg
├── package.json                    # Root scripts (install, dev, seed)
└── README.md
```

---

## 👥 Minimum Viable Features (Team of 4)

These are the core features scoped for a 4-member team final-year project:

1. **Auth Module** (1 member) — Login, JWT, role protection, demo credentials
2. **Complaint Module** (1 member) — Submit, list, view, unique ID, priority, photos, duplicate detection
3. **Admin Module** (1 member) — Dashboard, assign staff, status update, escalate, reports/CSV
4. **Frontend/UI** (1 member) — React pages, navigation, layout, responsive design, hover effects

---

## 📦 Prerequisites

- **Node.js** v18 or higher
- **MongoDB** running locally at `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI)
- **npm** (comes with Node.js)

---

## 🚀 Installation & Setup

Run all commands from the project root (`C:\Users\Ritik Goyal\Desktop\Fixora`):

### 1. Install dependencies

```bash
# Installs both backend and frontend dependencies
npm run install:all
```

### 2. Configure environment

The backend `.env` is already created with defaults:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/fixora
JWT_SECRET=fixora-secret-change-in-production
```

Change `JWT_SECRET` to a strong random string before any production use.

### 3. Seed the database (first time only)

Creates demo users and maintenance staff in MongoDB:

```bash
npm run seed:backend
```

### 4. Verify MongoDB is running

Ensure MongoDB is listening on port 27017. If using MongoDB Compass, connect to `mongodb://127.0.0.1:27017`.

---

## ▶️ Running the Project

### Option A: Run backend and frontend together (recommended)

```bash
npm run dev
```

- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

### Option B: Run separately

```bash
# Terminal 1 - Backend (with auto-reload via nodemon)
npm run start:backend:dev

# Terminal 2 - Frontend (Vite dev server)
npm run start:frontend
```

### Option C: Production build

```bash
# Build frontend for production
npm run build --prefix fixora-react

# Start backend only
npm run start:backend
```

---

## 🔌 API Endpoints

Base URL: `http://localhost:5000/api`

All routes except login require a `Bearer <token>` in the `Authorization` header.

### Authentication
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/login` | Public | Login with email, password, role → returns JWT + user |
| GET | `/auth/me` | Auth | Get logged-in user profile |

### Complaints
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/complaints` | Admin | List all complaints (supports `status`, `category`, `priority`, `page`, `limit`) |
| GET | `/complaints/mine` | Student | List complaints reported by logged-in user |
| POST | `/complaints` | Student | Create complaint (multipart FormData: title, description, category, location, photos[]) |
| GET | `/complaints/:id` | Auth | Get a single complaint by code |
| POST | `/complaints/check-duplicate` | Student | Check for an existing open complaint at a location |
| PATCH | `/complaints/:id/assign` | Admin | Assign complaint to staff (`{ staff: "<key>" }`) |
| PATCH | `/complaints/:id/status` | Admin | Update status (`{ status: "Pending\|In progress\|Resolved" }`) |
| POST | `/complaints/:id/escalate` | Admin | Escalate priority to High |

### Staff (Admin only)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/staff` | List all maintenance staff |

### Reports (Admin only)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/reports/recurring` | Locations with more than one open complaint |

---

## 🔑 Demo Credentials

Seed the database first (`npm run seed:backend`), then use:

| Role | Email | Password |
|---|---|---|
| Student | `student@college.edu` | `student123` |
| Admin | `admin@college.edu` | `admin123` |

Any valid email/password combo from the seed works. The `role` dropdown on login determines which dashboard you enter.

---

## 📖 Code Overview

### Backend

**`fixora-backend/models/`**
- `User.js` — Mongoose schema with email uniqueness, role enum (`student`/`admin`), timestamps.
- `Complaint.js` — Schema with unique `code`, `title`, `description`, `category` enum, `location`, `priority` enum, `status` enum (`Pending`/`In progress`/`Resolved`), `assignedTo`, `reportedBy` (ref to User), `photos` array, indexes on status/reportedBy/location.
- `Staff.js` — Schema with `name`, `trade`, `phone`, unique `key`.

**`fixora-backend/features/`**
- `auth/` — `loginUser` verifies bcrypt password and signs a 7-day JWT. `getProfile` returns user info.
- `complaints/` — `computePriority` scans title/description for high/medium keywords. `createComplaint` generates the next `C-####` code. `listComplaints` supports filtering and pagination. `assignStaff`, `updateStatus` (with valid transitions), `escalate`, `checkDuplicate`.
- `staff/` — `getStaff` returns all maintenance personnel.
- `reports/` — `getRecurring` aggregates open complaints by location (count > 1).

**`fixora-backend/middleware/`**
- `auth.js` — `verifyJwt` decodes the token and attaches `req.user`. `requireRole(...)` restricts routes to specific roles.
- `errorHandler.js` — `asyncHandler` wraps async route handlers; `errorHandler` returns proper HTTP status codes.

### Frontend

**`fixora-react/src/`**
- `api/api.js` — Central fetch wrapper. Adds `Authorization` header from localStorage. Handles JSON and FormData (photo uploads).
- `context/AuthContext.jsx` — Holds logged-in user in React context + localStorage so sessions survive refresh.
- `components/Layout.jsx` — Sidebar navigation (role-specific links) + page header + avatar.
- `components/ProtectedRoute.jsx` — Redirects unauthenticated users to login; blocks wrong-role access.
- `pages/Login.jsx` — Role selector + email/password form.
- `pages/StudentDashboard.jsx` — Stat cards + table of my complaints + "New complaint" button.
- `pages/NewComplaint.jsx` — Category chips, block/room inputs, title/description, photo picker, auto-suggested priority, duplicate warning.
- `pages/TrackComplaint.jsx` — Timeline steps, details, admin assign/resolve/escalate controls, comments.
- `pages/AdminDashboard.jsx` — Stat cards, recent complaints table, category bars, recurring issues list.
- `pages/AdminStaff.jsx` — Staff workload table with open complaints per person.
- `pages/AdminReports.jsx` — Category/priority/status bars, repeat locations, CSV export button.

---

## 🔄 Workflow Diagram

```
Student submits complaint
        │
        ▼
[Unique ID C-#### generated] → [Auto priority assigned] → Status: Pending
        │
        ▼
Admin views complaint on dashboard
        │
        ├─► Assign to maintenance staff  → Status: In progress
        ├─► Escalate priority to High
        └─► Mark Resolved                  → Status: Resolved
        │
        ▼
Student tracks progress via timeline
        │
        ▼
Admin generates reports & CSV export
```

---

## 🚀 Future Enhancements

- Real-time notifications via Socket.IO when status changes
- Email/SMS alerts to assigned staff
- Complaint photo preview & download
- Feedback/rating after resolution
- Admin can add/edit/delete staff members
- Search & date-range filtering on complaints
- Dark mode theme
- Deployment to Render / Vercel / MongoDB Atlas

---

## 📄 License

ISC

---

## 🤝 Contributing

This is a final-year academic project. Contributions should follow the existing modular structure: keep backend routes thin, put business logic in services, and keep frontend components presentational where possible.
