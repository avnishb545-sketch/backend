-- Experiment 14: PostgreSQL Relational Database
-- Student: Avnish Bhatt | SAP ID: 590016871 | UPES 2026

DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS branches;

CREATE TABLE branches (
    branch_id SERIAL PRIMARY KEY,
    branch_code VARCHAR(10) UNIQUE NOT NULL,
    branch_name VARCHAR(80) NOT NULL
);

CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    sap_id VARCHAR(20) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    branch_code VARCHAR(10) NOT NULL REFERENCES branches(branch_code),
    marks NUMERIC(5,2) NOT NULL CHECK (marks >= 0 AND marks <= 100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_students_branch ON students(branch_code);

INSERT INTO branches (branch_code, branch_name) VALUES
    ('CSE', 'Computer Science & Engineering'),
    ('IT', 'Information Technology'),
    ('ECE', 'Electronics & Communication'),
    ('MECH', 'Mechanical Engineering');

INSERT INTO students (sap_id, full_name, branch_code, marks) VALUES
    ('590016871', 'Avnish Bhatt', 'CSE', 94.50),
    ('590016902', 'Rohan Verma', 'CSE', 91.00),
    ('590017114', 'Ananya Sharma', 'CSE', 93.00),
    ('590017205', 'Karan Mehta', 'ECE', 88.50),
    ('590017309', 'Priya Nair', 'IT', 85.75),
    ('590017412', 'Vikram Rao', 'MECH', 79.00);

-- Update & Read
UPDATE students SET marks = 95.00 WHERE sap_id = '590016871';

-- Branch Aggregation
SELECT
    branch_code AS branch,
    COUNT(*) AS total_students,
    ROUND(AVG(marks), 2) AS avg_marks
FROM students
GROUP BY branch_code
ORDER BY avg_marks DESC;

-- Conditional Grade Evaluation
SELECT
    sap_id,
    full_name,
    marks,
    CASE
        WHEN marks >= 90 THEN 'O (Outstanding)'
        WHEN marks >= 80 THEN 'A+ (Excellent)'
        ELSE 'A (Good)'
    END AS grade
FROM students
ORDER BY marks DESC;
