# Employee Leave Management System - Setup Guide

## Quick Start (5 minutes)

### Step 1: Set up Your Environment

1. **Create MongoDB Atlas Account**:
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free cluster
   - Copy your connection string

2. **Create Backend Environment File**:
   - In the `server` folder, copy `.env.example` to `.env`
   - Update the `MONGO_URI` with your MongoDB connection string
   - Example:
     ```
     MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/employee_leave
     JWT_SECRET=your_super_secret_key_here
     JWT_EXPIRE=7d
     PORT=5000
     NODE_ENV=development
     ```

### Step 2: Start the Development Servers

#### Option A: Using VS Code Tasks (Recommended)

1. Open the project in VS Code
2. Press `Ctrl+Shift+B` (Windows/Linux) or `Cmd+Shift+B` (Mac)
3. Select **"Backend: Start Development Server"**
4. Open another terminal: `Ctrl+` + Backtick
5. Run **"Frontend: Start React App"** from the task menu

#### Option B: Using Terminal (Manual)

**Terminal 1 - Backend**:
```bash
cd server
npm run dev
```
Server will run on `http://localhost:5000`

**Terminal 2 - Frontend**:
```bash
cd client
npm start
```
Frontend will open at `http://localhost:3000`

### Step 3: Test the Application

1. **Sign Up**: Create a test account (choose "Employee" or "Admin" role)
2. **Admin Test**:
   - Sign up as Admin
   - Create leave requests and approve them from another account
3. **Employee Test**:
   - Sign up as Employee
   - Create a leave request
   - Wait for admin approval

## Detailed Setup Guide

### Prerequisites
- Node.js v14+ (check: `node -v`)
- npm (check: `npm -v`)
- MongoDB Atlas account (free tier available)
- VS Code (optional, but recommended)

### Project Structure

```
employeeleave/
├── .vscode/            # VS Code configurations
│   └── tasks.json      # Development tasks
├── .github/            # GitHub configurations
│   └── copilot-instructions.md
├── server/             # Backend API
│   ├── src/
│   │   ├── models/     # Database models
│   │   ├── routes/     # API routes
│   │   ├── middleware/ # Auth middleware
│   │   └── server.js   # Express server
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── client/             # React Frontend
│   ├── src/
│   │   ├── pages/      # Page components
│   │   ├── components/ # Reusable components
│   │   ├── context/    # State management
│   │   ├── App.js      # Main app
│   │   └── index.js    # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── README.md
└── README.md           # Project documentation
```

### MongoDB Setup

1. **Create MongoDB Atlas Account**:
   ```
   https://www.mongodb.com/cloud/atlas
   ```

2. **Create a Cluster**:
   - Free tier is sufficient (M0 cluster)
   - Choose your region
   - Wait for cluster to be ready (~5 minutes)

3. **Get Connection String**:
   - Click "Connect" button
   - Select "Connect your application"
   - Copy the connection string
   - Replace `<username>:<password>` with your credentials

4. **Create IP Whitelist Entry**:
   - Go to Network Access
   - Add your IP address (or 0.0.0.0/0 for development)

5. **Update `.env` file**:
   ```
   MONGO_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/employee_leave?retryWrites=true&w=majority
   ```

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies (already done)
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your MongoDB URI and JWT secret
# Run development server
npm run dev
```

**Expected Output**:
```
Server running on port 5000
MongoDB Connected Successfully
```

### Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies (already done)
npm install

# Start development server
npm start
```

**This will**:
- Compile React application
- Open browser at `http://localhost:3000`
- Enable hot reloading (changes auto-refresh)

## API Testing

### Using cURL or Postman

**Login**:
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Create Leave Request**:
```bash
POST http://localhost:5000/api/leaves
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "leaveType": "casual",
  "startDate": "2024-04-20",
  "endDate": "2024-04-22",
  "numberOfDays": 3,
  "reason": "Personal work"
}
```

## Troubleshooting

### MongoDB Connection Issues
- ✅ Verify connection string in `.env`
- ✅ Check if IP whitelist includes your IP
- ✅ Ensure database credentials are correct
- ✅ Check internet connection

### Port Already in Use
```bash
# Windows: Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux: Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### Frontend Not Connecting to Backend
- ✅ Ensure backend is running (`http://localhost:5000`)
- ✅ Check browser console for CORS errors
- ✅ Verify `.env` proxy setting in client `package.json`
- ✅ Clear browser cache and restart

### Dependencies Installation Failed
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

## Development Workflow

### Making Changes

**Backend Changes**:
- Edit files in `server/src/`
- Server automatically restarts (nodemon)
- Test with API client (Postman, cURL, etc.)

**Frontend Changes**:
- Edit files in `client/src/`
- Browser automatically refreshes (HMR)
- Check browser console for errors

### Code Structure Best Practices

**Backend**:
- Keep routes simple, use controllers for logic
- Validate input on backend
- Use middleware for authentication checks
- Return consistent JSON responses

**Frontend**:
- Use hooks (useState, useEffect) for state
- Keep components small and reusable
- Use Context API for global state
- Separate concerns (pages, components, context)

## Next Steps

1. **Explore the Application**:
   - Create test accounts
   - Create leave requests
   - Test approval workflow
   - Check data in MongoDB Atlas

2. **Customize**:
   - Add more leave types
   - Customize UI colors (Tailwind)
   - Add more fields to leave requests
   - Implement email notifications

3. **Deploy**:
   - Backend: Deploy to Heroku, Vercel, Cloud Run
   - Frontend: Deploy to Vercel, Netlify, GitHub Pages
   - Database: Use MongoDB Atlas (already cloud-based)

## Useful Commands

### Backend Commands
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start

# Fix vulnerabilities
npm audit fix

# Check vulnerabilities
npm audit
```

### Frontend Commands
```bash
# Development mode
npm start

# Production build
npm run build

# Run tests
npm test

# Fix vulnerabilities
npm audit fix
```

## Environment Variables Reference

### Server (.env)
| Variable | Purpose | Example |
|----------|---------|---------|
| MONGO_URI | MongoDB connection string | mongodb+srv://... |
| JWT_SECRET | Secret key for JWT tokens | your-secret-key-here |
| JWT_EXPIRE | Token expiration duration | 7d |
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |

### Client (.env.local)
| Variable | Purpose | Example |
|----------|---------|---------|
| REACT_APP_API_URL | Backend API URL | http://localhost:5000 |

## Security Checklist

Before deploying to production:
- [ ] Change JWT_SECRET to a strong value
- [ ] Enable HTTPS
- [ ] Set proper MongoDB Atlas IP whitelist
- [ ] Use environment variables for sensitive data
- [ ] Run `npm audit fix` to fix vulnerabilities
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Use CORS properly
- [ ] Set secure MongoDB authentication
- [ ] Monitor server logs

## Support & Documentation

- **Backend Docs**: See `server/README.md`
- **Frontend Docs**: See `client/README.md`
- **Project Overview**: See main `README.md`
- **Code Comments**: Check source files for inline documentation

---

Happy developing! 🚀

For questions or issues, refer to the detailed README files in each directory.
