# Task Management System (Node.js + SQLite + React + Tailwind)

A full-stack task management application with authentication, role-based access (Admin/User), and CRUD operations.  
Backend built with Node.js, Express, SQLite.  
Frontend built with React, Vite, Tailwind CSS.

---

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Role support: admin and normal user

### Task Management
- Users can create, view, update, and delete their own tasks
- Admin can view all tasks in the system
- Admin can delete any task
- Each task includes title, description, status, creator

### Frontend
- Built using React + Vite
- Tailwind CSS for styling
- Protected routes for authenticated access
- Role-based UI rendering

---

## Tech Stack

### Backend
- Node.js
- Express.js
- SQLite3
- JWT Authentication
- Bcrypt.js

### Frontend
- React (Vite)
- Tailwind CSS
- Axios
- React Router DOM

---

## Project Structure

### Backend
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middleware/
│   ├── auth.js
│   └── admin.js
├── models/
│   └── index.js
├── routes/
│   ├── auth.js
│   └── tasks.js
├── .env
├── server.js
└── package.json


### Frontend
frontend/src/
├── components/
│   ├── Navbar.jsx
│   ├── TaskCard.jsx
│   └── TaskForm.jsx
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   └── CreateEditTask.jsx
├── context/
│   └── AuthContext.jsx
├── services/
│   └── api.js
├── App.jsx
└── main.jsx


---

## Installation and Setup

### 1. Clone the Repository

git clone https://github.com/your-username/your-repository.git

cd your-repository

---

# Backend Setup

cd backend
npm install


### Create `.env` file

PORT=5000
JWT_SECRET=your_jwt_secret_here


### Start Backend

node server.js


Backend will run at:

http://localhost:5000


---

# Frontend Setup

cd ../frontend
npm install


### Tailwind Setup (if not already configured)

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p


### Start Frontend

npm run dev


Frontend will run at:

http://localhost:5173


---

## Running the Full Project

### Start Backend:

cd backend
node server.js


### Start Frontend:

cd frontend
npm run dev

Open frontend Url and you can use application.
