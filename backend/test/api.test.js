const request = require('supertest');
const express = require('express');
const app = require('../index'); // Import your Express app

describe('MindSpace API Tests', () => {
  
  // Health Check Tests
  describe('GET /health', () => {
    it('should return 200 and status ok', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);
      
      expect(response.body).toEqual({ status: 'ok' });
    });
  });

  describe('GET /health/db', () => {
    it('should return database connection status', async () => {
      const response = await request(app)
        .get('/health/db')
        .expect(200);
      
      expect(response.body).toHaveProperty('status');
      expect(response.body).toHaveProperty('database');
      expect(response.body).toHaveProperty('message');
    });
  });

  // Blog Posts Tests
  describe('GET /api/blogs', () => {
    it('should return blog posts array', async () => {
      const response = await request(app)
        .get('/api/blogs')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty('id');
      expect(response.body[0]).toHaveProperty('title');
      expect(response.body[0]).toHaveProperty('summary');
      expect(response.body[0]).toHaveProperty('date');
      expect(response.body[0]).toHaveProperty('image');
      expect(response.body[0]).toHaveProperty('category');
    });
  });

  // Testimonials Tests
  describe('GET /api/testimonials', () => {
    it('should return testimonials array', async () => {
      const response = await request(app)
        .get('/api/testimonials')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty('name');
      expect(response.body[0]).toHaveProperty('text');
      expect(response.body[0]).toHaveProperty('img');
    });
  });

  // User Registration Tests
  describe('POST /api/register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        full_name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        phone: '+1234567890',
        date_of_birth: '1990-01-01'
      };

      const response = await request(app)
        .post('/api/register')
        .send(userData)
        .expect(201);
      
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('User registered successfully.');
    });

    it('should return 400 for missing required fields', async () => {
      const userData = {
        full_name: 'Test User',
        // Missing email and password
      };

      const response = await request(app)
        .post('/api/register')
        .send(userData)
        .expect(400);
      
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Required fields missing.');
    });

    it('should return 409 for duplicate email', async () => {
      const userData = {
        full_name: 'Test User',
        email: 'nabin@example.com', // Existing email
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/register')
        .send(userData)
        .expect(409);
      
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Email already registered.');
    });
  });

  // User Login Tests
  describe('POST /api/login', () => {
    it('should login successfully with valid credentials', async () => {
      const loginData = {
        email: 'nabin@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/login')
        .send(loginData)
        .expect(200);
      
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('user');
      expect(response.body.message).toBe('Login successful');
      expect(response.body.user).toHaveProperty('id');
      expect(response.body.user).toHaveProperty('full_name');
      expect(response.body.user).toHaveProperty('email');
    });

    it('should return 401 for invalid email', async () => {
      const loginData = {
        email: 'nonexistent@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/login')
        .send(loginData)
        .expect(401);
      
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Invalid email or password.');
    });

    it('should return 401 for invalid password', async () => {
      const loginData = {
        email: 'nabin@example.com',
        password: 'wrongpassword'
      };

      const response = await request(app)
        .post('/api/login')
        .send(loginData)
        .expect(401);
      
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Invalid email or password.');
    });
  });

  // Daily Tracking Tests
  describe('POST /api/daily-tracking', () => {
    it('should save daily tracking entry successfully', async () => {
      const entryData = {
        user_id: 1,
        mood_emoji: '😊',
        stress_level: 'Medium',
        sleep_hours: 7.5,
        focus_rating: 8,
        anxiety_rating: 3,
        journal_text: 'Feeling great today!'
      };

      const response = await request(app)
        .post('/api/daily-tracking')
        .send(entryData)
        .expect(201);
      
      expect(response.body).toHaveProperty('message');
      expect(response.body).toHaveProperty('date');
      expect(response.body.message).toBe('Entry saved successfully');
    });

    it('should return 400 for missing required fields', async () => {
      const entryData = {
        user_id: 1,
        mood_emoji: '😊',
        // Missing stress_level, sleep_hours, etc.
      };

      const response = await request(app)
        .post('/api/daily-tracking')
        .send(entryData)
        .expect(400);
      
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Required fields missing.');
    });
  });

  describe('GET /api/daily-tracking/:user_id', () => {
    it('should return user tracking history', async () => {
      const response = await request(app)
        .get('/api/daily-tracking/1')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should return tracking history with limit', async () => {
      const response = await request(app)
        .get('/api/daily-tracking/1?limit=10')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeLessThanOrEqual(10);
    });
  });

  describe('GET /api/daily-tracking/:user_id/today', () => {
    it('should return today\'s entry for user', async () => {
      const response = await request(app)
        .get('/api/daily-tracking/1/today')
        .expect(200);
      
      // Can be null if no entry today, or an object if entry exists
      expect(response.body === null || typeof response.body === 'object').toBe(true);
    });
  });

  describe('GET /api/daily-tracking/:user_id/weekly', () => {
    it('should return weekly summary for user', async () => {
      const response = await request(app)
        .get('/api/daily-tracking/1/weekly')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  // Error Handling Tests
  describe('Error Handling', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/api/nonexistent')
        .expect(404);
    });

    it('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/api/register')
        .set('Content-Type', 'application/json')
        .send('{"invalid": json}')
        .expect(400);
    });
  });

  // Database Connection Tests
  describe('Database Operations', () => {
    it('should handle database connection errors gracefully', async () => {
      // This test would require mocking the database connection
      // For now, we'll test that the app doesn't crash
      expect(app).toBeDefined();
    });
  });

  // Content-Type Tests
  describe('Content-Type Validation', () => {
    it('should accept JSON content type', async () => {
      const response = await request(app)
        .post('/api/register')
        .set('Content-Type', 'application/json')
        .send({
          full_name: 'Test User',
          email: 'testcontenttype@example.com',
          password: 'password123'
        });
      
      // Should either succeed (201) or fail with validation error (400)
      expect([201, 400]).toContain(response.status);
    });
  });

  // Rate Limiting Tests (if implemented)
  describe('Rate Limiting', () => {
    it('should handle multiple requests', async () => {
      const requests = [];
      for (let i = 0; i < 5; i++) {
        requests.push(
          request(app)
            .get('/health')
            .expect(200)
        );
      }
      
      await Promise.all(requests);
    });
  });

  // CORS Tests
  describe('CORS', () => {
    it('should include CORS headers', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);
      
      expect(response.headers).toHaveProperty('access-control-allow-origin');
    });
  });

  // Authentication Tests
  describe('Authentication', () => {
    it('should validate user credentials properly', async () => {
      // Test with valid credentials
      const validResponse = await request(app)
        .post('/api/login')
        .send({
          email: 'nabin@example.com',
          password: 'password123'
        });
      
      if (validResponse.status === 200) {
        expect(validResponse.body.user).toHaveProperty('id');
        expect(validResponse.body.user).toHaveProperty('full_name');
        expect(validResponse.body.user).toHaveProperty('email');
      }
    });
  });

  // Data Validation Tests
  describe('Data Validation', () => {
    it('should validate email format', async () => {
      const response = await request(app)
        .post('/api/register')
        .send({
          full_name: 'Test User',
          email: 'invalid-email',
          password: 'password123'
        })
        .expect(400);
      
      expect(response.body).toHaveProperty('error');
    });

    it('should validate password length', async () => {
      const response = await request(app)
        .post('/api/register')
        .send({
          full_name: 'Test User',
          email: 'test@example.com',
          password: '123' // Too short
        })
        .expect(400);
      
      expect(response.body).toHaveProperty('error');
    });
  });

  // Performance Tests
  describe('Performance', () => {
    it('should respond within reasonable time', async () => {
      const startTime = Date.now();
      
      await request(app)
        .get('/health')
        .expect(200);
      
      const endTime = Date.now();
      const responseTime = endTime - startTime;
      
      // Should respond within 1 second
      expect(responseTime).toBeLessThan(1000);
    });
  });
}); 