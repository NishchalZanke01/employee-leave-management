# Employee Leave Management System - Frontend

A modern React frontend for managing employee leave requests with Tailwind CSS styling.

## Features

- Modern, responsive UI with Tailwind CSS
- User authentication (Login/Signup)
- Role-based views (Admin/Employee)
- Leave request creation and management
- Real-time leave status tracking
- Dashboard with statistics

## Tech Stack

- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **API Communication**: Axios
- **State Management**: React Context API

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file:
```
REACT_APP_API_URL=http://localhost:5000
```

## Running the Application

Development mode:
```bash
npm start
```

The application will open at `http://localhost:3000`

Production build:
```bash
npm run build
```

## Project Structure

```
src/
├── pages/           # Page components (Login, Signup, Dashboard)
├── components/      # Reusable components (Navbar, LeaveForm, LeaveList, LeaveCard)
├── context/         # Context API (AuthContext)
├── App.js          # Main app component with routing
├── index.js        # Entry point
└── index.css       # Tailwind CSS imports
```

## Features Documentation

### Authentication
- Sign up with name, email, password, and role selection
- Login with email and password
- JWT token-based authentication
- Persistent login using localStorage

### Leave Management
- Create new leave requests with type, dates, and reason
- Automatic calculation of leave days
- View all leave requests (employees see own, admins see all)
- Admin approval/rejection with comments
- Leave request deletion (pending requests only)

## API Integration

The frontend communicates with the backend API at `http://localhost:5000` (or configured via proxy in package.json).

### Available Endpoints:
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `POST /api/leaves` - Create leave request
- `GET /api/leaves` - Get leave requests
- `GET /api/leaves/:id` - Get specific leave
- `PUT /api/leaves/:id` - Update leave status
- `DELETE /api/leaves/:id` - Delete leave request

## Configuration

The frontend is configured to use `http://localhost:5000` as the API proxy (see package.json).

Update this if your backend runs on a different port.
