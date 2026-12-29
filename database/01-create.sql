CREATE DATABASE icst_results
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

USE icst_results;

CREATE TABLE modules (
  code    VARCHAR(10)      NOT NULL PRIMARY KEY,
  title   VARCHAR(100)     NOT NULL,
  credits TINYINT UNSIGNED NOT NULL
);

CREATE TABLE students (
  id          INT UNSIGNED     NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(50)      NOT NULL,
  marks       TINYINT UNSIGNED NOT NULL CHECK (marks <= 100),
  module_code VARCHAR(10)      NOT NULL DEFAULT 'HDIT 12103',
  created_at  TIMESTAMP        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (module_code) REFERENCES modules (code)
);
