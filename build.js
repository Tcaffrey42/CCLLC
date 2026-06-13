const fs = require('fs');
const path = require('path');
const root = __dirname;
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
const allowed = new Set(['.html','.js','.css','.png','.svg','.txt','.ico','.json']);
for (const file of fs.readdirSync(root)) {
  const full = path.join(root, file);
  const stat = fs.statSync(full);
  if (!stat.isFile()) continue;
  if (['package.json','package-lock.json','build.js','server.js','vercel.json'].includes(file)) continue;
  if (!allowed.has(path.extname(file).toLowerCase())) continue;
  fs.copyFileSync(full, path.join(dist, file));
}
// Canary file proves Vercel ran this build.
fs.writeFileSync(path.join(dist, 'DEPLOYMENT_CANARY.txt'), `CommandCenter build succeeded at ${new Date().toISOString()}\n`);
console.log('CommandCenter V2.16.17 build complete. Output: dist/');
