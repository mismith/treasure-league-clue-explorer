const fs = require('node:fs');
fs.rmSync('public', { recursive: true, force: true });
fs.mkdirSync('public');
for (const file of ['index.html', 'style.css', 'touchicon.png', 'loading.gif', 'firebase-config.js', 'app', 'vendor']) {
  fs.cpSync(file, 'public/' + file, { recursive: true });
}

fs.copyFileSync('robots.txt','public/robots.txt');
