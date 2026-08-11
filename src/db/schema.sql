-- ============================================================
-- CareerPilot AI – Intelligent Placement Prediction & Career Recommendation System
-- MySQL Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS careerpilot_db;
USE careerpilot_db;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'admin') DEFAULT 'student',
    avatar_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Student Profiles Table
CREATE TABLE IF NOT EXISTS student_profiles (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    college VARCHAR(255) NOT NULL,
    degree VARCHAR(100) NOT NULL,
    branch VARCHAR(100) NOT NULL,
    cgpa DECIMAL(3,2) NOT NULL,
    graduation_year INT NOT NULL,
    preferred_role VARCHAR(100) NOT NULL,
    preferred_location VARCHAR(100) NOT NULL,
    readiness_score INT DEFAULT 0,
    ats_score INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Skills Table
CREATE TABLE IF NOT EXISTS skills (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    skill_name VARCHAR(100) NOT NULL,
    category ENUM('technical', 'programming', 'soft') DEFAULT 'technical',
    proficiency ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Intermediate',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    tech_stack TEXT, -- JSON or comma separated string
    link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Internships Table
CREATE TABLE IF NOT EXISTS internships (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    company VARCHAR(255) NOT NULL,
    role VARCHAR(100) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Certifications Table
CREATE TABLE IF NOT EXISTS certifications (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    issuer VARCHAR(255) NOT NULL,
    issue_year INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Resumes Table
CREATE TABLE IF NOT EXISTS resumes (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    file_name VARCHAR(255),
    raw_text LONGTEXT,
    ats_score INT DEFAULT 0,
    extracted_data JSON,
    weak_sections JSON,
    suggestions JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. Job Descriptions Table
CREATE TABLE IF NOT EXISTS job_descriptions (
    id VARCHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    company VARCHAR(255) NOT NULL,
    description LONGTEXT NOT NULL,
    required_skills JSON,
    location VARCHAR(100),
    salary_range VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. Job Matches Table
CREATE TABLE IF NOT EXISTS job_matches (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    job_id VARCHAR(36) NOT NULL,
    match_percentage INT NOT NULL,
    matching_skills JSON,
    missing_skills JSON,
    ai_recommendation TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES job_descriptions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 10. Skill Gaps Table
CREATE TABLE IF NOT EXISTS skill_gaps (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    target_role VARCHAR(100) NOT NULL,
    strong_skills JSON,
    average_skills JSON,
    weak_skills JSON,
    missing_skills JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 11. Learning Roadmaps Table
CREATE TABLE IF NOT EXISTS learning_roadmaps (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    target_role VARCHAR(100) NOT NULL,
    duration_weeks INT DEFAULT 6,
    weekly_modules JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 12. Interview Sessions Table
CREATE TABLE IF NOT EXISTS interview_sessions (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL,
    target_role VARCHAR(100) NOT NULL,
    interviewer_name VARCHAR(100) DEFAULT 'Alexia AI',
    overall_score INT DEFAULT 0,
    confidence_score INT DEFAULT 0,
    status ENUM('active', 'completed') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 13. Interview Questions Table
CREATE TABLE IF NOT EXISTS interview_questions (
    id VARCHAR(36) PRIMARY KEY,
    session_id VARCHAR(36) NOT NULL,
    question_number INT NOT NULL,
    category ENUM('Technical', 'HR', 'Project') NOT NULL,
    question_text TEXT NOT NULL,
    user_answer TEXT,
    score INT DEFAULT 0,
    feedback TEXT,
    key_mistakes JSON,
    suggested_answer TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES interview_sessions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 14. DSA Progress Table
CREATE TABLE IF NOT EXISTS dsa_progress (
    id VARCHAR(36) PRIMARY KEY,
    student_id VARCHAR(36) NOT NULL UNIQUE,
    total_solved INT DEFAULT 0,
    easy_solved INT DEFAULT 0,
    medium_solved INT DEFAULT 0,
    hard_solved INT DEFAULT 0,
    topic_scores JSON,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed Data
INSERT INTO users (id, name, email, password_hash, role, avatar_url) VALUES
('usr-alex', 'Alex Rivers', 'alex@college.edu', '$2a$10$abcdefghijklmnopqrstuvwxyz123456', 'student', 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2c17rTCFqvdUlw5VJb65Nx_pKKCz7VLgBZReY4RjiUn8hn7KYQ92pNuY_7klz0ae4922p1Jx8DXLki3k-Xd25bmLSGamNAdXz43XygJMT05nb1wsa3Xzr3QNRlU2p-EgPuGzQBounERXOmWjC7VhQ1yX8COd1t-VzLZ6ykEnqhLo_IG5sIV0NtFVIGhKND_Dj4XjVK5t1dbLqstet-RHSf-jLmDFU3y1pf7Ympyf_h5uQeHyfuHA'),
('usr-admin', 'Dr. Robert Vance', 'admin@college.edu', '$2a$10$abcdefghijklmnopqrstuvwxyz123456', 'admin', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZSU8laWtNhYNOy8M9RokcMCeemOzRpZOrIH4I9S6AZWgIpPV-pFK-ihv2wNLpw8xljyp6Mi6FTrMrAF6jZzKkmZkchQW7jfbsi2yTQwOZHtapCuPMvYqszfCUKhrKCdulmwZCo2nmfDn-UnJ7SAGmyVMw7qSipqazWP3EyRwYxTK6yGB-m0ICj_roXwfvHzXkFrYK4-RuxFyFBfyLRnEsT5yCM7wU8ZdQPk9i0gSoF0YBOi_B3zE');

INSERT INTO student_profiles (id, user_id, name, college, degree, branch, cgpa, graduation_year, preferred_role, preferred_location, readiness_score, ats_score) VALUES
('prof-alex', 'usr-alex', 'Alex Rivers', 'Apex Institute of Technology', 'B.Tech', 'Computer Science & Engineering', 8.92, 2026, 'Senior Frontend Developer', 'San Francisco / Remote', 94, 88);
