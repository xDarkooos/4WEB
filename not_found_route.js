const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {

  // Тут можна обробляти відомі маршрути
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('Welcome to Manual HTTP Router');
  }

  // Для всіх інших маршрутів / методів
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});