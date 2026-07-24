'use strict';

const http = require('node:http');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello, World!\n');
});

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`hello-world listening on http://${HOST}:${PORT}`);
  });
}

module.exports = server;
