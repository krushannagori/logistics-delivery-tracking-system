-- ===================================================================
-- PostgreSQL 16 Schema for Logistics & Delivery Tracking System
-- ===================================================================

-- Create Databases (if running manually in PostgreSQL shell)
-- CREATE DATABASE logistics_auth_db;
-- CREATE DATABASE logistics_shipment_db;

-- Connect to logistics_auth_db
\c logistics_auth_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'ROLE_CUSTOMER',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial administrative & agent accounts
INSERT INTO users (username, email, password_hash, full_name, role)
VALUES
('krishnanagori', 'krishnanagori.pvt@gmail.com', '$2a$10$wN317o.nQY7mK7XhVvXq6.kP1mBvS2e4k5E6r7t8y9u0i1o2p3a4s', 'Krishna Nagori', 'ROLE_ADMIN'),
('dispatcher1', 'dispatcher@logistics.com', '$2a$10$wN317o.nQY7mK7XhVvXq6.kP1mBvS2e4k5E6r7t8y9u0i1o2p3a4s', 'Chief Dispatcher', 'ROLE_DISPATCHER'),
('mitchel_driver', 'mitchel@logistics.com', '$2a$10$wN317o.nQY7mK7XhVvXq6.kP1mBvS2e4k5E6r7t8y9u0i1o2p3a4s', 'Mitchel', 'ROLE_DRIVER'),
('customer1', 'customer@logistics.com', '$2a$10$wN317o.nQY7mK7XhVvXq6.kP1mBvS2e4k5E6r7t8y9u0i1o2p3a4s', 'John Doe', 'ROLE_CUSTOMER')
ON CONFLICT (email) DO NOTHING;

-- Connect to logistics_shipment_db
\c logistics_shipment_db;

CREATE TABLE IF NOT EXISTS shipments (
    id BIGSERIAL PRIMARY KEY,
    tracking_number VARCHAR(64) NOT NULL UNIQUE,
    sender_name VARCHAR(150) NOT NULL,
    sender_address TEXT NOT NULL,
    receiver_name VARCHAR(150) NOT NULL,
    receiver_address TEXT NOT NULL,
    assigned_agent_id BIGINT,
    status VARCHAR(50) NOT NULL DEFAULT 'ORDER_RECEIVED',
    delivery_proof_image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    estimated_delivery TIMESTAMP WITH TIME ZONE
);

CREATE TABLE IF NOT EXISTS shipment_audit_trail (
    id BIGSERIAL PRIMARY KEY,
    shipment_id BIGINT REFERENCES shipments(id) ON DELETE CASCADE,
    previous_status VARCHAR(50),
    new_status VARCHAR(50) NOT NULL,
    notes TEXT,
    changed_by VARCHAR(100),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial enterprise tracking shipment records
INSERT INTO shipments (tracking_number, sender_name, sender_address, receiver_name, receiver_address, assigned_agent_id, status, estimated_delivery)
VALUES
('294846', 'Apex Electronics LLC', 'Los Angeles, CA, USA', 'Phoenix Tech Supplies', '742 Evergreen Terr, Phoenix, AZ, USA', 3, 'IN_TRANSIT', CURRENT_TIMESTAMP + INTERVAL '3 days'),
('SH8743921', 'TechGear International', 'San Francisco, CA, USA', 'Global Corp Hub', 'New York, NY, USA', 3, 'IN_TRANSIT', CURRENT_TIMESTAMP + INTERVAL '4 days'),
('AG5117', 'BioHealth Labs', 'Seattle, WA, USA', 'Midwest Medical Supplies', 'Chicago, IL, USA', 3, 'DELIVERED', CURRENT_TIMESTAMP - INTERVAL '1 day'),
('AK9017', 'Nordic Furniture Co.', 'Miami, FL, USA', 'Atlanta Design Studio', 'Atlanta, GA, USA', NULL, 'ORDER_RECEIVED', CURRENT_TIMESTAMP + INTERVAL '6 days'),
('TR4821', 'Velocity Auto Spares', 'Detroit, MI, USA', 'Dallas Auto Service', 'Dallas, TX, USA', 3, 'PICKED_UP', CURRENT_TIMESTAMP + INTERVAL '5 days'),
('FL3319', 'Summit Outdoor Equipment', 'Denver, CO, USA', 'Salt Lake Gear Shop', 'Salt Lake City, UT, USA', 3, 'DELAYED', CURRENT_TIMESTAMP + INTERVAL '2 days')
ON CONFLICT (tracking_number) DO NOTHING;
