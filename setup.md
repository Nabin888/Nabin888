# MindSpace Setup Guide

## Issues Fixed:
1. ✅ Registration now connects to database instead of localStorage
2. ✅ Login now connects to database instead of localStorage  
3. ✅ StartTracking page now uses backend API
4. ✅ Added proper environment variable support

## Setup Instructions:

### 1. Database Setup
```bash
# Install MySQL if not already installed
# Import the database schema:
mysql -u root -p < mindspace_database.sql
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file (copy from env.example)
cp env.example .env

# Edit .env file with your database credentials:
# DB_HOST=localhost
# DB_USER=root  
# DB_PASS=your_mysql_password
# DB_NAME=mindspace

# Start the backend server
npm start
# or
node index.js
```

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start
```

### 4. Test Registration
1. Go to http://localhost:3000/register
2. Fill out the registration form
3. Check that data is saved to the database
4. Try logging in with the same credentials

## Troubleshooting:

### If registration still doesn't work:
1. Make sure MySQL is running
2. Check that the database `mindspace` exists
3. Verify your database credentials in `.env`
4. Check that the backend is running on port 5000
5. Check browser console for any errors

### If you get CORS errors:
The backend already has CORS configured, but if you still get errors, make sure the backend is running on the correct port.

### Database Connection Issues:
- Make sure MySQL service is running
- Verify the database credentials in your `.env` file
- Check that the `mindspace` database exists

## React Warnings:
The React warnings about deprecated DOM events are likely from third-party libraries and don't affect functionality. The boolean attribute warning should be resolved now that the forms are properly connected to the backend. 