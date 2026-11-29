/**
 * Task 5: Optional Node.js Backend Server (Zero Dependencies)
 * Serves static frontend files AND live JSON API endpoints (/api/students, /api/courses).
 * Run: node server.js (defaults to http://localhost:3000)
 */
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const ROOT_DIR = __dirname;
const DEFAULT_PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

function createAppServer() {
  return http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = reqUrl.pathname;

    try {
      // Backend API Endpoints (Task 5)
      if (req.method === 'GET' && pathname === '/api/students') {
        const raw = await fs.readFile(path.join(ROOT_DIR, 'students.json'), 'utf8');
        const payload = JSON.parse(raw);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ source: 'node-http-api', students: payload.students }));
        return;
      }

      if (req.method === 'GET' && pathname === '/api/courses') {
        const raw = await fs.readFile(path.join(ROOT_DIR, 'courses.json'), 'utf8');
        const payload = JSON.parse(raw);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ source: 'node-http-api', courses: payload.courses }));
        return;
      }

      // Static File Serving (prevent path traversal)
      const relativePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
      const resolvedPath = path.resolve(ROOT_DIR, relativePath);
      if (!resolvedPath.startsWith(ROOT_DIR + path.sep) && resolvedPath !== ROOT_DIR) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
      }

      const content = await fs.readFile(resolvedPath);
      const ext = path.extname(resolvedPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      res.end(content);
    } catch (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Resource not found' }));
        return;
      }
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Internal server error' }));
    }
  });
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(DEFAULT_PORT, () => {
    console.log(`Experiment 09_11 server running at http://localhost:${DEFAULT_PORT}`);
    console.log(`API endpoints: /api/students and /api/courses`);
  });
}

module.exports = { createAppServer };
