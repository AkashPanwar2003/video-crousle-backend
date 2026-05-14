const fs = require('fs');
const path = require('path');

const mockVideos = [];
const videosDir = path.join(__dirname, 'vidoes');

let fileVideos = [];
try {
  if (fs.existsSync(videosDir)) {
    const files = fs.readdirSync(videosDir);
    fileVideos = files
      .filter(file => file.endsWith('.mp4'))
      .map(file => {
        const name = path.basename(file, '.mp4').replace(/\s+/g, '_');
        return `http://localhost:5000/hls/${name}/index.m3u8`;
      });
    console.log(`Loaded ${fileVideos.length} local videos from ${videosDir}`);
  } else {
    console.log(`Videos directory not found at ${videosDir}`);
  }
} catch (err) {
  console.error('Error reading videos dir:', err);
}

const sampleVideos = fileVideos.length > 0 ? fileVideos : [
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4'
];

const sampleThumbnails = [
  'https://picsum.photos/200/300?random=1',
  'https://picsum.photos/200/300?random=2',
  'https://picsum.photos/200/300?random=3',
  'https://picsum.photos/200/300?random=4',
  'https://picsum.photos/200/300?random=5'
];

// Generate items based on available videos
sampleVideos.forEach((videoUrl, index) => {
  const thumbIndex = index % sampleThumbnails.length;
  mockVideos.push({
    id: index + 1,
    title: `Trending Style ${index + 1}`,
    description: `Check out this amazing fashion style #${index + 1}`,
    videoUrl: videoUrl,
    thumbnailUrl: sampleThumbnails[thumbIndex],
    likesCount: Math.floor(Math.random() * 1000),
    sharesCount: Math.floor(Math.random() * 200),
    commentsCount: Math.floor(Math.random() * 50)
  });
});


module.exports = mockVideos;

