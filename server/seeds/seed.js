const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'cipher_sql_studio.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

console.log('🌱 Running seed script...');

db.exec(`
  CREATE TABLE IF NOT EXISTS assignments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
    tables_used TEXT NOT NULL,
    hint TEXT,
    expected_output TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT,
    department_id INTEGER,
    salary REAL,
    hire_date TEXT,
    manager_id INTEGER
  );

  CREATE TABLE IF NOT EXISTS departments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT,
    budget REAL
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT,
    price REAL,
    stock_quantity INTEGER,
    supplier_id INTEGER
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER,
    order_date TEXT,
    total_amount REAL,
    status TEXT DEFAULT 'pending'
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    enrollment_date TEXT,
    gpa REAL
  );

  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    credits INTEGER,
    instructor TEXT
  );

  CREATE TABLE IF NOT EXISTS enrollments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER REFERENCES students(id),
    course_id INTEGER REFERENCES courses(id),
    grade TEXT,
    enrolled_date TEXT
  );
`);

db.exec(`
  DELETE FROM enrollments;
  DELETE FROM orders;
  DELETE FROM employees;
  DELETE FROM departments;
  DELETE FROM products;
  DELETE FROM students;
  DELETE FROM courses;
  DELETE FROM assignments;
`);

const insertDept = db.prepare('INSERT INTO departments (name, location, budget) VALUES (?, ?, ?)');
const depts = [
  ['Engineering', 'Building A', 500000.00],
  ['Marketing', 'Building B', 250000.00],
  ['Sales', 'Building C', 300000.00],
  ['Human Resources', 'Building A', 150000.00],
  ['Finance', 'Building D', 400000.00],
];
for (const d of depts) insertDept.run(...d);

const insertEmp = db.prepare('INSERT INTO employees (first_name, last_name, email, department_id, salary, hire_date, manager_id) VALUES (?, ?, ?, ?, ?, ?, ?)');
const emps = [
  ['Alice', 'Johnson', 'alice.j@company.com', 1, 95000.00, '2020-03-15', null],
  ['Bob', 'Smith', 'bob.s@company.com', 1, 85000.00, '2021-06-01', 1],
  ['Carol', 'Williams', 'carol.w@company.com', 2, 72000.00, '2019-11-20', null],
  ['David', 'Brown', 'david.b@company.com', 3, 68000.00, '2022-01-10', null],
  ['Eva', 'Davis', 'eva.d@company.com', 1, 92000.00, '2020-08-22', 1],
  ['Frank', 'Miller', 'frank.m@company.com', 2, 65000.00, '2023-02-14', 3],
  ['Grace', 'Wilson', 'grace.w@company.com', 4, 78000.00, '2018-07-30', null],
  ['Henry', 'Taylor', 'henry.t@company.com', 5, 88000.00, '2021-09-05', null],
  ['Ivy', 'Anderson', 'ivy.a@company.com', 3, 71000.00, '2022-04-18', 4],
  ['Jack', 'Thomas', 'jack.t@company.com', 1, 110000.00, '2017-01-20', null],
];
for (const e of emps) insertEmp.run(...e);

const insertProd = db.prepare('INSERT INTO products (name, category, price, stock_quantity, supplier_id) VALUES (?, ?, ?, ?, ?)');
const prods = [
  ['Laptop Pro', 'Electronics', 1299.99, 50, 1],
  ['Wireless Mouse', 'Electronics', 29.99, 200, 1],
  ['Office Chair', 'Furniture', 349.99, 75, 2],
  ['Standing Desk', 'Furniture', 599.99, 30, 2],
  ['Notebook Set', 'Stationery', 12.99, 500, 3],
  ['Monitor 27"', 'Electronics', 449.99, 80, 1],
  ['Keyboard Mech', 'Electronics', 89.99, 150, 1],
  ['Desk Lamp', 'Furniture', 45.99, 120, 2],
];
for (const p of prods) insertProd.run(...p);

const insertOrder = db.prepare('INSERT INTO orders (customer_name, product_id, quantity, order_date, total_amount, status) VALUES (?, ?, ?, ?, ?, ?)');
const orders = [
  ['John Doe', 1, 1, '2024-01-15', 1299.99, 'completed'],
  ['Jane Smith', 2, 3, '2024-01-16', 89.97, 'completed'],
  ['Mike Johnson', 3, 2, '2024-01-17', 699.98, 'shipped'],
  ['Sarah Brown', 1, 1, '2024-01-18', 1299.99, 'pending'],
  ['Tom Wilson', 5, 10, '2024-01-19', 129.90, 'completed'],
  ['Lisa Davis', 6, 1, '2024-01-20', 449.99, 'shipped'],
  ['Chris Lee', 4, 1, '2024-01-21', 599.99, 'pending'],
  ['Amy Taylor', 7, 2, '2024-01-22', 179.98, 'completed'],
  ['Ryan Martin', 2, 5, '2024-01-23', 149.95, 'shipped'],
  ['Emma White', 8, 3, '2024-01-24', 137.97, 'completed'],
];
for (const o of orders) insertOrder.run(...o);

const insertStudent = db.prepare('INSERT INTO students (name, email, enrollment_date, gpa) VALUES (?, ?, ?, ?)');
const students = [
  ['Rahul Sharma', 'rahul@university.com', '2022-08-01', 3.75],
  ['Priya Patel', 'priya@university.com', '2022-08-01', 3.90],
  ['Amit Kumar', 'amit@university.com', '2023-01-15', 3.20],
  ['Sneha Gupta', 'sneha@university.com', '2023-01-15', 3.85],
  ['Vikram Singh', 'vikram@university.com', '2021-08-01', 2.95],
  ['Ananya Reddy', 'ananya@university.com', '2022-08-01', 3.60],
];
for (const s of students) insertStudent.run(...s);

const insertCourse = db.prepare('INSERT INTO courses (title, credits, instructor) VALUES (?, ?, ?)');
const courses = [
  ['Database Systems', 4, 'Dr. Mehta'],
  ['Web Development', 3, 'Prof. Shah'],
  ['Data Structures', 4, 'Dr. Iyer'],
  ['Machine Learning', 3, 'Prof. Kapoor'],
  ['Operating Systems', 4, 'Dr. Nair'],
];
for (const c of courses) insertCourse.run(...c);

const insertEnroll = db.prepare('INSERT INTO enrollments (student_id, course_id, grade, enrolled_date) VALUES (?, ?, ?, ?)');
const enrollments = [
  [1, 1, 'A', '2023-01-20'],
  [1, 2, 'B+', '2023-01-20'],
  [2, 1, 'A+', '2023-01-20'],
  [2, 3, 'A', '2023-01-20'],
  [3, 2, 'B', '2023-06-01'],
  [3, 4, 'A-', '2023-06-01'],
  [4, 1, 'A', '2023-06-01'],
  [4, 5, 'B+', '2023-06-01'],
  [5, 3, 'C+', '2022-01-15'],
  [5, 5, 'B', '2022-01-15'],
  [6, 2, 'A-', '2023-01-20'],
  [6, 4, 'B+', '2023-01-20'],
];
for (const e of enrollments) insertEnroll.run(...e);

const insertAssignment = db.prepare(
  'INSERT INTO assignments (title, description, difficulty, tables_used, hint) VALUES (?, ?, ?, ?, ?)'
);

const assignments = [
  ['Select All Employees', 'Write a query to retrieve all employees from the employees table. Display all columns.', 'Easy', '["employees"]', 'Use the SELECT * statement'],
  ['Employee Names and Salaries', 'Write a query to display only the first name, last name, and salary of all employees, ordered by salary in descending order.', 'Easy', '["employees"]', 'Use SELECT with specific columns and ORDER BY'],
  ['High Salary Employees', 'Find all employees who earn more than $80,000 per year. Show their full name, department_id, and salary.', 'Easy', '["employees"]', 'Use the WHERE clause with a comparison operator'],
  ['Department Employee Count', 'Write a query to count how many employees are in each department. Show the department_id and the count.', 'Medium', '["employees", "departments"]', 'Use GROUP BY with an aggregate function'],
  ['Employees with Department Names', 'Display each employee\'s first name, last name, and their department name. Use a JOIN to combine the tables.', 'Medium', '["employees", "departments"]', 'Use an INNER JOIN between employees and departments tables'],
  ['Top Spending Customers', 'Find the top 3 customers who have spent the most money. Show their name and total spending.', 'Medium', '["orders"]', 'Use GROUP BY with SUM() and ORDER BY with LIMIT'],
  ['Product Sales Report', 'Create a report showing each product name, category, the number of times it was ordered, and the total revenue generated. Include products with no orders.', 'Hard', '["products", "orders"]', 'Use a LEFT JOIN and aggregate functions'],
  ['Students with High GPA', 'Find all students with a GPA above 3.5 and list the courses they are enrolled in. Show student name, GPA, course title, and grade.', 'Hard', '["students", "courses", "enrollments"]', 'Use multiple JOINs and a WHERE clause on GPA'],
  ['Department Budget Analysis', 'For each department, show the department name, total salary expense (sum of all employee salaries), budget, and the difference between budget and total salary expense. Order by the difference.', 'Hard', '["employees", "departments"]', 'Use JOIN with GROUP BY, SUM(), and calculated columns'],
  ['Subquery: Above Average Salary', 'Find all employees whose salary is above the average salary of all employees. Show their name, salary, and how much above the average they earn.', 'Hard', '["employees"]', 'Use a subquery in the WHERE clause or a calculated column with (SELECT AVG(salary) FROM employees)'],
];

for (const a of assignments) insertAssignment.run(...a);

console.log('✅ Database seeded successfully!');
console.log(`   📊 ${depts.length} departments`);
console.log(`   👤 ${emps.length} employees`);
console.log(`   📦 ${prods.length} products`);
console.log(`   🛒 ${orders.length} orders`);
console.log(`   🎓 ${students.length} students`);
console.log(`   📚 ${courses.length} courses`);
console.log(`   📝 ${enrollments.length} enrollments`);
console.log(`   📋 ${assignments.length} assignments`);

db.close();
process.exit(0);
