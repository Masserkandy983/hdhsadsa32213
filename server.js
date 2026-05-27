const { createServer } from 'http';
const sendApi = require('./api/send.js');
const editApi = require('./api/edit.js');
const deleteApi = require('./api/delete.js');
const geoApi = require('./api/geo.js');
const verifyApi = require('./api/verify.js');

// Helper to fake res.status().json()
const mockRes = (res) => {
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (data) => {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
  };
  return res;
};

// Helper to parse body
const parseBody = (req) => new Promise((resolve) => {
  let body = '';
  req.on('data', chunk => { body += chunk.toString(); });
  req.on('end', () => {
    try { resolve(JSON.parse(body)); } 
    catch { resolve({}); }
  });
});

const server = createServer(async (req, res) => {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.url.startsWith('/api/')) {
    const wrappedRes = mockRes(res);
    if (req.method === 'POST') {
      req.body = await parseBody(req);
    }
    
    if (req.url === '/api/send') return sendApi(req, wrappedRes);
    if (req.url === '/api/edit') return editApi(req, wrappedRes);
    if (req.url === '/api/delete') return deleteApi(req, wrappedRes);
    if (req.url === '/api/geo') return geoApi(req, wrappedRes);
    if (req.url === '/api/verify') return verifyApi(req, wrappedRes);
  }

  res.writeHead(404);
  res.end('Not found');
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`🚀 API Server running on http://localhost:${PORT}`);
});
