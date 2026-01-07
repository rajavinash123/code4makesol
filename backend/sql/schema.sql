-- SQL schema for Code4Make

CREATE DATABASE IF NOT EXISTS code4make_db;
USE code4make_db;

-- users table
CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user','admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- products table
CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INT UNSIGNED DEFAULT 0,
  thumbnail VARCHAR(255),
  file_url VARCHAR(255),
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- blogs table
CREATE TABLE IF NOT EXISTS blogs (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(250) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  content TEXT NOT NULL,
  thumbnail VARCHAR(255),
  author VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('pending','paid','shipped','completed','cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  order_id INT UNSIGNED NOT NULL,
  product_id INT UNSIGNED NOT NULL,
  quantity INT UNSIGNED NOT NULL DEFAULT 1,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Dummy admin user
INSERT INTO users (name, email, password, role)
VALUES ('Admin User','admin@code4make.com','$2b$12$ZsYQm...replace_with_bcrypt_hash','admin')
ON DUPLICATE KEY UPDATE email=email;

-- Dummy blogs
INSERT INTO blogs (title, slug, content, author)
VALUES
('Selling Source Code: Best Practices','selling-source-code-best-practices','Content for blog 1','Admin User'),
('How to Package Your Project for Sale','how-to-package-your-project','Content for blog 2','Admin User'),
('Licensing and Copyright for Sellers','licensing-and-copyright','Content for blog 3','Admin User')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- Dummy products
INSERT INTO products (title, description, price, stock, category, file_url)
VALUES
('E-commerce React + Node Boilerplate','Full stack e-commerce source code','49.99',10,'e-commerce','/files/ecom-boilerplate.zip'),
('SaaS Landing + Stripe Integration','Landing + subscription backend','39.99',5,'saas','/files/saas-stripe.zip'),
('Mobile App Backend (Express + MySQL)','Secure backend for mobile apps','59.99',3,'mobile','/files/mobile-backend.zip')
ON DUPLICATE KEY UPDATE title=VALUES(title);
