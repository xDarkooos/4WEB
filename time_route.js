const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  
  if (req.method === 'GET' && req.url === '/time') {
    
    const response = {
      now: new Date().toISOString()
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(response));
  }

});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});