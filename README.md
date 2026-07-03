# SecureAuth – Modern Login & Authentication System

A full-stack authentication system built with Node.js, Express, MongoDB, and vanilla JS frontend.

## Features
- User Registration with validation
- Secure Login with JWT
- Protected Dashboard
- Password hashing with bcrypt
- Modern glassmorphism UI with dark mode

## Tech Stack
- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Security**: JWT, bcrypt

## Project Structure
```
Level2-SecureAuth/
├── client/          # Frontend
├── server/          # Backend API
├── .gitignore
└── README.md
```

## Setup

### Backend
```bash
cd server
npm install
cp .env.example .env   # fill in your values
npm start
```

### Environment Variables
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/secureauth
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=7d
```

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login & get JWT |
| GET  | /api/auth/profile | Get user profile (protected) |
| POST | /api/auth/logout | Logout |
