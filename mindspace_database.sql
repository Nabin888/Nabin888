-- =====================================================
-- MindSpace: Mental Health Tracker & Support System
-- Complete MySQL Database Schema
-- =====================================================

-- Create the database
CREATE DATABASE IF NOT EXISTS mindspace;
USE mindspace;

-- =====================================================
-- USERS TABLE
-- =====================================================
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    password_hash VARCHAR(255) NOT NULL,
    profile_picture VARCHAR(255),
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    emergency_contact_relationship VARCHAR(50),
    notification_preferences JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    is_active BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    verification_token VARCHAR(255),
    reset_password_token VARCHAR(255),
    reset_password_expires TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
);

-- =====================================================
-- DAILY TRACKING TABLE
-- =====================================================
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
    energy_level INT CHECK (energy_level >= 1 AND energy_level <= 10),
    social_interaction_hours DECIMAL(3,1) DEFAULT 0,
    exercise_minutes INT DEFAULT 0,
    water_intake_glasses INT DEFAULT 0,
    medication_taken BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_date (user_id, tracking_date),
    INDEX idx_user_date (user_id, tracking_date),
    INDEX idx_tracking_date (tracking_date)
);

-- =====================================================
-- JOURNAL ENTRIES TABLE
-- =====================================================
CREATE TABLE journal_entries (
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
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_date (user_id, entry_date),
    INDEX idx_entry_date (entry_date)
);

-- =====================================================
-- CONTACT FORM SUBMISSIONS TABLE
-- =====================================================
CREATE TABLE contact_submissions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    message TEXT NOT NULL,
    how_did_you_find_us VARCHAR(100),
    subject VARCHAR(200),
    status ENUM('New', 'In Progress', 'Resolved', 'Closed') DEFAULT 'New',
    priority ENUM('Low', 'Medium', 'High', 'Urgent') DEFAULT 'Medium',
    assigned_to INT,
    response_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    responded_at TIMESTAMP NULL,
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_email (email)
);

-- =====================================================
-- BLOG POSTS TABLE
-- =====================================================
CREATE TABLE blog_posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    summary TEXT,
    content LONGTEXT NOT NULL,
    author_id INT,
    author_name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    tags JSON,
    featured_image VARCHAR(255),
    status ENUM('Draft', 'Published', 'Archived') DEFAULT 'Draft',
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    view_count INT DEFAULT 0,
    like_count INT DEFAULT 0,
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_published_at (published_at),
    INDEX idx_slug (slug)
);

-- =====================================================
-- TESTIMONIALS TABLE
-- =====================================================
CREATE TABLE testimonials (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    text TEXT NOT NULL,
    img VARCHAR(255),
    rating INT CHECK (rating >= 1 AND rating <= 5),
    user_id INT,
    is_verified BOOLEAN DEFAULT FALSE,
    is_featured BOOLEAN DEFAULT FALSE,
    status ENUM('Pending', 'Approved', 'Rejected') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_status (status),
    INDEX idx_is_featured (is_featured),
    INDEX idx_rating (rating)
);

-- =====================================================
-- MENTAL HEALTH RESOURCES TABLE
-- =====================================================
CREATE TABLE mental_health_resources (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    resource_type ENUM('Article', 'Video', 'Exercise', 'Meditation', 'Emergency') NOT NULL,
    category VARCHAR(100),
    content_url VARCHAR(255),
    content_text LONGTEXT,
    duration_minutes INT,
    difficulty_level ENUM('Beginner', 'Intermediate', 'Advanced'),
    tags JSON,
    is_featured BOOLEAN DEFAULT FALSE,
    is_free BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_resource_type (resource_type),
    INDEX idx_category (category),
    INDEX idx_is_featured (is_featured)
);

-- =====================================================
-- USER GOALS TABLE
-- =====================================================
CREATE TABLE user_goals (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    goal_type ENUM('Mood', 'Sleep', 'Exercise', 'Social', 'Work', 'Personal') NOT NULL,
    target_value DECIMAL(5,2),
    current_value DECIMAL(5,2) DEFAULT 0,
    unit VARCHAR(20),
    start_date DATE NOT NULL,
    target_date DATE,
    status ENUM('Active', 'Completed', 'Paused', 'Cancelled') DEFAULT 'Active',
    progress_percentage DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_status (user_id, status),
    INDEX idx_goal_type (goal_type)
);

-- =====================================================
-- REMINDERS TABLE
-- =====================================================
CREATE TABLE reminders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    reminder_type ENUM('Medication', 'Exercise', 'Journal', 'Mood Check', 'Sleep', 'Custom') NOT NULL,
    frequency ENUM('Once', 'Daily', 'Weekly', 'Monthly') NOT NULL,
    time_of_day TIME,
    days_of_week JSON,
    is_active BOOLEAN DEFAULT TRUE,
    last_triggered TIMESTAMP NULL,
    next_trigger TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_active (user_id, is_active),
    INDEX idx_next_trigger (next_trigger)
);

-- =====================================================
-- SUPPORT FORUM TABLE
-- =====================================================
CREATE TABLE forum_posts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100),
    is_anonymous BOOLEAN DEFAULT FALSE,
    is_pinned BOOLEAN DEFAULT FALSE,
    view_count INT DEFAULT 0,
    reply_count INT DEFAULT 0,
    like_count INT DEFAULT 0,
    status ENUM('Active', 'Closed', 'Hidden') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_category (category),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

-- =====================================================
-- FORUM REPLIES TABLE
-- =====================================================
CREATE TABLE forum_replies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    post_id INT NOT NULL,
    user_id INT,
    content TEXT NOT NULL,
    is_anonymous BOOLEAN DEFAULT FALSE,
    is_helpful BOOLEAN DEFAULT FALSE,
    like_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES forum_posts(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_post_id (post_id),
    INDEX idx_created_at (created_at)
);

-- =====================================================
-- ANALYTICS TABLE
-- =====================================================
CREATE TABLE user_analytics (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    date DATE NOT NULL,
    mood_trend VARCHAR(20),
    stress_trend VARCHAR(20),
    sleep_quality DECIMAL(3,2),
    productivity_score DECIMAL(3,2),
    wellness_score DECIMAL(3,2),
    insights JSON,
    recommendations JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_date (user_id, date),
    INDEX idx_user_date (user_id, date)
);

-- =====================================================
-- EMERGENCY CONTACTS TABLE
-- =====================================================
CREATE TABLE emergency_contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    contact_name VARCHAR(100) NOT NULL,
    relationship VARCHAR(50),
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
);

-- =====================================================
-- INSERT SAMPLE DATA
-- =====================================================

-- Insert sample users
INSERT INTO users (full_name, email, phone, date_of_birth, password_hash, is_verified) VALUES
('Nabin Shahi Thakuri', 'nabin@example.com', '+977 9701711474', '1995-03-15', '$2b$10$hashedpassword123', TRUE),
('Shikhar Bdr Chand', 'shikhar@example.com', '+977 9841234567', '1992-07-22', '$2b$10$hashedpassword456', TRUE),
('Dipak Thapa', 'dipak@example.com', '+977 9859876543', '1988-11-08', '$2b$10$hashedpassword789', TRUE);

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, summary, content, author_name, category, status, published_at) VALUES
('Remembering and celebrating eMoods founder, Jon Stavis', 'remembering-emoods-founder', 'A tribute to the visionary behind eMoods and his impact on the mental health community.', 'Full article content here...', 'MindSpace Team', 'Culture', 'Published', '2022-11-16 10:00:00'),
('Be Kind to Your Future Self: Cut Out Minor Annoyance', 'be-kind-to-future-self', 'Practical advice on reducing daily stressors for a happier, healthier you.', 'Full article content here...', 'MindSpace Team', 'Wellness', 'Published', '2022-08-31 14:30:00'),
('What My Baby Taught Me About Failure - We are All Humans in Training', 'baby-taught-me-failure', 'Personal reflections on growth, learning, and embracing imperfection.', 'Full article content here...', 'MindSpace Team', 'Mental Health', 'Published', '2022-04-05 09:15:00'),
('7 Ways to Inspire Creativity', '7-ways-inspire-creativity', 'Unlock your creative potential with these science-backed tips.', 'Full article content here...', 'MindSpace Team', 'Wellness', 'Published', '2021-09-28 16:45:00'),
('How the Gig Economy Benefits People With Mental Health Concerns', 'gig-economy-mental-health', 'Exploring the positive impact of flexible work on mental wellness.', 'Full article content here...', 'MindSpace Team', 'Culture', 'Published', '2021-08-23 11:20:00');

-- Insert sample testimonials
INSERT INTO testimonials (name, text, img, rating, is_verified, is_featured, status) VALUES
('Nabin Shahi Thakuri', 'Mindspace has helped me track my moods and understand my mental health better. The journal prompts are a lifesaver!', 'https://randomuser.me/api/portraits/men/32.jpg', 5, TRUE, TRUE, 'Approved'),
('Shikhar Bdr Chand', 'The analytics and reminders keep me consistent. I love the supportive community!', 'https://randomuser.me/api/portraits/men/45.jpg', 5, TRUE, TRUE, 'Approved'),
('Dipak Thapa', 'The sleep tracking feature has completely changed my routine. I finally understand my sleep patterns and feel so much better!', 'https://randomuser.me/api/portraits/men/65.jpg', 5, TRUE, TRUE, 'Approved');

-- Insert sample mental health resources
INSERT INTO mental_health_resources (title, description, resource_type, category, content_url, duration_minutes, difficulty_level, is_featured) VALUES
('5-Minute Breathing Exercise', 'A quick breathing exercise to reduce stress and anxiety', 'Exercise', 'Stress Management', 'https://example.com/breathing-exercise', 5, 'Beginner', TRUE),
('Understanding Anxiety', 'Comprehensive guide to understanding and managing anxiety', 'Article', 'Anxiety', 'https://example.com/anxiety-guide', NULL, 'Beginner', TRUE),
('Guided Meditation for Sleep', 'Relaxing meditation to help you fall asleep faster', 'Meditation', 'Sleep', 'https://example.com/sleep-meditation', 15, 'Beginner', TRUE),
('Crisis Hotlines Directory', 'Emergency contact information for mental health crisis support', 'Emergency', 'Crisis Support', 'https://example.com/crisis-hotlines', NULL, 'Beginner', TRUE);

-- Insert sample contact submissions
INSERT INTO contact_submissions (name, email, phone, message, how_did_you_find_us, subject, status) VALUES
('John Doe', 'john@example.com', '+1 555-0123', 'I would like to learn more about your mental health tracking features.', 'Google Search', 'Product Inquiry', 'New'),
('Jane Smith', 'jane@example.com', '+1 555-0456', 'Great platform! I have some suggestions for improvement.', 'Social Media', 'Feedback', 'In Progress');

-- =====================================================
-- CREATE VIEWS FOR ANALYTICS
-- =====================================================

-- View for user dashboard summary
CREATE VIEW user_dashboard_summary AS
SELECT 
    u.id,
    u.full_name,
    u.email,
    COUNT(DISTINCT dt.tracking_date) as tracking_days,
    COUNT(DISTINCT je.entry_date) as journal_entries,
    AVG(dt.mood_rating) as avg_mood,
    AVG(dt.sleep_hours) as avg_sleep,
    AVG(dt.stress_level) as avg_stress,
    MAX(dt.tracking_date) as last_tracking_date
FROM users u
LEFT JOIN daily_tracking dt ON u.id = dt.user_id
LEFT JOIN journal_entries je ON u.id = je.user_id
WHERE u.is_active = TRUE
GROUP BY u.id, u.full_name, u.email;

-- View for weekly mood trends
CREATE VIEW weekly_mood_trends AS
SELECT 
    user_id,
    YEARWEEK(tracking_date) as week_year,
    AVG(mood_rating) as avg_mood,
    AVG(stress_level) as avg_stress,
    AVG(sleep_hours) as avg_sleep,
    COUNT(*) as tracking_days
FROM daily_tracking
WHERE tracking_date >= DATE_SUB(CURDATE(), INTERVAL 12 WEEK)
GROUP BY user_id, YEARWEEK(tracking_date);

-- =====================================================
-- CREATE STORED PROCEDURES
-- =====================================================

DELIMITER //

-- Procedure to get user's weekly summary
CREATE PROCEDURE GetUserWeeklySummary(IN user_id_param INT)
BEGIN
    SELECT 
        tracking_date,
        mood_rating,
        stress_level,
        sleep_hours,
        focus_rating,
        anxiety_rating
    FROM daily_tracking
    WHERE user_id = user_id_param 
    AND tracking_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
    ORDER BY tracking_date DESC;
END //

-- Procedure to calculate wellness score
CREATE PROCEDURE CalculateWellnessScore(IN user_id_param INT, IN date_param DATE)
BEGIN
    DECLARE mood_score DECIMAL(3,2);
    DECLARE sleep_score DECIMAL(3,2);
    DECLARE stress_score DECIMAL(3,2);
    DECLARE wellness_score DECIMAL(3,2);
    
    -- Get mood score (1-5 scale, convert to 0-1)
    SELECT (mood_rating - 1) / 4 INTO mood_score
    FROM daily_tracking
    WHERE user_id = user_id_param AND tracking_date = date_param;
    
    -- Get sleep score (0-24 hours, optimal 7-9 hours)
    SELECT 
        CASE 
            WHEN sleep_hours >= 7 AND sleep_hours <= 9 THEN 1.0
            WHEN sleep_hours >= 6 AND sleep_hours <= 10 THEN 0.8
            WHEN sleep_hours >= 5 AND sleep_hours <= 11 THEN 0.6
            ELSE 0.3
        END INTO sleep_score
    FROM daily_tracking
    WHERE user_id = user_id_param AND tracking_date = date_param;
    
    -- Get stress score (Low=1, Medium=0.5, High=0)
    SELECT 
        CASE stress_level
            WHEN 'Low' THEN 1.0
            WHEN 'Medium' THEN 0.5
            WHEN 'High' THEN 0.0
        END INTO stress_score
    FROM daily_tracking
    WHERE user_id = user_id_param AND tracking_date = date_param;
    
    -- Calculate overall wellness score
    SET wellness_score = (mood_score + sleep_score + stress_score) / 3;
    
    -- Insert or update analytics
    INSERT INTO user_analytics (user_id, date, wellness_score)
    VALUES (user_id_param, date_param, wellness_score)
    ON DUPLICATE KEY UPDATE wellness_score = wellness_score;
    
    SELECT wellness_score as result;
END //

DELIMITER ;

-- =====================================================
-- CREATE TRIGGERS
-- =====================================================

DELIMITER //

-- Trigger to update user's last login
CREATE TRIGGER update_last_login
AFTER UPDATE ON users
FOR EACH ROW
BEGIN
    IF NEW.last_login != OLD.last_login THEN
        UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END IF;
END //

-- Trigger to update forum post reply count
CREATE TRIGGER update_reply_count
AFTER INSERT ON forum_replies
FOR EACH ROW
BEGIN
    UPDATE forum_posts 
    SET reply_count = reply_count + 1 
    WHERE id = NEW.post_id;
END //

DELIMITER ;

-- =====================================================
-- CREATE INDEXES FOR PERFORMANCE
-- =====================================================

-- Additional indexes for better performance
CREATE INDEX idx_daily_tracking_user_mood ON daily_tracking(user_id, mood_rating);
CREATE INDEX idx_daily_tracking_user_stress ON daily_tracking(user_id, stress_level);
CREATE INDEX idx_journal_entries_user_private ON journal_entries(user_id, is_private);
CREATE INDEX idx_blog_posts_category_status ON blog_posts(category, status);
CREATE INDEX idx_contact_submissions_status_priority ON contact_submissions(status, priority);

-- =====================================================
-- GRANT PERMISSIONS (if needed)
-- =====================================================

-- Create a dedicated user for the application
-- CREATE USER 'mindspace_app'@'localhost' IDENTIFIED BY 'secure_password_here';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON mindspace.* TO 'mindspace_app'@'localhost';
-- FLUSH PRIVILEGES;

-- =====================================================
-- DATABASE COMPLETION MESSAGE
-- =====================================================

SELECT 'MindSpace Database Schema Created Successfully!' as message;
SELECT COUNT(*) as total_tables FROM information_schema.tables WHERE table_schema = 'mindspace'; 