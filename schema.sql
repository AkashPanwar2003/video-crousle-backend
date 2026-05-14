CREATE DATABASE IF NOT EXISTS video_carousel_db;
USE video_carousel_db;

CREATE TABLE IF NOT EXISTS videos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  video_url VARCHAR(255) NOT NULL,
  thumbnail_url VARCHAR(255),
  likes_count INT DEFAULT 0,
  shares_count INT DEFAULT 0,
  comments_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert some dummy data (matching the mock data structure)
INSERT INTO videos (title, description, video_url, thumbnail_url, likes_count, shares_count, comments_count)
VALUES 
('Trending Style 1', 'Check out this amazing fashion style #1', 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', 'https://picsum.photos/200/300?random=1', 120, 15, 5),
('Trending Style 2', 'Check out this amazing fashion style #2', 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', 'https://picsum.photos/200/300?random=2', 250, 30, 12),
('Trending Style 3', 'Check out this amazing fashion style #3', 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', 'https://picsum.photos/200/300?random=3', 85, 5, 2),
('Trending Style 4', 'Check out this amazing fashion style #4', 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', 'https://picsum.photos/200/300?random=4', 400, 50, 25),
('Trending Style 5', 'Check out this amazing fashion style #5', 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', 'https://picsum.photos/200/300?random=5', 300, 40, 18);
