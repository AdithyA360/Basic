# User Management Application

A full-stack web application for managing users with a React frontend and Node.js backend connected to PostgreSQL database.

## 📋 Table of Contents
- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [All Commands Reference](#all-commands-reference)
- [Database Setup](#database-setup)
- [API Endpoints](#api-endpoints)

---

## 🎯 Overview

This is a simple CRUD application that allows you to:
- Add new users with name and phone number
- View all users in a clean, modern interface
- Data is stored in PostgreSQL database
- Real-time updates when users are added

---

## 🛠️ Tech Stack

### **Frontend**
- **React** v19.2.0 - UI library
- **Vite** v7.2.4 - Build tool and dev server
- **Vanilla CSS** - Styling

### **Backend**
- **Node.js** - Runtime environment
- **Express** v5.2.1 - Web framework
- **PostgreSQL** v8.16.3 - Database
- **CORS** v2.8.5 - Cross-origin resource sharing
- **dotenv** v17.2.3 - Environment variables
- **body-parser** v2.2.1 - Request body parsing

---

## 📁 Project Structure

```
Basic/
├── Backend/
│   ├── server.js           # Express server and API routes
│   ├── package.json        # Backend dependencies
│   └── .env               # Environment variables (not in git)
│
├── Frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── App.css        # Application styles
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── public/            # Static assets
│   ├── index.html         # HTML template
│   ├── package.json       # Frontend dependencies
│   └── vite.config.js     # Vite configuration
│
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

---

## 🚀 Setup Instructions

### **Prerequisites**
Make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** - [Download](https://www.postgresql.org/download/)
- **npm** (comes with Node.js)

---

## 📝 All Commands Reference

### **1️⃣ Initial Project Setup Commands**

#### **Backend Setup**
```bash
# Navigate to Backend folder
cd Backend

# Initialize npm project (creates package.json)
npm init -y

# Install all backend dependencies
npm install express cors body-parser pg dotenv
```

**What each package does:**
- `express` - Web server framework
- `cors` - Allows frontend to communicate with backend
- `body-parser` - Parses incoming request bodies
- `pg` - PostgreSQL client for Node.js
- `dotenv` - Loads environment variables from .env file

#### **Frontend Setup**
```bash
# Navigate to Frontend folder (from root)
cd Frontend

# Create React + Vite project
npm create vite@latest . -- --template react

# Install all frontend dependencies
npm install
```

---

### **2️⃣ Database Setup Commands**

#### **PostgreSQL Commands**

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE user_management;

# Connect to the database
\c user_management;

# Create users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phoneno VARCHAR(15) NOT NULL
);

# Verify table creation
\dt

# View table structure
\d users

# Exit PostgreSQL
\q
```

#### **Create .env file in Backend folder**
```bash
# In Backend folder, create .env file with these variables:
PGUSER=postgres
PGHOST=localhost
PGDATABASE=user_management
PGPASSWORD=your_password_here
PGPORT=5432
PORT=5000
```

---

### **3️⃣ Running the Application**

#### **Start Backend Server**
```bash
# Navigate to Backend folder
cd Backend

# Run the server
node server.js
```
**Expected output:**
```
Server running on port 5000
```

#### **Start Frontend Development Server**
```bash
# Navigate to Frontend folder (in a new terminal)
cd Frontend

# Run the development server
npm run dev
```
**Expected output:**
```
VITE v7.2.4  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

### **4️⃣ Available NPM Scripts**

#### **Frontend Scripts** (in Frontend folder)
```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint for code quality
npm run lint
```

#### **Backend Scripts** (in Backend folder)
```bash
# Run the server
node server.js

# Run with nodemon for auto-restart (if installed)
nodemon server.js
```

---

### **5️⃣ Git Commands Used**

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit: User Management application with React frontend and Node.js backend"

# Add remote repository (replace with your GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main

# Check status
git status

# View commit history
git log
```

---

### **6️⃣ Testing Commands**

#### **Test Backend API with curl**
```bash
# Test if backend is running
curl http://localhost:5000/

# Add a new user
curl -X POST http://localhost:5000/add-user \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Doe\",\"phoneno\":\"1234567890\"}"

# Get all users
curl http://localhost:5000/users
```

#### **Database Query Commands**
```bash
# Connect to database
psql -U postgres -d user_management

# View all users
SELECT * FROM users;

# Count total users
SELECT COUNT(*) FROM users;

# Delete all users (be careful!)
DELETE FROM users;

# Delete specific user by id
DELETE FROM users WHERE id = 1;
```

---

## 🌐 API Endpoints

### **Base URL:** `http://localhost:5000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/` | Test endpoint | None |
| POST | `/add-user` | Add new user | `{"name": "string", "phoneno": "string"}` |
| GET | `/users` | Get all users | None |

---

## 🔧 Troubleshooting Commands

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check if PostgreSQL is running (Windows)
pg_ctl status

# Check which process is using port 5000
netstat -ano | findstr :5000

# Kill process on port 5000 (Windows - replace PID)
taskkill /PID <PID> /F

# Clear npm cache
npm cache clean --force

# Reinstall node_modules
rm -rf node_modules package-lock.json
npm install
```

---

## 📦 Installing Additional Packages

```bash
# Backend - Install nodemon for auto-restart
cd Backend
npm install --save-dev nodemon

# Then add to package.json scripts:
"dev": "nodemon server.js"

# Run with:
npm run dev
```

---

## 🎨 Features

✅ Modern, responsive UI with gradient background  
✅ Real-time user list updates  
✅ Form validation and error handling  
✅ Success/error message notifications  
✅ Clean table layout for user data  
✅ Mobile-friendly design  

---

## 👨‍💻 Development Workflow

1. **Start PostgreSQL** database
2. **Run Backend:** `cd Backend && node server.js`
3. **Run Frontend:** `cd Frontend && npm run dev`
4. **Open Browser:** Navigate to `http://localhost:5173`
5. **Make Changes:** Edit files and see changes hot-reload
6. **Commit Changes:** Use git commands to save your work

---

## 📝 Notes

- Backend runs on **port 5000**
- Frontend runs on **port 5173** (Vite default)
- Database uses **port 5432** (PostgreSQL default)
- Don't commit `.env` file to git (it's in `.gitignore`)
- `node_modules` are excluded from git

---


