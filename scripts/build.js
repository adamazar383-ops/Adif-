const fs = require('fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist/src', { recursive: true });
for (const file of ['index.html', 'manifest.webmanifest', 'src/main.js', 'src/styles.css']) fs.copyFileSync(file, `dist/${file}`);
console.log('Static build generated in dist/');
