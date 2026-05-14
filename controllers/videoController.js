const pool = require('../db');
const mockVideos = require('../mockData');

// Helper to check if DB is connected/working
async function isDbWorking() {
  try {
    const connection = await pool.getConnection();
    connection.release();
    return true;
  } catch (error) {
    return false;
  }
}

const getVideos = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        id, 
        title, 
        description, 
        video_url as videoUrl, 
        thumbnail_url as thumbnailUrl, 
        likes_count as likesCount, 
        shares_count as sharesCount, 
        comments_count as commentsCount 
      FROM videos
    `);
    if (rows.length > 0) {
      return res.json(rows);
    }
  } catch (error) {
    console.error('Error fetching from DB, using mock:', error.message);
  }
  
  // Fallback to mock data
  return res.json(mockVideos);
};

const likeVideo = async (req, res) => {
  const { videoId, userId } = req.body;
  
  try {
    // Update DB
    await pool.query('UPDATE videos SET likes_count = likes_count + 1 WHERE id = ?', [videoId]);
    const [rows] = await pool.query('SELECT likes_count as likesCount FROM videos WHERE id = ?', [videoId]);
    
    if (rows.length > 0) {
      return res.json({ 
        success: true, 
        likesCount: rows[0].likesCount,
        message: 'Like registered successfully'
      });
    }
  } catch (error) {
    console.error('Error updating like in DB, using mock fallback:', error.message);
  }
  
  // Mock fallback
  const video = mockVideos.find(v => v.id === parseInt(videoId));
  if (video) {
    video.likesCount += 1;
    return res.json({ 
      success: true, 
      likesCount: video.likesCount,
      message: 'Like registered successfully (Mock)'
    });
  }
  
  return res.status(404).json({ success: false, message: 'Video not found' });
};

const shareVideo = async (req, res) => {
  const { videoId, platform } = req.body;
  
  try {
    await pool.query('UPDATE videos SET shares_count = shares_count + 1 WHERE id = ?', [videoId]);
    return res.json({ success: true, message: 'Share tracked successfully' });
  } catch (error) {
    console.error('Error tracking share in DB, using mock fallback:', error.message);
  }
  
  // Mock fallback
  const video = mockVideos.find(v => v.id === parseInt(videoId));
  if (video) {
    video.sharesCount += 1;
    return res.json({ success: true, message: 'Share tracked successfully (Mock)' });
  }
  
  return res.status(404).json({ success: false, message: 'Video not found' });
};

const getComments = async (req, res) => {
  const { videoId } = req.params;
  try {
    const [rows] = await pool.query(
      'SELECT id, text, user_name as userName, created_at as createdAt FROM comments WHERE video_id = ? ORDER BY created_at DESC',
      [videoId]
    );
    return res.json(rows);
  } catch (error) {
    console.error('Error fetching comments:', error.message);
    return res.json([]);
  }
};

const addComment = async (req, res) => {
  const { videoId, text, userName } = req.body;
  try {
    await pool.query(
      'INSERT INTO comments (video_id, text, user_name) VALUES (?, ?, ?)',
      [videoId, text, userName || 'Anonymous']
    );
    
    // Increment comment count in videos table
    await pool.query('UPDATE videos SET comments_count = comments_count + 1 WHERE id = ?', [videoId]);
    
    return res.json({ success: true, message: 'Comment added successfully' });
  } catch (error) {
    console.error('Error adding comment:', error.message);
    return res.status(500).json({ success: false, message: 'Failed to add comment' });
  }
};

module.exports = {
  getVideos,
  likeVideo,
  shareVideo,
  getComments,
  addComment
};
