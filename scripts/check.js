const fs = require('fs');
const requiredFiles = ['index.html', 'manifest.webmanifest', 'src/main.js', 'src/styles.css'];
for (const file of requiredFiles) {
  const text = fs.readFileSync(file, 'utf8');
  if (!text.trim()) throw new Error(`${file} is empty`);
}
const html = fs.readFileSync('index.html', 'utf8');
if (!html.includes('skip-link')) throw new Error('Missing skip link for keyboard users');
if (!html.includes('manifest.webmanifest')) throw new Error('Missing web app manifest link');
const js = fs.readFileSync('src/main.js', 'utf8');
for (const word of ['Solo rutas accesibles', 'Alto contraste', 'Texto grande', 'role="img"', 'aria-label']) {
  if (!js.includes(word)) throw new Error(`Missing accessibility feature: ${word}`);
}
console.log('Accessibility and app file checks passed.');
