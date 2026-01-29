-- ============================================
-- CONSTRUCTION ERP - FINAL DATABASE SCHEMA
-- ============================================

DROP DATABASE IF EXISTS construction_erp;
CREATE DATABASE construction_erp;
USE construction_erp;

-- USERS TABLE
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('manager', 'foreman') NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    is_active BOOLEAN DEFAULT TRUE
);

-- PROJECTS TABLE
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    location VARCHAR(255) NOT NULL,
    site_latitude DECIMAL(10, 8) NOT NULL,
    site_longitude DECIMAL(11, 8) NOT NULL,
    budget DECIMAL(15, 2) NOT NULL,
    spent DECIMAL(15, 2) DEFAULT 0.00,
    start_date DATE NOT NULL,
    deadline DATE NOT NULL,
    status ENUM('planning', 'active', 'completed', 'on_hold') DEFAULT 'planning',
    foreman_id INT NULL,
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (foreman_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

-- TASKS TABLE
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    priority ENUM('Low', 'Medium', 'High') DEFAULT 'Medium',
    status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
    proof_image_path VARCHAR(255) NULL,
    image_uploaded_at TIMESTAMP NULL,
    assigned_to INT NOT NULL,
    created_by INT NOT NULL,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    completed_at TIMESTAMP NULL,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

-- MATERIALS TABLE
CREATE TABLE materials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    unit VARCHAR(20) NOT NULL,
    unit_cost DECIMAL(10, 2) DEFAULT 0.00,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- MATERIAL REQUESTS TABLE
CREATE TABLE material_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    material_id INT NOT NULL,
    quantity DECIMAL(10, 2) NOT NULL,
    unit VARCHAR(20) NOT NULL,
    requested_by INT NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    approved_by INT NULL,
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_date TIMESTAMP NULL,
    notes TEXT,
    rejection_reason TEXT NULL,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (material_id) REFERENCES materials(id) ON DELETE CASCADE,
    FOREIGN KEY (requested_by) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
);

-- NOTIFICATIONS TABLE
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type ENUM('info', 'warning', 'success', 'error') DEFAULT 'info',
    is_read BOOLEAN DEFAULT FALSE,
    related_id INT NULL,  -- ID of related record (project, task, etc.)
    related_type VARCHAR(50) NULL,  -- 'project', 'task', 'material_request', 'payment'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ATTENDANCE TABLE
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    project_id INT NOT NULL,
    date DATE NOT NULL,
    status ENUM('present', 'absent', 'half_day') DEFAULT 'present',
    gps_latitude DECIMAL(10, 8) NOT NULL,
    gps_longitude DECIMAL(11, 8) NOT NULL,
    distance_from_site DECIMAL(10, 2) NOT NULL,
    check_in_time TIME NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (user_id, project_id, date)
);

-- PAYMENTS TABLE
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    foreman_id INT NOT NULL,
    project_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_type ENUM('salary', 'advance', 'bonus') DEFAULT 'salary',
    status ENUM('pending', 'approved', 'rejected', 'paid') DEFAULT 'pending',
    requested_by INT NOT NULL,
    approved_by INT NULL,
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_date TIMESTAMP NULL,
    payment_date TIMESTAMP NULL,
    notes TEXT,
    rejection_reason TEXT NULL,
    FOREIGN KEY (foreman_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (requested_by) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
);

-- INSERT SAMPLE DATA
INSERT INTO users (username, password, full_name, role, email, phone) VALUES
('admin', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5lE7QK5z8K5jC', 'Manager Admin', 'manager', 'manager@construction.com', '+1234567890'),
('john_foreman', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5lE7QK5z8K5jC', 'John Foreman', 'foreman', 'john@construction.com', '+1234567891'),
('mike_foreman', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5lE7QK5z8K5jC', 'Mike Foreman', 'foreman', 'mike@construction.com', '+1234567892');

INSERT INTO materials (name, unit, unit_cost, description) VALUES
('Cement', 'bags', 8.50, '50kg cement bags'),
('Steel Rods', 'tons', 850.00, 'Construction grade steel'),
('Bricks', 'pieces', 0.35, 'Red clay bricks'),
('Sand', 'tons', 45.00, 'Construction sand'),
('Gravel', 'tons', 55.00, 'Construction gravel'),
('Paint', 'liters', 12.50, 'Industrial paint'),
('Wood Planks', 'pieces', 5.00, 'Construction wood'),
('Nails', 'kg', 2.50, 'Steel nails assorted'),
('Electrical Wire', 'meters', 0.85, 'Copper electrical wire'),
('PVC Pipes', 'meters', 3.50, 'PVC drainage pipes');

INSERT INTO projects (name, description, location, site_latitude, site_longitude, budget, spent, start_date, deadline, status, foreman_id, created_by) VALUES
('Highway Construction', 'Building new highway section', 'North City, Route 66', 40.7128, -74.0060, 500000.00, 125000.00, '2024-01-15', '2025-12-31', 'active', 2, 1),
('Shopping Mall', 'Commercial shopping complex', 'Downtown Plaza', 40.7589, -73.9851, 1200000.00, 300000.00, '2024-03-01', '2026-06-30', 'active', 3, 1);

-- VIEWS
CREATE VIEW manager_dashboard_stats AS
SELECT 
    (SELECT COUNT(*) FROM projects WHERE status = 'active') as active_projects,
    (SELECT COUNT(*) FROM tasks WHERE status IN ('pending', 'in_progress')) as pending_tasks,
    (SELECT COUNT(*) FROM users WHERE role = 'foreman' AND is_active = TRUE) as active_foremen,
    (SELECT SUM(budget) FROM projects WHERE status = 'active') as total_budget,
    (SELECT SUM(spent) FROM projects WHERE status = 'active') as total_spent,
    (SELECT COUNT(*) FROM material_requests WHERE status = 'pending') as pending_material_requests,
    (SELECT COUNT(*) FROM payments WHERE status = 'pending') as pending_payment_requests;

SELECT 'Database created successfully!' as message;