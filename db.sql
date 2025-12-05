CREATE DATABASE resume_db;
USE resume_db;

CREATE TABLE resumes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullName VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  resume LONGBLOB
);
