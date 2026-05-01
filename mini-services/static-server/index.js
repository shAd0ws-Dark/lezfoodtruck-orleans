const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const PUBLIC = path.resolve(__dirname, '../../public');

// MIME types with charset where needed
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

app.use((req, res, next) => {
  let filePath = path.join(PUBLIC, req.path === '/' ? '/lez.html' : req.path);

  // Security: prevent directory traversal
  if (!filePath.startsWith(PUBLIC)) {
    return res.status(403).send('Forbidden');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath += '.html';
      fs.stat(filePath, (err2, stats2) => {
        if (err2 || !stats2.isFile()) {
          return res.status(404).send('Not Found');
        }
        serveFile(filePath, res);
      });
    } else {
      serveFile(filePath, res);
    }
  });
});

function serveFile(filePath, res) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  const isImage = ['.png','.jpg','.jpeg','.webp','.gif','.svg','.ico'].includes(ext);

  res.setHeader('Content-Type', contentType);

  // Aggressive caching for images (1 year), moderate for HTML
  if (isImage) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=3600');
  }

  // Enable compression hint
  res.setHeader('Vary', 'Accept-Encoding');

  fs.createReadStream(filePath).pipe(res);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Static server running on port ${PORT}`);
});
