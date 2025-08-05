require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sendMail = require('./mailer');
const pool = require('./db');
const bcrypt = require('bcrypt');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test database connection
async function testDatabaseConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connection successful!');
    console.log(`   Database: ${process.env.DB_NAME || 'mindspace'}`);
    console.log(`   Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`   User: ${process.env.DB_USER || 'root'}`);
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed!');
    console.error('   Error:', error.message);
    console.error('   Please check your database configuration in .env file');
    console.error('   Make sure MySQL is running and the database exists');
    return false;
  }
}

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Database health check
app.get('/health/db', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    connection.release();
    res.json({ 
      status: 'ok', 
      database: 'connected',
      message: 'Database connection is working properly'
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error', 
      database: 'disconnected',
      message: 'Database connection failed',
      error: error.message 
    });
  }
});

// Mock blog posts
app.get('/api/blogs', (req, res) => {
  res.json([
    {
      id: 1,
      title: "Remembering and celebrating eMoods' founder, Jon Stavis",
      summary: "A tribute to the visionary behind eMoods and his impact on the mental health community.",
      date: "2022-11-16",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
      category: "Culture"
    },
    {
      id: 2,
      title: "Be Kind to Your Future Self: Cut Out Minor Annoyance",
      summary: "Practical advice on reducing daily stressors for a happier, healthier you.",
      date: "2022-08-31",
      image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
      category: "Wellness"
    }
  ]);
});

// Mock testimonials
app.get('/api/testimonials', (req, res) => {
  res.json([
    {
      name: "Alex P.",
      text: "Mindspace has helped me track my moods and understand my mental health better. The journal prompts are a lifesaver!",
      img: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=256&h=256&facepad=2&q=80"
    },
    {
      name: "Jamie L.",
      text: "The analytics and reminders keep me consistent. I love the supportive community!",
      img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=256&h=256&facepad=2&q=80"
    }
  ]);
});

// Real registration endpoint (saves user to MySQL)
app.post('/api/register', async (req, res) => {
  const { full_name, email, phone, date_of_birth, password } = req.body;
  if (!full_name || !email || !password) {
    return res.status(400).json({ error: 'Required fields missing.' });
  }
  try {
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email already registered.' });
    }
    const password_hash = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (full_name, email, phone, date_of_birth, password_hash) VALUES (?, ?, ?, ?, ?)',
      [full_name, email, phone, date_of_birth, password_hash]
    );
    res.status(201).json({ message: 'User registered successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed.' });
  }
});

// Login endpoint (checks user credentials)
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    res.json({ 
      message: 'Login successful', 
      user: { 
        id: user.id, 
        full_name: user.full_name, 
        email: user.email,
        role: user.role || 'user'
      } 
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed.' });
  }
});

// Save daily tracking entry
app.post('/api/daily-tracking', async (req, res) => {
  const { user_id, mood_emoji, stress_level, sleep_hours, focus_rating, anxiety_rating, journal_text } = req.body;
  
  console.log('Received entry data:', { user_id, mood_emoji, stress_level, sleep_hours, focus_rating, anxiety_rating, journal_text });
  
  if (!user_id || !mood_emoji || !stress_level || !sleep_hours || !focus_rating || !anxiety_rating) {
    console.log('Missing required fields');
    return res.status(400).json({ error: 'Required fields missing.' });
  }

  try {
    const today = new Date().toISOString().split('T')[0];
    
    // Convert mood emoji to rating (1-5 scale)
    const moodRating = getMoodRating(mood_emoji);
    
    console.log('Attempting to save entry for user:', user_id, 'date:', today);
    
    // First, check if the tables exist
    try {
      await pool.query('SELECT 1 FROM daily_tracking LIMIT 1');
    } catch (tableError) {
      console.error('Table does not exist, creating tables...');
      // Create tables if they don't exist
      await createTables();
    }
    
    // Save to daily_tracking table
    const trackingResult = await pool.query(`
      INSERT INTO daily_tracking (user_id, tracking_date, mood_rating, mood_emoji, stress_level, sleep_hours, focus_rating, anxiety_rating)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        mood_rating = VALUES(mood_rating),
        mood_emoji = VALUES(mood_emoji),
        stress_level = VALUES(stress_level),
        sleep_hours = VALUES(sleep_hours),
        focus_rating = VALUES(focus_rating),
        anxiety_rating = VALUES(anxiety_rating)
    `, [user_id, today, moodRating, mood_emoji, stress_level, sleep_hours, focus_rating, anxiety_rating]);

    console.log('Daily tracking saved successfully');

    // Save journal entry if provided
    if (journal_text && journal_text.trim()) {
      await pool.query(`
        INSERT INTO journal_entries (user_id, entry_date, journal_text, prompt_used, mood_before_writing)
        VALUES (?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE 
          journal_text = VALUES(journal_text),
          mood_before_writing = VALUES(mood_before_writing)
      `, [user_id, today, journal_text, 'How are you feeling today?', moodRating]);
      
      console.log('Journal entry saved successfully');
    }

    res.status(201).json({ 
      message: 'Entry saved successfully',
      date: today
    });
  } catch (err) {
    console.error('Error saving entry:', err);
    res.status(500).json({ error: 'Failed to save entry: ' + err.message });
  }
});

// Get user's tracking history
app.get('/api/daily-tracking/:user_id', async (req, res) => {
  const { user_id } = req.params;
  const { limit = 30 } = req.query; // Default to last 30 days

  try {
    // Check if tables exist first
    try {
      await pool.query('SELECT 1 FROM daily_tracking LIMIT 1');
    } catch (tableError) {
      console.log('Tables do not exist, creating them...');
      await createTables();
    }

    const [rows] = await pool.query(`
      SELECT 
        dt.*,
        je.journal_text,
        je.prompt_used
      FROM daily_tracking dt
      LEFT JOIN journal_entries je ON dt.user_id = je.user_id AND dt.tracking_date = je.entry_date
      WHERE dt.user_id = ?
      ORDER BY dt.tracking_date DESC
      LIMIT ?
    `, [user_id, parseInt(limit)]);

    res.json(rows);
  } catch (err) {
    console.error('Error fetching tracking history:', err);
    res.status(500).json({ error: 'Failed to fetch tracking history: ' + err.message });
  }
});

// Get today's entry for user
app.get('/api/daily-tracking/:user_id/today', async (req, res) => {
  const { user_id } = req.params;
  const today = new Date().toISOString().split('T')[0];

  try {
    // Check if tables exist first
    try {
      await pool.query('SELECT 1 FROM daily_tracking LIMIT 1');
    } catch (tableError) {
      console.log('Tables do not exist, creating them...');
      await createTables();
    }

    const [rows] = await pool.query(`
      SELECT 
        dt.*,
        je.journal_text,
        je.prompt_used
      FROM daily_tracking dt
      LEFT JOIN journal_entries je ON dt.user_id = je.user_id AND dt.tracking_date = je.entry_date
      WHERE dt.user_id = ? AND dt.tracking_date = ?
    `, [user_id, today]);

    if (rows.length > 0) {
      res.json(rows[0]);
    } else {
      res.json(null);
    }
  } catch (err) {
    console.error('Error fetching today\'s entry:', err);
    res.status(500).json({ error: 'Failed to fetch today\'s entry: ' + err.message });
  }
});

// Get user's weekly summary
app.get('/api/daily-tracking/:user_id/weekly', async (req, res) => {
  const { user_id } = req.params;

  try {
    // Check if tables exist first
    try {
      await pool.query('SELECT 1 FROM daily_tracking LIMIT 1');
    } catch (tableError) {
      console.log('Tables do not exist, creating them...');
      await createTables();
    }

    const [rows] = await pool.query(`
      SELECT 
        tracking_date,
        mood_rating,
        mood_emoji,
        stress_level,
        sleep_hours,
        focus_rating,
        anxiety_rating
      FROM daily_tracking
      WHERE user_id = ? 
      AND tracking_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
      ORDER BY tracking_date DESC
    `, [user_id]);

    res.json(rows);
  } catch (err) {
    console.error('Error fetching weekly summary:', err);
    res.status(500).json({ error: 'Failed to fetch weekly summary: ' + err.message });
  }
});

// Helper function to convert mood emoji to rating
function getMoodRating(emoji) {
  const moodMap = {
    '😊': 5, // Very happy
    '😐': 3, // Neutral
    '😢': 2, // Sad
    '😠': 1, // Angry
    '😰': 2, // Anxious
    '😴': 4  // Tired but okay
  };
  return moodMap[emoji] || 3;
}

// Function to create tables if they don't exist
async function createTables() {
  try {
    console.log('Creating daily_tracking table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS daily_tracking (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        tracking_date DATE NOT NULL,
        mood_rating INT CHECK (mood_rating >= 1 AND mood_rating <= 5),
        mood_emoji VARCHAR(10),
        stress_level ENUM('Low', 'Medium', 'High') NOT NULL,
        sleep_hours DECIMAL(3,1) CHECK (sleep_hours >= 0 AND sleep_hours <= 24),
        focus_rating INT CHECK (focus_rating >= 1 AND focus_rating <= 10),
        anxiety_rating INT CHECK (anxiety_rating >= 1 AND anxiety_rating <= 10),
        energy_level INT CHECK (energy_level >= 1 AND energy_level <= 10),
        social_interaction_hours DECIMAL(3,1) DEFAULT 0,
        exercise_minutes INT DEFAULT 0,
        water_intake_glasses INT DEFAULT 0,
        medication_taken BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY unique_user_date (user_id, tracking_date),
        INDEX idx_user_date (user_id, tracking_date),
        INDEX idx_tracking_date (tracking_date)
      )
    `);

    console.log('Creating journal_entries table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS journal_entries (
        id INT PRIMARY KEY AUTO_INCREMENT,
        user_id INT NOT NULL,
        entry_date DATE NOT NULL,
        journal_text TEXT NOT NULL,
        prompt_used VARCHAR(255),
        mood_before_writing INT CHECK (mood_before_writing >= 1 AND mood_before_writing <= 5),
        mood_after_writing INT CHECK (mood_after_writing >= 1 AND mood_after_writing <= 5),
        is_private BOOLEAN DEFAULT TRUE,
        tags JSON,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_user_date (user_id, entry_date),
        INDEX idx_entry_date (entry_date)
      )
    `);

    console.log('Tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
}

// Start server with database connection test
async function startServer() {
  console.log('🚀 Starting MindSpace Backend Server...');
  console.log('📊 Testing database connection...');
  
  const dbConnected = await testDatabaseConnection();
  
  if (dbConnected) {
    app.listen(PORT, () => {
      console.log('✅ Server started successfully!');
      console.log(`   Server running on http://localhost:${PORT}`);
      console.log('   Health check: http://localhost:5000/health');
      console.log('   Registration: POST http://localhost:5000/api/register');
      console.log('   Login: POST http://localhost:5000/api/login');
      console.log('');
      console.log('📝 Available endpoints:');
      console.log('   GET  /health - Health check');
      console.log('   GET  /api/blogs - Get blog posts');
      console.log('   GET  /api/testimonials - Get testimonials');
      console.log('   POST /api/register - User registration');
      console.log('   POST /api/login - User login');
      console.log('   POST /api/daily-tracking - Save daily tracking entry');
      console.log('   GET  /api/daily-tracking/:user_id - Get user tracking history');
      console.log('   GET  /api/daily-tracking/:user_id/today - Get today\'s entry');
      console.log('   GET  /api/daily-tracking/:user_id/weekly - Get weekly summary');
    });
  } else {
    console.error('❌ Server startup failed due to database connection issues');
    console.error('   Please fix the database connection and restart the server');
    process.exit(1);
  }
}

startServer();

// Export app for testing
module.exports = app; 