import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { profile, projects } from '../content.js';
const root = fileURLToPath(new URL('../',import.meta.url));

async function serve(local,run) {
  const child = spawn(process.execPath,['scripts/serve.mjs','--port=0',...(local ? ['--local-media'] : [])],{cwd:root,stdio:['ignore','pipe','pipe']});
  try {
    const url = await new Promise((resolve,reject) => {
      const timer = setTimeout(()=>reject(new Error('Server did not start')),10000);
      child.once('error',reject);
      child.stdout.on('data',chunk=>{ const match = String(chunk).match(/http:\/\/127\.0\.0\.1:\d+\/portfolio\//); if(match) { clearTimeout(timer); resolve(match[0]); } });
      child.stderr.on('data',chunk=>reject(new Error(String(chunk))));
    });
    await run(url);
  } finally { child.kill(); }
}

test('public preview serves base-path assets and denies private configuration and source traversal', async () => {
  await serve(false,async base=>{
    const page = await fetch(base); assert.equal(page.status,200); const html = await page.text();
    assert.ok(!html.includes('name="local-preview"'));
    for (const asset of ['style.css','script.js','content.js','theme.js',profile.photo,profile.photoSmall,profile.cv,'assets/social-preview-v2.png',...projects.flatMap(project=>[project.image,project.imageSmall]).filter(Boolean)]) {
      const response = await fetch(base+asset,{method:'HEAD'}); assert.equal(response.status,200,asset);
      assert.ok(Number(response.headers.get('content-length'))>0);
    }
    for (const denied of ['__preview-config.json','__local_media/medchange.mp4','local-media.json','.git/config','scripts/serve.mjs','%2e%2e%2fpackage.json']) assert.equal((await fetch(base+denied)).status,404,denied);
    assert.equal((await fetch(new URL('/style.css',base))).status,404);
  });
});

test('local recordings stay behind explicit local mode and support seeking with HTTP ranges', async () => {
  await serve(true,async base=>{
    const page = await (await fetch(base)).text(); assert.ok(page.includes('name="local-preview"'));
    const config = await (await fetch(base+'__preview-config.json')).json();
    assert.doesNotMatch(JSON.stringify(config),/[A-Z]:\\|Users\\/);
    let configured = false; try { await readFile(new URL('../local-media.json',import.meta.url)); configured = true; } catch { /* CI has no private videos. */ }
    if (configured) assert.equal(Object.keys(config).length,3);
    for (const demo of Object.values(config)) {
      const response = await fetch(new URL(demo.url,base),{headers:{Range:'bytes=0-31'}});
      assert.equal(response.status,206); assert.equal((await response.arrayBuffer()).byteLength,32);
      assert.match(response.headers.get('content-range'),/^bytes 0-31\/\d+$/);
      const invalid = await fetch(new URL(demo.url,base),{headers:{Range:'bytes=999999999999-'}}); assert.equal(invalid.status,416);
    }
  });
});
