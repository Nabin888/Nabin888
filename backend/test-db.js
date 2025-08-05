require('dotenv').config();
const pool = require('./db');

async function testDatabase() {
  try {
    console.log('Testing database connection...');
    
    // Test connection
    const connection = await pool.getConnection();
    console.log('✅ Database connection successful!');
    connection.release();

    // Test if tables exist
    try {
      await pool.query('SELECT 1 FROM daily_tracking LIMIT 1');
      console.log('✅ daily_tracking table exists');
    } catch (error) {
      console.log('❌ daily_tracking table does not exist');
    }

    try {
      await pool.query('SELECT 1 FROM journal_entries LIMIT 1');
      console.log('✅ journal_entries table exists');
    } catch (error) {
      console.log('❌ journal_entries table does not exist');
    }

    // Test if users table exists
    try {
      const [users] = await pool.query('SELECT COUNT(*) as count FROM users');
      console.log(`✅ users table exists with ${users[0].count} users`);
    } catch (error) {
      console.log('❌ users table does not exist');
    }

  } catch (error) {
    console.error('❌ Database test failed:', error.message);
  } finally {
    process.exit(0);
  }
}

testDatabase(); 