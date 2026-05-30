# Project Manager App

A full-stack Project Management Mobile Application built using React Native (Expo), Node.js, Express.js, MongoDB, Redux Toolkit, and JWT Authentication.

## Features

### Authentication

* User Registration
* Email OTP Verification
* User Login
* JWT Authentication
* Persistent Login using AsyncStorage
* Logout Functionality

### Project Management

* Create Project
* View Projects
* Delete Project

### Task Management

* Create Tasks
* View Tasks by Project
* Mark Tasks as Complete / Incomplete
* Delete Tasks

### State Management

* Redux Toolkit
* Async Thunks
* Centralized State Management

### Backend Features

* RESTful APIs
* MongoDB Database
* JWT Authentication Middleware
* Input Validation
* Error Handling Middleware
* Modular Architecture

---

# Tech Stack

## Frontend

* React Native
* Expo
* Redux Toolkit
* React Navigation
* Axios
* AsyncStorage

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Bcrypt
* Nodemailer
* Express Validator

---

# Project Structure

## Backend

```text
server/
│
├── src/
│   ├── config/
│   ├── middleware/
│   ├── modules/
│   │   ├── auth/
│   │   ├── projects/
│   │   └── tasks/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── .env
└── package.json
```

## Frontend

```text
client/
│
├── src/
│   ├── api/
│   ├── app/
│   ├── navigation/
│   ├── redux/
│   │   ├── auth/
│   │   ├── projects/
│   │   └── tasks/
│   ├── screens/
│   │   ├── auth/
│   │   ├── projects/
│   │   └── tasks/
│   ├── components/
│   └── utils/
│
├── App.js
└── package.json
```

---

# Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

EMAIL=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

---

## Backend Setup

```bash
cd server

npm install

npm run dev
```

---

## Frontend Setup

```bash
cd client

npm install

npx expo start
```

---

# API Endpoints

## Authentication

### Signup

```http
POST /api/auth/signup
```

### Verify OTP

```http
POST /api/auth/verify-otp
```

### Login

```http
POST /api/auth/login
```

---

## Projects

### Create Project

```http
POST /api/projects
```

### Get Projects

```http
GET /api/projects
```

### Delete Project

```http
DELETE /api/projects/:id
```

---

## Tasks

### Create Task

```http
POST /api/tasks
```

### Get Tasks

```http
GET /api/tasks/:projectId
```

### Toggle Task Status

```http
PATCH /api/tasks/:id
```

### Delete Task

```http
DELETE /api/tasks/:id
```

---

# Authentication Flow

```text
Signup
   ↓
OTP Sent to Email
   ↓
Verify OTP
   ↓
JWT Generated
   ↓
Login Session Created
   ↓
Access Protected Routes
```

---



---


