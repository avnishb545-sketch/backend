-- Theory Unit 2: SQL Schema, 3NF Normalization & B-Tree Indexing
-- Student: Avnish Bhatt | SAP ID: 590016871 | UPES 2026

DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS departments;

-- 1NF & 2NF & 3NF Normalized Entities
CREATE TABLE departments (
    dept_id SERIAL PRIMARY KEY,
    dept_code VARCHAR(10) UNIQUE NOT NULL,
    dept_name VARCHAR(100) NOT NULL
);

CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    sap_id VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    dept_id INT NOT NULL REFERENCES departments(dept_id)
);

CREATE TABLE courses (
    course_id SERIAL PRIMARY KEY,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    title VARCHAR(120) NOT NULL,
    credits INT NOT NULL CHECK (credits BETWEEN 1 AND 6)
);

CREATE TABLE enrollments (
    enrollment_id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES students(student_id) ON DELETE CASCADE,
    course_id INT NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
    grade NUMERIC(4,2) CHECK (grade >= 0 AND grade <= 10),
    UNIQUE (student_id, course_id)
);

-- B-Tree Indexes on frequently filtered/joined columns
CREATE INDEX idx_students_dept ON students(dept_id);
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);

INSERT INTO departments (dept_code, dept_name) VALUES
    ('CSE', 'Computer Science and Engineering'),
    ('IT', 'Information Technology');

INSERT INTO students (sap_id, full_name, email, dept_id) VALUES
    ('590016871', 'Avnish Bhatt', 'avnish.590016871@stu.upes.ac.in', 1),
    ('590016902', 'Rohan Verma', 'rohan.590016902@stu.upes.ac.in', 1);

INSERT INTO courses (course_code, title, credits) VALUES
    ('CSFS3008P', 'Backend Development', 4),
    ('CSEG2014', 'Database Management Systems', 4);

INSERT INTO enrollments (student_id, course_id, grade) VALUES
    (1, 1, 9.60),
    (1, 2, 9.20),
    (2, 1, 8.80);

-- Multi-table JOIN with EXPLAIN ANALYZE
EXPLAIN ANALYZE
SELECT s.sap_id, s.full_name, d.dept_code, c.course_code, e.grade
FROM enrollments e
JOIN students s ON s.student_id = e.student_id
JOIN departments d ON d.dept_id = s.dept_id
JOIN courses c ON c.course_id = e.course_id
WHERE s.sap_id = '590016871';
