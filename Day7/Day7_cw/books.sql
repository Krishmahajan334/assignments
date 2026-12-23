DROP TABLE IF EXISTS users;

DROP TABLE IF EXISTS books;

CREATE TABLE users (id INT NOT NULL AUTO_INCREMENT PRIMARY KEY, name VARCHAR(20), passwd VARCHAR(100), email VARCHAR(30) UNIQUE, mobile VARCHAR(12), birth DATE, address VARCHAR(100), role VARCHAR(20));

INSERT INTO users (name, passwd, email, mobile, birth, address, role)
VALUES ('Admin', 'admin@123', 'admin@gmail.com', '9876500001', '1985-01-15', 'Pune, Maharashtra, India', 'ROLE_ADMIN'),
('Nilesh', 'nilesh@123', 'nilesh@gmail.com', '9876500002', '1998-05-20', 'Mumbai, Maharashtra, India', 'ROLE_CUSTOMER'),
('Nitin', 'nitin@123', 'nitin@gmail.com', '9876500003', '1997-08-12', 'Nashik, Maharashtra, India', 'ROLE_CUSTOMER'),
('Vishal', 'vishal@123', 'vishal@gmail.com', '9876500004', '1999-03-25', 'Nagpur, Maharashtra, India', 'ROLE_CUSTOMER'),
('Yogesh', 'yogesh@123', 'yogesh@gmail.com', '9876500005', '1996-11-10', 'Kolhapur, Maharashtra, India', 'ROLE_CUSTOMER');

CREATE TABLE books (id INT PRIMARY KEY, name VARCHAR(255), author VARCHAR(255), subject VARCHAR(100), price DECIMAL(10,2));

INSERT INTO books (id, name, author, subject, price) VALUES
(1, 'Chhava', 'Shivaji Sawant', 'Historical', 450),
(2, 'Mrityunjay', 'Shivaji Sawant', 'Historical', 500),
(3, 'Yugandhar', 'Shivaji Sawant', 'Mythological', 550),
(4, 'Shriman Yogi', 'Ranjit Desai', 'Historical', 480),
(5, 'Batatyachi Chawl', 'P. L. Deshpande', 'Humor', 350),
(6, 'Swami', 'Ranjit Desai', 'Historical', 400),
(7, 'Pawankhind', 'Ranjit Desai', 'Historical', 420),
(8, 'Raja Ravi Verma', 'Ranjit Desai', 'Biography', 380),
(9, 'Yayati', 'V. S. Khandekar', 'Mythological', 430);
