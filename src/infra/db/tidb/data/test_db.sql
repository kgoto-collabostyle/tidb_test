-- init.sql

-- 新しいデータベースを作成
CREATE DATABASE IF NOT EXISTS test_db;

-- データベースを使用
USE test_db;

-- テーブルを作成
CREATE TABLE IF NOT EXISTS my_table (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- INSERT INTO my_table (name, created_at)
-- WITH RECURSIVE d AS (
--   SELECT 0 AS n
--   UNION ALL
--   SELECT n + 1 FROM d WHERE n < 999
-- ),
-- seq AS (
--   SELECT a.n * 1000 + b.n + 1 AS n
--   FROM d AS a
--   CROSS JOIN d AS b
-- )
-- SELECT
--   CONCAT('name_', n),
--   DATE_SUB(NOW(), INTERVAL MOD(n, 365) DAY)
-- FROM seq
-- WHERE n <= 1000000;


-- ANALYZE TABLE my_table;