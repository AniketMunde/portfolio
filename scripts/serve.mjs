import http from 'node:http';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../',import.meta.url));
const production = process.argv.includes('--production');
const directory = production ? path.join(root,'dist') : root;
const local = !production && process.argv.includes('--local-media');
const portArgument = process.argv.find(arg=>arg.startsWith('--port='));
const port = portArgument ? Number(portArgument.slice(7)) : 4173;
let media = {};
if (local) { try { media = JSON.parse(await readFile(path.join(root,'local-media.json'),'utf8')); } catch { /* Optional local files. */ } }
const mime = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.pdf':'application/pdf','.mp4':'video/mp4' };
const publicFiles = new Set(['index.html','style.css','script.js','content.js','theme.js']);
const server = http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url,'http://127.0.0.1');
    if (url.pathname === '/') { res.writeHead(302,{Location:'/portfolio/'}); return res.end(); }
    if (!url.pathname.startsWith('/portfolio/')) { res.writeHead(404); return res.end(); }
    const relative = decodeURIComponent(url.pathname.slice('/portfolio/'.length)) || 'index.html';
    if (local && relative === '__preview-config.json') {
      const config = {};
      for (const [id,file] of Object.entries(media)) { try { if ((await stat(file)).isFile()) config[id] = {kind:'mp4',url:`./__local_media/${id}.mp4`}; } catch { /* Skip missing files. */ } }
      res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}); return res.end(JSON.stringify(config));
    }
    let file;
    if (local && /^__local_media\/[a-z]+\.mp4$/.test(relative)) { file = media[path.basename(relative,'.mp4')]; }
    else {
      if (!publicFiles.has(relative) && !/^assets\/[\w.-]+$/.test(relative)) { res.writeHead(404); return res.end(); }
      file = path.join(directory,relative);
    }
    if (!file) { res.writeHead(404); return res.end(); }
    const info = await stat(file); if (!info.isFile()) { res.writeHead(404); return res.end(); }
    const headers = {'Content-Type':mime[path.extname(file)] ?? 'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Accept-Ranges':'bytes'};
    if (relative === 'index.html' && local) {
      const html = (await readFile(file,'utf8')).replace('</head>','<meta name="local-preview" content="true"></head>');
      res.writeHead(200,headers); return res.end(html);
    }
    const range = req.headers.range;
    if (range) {
      const match = /^bytes=(\d+)-(\d*)$/.exec(range);
      const start = match ? Number(match[1]) : -1; const end = match?.[2] ? Math.min(Number(match[2]),info.size-1) : info.size-1;
      if (start < 0 || start >= info.size || end < start) { res.writeHead(416,{'Content-Range':`bytes */${info.size}`}); return res.end(); }
      res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${info.size}`,'Content-Length':end-start+1});
      if (req.method === 'HEAD') return res.end(); createReadStream(file,{start,end}).pipe(res);
    } else {
      res.writeHead(200,{...headers,'Content-Length':info.size}); if (req.method === 'HEAD') return res.end(); createReadStream(file).pipe(res);
    }
  } catch { if (!res.headersSent) res.writeHead(404); res.end(); }
});
server.listen(port,'127.0.0.1',() => console.log(`Local: http://127.0.0.1:${server.address().port}/portfolio/ (${production ? 'production bundle' : 'development; local recordings stay on this computer'})`));
process.on('SIGINT',()=>server.close(()=>process.exit(0)));
