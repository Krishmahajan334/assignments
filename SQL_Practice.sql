use university;
desc department;
desc students;

CREATE TABLE enrollments (
    enroll_id INT PRIMARY KEY,
    student_id INT,
    course_code INT,
    marks DECIMAL(5,2) CHECK (marks BETWEEN 0 AND 100),
    grade VARCHAR(2) NULL,
    FOREIGN KEY (student_id) REFERENCES students(stud_id),
    FOREIGN KEY (course_code) REFERENCES courses(course_code)
);


INSERT INTO department (dept_id, dept_name)
VALUES
    (10, 'Computer Science'),
    (20, 'Electronics & IIoT'),
    (30, 'Mechanical Engineering');

INSERT INTO students (stud_id, full_name, email, cgpa, admission_date, dept_id)
VALUES
    (10001, 'Aarav Sharma', 'aarav.sharma@univ.edu', 8.75, '2024-08-01', 10),
    (10002, 'Sneha Patil', 'sneha.patil@univ.edu', 9.10, '2024-08-01', 10),
    (10003, 'Rohan Kulkarni', 'rohan.k@univ.edu', 7.85, '2024-08-02', 20),
    (10004, 'Priya Deshmukh', 'priya.d@univ.edu', 8.40, '2024-08-03', 30);

INSERT INTO courses (course_code, course_title, credits, dept_id)
VALUES
    (301, 'Database Management Systems', 4, 10),
    (302, 'Computer Networks', 4, 10),
    (303, 'Embedded Systems & IoT', 3, 20),
    (304, 'Thermodynamics', 3, 30);

INSERT INTO enrollments (enroll_id, student_id, course_code, marks, grade)
VALUES
    (500001, 10001, 301, 88.50, NULL),
    (500002, 10001, 302, 82.00, NULL),
    (500003, 10002, 301, 94.00, NULL),
    (500004, 10003, 303, 76.25, NULL),
    (500005, 10004, 304, 81.00, NULL);


SELECT * FROM department;
SELECT * FROM students;
SELECT * FROM courses;
SELECT * FROM enrollments;


SELECT 
    UPPER(full_name) AS student_name,
    SUBSTR(email, INSTR(email, '@') + 1) AS email_domain,
    ROUND(cgpa, 1) AS rounded_cgpa,
    TIMESTAMPDIFF(MONTH, admission_date, CURDATE()) AS completed_months
FROM students;


ALTER TABLE students ADD COLUMN phone_no VARCHAR(15);

UPDATE students 
SET phone_no = '9876543210' 
WHERE stud_id IN (10001, 10002);


SELECT *
FROM students
WHERE (full_name LIKE 'A%' OR full_name LIKE 'S%')
  AND cgpa BETWEEN 7.50 AND 9.50
  AND phone_no IS NOT NULL;


SELECT 
    dept_id,
    COUNT(*) AS total_students,
    ROUND(AVG(cgpa), 2) AS avg_cgpa
FROM students
GROUP BY dept_id
HAVING AVG(cgpa) > 8.00
ORDER BY avg_cgpa DESC;

INSERT INTO students (stud_id, full_name, email, cgpa, dept_id) VALUES (10005, 'Kabir Joshi', 'kabir.j@univ.edu', 8.20, 10);

SELECT 
    s.stud_id,
    s.full_name,
    e.course_code,
    e.marks
FROM students s
LEFT OUTER JOIN enrollments e 
    ON s.stud_id = e.student_id;

SELECT dept_id FROM departments
EXCEPT
SELECT dept_id FROM courses;

SELECT full_name, cgpa
FROM students
WHERE cgpa > ALL (
    SELECT cgpa
    FROM students
    WHERE dept_id = 20
);



USE university;

DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS departments;
DROP TABLE IF EXISTS department;

-- 1. Create Tables
CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50) NOT NULL,
    location VARCHAR(50) DEFAULT 'Main Block'
);

CREATE TABLE students (
    student_id INT PRIMARY KEY,
    full_name VARCHAR(50) NOT NULL,
    email VARCHAR(50) UNIQUE,
    cgpa DECIMAL(3,2),
    admission_date DATE,
    dept_id INT,
    phone_no VARCHAR(15),
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

CREATE TABLE courses (
    course_code VARCHAR(10) PRIMARY KEY,
    course_title VARCHAR(50) NOT NULL,
    credits INT,
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

CREATE TABLE enrollments (
    enroll_id INT PRIMARY KEY,
    student_id INT,
    course_code VARCHAR(10),
    marks DECIMAL(5,2) CHECK (marks BETWEEN 0 AND 100),
    grade VARCHAR(2),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_code) REFERENCES courses(course_code)
);

INSERT INTO department VALUES (11, 'Computer Science', 'IT Block');
INSERT INTO department VALUES (21, 'Electronics', 'E&TC Wing');
INSERT INTO department VALUES (31, 'Mechanical', DEFAULT);

INSERT INTO students VALUES (101, 'Aarav Sharma', 'aarav@uni.edu', 8.85, STR_TO_DATE('10-08-2024', '%d-%m-%Y'), 10, '9876543210');
INSERT INTO students VALUES (102, 'Sneha Patil', 'sneha@uni.edu', 9.20, STR_TO_DATE('12-08-2024', '%d-%m-%Y'), 10, '9876543211');
INSERT INTO students VALUES (103, 'Rohan Verma', 'rohan@uni.edu', 7.40, STR_TO_DATE('15-08-2024', '%d-%m-%Y'), 20, NULL);
INSERT INTO students VALUES (104, 'Ananya Joshi', 'ananya@uni.edu', 9.45, STR_TO_DATE('20-08-2024', '%d-%m-%Y'), 20, '9876543213');
INSERT INTO students VALUES (105, 'Siddharth Kale', 'sid@uni.edu', 8.10, STR_TO_DATE('01-09-2024', '%d-%m-%Y'), 10, '9876543214');
INSERT INTO students VALUES (106, 'Meera Deshmukh', 'meera@uni.edu', 7.90, STR_TO_DATE('05-09-2024', '%d-%m-%Y'), 20, '9876543215');

INSERT INTO courses VALUES ('101', 'Database Management Systems', 4, 10);
INSERT INTO courses VALUES ('102', 'Operating Systems', 4, 10);
INSERT INTO courses VALUES ('201', 'Digital Signal Processing', 3, 20);
INSERT INTO courses VALUES ('202', 'Embedded Systems', 3, 20);

INSERT INTO enrollments VALUES (1001, 101, '101', 88.00, 'A');
INSERT INTO enrollments VALUES (1002, 101, '102', 91.50, 'O');
INSERT INTO enrollments VALUES (1003, 102, '101', 94.00, 'O');
INSERT INTO enrollments VALUES (1004, 103, '201', 72.00, 'B');
INSERT INTO enrollments VALUES (1005, 104, '201', 85.00, NULL);
INSERT INTO enrollments VALUES (1006, 105, '101', 64.00, NULL);




select * from enrollments;
select * from courses;
ALTER TABLE courses MODIFY COLUMN credits INT;

SELECT * FROM courses;

desc courses;
INSERT INTO students VALUES (107, 'Akshra Bloria', 'akshra@uni.edu', 9.99, STR_TO_DATE('14-12-2026', '%d-%m-%Y'), 20, '9876544561');

SELECT * from students 
WHERE cgpa >9
having full_name like 'ak%';

SELECT * from students ;

SELECT * from students 
WHERE cgpa >9
having email = 'akshra@uni.edu';

SELECT 
    s.stud_id,
    s.full_name,
    MAX(e.marks) AS max_marks
FROM students s
JOIN enrollments e 
    ON s.stud_id = e.student_id
GROUP BY s.stud_id, s.full_name
ORDER BY max_marks DESC;
