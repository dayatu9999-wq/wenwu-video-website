const next = require('next');
const express = require('express');
const http = require('http');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const apiServer = require('./index');

const PORT = process.env.PORT || 3000;

app.prepare().then(() => {
  const server = express();
  
  // API路由
  server.use('/api', apiServer);
  
  // Next.js路由
  server.all('*', (req, res) => {
    return handle(req, res);
  });

  server.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://localhost:${PORT}`);
  });
});
