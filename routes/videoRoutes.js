const express = require('express');
const router = express.Router();
const { getVideos, likeVideo, shareVideo, getComments, addComment } = require('../controllers/videoController');

router.get('/videos', getVideos);
router.post('/like', likeVideo);
router.post('/share', shareVideo);
router.get('/videos/:videoId/comments', getComments);
router.post('/comments', addComment);

module.exports = router;
