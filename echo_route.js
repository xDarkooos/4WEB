const http = require('http');
const url = require('url');

const port = process.argv[2];

const server = http.createServer((req, res) => {

  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/echo') {
    
    const message = parsedUrl.query.msg || '';

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(message);
  }

});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});