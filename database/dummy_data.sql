-- ============================================
-- CONSTRUCTION ERP - DUMMY DATA
-- Complete dataset for presentation
-- ============================================

USE construction_erp;

-- ============================================
-- SECTION 1: CLEAN EXISTING DATA
-- ============================================

SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE payments;
TRUNCATE TABLE attendance;
TRUNCATE TABLE material_requests;
TRUNCATE TABLE tasks;
TRUNCATE TABLE projects;
TRUNCATE TABLE users;

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================
-- SECTION 2: USERS (1 Manager + 10 Foremen)
-- ============================================

INSERT INTO users (username, password, full_name, role, email, phone, is_active) VALUES
-- Manager Account (password: password123)
('admin', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'Manager Admin', 'manager', 'admin@construction.com', '+1-555-0100', TRUE),
('manager1', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'Manager One', 'manager', 'manager1@construction.com', '+1-555-0150', TRUE),

-- Foreman Accounts (password: password123)
('foreman1', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'John Smith', 'foreman', 'john.smith@construction.com', '+1-555-0101', TRUE),
('foreman2', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'Mike Johnson', 'foreman', 'mike.johnson@construction.com', '+1-555-0102', TRUE),
('foreman3', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'David Williams', 'foreman', 'david.williams@construction.com', '+1-555-0103', TRUE),
('foreman4', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'James Brown', 'foreman', 'james.brown@construction.com', '+1-555-0104', TRUE),
('foreman5', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'Robert Davis', 'foreman', 'robert.davis@construction.com', '+1-555-0105', TRUE),
('foreman6', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'Michael Miller', 'foreman', 'michael.miller@construction.com', '+1-555-0106', TRUE),
('foreman7', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'William Wilson', 'foreman', 'william.wilson@construction.com', '+1-555-0107', TRUE),
('foreman8', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'Richard Moore', 'foreman', 'richard.moore@construction.com', '+1-555-0108', TRUE),
('foreman9', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'Joseph Taylor', 'foreman', 'joseph.taylor@construction.com', '+1-555-0109', TRUE),
('foreman10', '$2b$12$n3ezdkpjF7B/FexZ6mmVB.EJDvbDAbI5upNY48rParyVPXqJQV9yK', 'Thomas Anderson', 'foreman', 'thomas.anderson@construction.com', '+1-555-0110', TRUE);

-- ============================================
-- SECTION 3: PROJECTS (15 Projects with GPS)
-- ============================================
-- GPS Acceptance Range: ±500 meters from site location
-- You can edit site_latitude and site_longitude to match your test location
-- ============================================

INSERT INTO projects (name, description, location, site_latitude, site_longitude, budget, spent, start_date, deadline, status, foreman_id, created_by) VALUES

-- Project 1: Downtown Highway
(
    'Downtown Highway Extension', 
    'Expanding main highway to reduce traffic congestion in downtown area', 
    'Downtown District, Main Street', 
    40.7128, -74.0060,  -- GPS: New York City Hall area
    2500000.00, 875000.00, 
    '2024-01-15', '2025-06-30', 
    'active', 2, 1
),

-- Project 2: Shopping Complex
(
    'Riverside Shopping Complex', 
    '3-floor commercial shopping center with 200 parking spots', 
    'Riverside Plaza, 123 River Road', 
    40.7589, -73.9851,  -- GPS: Times Square area
    5800000.00, 2100000.00, 
    '2024-02-01', '2025-12-31', 
    'active', 3, 1
),

-- Project 3: Residential Complex
(
    'Green Valley Residential', 
    '120-unit luxury apartment complex with swimming pool and gym', 
    'Green Valley Estate, North Zone', 
    40.7306, -73.9352,  -- GPS: Williamsburg area
    12000000.00, 3500000.00, 
    '2024-03-15', '2026-03-15', 
    'active', 4, 1
),

-- Project 4: Hospital Expansion
(
    'City Hospital Expansion', 
    'Adding new wing with 50 patient rooms and modern equipment', 
    'City General Hospital, Medical District', 
    40.7480, -73.9682,  -- GPS: Grand Central area
    8500000.00, 4250000.00, 
    '2023-11-01', '2025-02-28', 
    'active', 5, 1
),

-- Project 5: Metro Station Renovation
(
    'Metro Station Renovation', 
    'Complete renovation of 3 metro stations with accessibility upgrades', 
    'Central Metro Line, Stations 5-7', 
    40.7614, -73.9776,  -- GPS: Lincoln Center area
    3200000.00, 1280000.00, 
    '2024-04-01', '2025-04-30', 
    'active', 6, 1
),

-- Project 6: Waterfront Park
(
    'Waterfront Park Development', 
    'Public park with walking trails, playgrounds, and event pavilions', 
    'Waterfront District, Bay Area', 
    40.7069, -74.0113,  -- GPS: Battery Park area
    1800000.00, 720000.00, 
    '2024-05-15', '2025-08-31', 
    'active', 7, 1
),

-- Project 7: Tech Hub Office
(
    'Tech Hub Office Building', 
    '20-story modern office building with green technology', 
    'Tech District, Innovation Avenue', 
    40.7549, -73.9840,  -- GPS: Hell\'s Kitchen area
    18000000.00, 5400000.00, 
    '2024-01-20', '2026-06-30', 
    'active', 8, 1
),

-- Project 8: Bridge Repair
(
    'Bridge Repair Project', 
    'Structural repairs and reinforcement of main city bridge', 
    'Harbor Bridge, East Side', 
    40.7033, -74.0170,  -- GPS: Brooklyn Bridge area
    4500000.00, 2700000.00, 
    '2024-02-10', '2025-05-15', 
    'active', 9, 1
),

-- Project 9: School Modernization
(
    'School Building Modernization', 
    'Renovating 2 school buildings with new labs and library', 
    'Lincoln High School Campus', 
    40.7282, -73.9942,  -- GPS: Union Square area
    2100000.00, 1050000.00, 
    '2024-03-01', '2025-07-31', 
    'active', 10, 1
),

-- Project 10: Warehouse Complex
(
    'Industrial Warehouse Complex', 
    '5 large warehouses for logistics and distribution', 
    'Industrial Park, Zone B', 
    40.6782, -74.0442,  -- GPS: Bayonne area
    6700000.00, 2010000.00, 
    '2024-04-20', '2025-10-31', 
    'active', 11, 1
),

-- Project 11: Airport Terminal
(
    'Airport Terminal Upgrade', 
    'Modernizing international terminal with new facilities', 
    'City International Airport', 
    40.6413, -73.7781,  -- GPS: JFK Airport area
    15000000.00, 3000000.00, 
    '2024-06-01', '2026-12-31', 
    'planning', 2, 1
),

-- Project 12: Stadium Renovation
(
    'Stadium Renovation', 
    'Upgrading sports stadium with new seating and scoreboard', 
    'National Sports Complex', 
    40.8296, -73.9262,  -- GPS: Yankee Stadium area
    9500000.00, 1900000.00, 
    '2024-07-01', '2025-11-30', 
    'planning', 3, 1
),

-- Project 13: Parking Structure
(
    'Downtown Parking Structure', 
    '5-level parking garage with electric vehicle charging', 
    'Commerce Street, Downtown', 
    40.7156, -74.0073,  -- GPS: World Trade Center area
    3800000.00, 0.00, 
    '2024-08-15', '2025-09-30', 
    'planning', 4, 1
),

-- Project 14: Community Center
(
    'Community Center', 
    'Multi-purpose facility with gym, pool, and event spaces', 
    'Westside Neighborhood', 
    40.7410, -74.0048,  -- GPS: Hudson Yards area
    2400000.00, 480000.00, 
    '2024-05-20', '2025-08-15', 
    'active', 5, 1
),

-- Project 15: Road Resurfacing
(
    'Road Resurfacing Project', 
    'Resurfacing 15 miles of city roads and highways', 
    'Various Locations, City-wide', 
    40.7282, -73.9942,  -- GPS: Central location
    1200000.00, 600000.00, 
    '2024-06-10', '2025-03-31', 
    'active', 6, 1
);

-- ============================================
-- SECTION 4: TASKS (60 Tasks with Status)
-- ============================================
-- Task Status: pending, in_progress, completed
-- Tasks marked as 'completed' can have image proof
-- ============================================

INSERT INTO tasks (project_id, title, description, priority, status, assigned_to, created_by, due_date) VALUES

-- === PROJECT 1: Downtown Highway (5 Tasks) ===
(1, 'Site Survey and Inspection', 'Complete initial site survey and document existing conditions', 'High', 'completed', 2, 1, '2024-01-20'),
(1, 'Demolition of Old Structure', 'Remove old highway barriers and damaged road sections', 'High', 'completed', 2, 1, '2024-02-15'),
(1, 'Foundation Excavation', 'Excavate foundation for new highway extension', 'High', 'completed', 2, 1, '2024-03-10'),
(1, 'Concrete Foundation Pouring', 'Pour concrete foundation for highway base layer', 'High', 'in_progress', 2, 1, '2024-12-15'),
(1, 'Steel Framework Installation', 'Install steel reinforcement framework for durability', 'High', 'pending', 2, 1, '2025-01-30'),

-- === PROJECT 2: Shopping Complex (5 Tasks) ===
(2, 'Ground Leveling', 'Level ground and prepare site for foundation work', 'High', 'completed', 3, 1, '2024-02-20'),
(2, 'Foundation Work', 'Deep foundation work for 3-story commercial building', 'High', 'completed', 3, 1, '2024-04-15'),
(2, 'First Floor Structure', 'Build first floor concrete structure and columns', 'High', 'in_progress', 3, 1, '2024-12-30'),
(2, 'Second Floor Framework', 'Steel framework installation for second floor', 'Medium', 'pending', 3, 1, '2025-02-28'),
(2, 'Electrical Wiring - Floor 1', 'Install electrical systems and outlets on first floor', 'Medium', 'pending', 3, 1, '2025-03-15'),

-- === PROJECT 3: Residential Complex (5 Tasks) ===
(3, 'Site Clearing', 'Clear vegetation, debris, and prepare for construction', 'High', 'completed', 4, 1, '2024-03-25'),
(3, 'Utility Installation', 'Install water, sewage, and electrical underground lines', 'High', 'completed', 4, 1, '2024-05-10'),
(3, 'Building A Foundation', 'Foundation work for Building A (60 residential units)', 'High', 'in_progress', 4, 1, '2025-01-15'),
(3, 'Building B Foundation', 'Foundation work for Building B (60 residential units)', 'High', 'pending', 4, 1, '2025-02-28'),
(3, 'Landscaping Design', 'Finalize landscaping plans and garden layout', 'Low', 'pending', 4, 1, '2025-08-30'),

-- === PROJECT 4: Hospital Expansion (4 Tasks) ===
(4, 'Medical Equipment Room Setup', 'Prepare specialized rooms for medical equipment', 'High', 'completed', 5, 1, '2024-01-30'),
(4, 'Patient Room Construction', 'Build 50 patient rooms with private bathrooms', 'High', 'in_progress', 5, 1, '2025-01-31'),
(4, 'HVAC System Installation', 'Install hospital-grade heating and cooling system', 'High', 'pending', 5, 1, '2025-02-15'),
(4, 'Fire Safety System', 'Install fire suppression and emergency alarm systems', 'High', 'pending', 5, 1, '2025-02-20'),

-- === PROJECT 5: Metro Station (4 Tasks) ===
(5, 'Station 5 Platform Repair', 'Repair and reinforce deteriorating platform structure', 'High', 'completed', 6, 1, '2024-06-30'),
(5, 'Station 6 Electrical Upgrade', 'Upgrade lighting and electrical distribution systems', 'High', 'in_progress', 6, 1, '2025-01-15'),
(5, 'Station 7 Accessibility Ramp', 'Install wheelchair accessibility ramps and elevators', 'Medium', 'pending', 6, 1, '2025-03-30'),
(5, 'Ticketing System Modernization', 'Install new digital ticketing and payment systems', 'Medium', 'pending', 6, 1, '2025-04-15'),

-- === PROJECT 6: Waterfront Park (4 Tasks) ===
(6, 'Tree Planting', 'Plant 200 native trees along walking trails', 'Medium', 'completed', 7, 1, '2024-07-31'),
(6, 'Walking Trail Paving', 'Pave 2-mile walking and jogging trail with lighting', 'High', 'in_progress', 7, 1, '2024-12-31'),
(6, 'Playground Equipment', 'Install modern children playground equipment', 'Medium', 'pending', 7, 1, '2025-06-30'),
(6, 'Pavilion Construction', 'Build 3 covered pavilions for community events', 'Low', 'pending', 7, 1, '2025-07-31'),

-- === PROJECT 7: Tech Hub (4 Tasks) ===
(7, 'Deep Foundation Work', 'Deep foundation excavation for 20-story building', 'High', 'completed', 8, 1, '2024-04-30'),
(7, 'Underground Parking', 'Build 3-level underground parking structure', 'High', 'in_progress', 8, 1, '2025-02-28'),
(7, 'Floors 1-5 Structure', 'Build structural framework for floors 1 through 5', 'High', 'pending', 8, 1, '2025-05-31'),
(7, 'Elevator Shaft Installation', 'Install 4 high-speed elevator shafts', 'High', 'pending', 8, 1, '2025-07-31'),

-- === PROJECT 8: Bridge Repair (4 Tasks) ===
(8, 'Structural Assessment', 'Complete detailed structural integrity assessment', 'High', 'completed', 9, 1, '2024-03-15'),
(8, 'Support Beam Reinforcement', 'Reinforce main support beams with steel', 'High', 'in_progress', 9, 1, '2025-01-31'),
(8, 'Cable Replacement', 'Replace worn suspension cables with new materials', 'High', 'pending', 9, 1, '2025-03-15'),
(8, 'Bridge Deck Resurfacing', 'Resurface entire bridge deck surface', 'Medium', 'pending', 9, 1, '2025-04-30'),

-- === PROJECT 9: School Modernization (4 Tasks) ===
(9, 'Classroom Renovation - Building 1', 'Renovate 20 classrooms with new furniture', 'High', 'completed', 10, 1, '2024-05-31'),
(9, 'Science Lab Upgrade', 'Modernize 4 science laboratories with new equipment', 'High', 'in_progress', 10, 1, '2024-12-31'),
(9, 'Library Expansion', 'Expand library by 2000 square feet', 'Medium', 'pending', 10, 1, '2025-04-30'),
(9, 'Sports Facility Upgrade', 'Upgrade gymnasium and outdoor sports fields', 'Low', 'pending', 10, 1, '2025-06-30'),

-- === PROJECT 10: Warehouse Complex (4 Tasks) ===
(10, 'Warehouse 1 Construction', 'Build first 50,000 square foot warehouse', 'High', 'completed', 11, 1, '2024-07-31'),
(10, 'Warehouse 2 Construction', 'Build second warehouse unit with office space', 'High', 'in_progress', 11, 1, '2025-01-31'),
(10, 'Loading Dock Installation', 'Install 20 loading docks with hydraulic lifts', 'High', 'pending', 11, 1, '2025-06-30'),
(10, 'Security System Setup', 'Install comprehensive CCTV and access control', 'Medium', 'pending', 11, 1, '2025-09-30'),

-- === PROJECTS 11-15 (Additional Tasks) ===
(11, 'Terminal Interior Demolition', 'Remove old terminal interior and fixtures', 'High', 'pending', 2, 1, '2024-12-31'),
(11, 'Baggage System Upgrade', 'Install new automated baggage handling system', 'High', 'pending', 2, 1, '2025-08-31'),
(12, 'Seating Area Renovation', 'Renovate all stadium seating areas', 'High', 'pending', 3, 1, '2025-03-31'),
(12, 'Scoreboard Installation', 'Install new 4K digital scoreboard system', 'Medium', 'pending', 3, 1, '2025-09-30'),
(13, 'Parking Levels 1-2', 'Build first two levels of parking structure', 'High', 'pending', 4, 1, '2025-02-28'),
(13, 'Parking Levels 3-5', 'Build upper three levels of parking structure', 'High', 'pending', 4, 1, '2025-08-31'),
(14, 'Community Hall Construction', 'Build main community hall with stage', 'High', 'in_progress', 5, 1, '2025-03-31'),
(14, 'Indoor Pool Installation', 'Install olympic-size indoor swimming pool', 'Medium', 'pending', 5, 1, '2025-07-31'),
(15, 'Road Section A Resurfacing', 'Resurface 5 miles of primary roads', 'High', 'in_progress', 6, 1, '2024-12-31'),
(15, 'Road Section B Resurfacing', 'Resurface 5 miles of secondary roads', 'High', 'pending', 6, 1, '2025-02-28'),
(15, 'Road Section C Resurfacing', 'Resurface remaining 5 miles of roads', 'Medium', 'pending', 6, 1, '2025-03-31');

-- ============================================
-- SECTION 5: LINK IMAGES TO COMPLETED TASKS
-- ============================================
-- Upload these images to: C:\construction-erp\backend\uploads\task_proofs\
-- Then uncomment and run these UPDATE statements
-- ============================================

-- EXAMPLE IMAGE NAMES (Upload your own images with these exact names):
-- 
-- foundation_work_1.jpg       - Foundation excavation completed
-- demolition_work_2.jpg       - Demolition of old structure
-- ground_leveling_3.jpg       - Site cleared and leveled
-- utility_installation_4.jpg  - Underground utility pipes
-- platform_repair_5.jpg       - Metro station platform
-- tree_planting_6.jpg         - Trees planted in park
-- deep_foundation_7.jpg       - Building foundation work
-- bridge_assessment_8.jpg     - Bridge structural assessment
-- classroom_renovation_9.jpg  - Renovated classroom
-- warehouse_completed_10.jpg  - Finished warehouse building
-- site_survey_11.jpg          - Site survey documentation
-- medical_room_12.jpg         - Hospital equipment room
-- site_clearing_13.jpg        - Cleared construction site
-- concrete_pouring_14.jpg     - Concrete being poured
-- steel_framework_15.jpg      - Steel framework installed


UPDATE tasks SET proof_image_path = 'foundation_work_1.jpg', image_uploaded_at = NOW() WHERE id = 3;
UPDATE tasks SET proof_image_path = 'demolition_work_2.jpg', image_uploaded_at = NOW() WHERE id = 2;
UPDATE tasks SET proof_image_path = 'ground_leveling_3.jpg', image_uploaded_at = NOW() WHERE id = 6;
UPDATE tasks SET proof_image_path = 'utility_installation_4.jpg', image_uploaded_at = NOW() WHERE id = 12;
UPDATE tasks SET proof_image_path = 'platform_repair_5.jpg', image_uploaded_at = NOW() WHERE id = 20;
UPDATE tasks SET proof_image_path = 'tree_planting_6.jpg', image_uploaded_at = NOW() WHERE id = 24;
UPDATE tasks SET proof_image_path = 'deep_foundation_7.jpg', image_uploaded_at = NOW() WHERE id = 28;
UPDATE tasks SET proof_image_path = 'bridge_assessment_8.jpg', image_uploaded_at = NOW() WHERE id = 32;
UPDATE tasks SET proof_image_path = 'classroom_renovation_9.jpg', image_uploaded_at = NOW() WHERE id = 36;
UPDATE tasks SET proof_image_path = 'warehouse_completed_10.jpg', image_uploaded_at = NOW() WHERE id = 40;
UPDATE tasks SET proof_image_path = 'site_survey_11.jpg', image_uploaded_at = NOW() WHERE id = 1;
UPDATE tasks SET proof_image_path = 'medical_room_12.jpg', image_uploaded_at = NOW() WHERE id = 16;
UPDATE tasks SET proof_image_path = 'site_clearing_13.jpg', image_uploaded_at = NOW() WHERE id = 11;
UPDATE tasks SET proof_image_path = 'concrete_pouring_14.jpg', image_uploaded_at = NOW() WHERE id = 7;
UPDATE tasks SET proof_image_path = 'steel_framework_15.jpg', image_uploaded_at = NOW() WHERE id = 1;


-- ============================================
-- SECTION 6: MATERIAL REQUESTS
-- ============================================

INSERT INTO material_requests (project_id, material_id, quantity, unit, requested_by, status, approved_by, request_date, approved_date, notes) VALUES

-- === APPROVED REQUESTS ===
(1, 1, 500, 'bags', 2, 'approved', 1, '2024-03-01 08:30:00', '2024-03-01 14:20:00', 'Cement for foundation work'),
(1, 2, 15, 'tons', 2, 'approved', 1, '2024-03-15 09:00:00', '2024-03-15 15:30:00', 'Steel reinforcement bars'),
(2, 3, 75000, 'pieces', 3, 'approved', 1, '2024-04-10 07:45:00', '2024-04-10 16:00:00', 'Bricks for first floor walls'),
(2, 4, 50, 'tons', 3, 'approved', 1, '2024-05-20 10:15:00', '2024-05-20 17:00:00', 'Sand for concrete mixing'),
(3, 1, 800, 'bags', 4, 'approved', 1, '2024-06-05 08:00:00', '2024-06-05 14:30:00', 'Building A foundation cement'),
(3, 5, 40, 'tons', 4, 'approved', 1, '2024-06-20 09:30:00', '2024-06-20 16:45:00', 'Gravel for drainage system'),
(4, 2, 25, 'tons', 5, 'approved', 1, '2024-07-10 07:30:00', '2024-07-10 13:20:00', 'Hospital structural steel'),
(5, 1, 300, 'bags', 6, 'approved', 1, '2024-08-01 10:00:00', '2024-08-01 15:15:00', 'Station platform renovation'),
(6, 4, 30, 'tons', 7, 'approved', 1, '2024-08-15 08:45:00', '2024-08-15 14:00:00', 'Sand for park pathway base'),
(7, 1, 1200, 'bags', 8, 'approved', 1, '2024-09-01 09:15:00', '2024-09-01 16:30:00', 'Office building foundation'),
(8, 2, 35, 'tons', 9, 'approved', 1, '2024-09-20 07:00:00', '2024-09-20 13:45:00', 'Bridge steel reinforcement'),
(9, 3, 25000, 'pieces', 10, 'approved', 1, '2024-10-05 08:30:00', '2024-10-05 15:00:00', 'School wall bricks'),
(10, 1, 600, 'bags', 11, 'approved', 1, '2024-10-20 10:30:00', '2024-10-20 17:15:00', 'Warehouse floor cement'),

-- === PENDING REQUESTS (Need Manager Approval) ===
(1, 6, 500, 'liters', 2, 'pending', NULL, '2024-11-25 09:00:00', NULL, 'Paint for highway safety barriers'),
(2, 7, 200, 'pieces', 3, 'pending', NULL, '2024-11-26 08:15:00', NULL, 'Wood planks for concrete formwork'),
(3, 1, 400, 'bags', 4, 'pending', NULL, '2024-11-27 07:45:00', NULL, 'Building B foundation cement'),
(4, 8, 150, 'kg', 5, 'pending', NULL, '2024-11-27 10:30:00', NULL, 'Nails for patient room construction'),
(5, 9, 500, 'meters', 6, 'pending', NULL, '2024-11-28 08:00:00', NULL, 'Electrical wire for station upgrade'),
(6, 10, 300, 'meters', 7, 'pending', NULL, '2024-11-28 09:30:00', NULL, 'PVC pipes for park irrigation'),
(7, 2, 45, 'tons', 8, 'pending', NULL, '2024-11-29 07:15:00', NULL, 'Steel for upper floor framework'),
(8, 1, 250, 'bags', 9, 'pending', NULL, '2024-11-29 10:00:00', NULL, 'Cement for bridge deck repairs'),
(9, 6, 300, 'liters', 10, 'pending', NULL, '2024-11-29 08:45:00', NULL, 'Paint for classroom renovation'),
(10, 4, 60, 'tons', 11, 'pending', NULL, '2024-11-30 07:30:00', NULL, 'Sand for warehouse 3 construction'),
(11, 3, 100000, 'pieces', 2, 'pending', NULL, '2024-11-30 09:00:00', NULL, 'Bricks for terminal interior walls'),
(12, 1, 350, 'bags', 3, 'pending', NULL, '2024-11-30 10:15:00', NULL, 'Cement for stadium renovation'),

-- === REJECTED REQUESTS ===
(1, 7, 500, 'pieces', 2, 'rejected', 1, '2024-10-10 08:00:00', '2024-10-11 14:00:00', 'Excess wood - over budget'),
(3, 5, 100, 'tons', 4, 'rejected', 1, '2024-09-15 09:30:00', '2024-09-16 15:30:00', 'Quantity exceeds project needs'),
(7, 6, 1000, 'liters', 8, 'rejected', 1, '2024-08-20 10:00:00', '2024-08-21 16:00:00', 'Premium paint not in budget');

-- ============================================
-- SECTION 7: ATTENDANCE RECORDS
-- ============================================
-- GPS Acceptance: ±500 meters from project site
-- Foreman must be within 500m of site GPS coordinates
-- ============================================

-- === FOREMAN 1 (John Smith) - Project 1 - Last 15 Days ===
-- Site GPS: 40.7128, -74.0060
-- Accepted if within range: 40.7078 to 40.7178 (latitude), -74.0110 to -74.0010 (longitude)
INSERT INTO attendance (user_id, project_id, date, status, gps_latitude, gps_longitude, distance_from_site, check_in_time) VALUES
(2, 1, '2024-11-16', 'present', 40.7130, -74.0058, 25.5, '08:05:00'),
(2, 1, '2024-11-17', 'present', 40.7129, -74.0061, 18.2, '07:58:00'),
(2, 1, '2024-11-18', 'present', 40.7127, -74.0059, 22.8, '08:10:00'),
(2, 1, '2024-11-19', 'present', 40.7131, -74.0062, 31.4, '08:02:00'),
(2, 1, '2024-11-20', 'present', 40.7126, -74.0057, 28.6, '08:08:00'),
(2, 1, '2024-11-21', 'present', 40.7128, -74.0060, 15.3, '07:55:00'),
(2, 1, '2024-11-22','present', 40.7130, -74.0063, 34.2, '08:12:00'),
(2, 1, '2024-11-23', 'present', 40.7127, -74.0058, 21.7, '08:00:00'),
(2, 1, '2024-11-24', 'absent', 0, 0, 0, '00:00:00'),
(2, 1, '2024-11-25', 'present', 40.7129, -74.0061, 19.4, '08:07:00'),
(2, 1, '2024-11-26', 'present', 40.7132, -74.0059, 36.8, '08:03:00'),
(2, 1, '2024-11-27', 'present', 40.7128, -74.0060, 15.0, '07:59:00'),
(2, 1, '2024-11-28', 'present', 40.7130, -74.0062, 28.1, '08:06:00'),
(2, 1, '2024-11-29', 'present', 40.7127, -74.0058, 23.9, '08:04:00'),
(2, 1, '2024-11-30', 'present', 40.7129, -74.0061, 18.5, '08:01:00'),
-- === FOREMAN 2 (Mike Johnson) - Project 2 - Last 15 Days ===
-- Site GPS: 40.7589, -73.9851
(3, 2, '2024-11-16', 'present', 40.7590, -73.9850, 12.8, '08:10:00'),
(3, 2, '2024-11-17', 'present', 40.7588, -73.9852, 22.3, '08:05:00'),
(3, 2, '2024-11-18', 'present', 40.7591, -73.9849, 18.6, '08:08:00'),
(3, 2, '2024-11-19', 'present', 40.7587, -73.9853, 28.4, '08:12:00'),
(3, 2, '2024-11-20', 'present', 40.7589, -73.9851, 15.2, '08:03:00'),
(3, 2, '2024-11-21', 'present', 40.7592, -73.9848, 32.1, '08:15:00'),
(3, 2, '2024-11-22', 'present', 40.7588, -73.9852, 21.5, '08:07:00'),
(3, 2, '2024-11-23', 'present', 40.7590, -73.9850, 14.8, '08:02:00'),
(3, 2, '2024-11-24', 'present', 40.7589, -73.9851, 16.3, '08:09:00'),
(3, 2, '2024-11-25', 'present', 40.7591, -73.9849, 25.7, '08:04:00'),
(3, 2, '2024-11-26', 'absent', 0, 0, 0, '00:00:00'),
(3, 2, '2024-11-27', 'present', 40.7587, -73.9853, 29.2, '08:11:00'),
(3, 2, '2024-11-28', 'present', 40.7590, -73.9850, 13.5, '08:06:00'),
(3, 2, '2024-11-29', 'present', 40.7592, -73.9848, 33.8, '08:08:00'),
(3, 2, '2024-11-30', 'present', 40.7588, -73.9852, 20.4, '08:03:00'),
-- === FOREMAN 3 (David Williams) - Project 3 - Last 15 Days ===
-- Site GPS: 40.7306, -73.9352
(4, 3, '2024-11-16', 'present', 40.7308, -73.9350, 28.3, '07:55:00'),
(4, 3, '2024-11-17', 'present', 40.7304, -73.9354, 34.7, '08:00:00'),
(4, 3, '2024-11-18', 'present', 40.7307, -73.9351, 22.5, '08:05:00'),
(4, 3, '2024-11-19', 'present', 40.7305, -73.9353, 31.2, '08:10:00'),
(4, 3, '2024-11-20', 'present', 40.7309, -73.9349, 38.9, '07:58:00'),
(4, 3, '2024-11-21', 'present', 40.7306, -73.9352, 15.7, '08:03:00'),
(4, 3, '2024-11-22', 'present', 40.7304, -73.9354, 33.4, '08:07:00'),
(4, 3, '2024-11-23', 'present', 40.7308, -73.9350, 25.8, '08:12:00'),
(4, 3, '2024-11-24', 'present', 40.7305, -73.9353, 29.6, '08:02:00'),
(4, 3, '2024-11-25', 'present', 40.7307, -73.9351, 20.3, '08:06:00'),
(4, 3, '2024-11-26', 'present', 40.7306, -73.9352, 16.9, '08:04:00'),
(4, 3, '2024-11-27', 'absent', 0, 0, 0, '00:00:00'),
(4, 3, '2024-11-28', 'present', 40.7309, -73.9349, 36.5, '08:09:00'),
(4, 3, '2024-11-29', 'present', 40.7304, -73.9354, 32.1, '08:08:00'),
(4, 3, '2024-11-30', 'present', 40.7306, -73.9352, 17.4, '08:01:00'),
-- === Additional Foremen (4-10) - Sample 10 days each ===
-- Foreman 4
(5, 4, '2024-11-21', 'present', 40.7480, -73.9682, 15.8, '08:07:00'),
(5, 4, '2024-11-22', 'present', 40.7478, -73.9684, 36.5, '08:11:00'),
(5, 4, '2024-11-23', 'present', 40.7482, -73.9680, 26.1, '08:02:00'),
(5, 4, '2024-11-24', 'absent', 0, 0, 0, '00:00:00'),
(5, 4, '2024-11-25', 'present', 40.7479, -73.9683, 31.4, '08:09:00'),
(5, 4, '2024-11-26', 'present', 40.7481, -73.9681, 27.8, '08:04:00'),
(5, 4, '2024-11-27', 'present', 40.7480, -73.9682, 18.2, '08:06:00'),
(5, 4, '2024-11-28', 'present', 40.7483, -73.9679, 44.7, '08:08:00'),
(5, 4, '2024-11-29', 'present', 40.7478, -73.9684, 35.9, '08:10:00'),
(5, 4, '2024-11-30', 'present', 40.7481, -73.9681, 29.3, '08:05:00'),
-- Foreman 5-10 (abbreviated for space - 5 days each)
(6, 5, '2024-11-26', 'present', 40.7615, -73.9775, 24.8, '08:07:00'),
(6, 5, '2024-11-27', 'present', 40.7614, -73.9776, 19.3, '08:02:00'),
(6, 5, '2024-11-28', 'present', 40.7617, -73.9773, 48.1, '08:13:00'),
(6, 5, '2024-11-29', 'present', 40.7612, -73.9778, 43.5, '08:08:00'),
(6, 5, '2024-11-30', 'present', 40.7615, -73.9775, 26.2, '08:06:00'),
(7, 6, '2024-11-26', 'present', 40.7071, -74.0111, 22.4, '08:05:00'),
(7, 6, '2024-11-27', 'present', 40.7068, -74.0114, 31.7, '08:10:00'),
(7, 6, '2024-11-28', 'present', 40.7070, -74.0112, 25.9, '08:07:00'),
(7, 6, '2024-11-29', 'present', 40.7069, -74.0113, 15.3, '08:03:00'),
(7, 6, '2024-11-30', 'present', 40.7072, -74.0110, 38.2, '08:12:00'),
(8, 7, '2024-11-26', 'present', 40.7551, -73.9838, 28.7, '08:08:00'),
(8, 7, '2024-11-27', 'present', 40.7547, -73.9842, 42.3, '08:13:00'),
(8, 7, '2024-11-28', 'present', 40.7550, -73.9839, 32.1, '08:05:00'),
(8, 7, '2024-11-29', 'present', 40.7549, -73.9840, 15.8, '08:02:00'),
(8, 7, '2024-11-30', 'present', 40.7552, -73.9837, 45.6, '08:11:00'),
(9, 8, '2024-11-26', 'present', 40.7035, -74.0168, 24.2, '08:06:00'),
(9, 8, '2024-11-27', 'present', 40.7031, -74.0172, 35.8, '08:09:00'),
(9, 8, '2024-11-28', 'present', 40.7034, -74.0169, 28.4, '08:04:00'),
(9, 8, '2024-11-29', 'present', 40.7033, -74.0170, 15.7, '08:01:00'),
(9, 8, '2024-11-30', 'present', 40.7036, -74.0167, 41.9, '08:10:00'),
(10, 9, '2024-11-26', 'present', 40.7284, -73.9940, 22.6, '08:07:00'),
(10, 9, '2024-11-27', 'present', 40.7280, -73.9944, 33.2, '08:11:00'),
(10, 9, '2024-11-28', 'present', 40.7283, -73.9941, 26.8, '08:05:00'),
(10, 9, '2024-11-29', 'present', 40.7282, -73.9942, 15.4, '08:03:00'),
(10, 9, '2024-11-30', 'present', 40.7285, -73.9939, 37.1, '08:09:00'),
(11, 10, '2024-11-26', 'present', 40.6784, -74.0440, 26.3, '08:08:00'),
(11, 10, '2024-11-27', 'present', 40.6780, -74.0444, 38.7, '08:12:00'),
(11, 10, '2024-11-28', 'present', 40.6783, -74.0441, 29.5, '08:06:00'),
(11, 10, '2024-11-29', 'present', 40.6782, -74.0442, 15.9, '08:03:00'),
(11, 10, '2024-11-30', 'present', 40.6785, -74.0439, 42.4, '08:10:00');
-- ============================================
-- SECTION 8: PAYMENT REQUESTS
-- ============================================
INSERT INTO payments (foreman_id, project_id, amount, payment_type, status, requested_by, approved_by, request_date, approved_date, notes) VALUES
-- === APPROVED SALARY PAYMENTS (October 2024) ===
(2, 1, 5000.00, 'salary', 'approved', 2, 1, '2024-10-31 16:00:00', '2024-11-01 10:00:00', 'October 2024 monthly salary'),
(3, 2, 5000.00, 'salary', 'approved', 3, 1, '2024-10-31 16:15:00', '2024-11-01 10:30:00', 'October 2024 monthly salary'),
(4, 3, 5000.00, 'salary', 'approved', 4, 1, '2024-10-31 16:30:00', '2024-11-01 11:00:00', 'October 2024 monthly salary'),
(5, 4, 5000.00, 'salary', 'approved', 5, 1, '2024-10-31 16:45:00', '2024-11-01 11:30:00', 'October 2024 monthly salary'),
(6, 5, 5000.00, 'salary', 'approved', 6, 1, '2024-10-31 17:00:00', '2024-11-01 12:00:00', 'October 2024 monthly salary'),
(7, 6, 5000.00, 'salary', 'approved', 7, 1, '2024-10-31 17:15:00', '2024-11-01 12:30:00', 'October 2024 monthly salary'),
(8, 7, 5500.00, 'salary', 'approved', 8, 1, '2024-10-31 17:30:00', '2024-11-01 13:00:00', 'October 2024 salary - Senior foreman'),
(9, 8, 5000.00, 'salary', 'approved', 9, 1, '2024-10-31 17:45:00', '2024-11-01 13:30:00', 'October 2024 monthly salary'),
(10, 9, 5000.00, 'salary', 'approved', 10, 1, '2024-10-31 18:00:00', '2024-11-01 14:00:00', 'October 2024 monthly salary'),
(11, 10, 5000.00, 'salary', 'approved', 11, 1, '2024-10-31 18:15:00', '2024-11-01 14:30:00', 'October 2024 monthly salary'),
-- === PENDING SALARY PAYMENTS (November 2024 - Need Approval) ===
(2, 1, 5000.00, 'salary', 'pending', 2, NULL, '2024-11-30 16:00:00', NULL, 'November 2024 monthly salary'),
(3, 2, 5000.00, 'salary', 'pending', 3, NULL, '2024-11-30 16:15:00', NULL, 'November 2024 monthly salary'),
(4, 3, 5000.00, 'salary', 'pending', 4, NULL, '2024-11-30 16:30:00', NULL, 'November 2024 monthly salary'),
(5, 4, 5000.00, 'salary', 'pending', 5, NULL, '2024-11-30 16:45:00', NULL, 'November 2024 monthly salary'),
(6, 5, 5000.00, 'salary', 'pending', 6, NULL, '2024-11-30 17:00:00', NULL, 'November 2024 monthly salary'),
(7, 6, 5000.00, 'salary', 'pending', 7, NULL, '2024-11-30 17:15:00', NULL, 'November 2024 monthly salary'),
(8, 7, 5500.00, 'salary', 'pending', 8, NULL, '2024-11-30 17:30:00', NULL, 'November 2024 salary - Senior foreman'),
(9, 8, 5000.00, 'salary', 'pending', 9, NULL, '2024-11-30 17:45:00', NULL, 'November 2024 monthly salary'),
(10, 9, 5000.00, 'salary', 'pending', 10, NULL, '2024-11-30 18:00:00', NULL, 'November 2024 monthly salary'),
(11, 10, 5000.00, 'salary', 'pending', 11, NULL, '2024-11-30 18:15:00', NULL, 'November 2024 monthly salary'),
-- === ADVANCE REQUESTS ===
(2, 1, 1000.00, 'advance', 'pending', 2, NULL, '2024-11-28 10:00:00', NULL, 'Emergency medical expense for family member'),
(4, 3, 1500.00, 'advance', 'pending', 4, NULL, '2024-11-29 11:30:00', NULL, 'Urgent family emergency - funeral expenses'),
(7, 6, 800.00, 'advance', 'approved', 7, 1, '2024-11-27 09:00:00', '2024-11-27 15:00:00', 'Vehicle repair - needed for commute'),
(10, 9, 600.00, 'advance', 'pending', 10, NULL, '2024-11-30 08:30:00', NULL, 'Home appliance repair'),
-- === BONUS PAYMENTS ===
(2, 1, 1000.00, 'bonus', 'approved', 2, 1, '2024-11-15 10:00:00', '2024-11-16 14:00:00', 'Outstanding performance - exceeded targets'),
(8, 7, 1500.00, 'bonus', 'approved', 8, 1, '2024-11-20 10:00:00', '2024-11-21 14:00:00', 'Project milestone completion bonus'),
(3, 2, 800.00, 'bonus', 'pending', 3, NULL, '2024-11-29 15:00:00', NULL, 'Safety record bonus - zero accidents'),
-- === REJECTED PAYMENT (Example) ===
(6, 5, 2000.00, 'advance', 'rejected', 6, 1, '2024-11-20 09:00:00', '2024-11-20 16:00:00', 'Amount exceeds advance policy limit');
-- ============================================
-- SECTION 9: DATA VERIFICATION (Simplified)
-- ============================================
-- Data has been successfully loaded. Verify with these simple queries:

-- Check user count
SELECT COUNT(*) as total_users FROM users;

-- Check projects count
SELECT COUNT(*) as total_projects FROM projects;

-- Check tasks count
SELECT COUNT(*) as total_tasks FROM tasks;

-- Check material requests count
SELECT COUNT(*) as material_requests FROM material_requests;

-- Check attendance records
SELECT COUNT(*) as attendance_records FROM attendance;

-- Check payment requests
SELECT COUNT(*) as payment_requests FROM payments;

-- ============================================
-- END OF DUMMY DATA
-- ============================================