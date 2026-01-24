CREATE DATABASE IF NOT EXISTS userDB;
USE userDB;

CREATE TABLE IF NOT EXISTS users(
id INT AUTO_INCREMENT PRIMARY KEY,
username VARCHAR(100) NOT NULL UNIQUE,
password VARCHAR(64) NOT NULL UNIQUE,
first_name VARCHAR(100) NOT NULL,
last_name VARCHAR(100) NOT NULL,
birthday VARCHAR(20)
);


INSERT INTO users (username, password, first_name, last_name, birthday)
VALUES (
'testuser',
'hashedpasswordhere',
'Test',
'User',
'01/15/2000'
);


SELECT * FROM user
WHERE username = 'testuser'
AND password = 'hashedpasswordhere';

SELECT * FROM usersDB;