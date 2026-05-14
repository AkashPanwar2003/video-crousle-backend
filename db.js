const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  port:process.env.DB_PORT,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password:process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});


// Test connection
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Successfully connected to MySQL database.');
    connection.release();
  } catch (error) {
    console.error('Error connecting to MySQL database:', error.message);
    console.log('Falling back to mock data or manual setup required.');
  }
})();

module.exports = pool;
