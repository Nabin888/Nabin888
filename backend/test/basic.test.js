const request = require('supertest');
const express = require('express');

// Import the app
const app = require('../index');

describe('MindSpace API Basic Tests', () => {
  
  // Health Check Tests
  describe('Health Endpoints', () => {
    test('GET /health should return 200 and status ok', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);
      
      expect(response.body).toEqual({ status: 'ok' });
    });

    test('GET /health/db should return database status', async () => {
      const response = await request(app)
        .get('/health/db')
        .expect(200);
      
      expect(response.body).toHaveProperty('status');
      expect(response.body).toHaveProperty('database');
      expect(response.body).toHaveProperty('message');
    });
  });

  // Blog Posts Tests
  describe('Blog Posts', () => {
    test('GET /api/blogs should return blog posts array', async () => {
      const response = await request(app)
        .get('/api/blogs')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty('id');
      expect(response.body[0]).toHaveProperty('title');
      expect(response.body[0]).toHaveProperty('summary');
    });
  });

  // Testimonials Tests
  describe('Testimonials', () => {
    test('GET /api/testimonials should return testimonials array', async () => {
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
  describe('User Registration', () => {
    test('POST /api/register should return 400 for missing required fields', async () => {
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

    test('POST /api/register should return 409 for duplicate email', async () => {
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
  describe('User Login', () => {
    test('POST /api/login should return 401 for invalid email', async () => {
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

    test('POST /api/login should return 401 for invalid password', async () => {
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
  describe('Daily Tracking', () => {
    test('POST /api/daily-tracking should return 400 for missing required fields', async () => {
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

    test('GET /api/daily-tracking/:user_id should return array', async () => {
      const response = await request(app)
        .get('/api/daily-tracking/1')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
    });

    test('GET /api/daily-tracking/:user_id/today should return data or null', async () => {
      const response = await request(app)
        .get('/api/daily-tracking/1/today')
        .expect(200);
      
      // Can be null if no entry today, or an object if entry exists
      expect(response.body === null || typeof response.body === 'object').toBe(true);
    });

    test('GET /api/daily-tracking/:user_id/weekly should return array', async () => {
      const response = await request(app)
        .get('/api/daily-tracking/1/weekly')
        .expect(200);
      
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  // Error Handling Tests
  describe('Error Handling', () => {
    test('should return 404 for non-existent routes', async () => {
      await request(app)
        .get('/api/nonexistent')
        .expect(404);
    });
  });

  // CORS Tests
  describe('CORS', () => {
    test('should include CORS headers', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);
      
      expect(response.headers).toHaveProperty('access-control-allow-origin');
    });
  });

  // Performance Tests
  describe('Performance', () => {
    test('should respond within reasonable time', async () => {
      const startTime = Date.now();
      
      await request(app)
        .get('/health')
        .expect(200);
      
      const endTime = Date.now();
      const responseTime = endTime - startTime;
      
      // Should respond within 2 seconds
      expect(responseTime).toBeLessThan(2000);
    });
  });
}); 