const ffmpeg = require('fluent-ffmpeg');
const ffmpegInstaller = require('@ffmpeg-installer/ffmpeg');
const fs = require('fs');
const path = require('path');

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const inputDir = path.join(__dirname, 'vidoes');
const outputDir = path.join(__dirname, 'hls');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.readdir(inputDir, (err, files) => {
  if (err) {
    console.error('Error reading input directory:', err);
    return;
  }

  const mp4Files = files.filter(file => file.endsWith('.mp4'));
  console.log(`Found ${mp4Files.length} MP4 files to convert.`);

  mp4Files.forEach(file => {
    const inputFilePath = path.join(inputDir, file);
    const fileNameWithoutExt = path.basename(file, '.mp4').replace(/\s+/g, '_'); // Replace spaces for safer URLs
    const fileOutputDir = path.join(outputDir, fileNameWithoutExt);

    if (!fs.existsSync(fileOutputDir)) {
      fs.mkdirSync(fileOutputDir, { recursive: true });
    }

    const outputFilePath = path.join(fileOutputDir, 'index.m3u8');

    // Check if already exists to save time
    if (fs.existsSync(outputFilePath)) {
      console.log(`Skipping ${file}, HLS output already exists.`);
      return;
    }

    console.log(`Starting conversion for: ${file}`);

    ffmpeg(inputFilePath)
      .outputOptions([
        '-profile:v baseline',
        '-level 3.0',
        '-start_number 0',
        '-hls_time 10',
        '-hls_list_size 0',
        '-f hls'
      ])
      .output(outputFilePath)
      .on('end', () => {
        console.log(`Finished conversion for: ${file}`);
      })
      .on('error', (err) => {
        console.error(`Error converting ${file}:`, err.message);
      })
      .run();
  });
});
