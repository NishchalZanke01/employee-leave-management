# Employee Leave Management System

A modern, full-stack employee leave management system with separate frontend and backend applications.

## Project Overview

- **Admin Panel**: Manage employee leave requests (approve/reject)
- **Employee Portal**: Request and track leave
- **Modern UI**: Responsive design with Tailwind CSS
- **Secure Authentication**: JWT-based role authentication
- **Database**: MongoDB integration with Mongoose

## Technology Stack

### Backend
- Node.js with Express.js
- MongoDB with Mongoose ODM
- JWT Authentication with bcryptjs
- CORS enabled for frontend communication

### Frontend
- React 18 with React Router v6
- Tailwind CSS for styling
- Axios for API communication
- Context API for state management

## Project Structure

```
.
├── server/                 # Backend application
│   ├── src/
│   │   ├── models/        # Database schemas (User, LeaveRequest)
│   │   ├── routes/        # API routes (auth, leaves)
│   │   ├── middleware/    # Authentication middleware
│   │   └── server.js      # Express server entry point
│   ├── package.json
│   └── .env.example
│
├── client/                 # Frontend application
│   ├── src/
│   │   ├── pages/         # Application pages
│   │   ├── components/    # React components
│   │   ├── context/       # Context API
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md             # This file
```

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Step 1: Clone & Install Backend

```bash
cd server
npm install
cp .env.example .env
```

Update `.env` with your MongoDB URI:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/employee_leave
JWT_SECRET=your_super_secret_key
PORT=5000
```

### Step 2: Install Frontend

```bash
cd ../client
npm install
```

### Step 3: Run Backend

```bash
cd server
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 4: Run Frontend (in a new terminal)

```bash
cd client
npm start
```

Frontend will open at `http://localhost:3000`

## API Documentation

### Authentication Endpoints
- **POST** `/api/auth/signup` - Register new user
- **POST** `/api/auth/login` - Login user
- **GET** `/api/auth/me` - Get current user (protected)

### Leave Endpoints
- **POST** `/api/leaves` - Create leave request
- **GET** `/api/leaves` - Get all leaves (admin) or own leaves (employee)
- **GET** `/api/leaves/:id` - Get specific leave request
- **PUT** `/api/leaves/:id` - Approve/reject leave (admin only)
- **DELETE** `/api/leaves/:id` - Delete pending leave request

## User Roles

### Employee
- Create leave requests
- View own leave requests and status
- Delete pending leave requests
- Cannot approve/reject leaves

### Admin
- View all employee leave requests
- Approve or reject leave requests
- Add rejection comments
- Cannot create personal leave requests

## Features

### Authentication
- ✅ User signup with role selection
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcryptjs
- ✅ Token persistence in localStorage
- ✅ Protected routes

### Leave Management
- ✅ Request creation with multiple leave types
- ✅ Automatic day calculation
- ✅ Status tracking (pending, approved, rejected)
- ✅ Admin approval workflow
- ✅ Comment support for rejections
- ✅ Request deletion

### Dashboard
- ✅ Statistics cards (total, pending, approved, rejected)
- ✅ Leave request cards with color coding
- ✅ Status filtering capability
- ✅ Responsive design

### UI/UX
- ✅ Modern Tailwind CSS styling
- ✅ Responsive mobile-first design
- ✅ Loading states
- ✅ Error handling
- ✅ Intuitive navigation

## Leave Types

The system supports the following leave types:
- Casual
- Sick
- Annual
- Maternity
- Paternity
- Unpaid

## Database Schema

### User Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'employee' | 'admin',
  department: String,
  employeeId: String (unique),
  createdAt: Date,
  updatedAt: Date
}
```

### LeaveRequest Collection
```javascript
{
  employeeId: ObjectId,
  employeeName: String,
  leaveType: String,
  startDate: Date,
  endDate: Date,
  numberOfDays: Number,
  reason: String,
  status: 'pending' | 'approved' | 'rejected',
  approvedBy: ObjectId,
  approvalDate: Date,
  approvalComment: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

### Server (.env)
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/employee_leave
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### Client (.env.local)
```
REACT_APP_API_URL=http://localhost:5000
```

## Troubleshooting

### Backend Issues
- **MongoDB Connection Failed**: Check MONGO_URI in .env
- **Port Already in Use**: Change PORT in .env or kill process on port 5000
- **CORS Error**: Ensure client .env points to correct backend URL

### Frontend Issues
- **API 404 Errors**: Ensure backend is running on port 5000
- **Login/Signup Not Working**: Check token storage in localStorage
- **Tailwind Styles Not Applied**: Run `npm install` and restart dev server

## Security Considerations

- ✅ Passwords are hashed with bcryptjs
- ✅ JWT tokens for stateless authentication
- ✅ Protected routes requiring authentication
- ✅ Role-based access control
- ✅ Input validation on backend
- ⚠️ Set strong JWT_SECRET in production
- ⚠️ Use HTTPS in production
- ⚠️ Secure MongoDB Atlas credentials

## Future Enhancements

- User profile management
- Leave balance tracking
- Email notifications
- Calendar view for leaves
- Bulk leave approval
- Advanced reporting
- Two-factor authentication
- Audit logs

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please check the individual README files in the `server` and `client` directories.

## Getting Started with MongoDB Compass

1. Connect to your MongoDB Atlas cluster using MongoDB Compass
2. Use the connection string: `mongodb+srv://username:password@cluster.mongodb.net/`
3. Create database: `employee_leave`
4. Collections will be created automatically by the application
5. You can view and manage data directly in Compass

---

Enjoy using the Employee Leave Management System! 🚀
