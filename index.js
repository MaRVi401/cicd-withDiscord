const http = require('http');

// Ubah port di sini
const port = 5000; 
const host = '0.0.0.0'; 

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hallo YSS Aplikasi Anda berjalan di Port Baru: ' + port);
});

server.listen(port, host, () => {
  console.log(`Server aktif di http://${host}:${port}/`);
});