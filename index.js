const http = require('http');

// Kita gunakan port 3000
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end('<h1>✅ CI/CD Berhasil!</h1><p>Aplikasi ini berjalan di VirtualBox YSS pada Port 3000.</p>');
});

server.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}/`);
});