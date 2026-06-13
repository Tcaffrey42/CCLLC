const http = require('http');
const fs = require('fs');
const path = require('path');
const root = fs.existsSync(path.join(__dirname, 'dist')) ? path.join(__dirname, 'dist') : __dirname;
const types = {'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.txt':'text/plain'};
http.createServer((req,res)=>{
  let file = decodeURIComponent(req.url.split('?')[0]);
  if(file === '/' || file === '') file = '/index.html';
  let full = path.join(root, file);
  if(!full.startsWith(root) || !fs.existsSync(full)) full = path.join(root,'index.html');
  res.setHeader('Content-Type', types[path.extname(full)] || 'application/octet-stream');
  fs.createReadStream(full).pipe(res);
}).listen(process.env.PORT || 3000, ()=>console.log('CommandCenter local preview running'));
