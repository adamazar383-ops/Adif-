const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const port = process.env.PORT || 4173;
const root = process.cwd();
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8' };
function localAddresses() {
  return Object.values(os.networkInterfaces()).flat().filter((iface) => iface && iface.family === 'IPv4' && !iface.internal).map((iface) => `http://${iface.address}:${port}`);
}
http.createServer((request, response) => {
  const urlPath = request.url === '/' ? '/index.html' : decodeURIComponent(request.url.split('?')[0]);
  const filePath = path.normalize(path.join(root, urlPath));
  if (!filePath.startsWith(root)) {
    response.writeHead(403); response.end('Forbidden'); return;
  }
  fs.readFile(filePath, (error, data) => {
    if (error) { response.writeHead(404); response.end('Not found'); return; }
    response.writeHead(200, { 'Content-Type': types[path.extname(filePath)] || 'application/octet-stream' });
    response.end(data);
  });
}).listen(port, '0.0.0.0', () => {
  console.log(`Rodalies Nova disponible en: http://localhost:${port}`);
  for (const address of localAddresses()) console.log(`Para verlo desde tu móvil en la misma Wi‑Fi: ${address}`);
});
