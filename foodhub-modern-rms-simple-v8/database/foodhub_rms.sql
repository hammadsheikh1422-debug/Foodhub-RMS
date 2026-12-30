-- ====================================================================
-- FOODHUB RMS (SIMPLE VERSION) - MySQL Database Schema
-- ====================================================================
CREATE DATABASE IF NOT EXISTS foodhub_rms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE foodhub_rms;

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS reservations;
DROP TABLE IF EXISTS restaurant_tables;
DROP TABLE IF EXISTS menu_items;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    phone VARCHAR(25) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'staff', 'customer') NOT NULL DEFAULT 'customer',
    status ENUM('active', 'blocked') NOT NULL DEFAULT 'active',
    address VARCHAR(255) DEFAULT 'Islamabad',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE menu_items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    item_name VARCHAR(120) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(500) NOT NULL,
    availability ENUM('available', 'unavailable') NOT NULL DEFAULT 'available',
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

CREATE TABLE restaurant_tables (
    table_id INT AUTO_INCREMENT PRIMARY KEY,
    table_number VARCHAR(30) NOT NULL UNIQUE,
    capacity INT NOT NULL DEFAULT 4,
    table_status ENUM('available', 'reserved', 'occupied') NOT NULL DEFAULT 'available'
);

CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    order_type ENUM('dine-in', 'takeaway', 'delivery') NOT NULL DEFAULT 'delivery',
    delivery_address VARCHAR(255),
    total_amount DECIMAL(10, 2) NOT NULL,
    order_status ENUM('pending', 'preparing', 'ready', 'completed', 'cancelled') NOT NULL DEFAULT 'pending',
    payment_method VARCHAR(50) DEFAULT 'Cash on Delivery',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES users(user_id)
);

CREATE TABLE order_items (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit_price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id)
);

CREATE TABLE reservations (
    reservation_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    table_id INT NOT NULL,
    reservation_date DATE NOT NULL,
    reservation_time VARCHAR(30) NOT NULL,
    number_of_guests INT NOT NULL DEFAULT 2,
    FOREIGN KEY (customer_id) REFERENCES users(user_id),
    FOREIGN KEY (table_id) REFERENCES restaurant_tables(table_id)
);

INSERT INTO users (full_name, email, phone, password, role, address) VALUES
('ADEEL SHAH', 'adeel@gmail.com', '0300-1112233', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'Blue Area, Islamabad'),
('Zeeshan Ahmed', 'zeeshan.staff@foodhub.pk', '0301-4445566', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'staff', 'Sector G-9, Islamabad'),
('Hamza Tariq', 'hamza.staff@foodhub.pk', '0302-7778899', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'staff', 'Sector F-10, Islamabad'),
('Kamran Siddiqui', 'kamran@islamabad.pk', '0300-9876543', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer', 'Sector F-7/2, Islamabad'),
('Fahad Mustafa', 'fahad@islamabad.pk', '0333-5551234', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer', 'Sector F-10/3, Islamabad');

INSERT INTO categories (category_name) VALUES ('Burgers'), ('Pizza'), ('Biryani'), ('Chicken'), ('Drinks');

INSERT INTO menu_items (category_id, item_name, description, price, image) VALUES
(1, 'Cheese Burger', 'Flame-grilled beef patty with melted cheddar and fresh lettuce.', 450.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80'),
(2, 'Fajita Supreme Pizza', 'Stone-baked crust with spicy chicken fajita, mozzarella, and olives.', 1250.00, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'),
(3, 'Special Chicken Biryani', 'Aromatic basmati rice layered with spiced tender chicken and raita.', 480.00, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80'),
(4, 'Royal Chicken Karahi', 'Cooked fresh in an iron wok with tomatoes, ginger, and green chilies.', 1850.00, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80'),
(1, 'Double Zinger Burger', 'Extra-crunchy chicken thigh fillets with spicy mayo and cheese.', 620.00, 'https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=600&q=80'),
(5, 'Fresh Mint Margarita', 'Chilled blend of fresh mint leaves, lime juice, and sparkling soda.', 280.00, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80');

INSERT INTO restaurant_tables (table_number, capacity, table_status) VALUES
('T-01 (Window)', 2, 'available'),
('T-02 (Main Hall)', 4, 'occupied'),
('T-03 (Family Booth)', 6, 'available');
