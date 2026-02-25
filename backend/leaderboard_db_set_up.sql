-- Create database if it does'nt exist already --
CREATE DATABASE IF NOT EXISTS leaderboard_db;
USE leaderboard_db;

-- Drop previous table if exists --
DROP TABLE IF EXISTS leaderboard;

-- Table creation --
CREATE TABLE leaderboard (
	id INT AUTO_INCREMENT PRIMARY KEY,
    player VARCHAR(100) NOT NULL,
    score INT NOT NULL DEFAULT 0 CHECK (score >= 0),
    created TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert data to the database --
INSERT INTO leaderboard (player, score) VALUES
	('Player1', 83123), ('Player2', 81123),
    ('Player3', 13123), ('Player4', 93123);
    
-- Select all data, sort them by score (desc) --
SELECT * FROM leaderboard ORDER by score DESC;