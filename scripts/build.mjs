import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { profile, projects, education } from '../content.js';
const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
if (path.dirname(dist) !== path.resolve(root)) throw new Error('Invalid build directory');
const allowedAssets = new Set(['favicon.svg','aniket-400.webp','aniket-640.webp','aniket-munde-cv.pdf','factorygraph.webp','manufacturing.webp','social-preview.png']);
for (const width of [640,1200]) allowedAssets.add(`compress-cover-final-${width}.webp`);
for (const project of ['factorygraph','medchange','edgesense','manufacturing']) for (const width of [640,1200]) allowedAssets.add(`${project}-cover-${width}.webp`);
for (const project of ['factorygraph','medchange','edgesense','manufacturing']) for (const width of [640,1200]) allowedAssets.add(`${project}-cover-final-${width}.webp`);
allowedAssets.add('social-preview-v2.png');
allowedAssets.add('python-course-certificate.pdf');
const assets = await readdir(path.join(root,'assets'));
for (const name of assets) {
  if (!allowedAssets.has(name)) throw new Error(`Asset requires explicit public-build approval: ${name}`);
  if ((await stat(path.join(root,'assets',name))).size > 3_000_000) throw new Error(`Asset too large: ${name}`);
}
const deployedAssets = new Set([
  profile.photo, profile.photoSmall, profile.cv,
  ...education.flatMap(entry => entry.certificate ? [entry.certificate] : []),
  'assets/favicon.svg', 'assets/social-preview-v2.png',
  ...projects.flatMap(project => [project.image,project.imageSmall]).filter(Boolean),
]);
for (const asset of deployedAssets) {
  if (!/^assets\/[\w.-]+$/.test(asset) || !allowedAssets.has(path.basename(asset))) throw new Error(`Unapproved deployment asset: ${asset}`);
  if (!assets.includes(path.basename(asset))) throw new Error(`Missing required asset: ${asset}`);
}
const content = await readFile(path.join(root,'content.js'),'utf8');
if (/__local_media|[A-Z]:\\|tel:|\+\d{1,3}\s*\d{7,}|local-media\.json/.test(content)) throw new Error('Private reference in public content');
await rm(dist,{recursive:true,force:true}); await mkdir(dist,{recursive:true});
for (const name of ['index.html','style.css','script.js','content.js','theme.js']) await cp(path.join(root,name),path.join(dist,name));
await mkdir(path.join(dist,'assets'));
for (const asset of deployedAssets) await cp(path.join(root,asset),path.join(dist,asset));
await writeFile(path.join(dist,'.nojekyll'),'');
console.log(`Built ${dist} — static files only; original videos and local configuration excluded.`);
