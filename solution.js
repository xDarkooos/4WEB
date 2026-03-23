const http = require('http');

// беремо порт з аргументів командного рядка
const port = process.argv[2];

// створюємо сервер
const server = http.createServer((req, res) => {
  
  // перевіряємо маршрут і метод
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Manual HTTP Router');
  }

});

// запуск сервера
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});