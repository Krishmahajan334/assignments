CREATE DATABASE IF NOT EXISTS mern_web_db;
USE mern_web_db;


DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS departments;

-- Q1 CREATE Users  and departments TABLE
CREATE TABLE departments (
    department_id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(50) UNIQUE NOT NULL,
    location VARCHAR(50) NOT NULL
);

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE,
    city VARCHAR(50) NOT NULL,
    role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
    is_active BOOLEAN DEFAULT TRUE,
    department_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(department_id)
);


desc users;

-- Q2 Insert VALUES into tables
INSERT INTO departments (department_id, department_name, location)
VALUES
    (1, 'IT', 'Pune'),
    (2, 'HR', 'Mumbai'),
    (3, 'Finance', 'Nashik'),
    (4, 'Marketing', 'Nagpur'),
    (5, 'Sales', 'Kolhapur');

INSERT INTO users (first_name, last_name, email, phone, city, role, department_id)
VALUES
    ('Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'ADMIN', 1),
    ('Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF', 2),
    ('Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'STAFF', 1),
    ('Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'STAFF', 3),
    ('Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'ADMIN', 2),
    ('Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'STAFF', 1),
    ('Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'STAFF', 4),
    ('Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'STAFF', 5),
    ('Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'STAFF', 1),
    ('Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'ADMIN', 2);


-- Q3  Q3 Display all records from both the users and departments tables.
select * from users;
SELECT * FROM departments;

-- Q4 Q4  Display only the first name, last name, email and phone number of all users.

SELECT first_name, last_name, email ,phone FROM users;

-- Q5 Display all users belonging to Pune.
SELECT * from users 
WHERE city ="Pune";

-- Q6  Display all active STAFF members belonging to Pune.
SELECT *
FROM users
WHERE is_active = TRUE
  AND role = 'STAFF'
  AND city = 'Pune';


-- Q7Display all users belonging to either Mumbai or Nashik
select * FROM users 
WHERE city = "Mumbai" OR city = "Nashik";

-- Q8 Display all users in ascending order of their first name
SELECT * from users
ORDER BY first_name ASC;

-- Q9 Display the five most recently added users based on their ID.
SELECT *
FROM users
ORDER BY id DESC
LIMIT 5;

-- Q10 Display the first name, last name and department name of all users along with their respective departments.
SELECT u.first_name, u.last_name, d.department_name
FROM users u
JOIN departments d
    ON u.department_id = d.department_id;

-- Q11  Display the first name, last name and email of all users working in the IT department.

SELECT u.first_name, u.last_name, d.department_name
FROM users u
JOIN departments d
    ON u.department_id = d.department_id
    WHERE department_name = "IT";

-- Q12  Display the first name, last name and department location of all users working in departments located in Mumbai.

SELECT u.first_name, u.last_name, d.location
FROM users u
JOIN departments d
    ON u.department_id = d.department_id
WHERE d.location = 'Mumbai';


-- Q13 Display the first name, last name and department name of all users having the ADMIN role along with their respective departments.

SELECT u.first_name, u.last_name, d.department_name, d.location
FROM users u
JOIN departments d
    ON u.department_id = d.department_id
WHERE u.role = 'ADMIN';

-- Q14. Q14. Display the first name, last name, user city and department name of all users belonging to Pune.
 
SELECT u.first_name, u.last_name, u.city, d.department_name
FROM users u
JOIN departments d
    ON u.department_id = d.department_id
WHERE u.city = 'Pune';

-- Q15 Display all users along with their department names, sorted alphabetically by department name.
SELECT u.*, d.department_name
FROM users u
JOIN departments d
    ON u.department_id = d.department_id
ORDER BY d.department_name ASC;

