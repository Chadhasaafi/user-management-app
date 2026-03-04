-- Create database
CREATE DATABASE user_management_db;

-- Connect to the database
\c user_management_db;

-- Create users table (this will be auto-created by Hibernate, but here for reference)
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(15),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

-- Create index on email for faster lookups
CREATE INDEX idx_users_email ON users(email);

-- Insert sample data (optional)
INSERT INTO users (first_name, last_name, email, password, phone_number, active, created_at, updated_at)
VALUES 
    ('Ahmed', 'Ben Ali', 'ahmed.benali@example.com', 'password123', '+216 12345678', TRUE, NOW(), NOW()),
    ('Fatima', 'Trabelsi', 'fatima.trabelsi@example.com', 'password123', '+216 98765432', TRUE, NOW(), NOW());
