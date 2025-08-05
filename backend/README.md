# MindSpace Backend API Documentation

## 📋 Table of Contents
- [Overview](#overview)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Database Schema](#database-schema)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)

## 🚀 Overview

MindSpace is a mental wellness tracking application that helps users monitor their daily mental health metrics, journal their thoughts, and connect with a supportive community.

### Features
- **User Authentication**: Registration and login system
- **Daily Tracking**: Mood, sleep, stress, focus, and anxiety tracking
- **Journal Entries**: Text-based journaling with prompts
- **Analytics**: Weekly and monthly progress reports
- **Admin Dashboard**: User and content management
- **Community Features**: Forum and testimonials

## 🛠️ Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd MindSpace/backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp env.example .env
```
Edit `.env` with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=mindspace
PORT=5000
NODE_ENV=development
```

4. **Set up the database**
```bash
# Import the database schema
mysql -u root -p < ../mindspace_database.sql
```

5. **Start the server**
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Health Checks

#### GET /health
Returns server health status.
```json
{
  "status": "ok"
}
```

#### GET /health/db
Returns database connection status.
```json
{
  "status": "ok",
  "database": "connected",
  "message": "Database connection is working properly"
}
```

### Authentication

#### POST /api/register
Register a new user.

**Request Body:**
```json
{
  "full_name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123",
  "phone": "+1234567890",
  "date_of_birth": "1990-01-01"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully."
}
```

**Error Responses:**
- `400` - Missing required fields
- `409` - Email already registered

#### POST /api/login
Authenticate a user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Error Responses:**
- `401` - Invalid email or password

### Daily Tracking

#### POST /api/daily-tracking
Save a daily tracking entry.

**Request Body:**
```json
{
  "user_id": 1,
  "mood_emoji": "😊",
  "stress_level": "Medium",
  "sleep_hours": 7.5,
  "focus_rating": 8,
  "anxiety_rating": 3,
  "journal_text": "Feeling great today!"
}
```

**Response (201):**
```json
{
  "message": "Entry saved successfully",
  "date": "2024-08-05"
}
```

**Error Responses:**
- `400` - Missing required fields
- `500` - Database error

#### GET /api/daily-tracking/:user_id
Get user's tracking history.

**Query Parameters:**
- `limit` (optional): Number of entries to return (default: 30)

**Response (200):**
```json
[
  {
    "id": 1,
    "user_id": 1,
    "tracking_date": "2024-08-05",
    "mood_rating": 5,
    "mood_emoji": "😊",
    "stress_level": "Medium",
    "sleep_hours": 7.5,
    "focus_rating": 8,
    "anxiety_rating": 3,
    "journal_text": "Feeling great today!",
    "created_at": "2024-08-05T10:00:00.000Z"
  }
]
```

#### GET /api/daily-tracking/:user_id/today
Get today's entry for a user.

**Response (200):**
```json
{
  "id": 1,
  "user_id": 1,
  "tracking_date": "2024-08-05",
  "mood_rating": 5,
  "mood_emoji": "😊",
  "stress_level": "Medium",
  "sleep_hours": 7.5,
  "focus_rating": 8,
  "anxiety_rating": 3,
  "journal_text": "Feeling great today!"
}
```

**Response (200) - No entry today:**
```json
null
```

#### GET /api/daily-tracking/:user_id/weekly
Get weekly summary for a user.

**Response (200):**
```json
[
  {
    "tracking_date": "2024-08-05",
    "mood_rating": 5,
    "mood_emoji": "😊",
    "stress_level": "Medium",
    "sleep_hours": 7.5,
    "focus_rating": 8,
    "anxiety_rating": 3
  }
]
```

### Content

#### GET /api/blogs
Get blog posts.

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Remembering and celebrating eMoods' founder, Jon Stavis",
    "summary": "A tribute to the visionary behind eMoods and his impact on the mental health community.",
    "date": "2022-11-16",
    "image": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    "category": "Culture"
  }
]
```

#### GET /api/testimonials
Get user testimonials.

**Response (200):**
```json
[
  {
    "name": "Alex P.",
    "text": "Mindspace has helped me track my moods and understand my mental health better. The journal prompts are a lifesaver!",
    "img": "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=256&h=256&facepad=2&q=80"
  }
]
```

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run tests with verbose output
npm run test:verbose
```

### Test Structure

```
test/
├── setup.js          # Jest configuration and global setup
├── basic.test.js     # Basic API endpoint tests
└── api.test.js       # Comprehensive API tests
```

### Test Categories

1. **Health Check Tests**
   - Server health endpoint
   - Database connection status

2. **Authentication Tests**
   - User registration
   - User login
   - Error handling for invalid credentials

3. **Daily Tracking Tests**
   - Save tracking entries
   - Retrieve user history
   - Get today's entry
   - Get weekly summary

4. **Content Tests**
   - Blog posts retrieval
   - Testimonials retrieval

5. **Error Handling Tests**
   - Missing required fields
   - Invalid data formats
   - Non-existent routes

6. **Performance Tests**
   - Response time validation
   - CORS headers verification

### Test Coverage

The test suite covers:
- ✅ All API endpoints
- ✅ Success and error scenarios
- ✅ Data validation
- ✅ Database operations
- ✅ CORS configuration
- ✅ Performance metrics

### Writing New Tests

To add new tests:

1. **Create a new test file:**
```javascript
const request = require('supertest');
const app = require('../index');

describe('New Feature Tests', () => {
  test('should handle new endpoint', async () => {
    const response = await request(app)
      .get('/api/new-endpoint')
      .expect(200);
    
    expect(response.body).toHaveProperty('data');
  });
});
```

2. **Run specific test file:**
```bash
npm test -- test/new-feature.test.js
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Daily Tracking Table
```sql
CREATE TABLE daily_tracking (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    tracking_date DATE NOT NULL,
    mood_rating INT CHECK (mood_rating >= 1 AND mood_rating <= 5),
    mood_emoji VARCHAR(10),
    stress_level ENUM('Low', 'Medium', 'High') NOT NULL,
    sleep_hours DECIMAL(3,1) CHECK (sleep_hours >= 0 AND sleep_hours <= 24),
    focus_rating INT CHECK (focus_rating >= 1 AND focus_rating <= 10),
    anxiety_rating INT CHECK (anxiety_rating >= 1 AND anxiety_rating <= 10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_date (user_id, tracking_date)
);
```

### Journal Entries Table
```sql
CREATE TABLE journal_entries (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    entry_date DATE NOT NULL,
    journal_text TEXT NOT NULL,
    prompt_used VARCHAR(255),
    mood_before_writing INT CHECK (mood_before_writing >= 1 AND mood_before_writing <= 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | MySQL host | `localhost` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASS` | MySQL password | `` |
| `DB_NAME` | Database name | `mindspace` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `EMAIL_USER` | Email for notifications | - |
| `EMAIL_PASS` | Email password | - |

## 🚀 Deployment

### Production Setup

1. **Set environment variables:**
```bash
NODE_ENV=production
DB_HOST=your-production-db-host
DB_USER=your-production-db-user
DB_PASS=your-production-db-password
DB_NAME=mindspace_production
PORT=5000
```

2. **Install dependencies:**
```bash
npm install --production
```

3. **Run database migrations:**
```bash
mysql -u your-user -p your-database < mindspace_database.sql
```

4. **Start the server:**
```bash
npm start
```

### Using PM2 (Recommended)

```bash
# Install PM2
npm install -g pm2

# Start the application
pm2 start index.js --name "mindspace-api"

# Monitor the application
pm2 monit

# View logs
pm2 logs mindspace-api
```

### Docker Deployment

```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

## 🔍 Monitoring & Logging

### Health Checks
- `/health` - Basic server health
- `/health/db` - Database connection status

### Logging
The application logs:
- Server startup/shutdown
- Database connection status
- API request errors
- User registration/login attempts

### Error Handling
- 400: Bad Request (missing fields, invalid data)
- 401: Unauthorized (invalid credentials)
- 404: Not Found (invalid routes)
- 409: Conflict (duplicate email)
- 500: Internal Server Error (database errors)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new features
4. Ensure all tests pass
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation wiki

---

**Last Updated:** August 2024  
**Version:** 1.0.0 