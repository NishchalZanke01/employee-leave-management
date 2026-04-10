# Employee Leave Management System - Backend

A Node.js/Express backend server for managing employee leave requests with MongoDB database.

## Features

- User authentication (Signup/Login) for Admin and Employee
- JWT-based authorization
- Leave request management (CRUD operations)
- Role-based access control
- MongoDB integration with Mongoose ODM

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Encryption**: bcryptjs

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the server directory:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string and JWT secret:
```
MONGO_URI=mongodb+srv://username:password@your-cluster.mongodb.net/employee_leave
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

## Running the Server

Development mode (with nodemon):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Leave Requests
- `POST /api/leaves` - Create a new leave request (Protected)
- `GET /api/leaves` - Get leave requests (Protected)
- `GET /api/leaves/:id` - Get a specific leave request (Protected)
- `PUT /api/leaves/:id` - Approve/Reject leave request (Admin only)
- `DELETE /api/leaves/:id` - Delete a leave request (Protected)

## Environment Variables

- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token generation
- `JWT_EXPIRE` - Token expiration duration
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
