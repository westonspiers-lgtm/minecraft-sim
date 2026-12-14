// Tiny web server for the game. Render runs this file.
const http = require('http');
const fs = require('fs');
const path = require('path');

const page = path.join(__dirname, 'index.html');
const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  fs.readFile(page, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      return res.end('index.html is missing');
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}).listen(port, '0.0.0.0', () => console.log('Game running on port ' + port));
