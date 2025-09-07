CREATE DATABASE IF NOT EXISTS vector_db;
USE vector_db;
CREATE TABLE vector_table (
    id INT,
    title VARCHAR(255),
    embedding VECTOR<FLOAT>(4),
    PRIMARY KEY (id)
);

-- -- データを1件挿入する
-- INSERT INTO vector_table (id, embedding) VALUES
-- (1, '[0.1, 0.3, 0.5, 0.7]');

-- -- データを複数件まとめて挿入する
-- INSERT INTO vector_table (id, embedding) VALUES
-- (2, '[0.2, 0.4, 0.6, 0.8]'),
-- (3, '[0.8, 0.6, 0.4, 0.2]');
-- -- CREATE TABLE vector_table_with_index (id int PRIMARY KEY, doc TEXT, embedding VECTOR(3) COMMENT "hnsw(distance=cosine)");
INSERT INTO vector_table (id, title, embedding) VALUES
(1, '今日の天気は晴れです', '[0.1, 0.3, 0.5, 0.7]'),
(2, '昨日の天気は雨でした', '[0.2, 0.4, 0.6, 0.8]'),
(3, '美味しいレストランを紹介します', '[0.8, 0.6, 0.4, 0.2]'),
(4, 'おすすめのカフェ情報', '[0.7, 0.5, 0.3, 0.1]');