# User Registration System

A complete web application for user registration and authentication with NestJS backend and React frontend.

## ⚡ Quick Start (5 minutes)

### Prerequisites

- Node.js v14+
- MongoDB (local, Docker, or Atlas)

### 1. Start MongoDB (Choose one option)

**Docker (Easiest):**

```bash
docker-compose up -d
```

**Or use MongoDB Atlas:** Update `.env` with your connection string

### 2. Start Backend

```bash
cd backend
npm run start:dev
```

Backend runs at `http://localhost:3001`

### 3. Start Frontend

```bash
cd frontend
npm start
```

Frontend opens at `http://localhost:3000`

## 📋 Features

**Backend (NestJS):**

- POST `/user/register` - User registration endpoint
- Email & password validation
- Password hashing with bcryptjs
- MongoDB integration
- CORS enabled
- Error handling with meaningful messages

**Frontend (React):**

- Home page with navigation
- Sign Up page with form validation
- Login page (mock implementation)
- React Hook Form validation
- Material UI styling
- React Query for API management
- Responsive design

## 📁 Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── users/          # User module (controller, service, schema, dto)
│   │   ├── main.ts         # App entry point
│   │   └── app.module.ts   # App module
│   ├── .env                # Environment variables
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/          # Home, Login, SignUp pages
│   │   ├── services/       # API client
│   │   ├── hooks/          # Custom React hooks
│   │   ├── App.tsx         # Main component
│   │   └── index.tsx       # Entry point
│   ├── public/index.html
│   └── package.json
│
├── docker-compose.yml      # MongoDB + Mongo Express setup
└── README.md              # This file
```

## 🛠️ API Endpoints

### POST /user/register

Register a new user

**Request:**

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success (201):**

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Errors:**

- 400: Invalid email or password < 6 characters
- 409: User already exists

## 🔧 Development Commands

**Backend:**

```bash
cd backend
npm run start:dev      # Dev server with hot reload
npm run build          # Build for production
npm run start:prod     # Run production build
```

**Frontend:**

```bash
cd frontend
npm start              # Dev server with hot reload
npm run build          # Build for production
npm test               # Run tests
```

## 🔐 Security

- Passwords hashed with bcryptjs (10 salt rounds)
- CORS enabled for `http://localhost:3000`
- Input validation on client & server
- Email uniqueness enforced in database
- Sensitive config in `.env` files

## 🐛 Troubleshooting

**Backend won't start:**

```
Error: connect ECONNREFUSED
```

→ Check if MongoDB is running or verify MONGODB_URI in `.env`

**Frontend can't connect to backend:**
→ Ensure backend runs on port 3001
→ Clear browser cache and try again

**Port already in use:**

```bash
# Kill process or change PORT in .env
# Windows: netstat -ano | findstr :3001
# Linux/Mac: lsof -i :3001
```

**Dependencies issue:**

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📚 Environment Setup

**Backend (.env):**

```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/user-registration
```

**MongoDB Atlas:**

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/user-registration
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

**Quick Deploy:**

1. Install Vercel CLI: `npm i -g vercel`
2. Deploy backend: `cd backend && vercel`
3. Add environment variables on Vercel Dashboard:
   - `MONGODB_URI` (your MongoDB Atlas connection string)
   - `PORT=3001`
   - `NODE_ENV=production`
4. Update `frontend/.env.production` with backend URL
5. Deploy frontend: `cd frontend && vercel`

**Detailed instructions:** See [DEPLOY.md](DEPLOY.md)

### Manual Build for Production:

**Backend:**

```bash
cd backend
npm run build
npm run start:prod
```

**Frontend:**

```bash
cd frontend
npm run build
# Serve the build folder
```

Deploy `backend/dist` and `frontend/build` to your hosting platform.

## 📖 Technology Stack

- **Backend:** NestJS, TypeScript, MongoDB, Mongoose, bcryptjs
- **Frontend:** React, TypeScript, React Router, React Hook Form, Material UI, React Query
- **Database:** MongoDB
- **Package Manager:** npm

## 📝 Database Schema

**User Collection:**

```typescript
{
  _id: ObjectId,
  email: String (unique, lowercase),
  password: String (hashed),
  createdAt: Date
}
```

## ✅ Implementation Status

- ✅ Backend API with registration endpoint
- ✅ MongoDB database integration
- ✅ Password hashing and validation
- ✅ Frontend pages (Home, Login, SignUp)
- ✅ Form validation with React Hook Form
- ✅ Material UI styling
- ✅ CORS configuration
- ✅ Error handling
- ✅ Docker support

---

**Ready to use! Happy coding! 🎉**
