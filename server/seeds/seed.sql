-- CipherSQLStudio Seed Data
-- This script creates the assignments table and sample data tables

-- ============================================
-- ASSIGNMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS assignments (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
    tables_used TEXT[] NOT NULL,
    hint TEXT,
    expected_output TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- SAMPLE DATA TABLES
-- ============================================

-- Employees table
CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    department_id INT,
    salary DECIMAL(10,2),
    hire_date DATE,
    manager_id INT
);

-- Departments table
CREATE TABLE IF NOT EXISTS departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    location VARCHAR(100),
    budget DECIMAL(12,2)
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10,2),
    stock_quantity INT,
    supplier_id INT
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    product_id INT REFERENCES products(id),
    quantity INT,
    order_date DATE,
    total_amount DECIMAL(10,2),
    status VARCHAR(20) DEFAULT 'pending'
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    enrollment_date DATE,
    gpa DECIMAL(3,2)
);

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    credits INT,
    instructor VARCHAR(100)
);

-- Enrollments table (junction table)
CREATE TABLE IF NOT EXISTS enrollments (
    id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(id),
    course_id INT REFERENCES courses(id),
    grade VARCHAR(2),
    enrolled_date DATE
);

-- ============================================
-- SEED DATA
-- ============================================

-- Departments
INSERT INTO departments (name, location, budget) VALUES
('Engineering', 'Building A', 500000.00),
('Marketing', 'Building B', 250000.00),
('Sales', 'Building C', 300000.00),
('Human Resources', 'Building A', 150000.00),
('Finance', 'Building D', 400000.00);

-- Employees
INSERT INTO employees (first_name, last_name, email, department_id, salary, hire_date, manager_id) VALUES
('Alice', 'Johnson', 'alice.j@company.com', 1, 95000.00, '2020-03-15', NULL),
('Bob', 'Smith', 'bob.s@company.com', 1, 85000.00, '2021-06-01', 1),
('Carol', 'Williams', 'carol.w@company.com', 2, 72000.00, '2019-11-20', NULL),
('David', 'Brown', 'david.b@company.com', 3, 68000.00, '2022-01-10', NULL),
('Eva', 'Davis', 'eva.d@company.com', 1, 92000.00, '2020-08-22', 1),
('Frank', 'Miller', 'frank.m@company.com', 2, 65000.00, '2023-02-14', 3),
('Grace', 'Wilson', 'grace.w@company.com', 4, 78000.00, '2018-07-30', NULL),
('Henry', 'Taylor', 'henry.t@company.com', 5, 88000.00, '2021-09-05', NULL),
('Ivy', 'Anderson', 'ivy.a@company.com', 3, 71000.00, '2022-04-18', 4),
('Jack', 'Thomas', 'jack.t@company.com', 1, 110000.00, '2017-01-20', NULL);

-- Products
INSERT INTO products (name, category, price, stock_quantity, supplier_id) VALUES
('Laptop Pro', 'Electronics', 1299.99, 50, 1),
('Wireless Mouse', 'Electronics', 29.99, 200, 1),
('Office Chair', 'Furniture', 349.99, 75, 2),
('Standing Desk', 'Furniture', 599.99, 30, 2),
('Notebook Set', 'Stationery', 12.99, 500, 3),
('Monitor 27"', 'Electronics', 449.99, 80, 1),
('Keyboard Mech', 'Electronics', 89.99, 150, 1),
('Desk Lamp', 'Furniture', 45.99, 120, 2);

-- Orders
INSERT INTO orders (customer_name, product_id, quantity, order_date, total_amount, status) VALUES
('John Doe', 1, 1, '2024-01-15', 1299.99, 'completed'),
('Jane Smith', 2, 3, '2024-01-16', 89.97, 'completed'),
('Mike Johnson', 3, 2, '2024-01-17', 699.98, 'shipped'),
('Sarah Brown', 1, 1, '2024-01-18', 1299.99, 'pending'),
('Tom Wilson', 5, 10, '2024-01-19', 129.90, 'completed'),
('Lisa Davis', 6, 1, '2024-01-20', 449.99, 'shipped'),
('Chris Lee', 4, 1, '2024-01-21', 599.99, 'pending'),
('Amy Taylor', 7, 2, '2024-01-22', 179.98, 'completed'),
('Ryan Martin', 2, 5, '2024-01-23', 149.95, 'shipped'),
('Emma White', 8, 3, '2024-01-24', 137.97, 'completed');

-- Students
INSERT INTO students (name, email, enrollment_date, gpa) VALUES
('Rahul Sharma', 'rahul@university.com', '2022-08-01', 3.75),
('Priya Patel', 'priya@university.com', '2022-08-01', 3.90),
('Amit Kumar', 'amit@university.com', '2023-01-15', 3.20),
('Sneha Gupta', 'sneha@university.com', '2023-01-15', 3.85),
('Vikram Singh', 'vikram@university.com', '2021-08-01', 2.95),
('Ananya Reddy', 'ananya@university.com', '2022-08-01', 3.60);

-- Courses
INSERT INTO courses (title, credits, instructor) VALUES
('Database Systems', 4, 'Dr. Mehta'),
('Web Development', 3, 'Prof. Shah'),
('Data Structures', 4, 'Dr. Iyer'),
('Machine Learning', 3, 'Prof. Kapoor'),
('Operating Systems', 4, 'Dr. Nair');

-- Enrollments
INSERT INTO enrollments (student_id, course_id, grade, enrolled_date) VALUES
(1, 1, 'A', '2023-01-20'),
(1, 2, 'B+', '2023-01-20'),
(2, 1, 'A+', '2023-01-20'),
(2, 3, 'A', '2023-01-20'),
(3, 2, 'B', '2023-06-01'),
(3, 4, 'A-', '2023-06-01'),
(4, 1, 'A', '2023-06-01'),
(4, 5, 'B+', '2023-06-01'),
(5, 3, 'C+', '2022-01-15'),
(5, 5, 'B', '2022-01-15'),
(6, 2, 'A-', '2023-01-20'),
(6, 4, 'B+', '2023-01-20');

-- ============================================
-- ASSIGNMENTS
-- ============================================
INSERT INTO assignments (title, description, difficulty, tables_used, hint) VALUES
(
    'Select All Employees',
    'Write a query to retrieve all employees from the employees table. Display all columns.',
    'Easy',
    ARRAY['employees'],
    'Use the SELECT * statement'
),
(
    'Employee Names and Salaries',
    'Write a query to display only the first name, last name, and salary of all employees, ordered by salary in descending order.',
    'Easy',
    ARRAY['employees'],
    'Use SELECT with specific columns and ORDER BY'
),
(
    'High Salary Employees',
    'Find all employees who earn more than $80,000 per year. Show their full name, department_id, and salary.',
    'Easy',
    ARRAY['employees'],
    'Use the WHERE clause with a comparison operator'
),
(
    'Department Employee Count',
    'Write a query to count how many employees are in each department. Show the department_id and the count.',
    'Medium',
    ARRAY['employees', 'departments'],
    'Use GROUP BY with an aggregate function'
),
(
    'Employees with Department Names',
    'Display each employee''s first name, last name, and their department name. Use a JOIN to combine the tables.',
    'Medium',
    ARRAY['employees', 'departments'],
    'Use an INNER JOIN between employees and departments tables'
),
(
    'Top Spending Customers',
    'Find the top 3 customers who have spent the most money. Show their name and total spending.',
    'Medium',
    ARRAY['orders'],
    'Use GROUP BY with SUM() and ORDER BY with LIMIT'
),
(
    'Product Sales Report',
    'Create a report showing each product name, category, the number of times it was ordered, and the total revenue generated. Include products with no orders.',
    'Hard',
    ARRAY['products', 'orders'],
    'Use a LEFT JOIN and aggregate functions'
),
(
    'Students with High GPA',
    'Find all students with a GPA above 3.5 and list the courses they are enrolled in. Show student name, GPA, course title, and grade.',
    'Hard',
    ARRAY['students', 'courses', 'enrollments'],
    'Use multiple JOINs and a WHERE clause on GPA'
),
(
    'Department Budget Analysis',
    'For each department, show the department name, total salary expense (sum of all employee salaries), budget, and the difference between budget and total salary expense. Order by the difference.',
    'Hard',
    ARRAY['employees', 'departments'],
    'Use JOIN with GROUP BY, SUM(), and calculated columns'
),
(
    'Subquery: Above Average Salary',
    'Find all employees whose salary is above the average salary of all employees. Show their name, salary, and how much above the average they earn.',
    'Hard',
    ARRAY['employees'],
    'Use a subquery in the WHERE clause or a calculated column with (SELECT AVG(salary) FROM employees)'
);
