# ☁️ Cloud Resource Cost Approval & Visibility Platform — README

A simple full‑stack application where cloud engineers submit resource requests with cost estimates, and finance/admin users approve or reject them with complete visibility.

Built with **FastAPI**, **MongoDB**, **React**, **TypeScript**, and **Vite**.

***

## 🚀 Tech Stack

### Backend

*   FastAPI
*   MongoDB
*   Pydantic
*   Python

### Frontend

*   React
*   TypeScript
*   Vite

### Database

*   MongoDB
*   Collections:
    *   `users`
    *   `requests`

***

## ✨ Features

### 👨‍💻 Engineer

*   Register
*   Login
*   Submit a cloud resource request
*   View personal request history

### 🧾 Finance/Admin

*   Login (email + password + secret)
*   View all pending requests
*   Approve or reject requests
*   View full request history

### 🔐 Auth System

*   Engineers login using email + password
*   Admins login using email + password + secret
*   Default role on register = Engineer
*   Admin role manually assigned from backend using route
*   Session saved in browser storage

### 🖥️ Frontend UI

*   Simple clean layout
*   Navbar changes based on login state
*   Centered login and register pages
*   Easy to understand for beginners

***

## 📁 Project Structure

    cloud-cost-approval/
    │
    ├─ backend/
    │  ├─ app/
    │  │  ├─ main.py
    │  │  ├─ database.py
    │  │  ├─ models.py
    │  │  ├─ schemas.py
    │  │  ├─ crud.py
    │  │  └─ routes.py
    │  ├─ requirements.txt
    │  └─ .gitignore
    │
    └─ frontend/
       ├─ index.html
       ├─ package.json
       ├─ tsconfig.json
       ├─ vite.config.ts
       └─ src/
          ├─ main.tsx
          ├─ App.tsx
          ├─ api.ts
          ├─ index.css
          ├─ components/
          │   └─ Navbar.tsx
          └─ pages/
              ├─ LoginEngineerPage.tsx
              ├─ LoginAdminPage.tsx
              ├─ RegisterPage.tsx
              ├─ RequestForm.tsx
              ├─ ApprovalPage.tsx
              └─ HistoryPage.tsx

***

## 🧩 Prerequisites

Install:

*   Python 3.10+
*   Node.js (18 or 20)
*   npm
*   MongoDB
*   VS Code

***

# ⚙️ Backend Setup

### 1. Open terminal

```bash
cd backend
```

### 2. Create virtual environment

```bash
python -m venv .venv
```

### 3. Activate environment

Windows:

```bash
.\.venv\Scripts\activate
```

macOS/Linux:

```bash
source .venv/bin/activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run backend (port 8080)

```bash
uvicorn app.main:app --reload --port 8080
```

Backend URL:  
👉 <http://localhost:8080/docs>

***

# 🖥️ Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:  
👉 <http://localhost:5173>

***

# 🔐 User Flow

### 👤 Register (Engineer)

*   Enter full name, email, password
*   Role automatically = "ENGINEER"
*   Secret = None

### 👨‍💻 Login as Engineer

*   Enter email + password
*   Can:
    *   Submit requests
    *   View personal request history

### 🧑‍💼 Login as Admin

*   Enter email + password + secret
*   Can:
    *   View all pending requests
    *   Approve / reject requests
    *   View entire history

### ❗ Make any user an Admin

Send:

    POST /users/set-role

Body:

```json
{
  "email": "user@example.com",
  "role": "ADMIN",
  "secret": "mysecret"
}
```

***

# 📡 API Summary

### Authentication

    POST /auth/register              → Register engineer
    POST /auth/login/engineer        → Engineer login
    POST /auth/login/admin           → Admin login
    POST /users/set-role             → Change role + secret

### Requests

    POST /submit                     → Submit resource request
    GET  /requests                   → Get all requests (admin)
    GET  /requests?email=abc@mail    → Get engineer-specific requests
    POST /approve/{id}               → Approve/reject request

***

# 🧭 Using the Application

### ➕ Submit Request (Engineer)

1.  Login as engineer
2.  Enter:
    *   Resource type
    *   Estimated cost
3.  Click **Submit**
4.  Request shows in history

### 📝 Approve/Reject (Admin)

1.  Login as admin
2.  Go to **Approval Panel**
3.  View list of pending requests
4.  Approve or reject in one click

### 📄 View Histories

*   Engineer: sees only *their* requests
*   Admin: sees *all* request history

***
