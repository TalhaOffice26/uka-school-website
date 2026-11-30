// Zero-dependency Production Static Server for Render & Local Development
const http = require('http');
const fs = require('fs');
const path = require('path');

const INITIAL_PORT = parseInt(process.env.PORT, 10) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);

  // Handle Serverless API routes locally
  if (reqPath.startsWith('/api/data')) {
    try {
      const apiHandler = require('./api/data.js');
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          req.body = body ? JSON.parse(body) : {};
        } catch (_) {
          req.body = body;
        }
        // Polyfill express-like res helpers if needed
        if (!res.status) {
          res.status = function(code) { res.statusCode = code; return res; };
        }
        if (!res.json) {
          res.json = function(data) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
            return res;
          };
        }
        apiHandler(req, res);
      });
      return;
    } catch (e) {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ ok: false, error: e.message }));
      return;
    }
  }

  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  // Common URL aliases & singular/plural redirects
  const URL_ALIASES = {
    '/notices': '/notice',
    '/notices/': '/notice',
    '/teacher': '/teachers',
    '/teacher/': '/teachers',
    '/admissions': '/admission',
    '/admissions/': '/admission',
    '/publications': '/publication',
    '/publications/': '/publication',
    '/advisor': '/advisor-message',
    '/advisor/': '/advisor-message'
  };

  if (URL_ALIASES[reqPath]) {
    res.writeHead(301, { 'Location': URL_ALIASES[reqPath] });
    res.end();
    return;
  }

  const filePath = path.join(__dirname, reqPath);

  // Security: prevent directory traversal
  if (!filePath.startsWith(__dirname)) {
    res.statusCode = 403;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // If file doesn't exist, try appending .html (e.g. /admin -> /admin.html)
      if (!path.extname(filePath)) {
        const htmlPath = filePath + '.html';
        if (fs.existsSync(htmlPath)) {
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/html; charset=UTF-8');
          fs.createReadStream(htmlPath).pipe(res);
          return;
        }
      }

      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=UTF-8');
      res.end('<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:50px;"><h2>404 - Page Not Found</h2><p><a href="/">Return to Home</a></p></body></html>');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', contentType);
    res.statusCode = 200;

    fs.createReadStream(filePath).pipe(res);
  });
});

// Auto-fallback if port is already in use
function listenOnAvailablePort(port) {
  server.listen(port, () => {
    console.log('\n======================================================');
    console.log(`  UKA School Web Server is successfully running!`);
    console.log(`  Website:     http://localhost:${port}`);
    console.log(`  Admin Panel: http://localhost:${port}/admin.html`);
    console.log('======================================================\n');
  });

  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[Notice] Port ${port} is currently busy. Trying port ${port + 1}...`);
      listenOnAvailablePort(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

listenOnAvailablePort(INITIAL_PORT);
