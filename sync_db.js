const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function syncVideos() {
  const videosDir = path.join(__dirname, 'vidoes');
  
  let connection;
  try {
    // 1. Connect without database first to create it if it doesn't exist
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    });
    
    console.log('Connected to MySQL server.');
    
    // 2. Create Database
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
    console.log(`Database "${process.env.DB_NAME}" verified/created.`);
    
    // 3. Use the database
    await connection.query(`USE \`${process.env.DB_NAME}\``);
    
    // 4. Create Tables
    await connection.query(`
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
      )
    `);
    console.log('Table "videos" verified/created.');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS comments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        video_id INT,
        text TEXT NOT NULL,
        user_name VARCHAR(255) DEFAULT 'Anonymous',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (video_id) REFERENCES videos(id) ON DELETE CASCADE
      )
    `);
    console.log('Table "comments" verified/created.');

    if (!fs.existsSync(videosDir)) {
      console.error(`Videos directory not found at ${videosDir}`);
      return;
    }

    const files = fs.readdirSync(videosDir).filter(file => file.endsWith('.mp4'));
    console.log(`Found ${files.length} videos in folder.`);

    for (const file of files) {
      const videoUrl = `http://localhost:5000/videos/${file}`;
      
      // Check if video already exists in DB
      const [rows] = await connection.query('SELECT * FROM videos WHERE video_url = ?', [videoUrl]);
      
      if (rows.length === 0) {
        // Insert new video
        const title = `Trending Style ${path.basename(file, '.mp4')}`;
        const description = `Check out this amazing fashion style #${path.basename(file, '.mp4')}`;
        const thumbnailUrl = `https://picsum.photos/200/300?random=${Math.floor(Math.random() * 1000)}`;
        
        await connection.query(
          'INSERT INTO videos (title, description, video_url, thumbnail_url, likes_count, shares_count, comments_count) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [title, description, videoUrl, thumbnailUrl, 0, 0, 0]
        );
        console.log(`Inserted: ${file}`);
      } else {
        console.log(`Skipped (already exists): ${file}`);
        // Update thumbnail if null
        if (!rows[0].thumbnail_url) {
          const thumbnailUrl = `https://picsum.photos/200/300?random=${Math.floor(Math.random() * 1000)}`;
          await connection.query('UPDATE videos SET thumbnail_url = ? WHERE id = ?', [thumbnailUrl, rows[0].id]);
          console.log(`Updated thumbnail for: ${file}`);
        }
      }
    }
    console.log('Sync completed successfully.');
  } catch (error) {
    console.error('Error during sync:', error.message);
    if (error.message.includes('Access denied')) {
      console.log('\n[TIP] Please check your DB_PASSWORD in .env file. If you have a password for MySQL, you must enter it there.');
    }
  } finally {
    if (connection) {
      await connection.end();
    }
    process.exit(0);
  }
}

syncVideos();
