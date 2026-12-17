import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { profile, projects, videos, additionalProjects, research, thesis, education } from '../content.js';
const root = fileURLToPath(new URL('../',import.meta.url));

test('five featured projects retain the required order, real links, and complete copy', () => {
  assert.deepEqual(projects.map(p=>p.id),['factorygraph','medchange','edgesense','manufacturing','compress']);
  assert.equal(new Set(projects.map(p=>p.id)).size,5);
  for (const project of projects) {
    assert.ok(project.description.split(/\s+/).length >= 40);
    assert.ok(project.description.split(/\s+/).length <= 70);
    assert.ok(project.stack.length > 0);
    if (project.repo) assert.match(project.repo,/^https:\/\/github\.com\/AniketMunde\//);
    if (project.image) assert.ok(project.alt.length > 20);
    assert.ok(project.highlight.value.length > 0);
    assert.ok(project.highlight.context.length > 0);
    const insightWords = project.insight.body.split(/\s+/).length;
    assert.ok(insightWords >= 60 && insightWords <= (project.id === 'compress' ? 120 : 100),`${project.id}: ${insightWords} insight words`);
  }
  assert.equal(projects[2].repo,null);
  assert.equal(projects[2].status,'In Development');
});

test('all configured local assets exist and resolve under the GitHub Pages base path', async () => {
  const html = await readFile(path.join(root,'index.html'),'utf8');
  const assets = [...html.matchAll(/(?:src|href)="(assets\/[^"#]+)"/g)].map(m=>m[1]);
  assets.push(profile.photo,profile.photoSmall,profile.cv,...education.flatMap(entry=>entry.certificate?[entry.certificate]:[]),...projects.flatMap(p=>[p.image,p.imageSmall]).filter(Boolean));
  for (const asset of assets) {
    assert.equal(new URL(asset,'https://aniketmunde.github.io/portfolio/').pathname,`/portfolio/${asset}`);
    await access(path.join(root,asset));
  }
  for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`),`Missing anchor ${id}`);
});

test('published research and contact links are explicit; no invented metrics or test counts', () => {
  assert.equal(research.paper,'https://aclanthology.org/2026.groundlm-1.27/');
  assert.equal(research.authors.split(', ').length,3);
  assert.equal(research.poster,null);
  assert.equal(thesis.url,'https://elib.dlr.de/228756/1/Aniket_Munde_Masters_Thesis.pdf');
  assert.equal(new URL(profile.scholar).searchParams.get('user'),'Pd3evIoAAAAJ');
  assert.ok(!additionalProjects.some(p=>p.title==='Compress-then-Deploy'));
  assert.ok(profile.intro.split(/\s+/).length >= 60 && profile.intro.split(/\s+/).length <= 90);
  assert.doesNotMatch(JSON.stringify(projects),/273|86\.5|70\.9|clinical validation|production-ready/i);
});

test('public demo configurations accept approved HTTPS MP4, YouTube, or Drive URLs', () => {
  for (const [id,demo] of Object.entries(videos)) {
    assert.ok(projects.some(p=>p.id===id));
    const url = new URL(demo.url); assert.equal(url.protocol,'https:');
    if (demo.kind==='youtube') {
      assert.equal(url.hostname,'www.youtube-nocookie.com');
      assert.match(url.pathname,/^\/embed\/[\w-]{11}$/);
    } else if (demo.kind==='drive') {
      assert.equal(url.hostname,'drive.google.com');
      assert.match(url.pathname,/^\/file\/d\/[\w-]+\/preview$/);
    } else assert.equal(demo.kind,'mp4');
  }
});

test('public asset directory excludes videos, models, local configuration, and oversized originals', async () => {
  const assets = await readdir(path.join(root,'assets'));
  for (const asset of assets) {
    assert.match(asset,/\.(webp|svg|png|pdf)$/);
    assert.ok((await stat(path.join(root,'assets',asset))).size < 3_000_000);
  }
  const source = await readFile(path.join(root,'content.js'),'utf8');
  assert.doesNotMatch(source,/tel:|\+\d{1,3}\s*\d{7,}|C:\\Users|__local_media/);
});

test('navigation, modal, reduced motion, and social metadata are present', async () => {
  const html = await readFile(path.join(root,'index.html'),'utf8');
  const css = await readFile(path.join(root,'style.css'),'utf8');
  assert.match(html,/<dialog[^>]+aria-labelledby="demo-title"[^>]+aria-describedby="demo-description"/);
  assert.match(html,/class="skip-link" href="#main"/);
  assert.match(html,/aria-controls="navigation"/);
  assert.match(html,/property="og:image"/);
  assert.match(css,/prefers-reduced-motion/);
});

test('all supplied covers have two real, consistently sized WebP variants', async () => {
  for (const project of projects) {
    assert.ok(project.image && project.imageSmall);
    assert.match(project.caption,/Supplied/);
    for (const [asset,width,height] of [[project.image,1200,675],[project.imageSmall,640,360]]) {
      const buffer = await readFile(path.join(root,asset));
      assert.equal(buffer.toString('ascii',0,4),'RIFF');
      assert.equal(buffer.toString('ascii',8,12),'WEBP');
      // Pillow emits extended WebP when necessary; VP8 frame headers expose coded dimensions.
      const frame = buffer.indexOf(Buffer.from([0x9d,0x01,0x2a]));
      assert.ok(frame > 0,asset);
      assert.equal(buffer.readUInt16LE(frame+3)&0x3fff,width,asset);
      assert.equal(buffer.readUInt16LE(frame+5)&0x3fff,height,asset);
    }
  }
});

test('V2 signature and engineering insights use native accessible markup', async () => {
  const html = await readFile(path.join(root,'index.html'),'utf8');
  const script = await readFile(path.join(root,'script.js'),'utf8');
  const css = await readFile(path.join(root,'style.css'),'utf8');
  assert.match(html,/Intelligence is only/);
  assert.match(html,/aria-label="Engineering methodology"/);
  assert.match(script,/<details class="project-insight"><summary>/);
  assert.match(css,/prefers-reduced-motion/);
  assert.match(css,/object-fit: contain/);
  const social = await readFile(path.join(root,'assets/social-preview-v2.png'));
  assert.equal(social.readUInt32BE(16),1200);
  assert.equal(social.readUInt32BE(20),630);
  assert.match(html,/property="og:image" content="https:\/\/aniketmunde.github.io\/portfolio\/assets\/social-preview-v2.png"/);
});


test('education timeline documents postgraduate preparation and certified Python training', async () => {
  const training = education.find(entry => entry.organization === 'Corecode Programming Academy');
  assert.equal(training?.dates, 'Aug 2022 – Mar 2023');
  assert.equal(training?.certificate, 'assets/python-course-certificate.pdf');
  assert.ok(education.some(entry => entry.dates === 'Mar 2023 – Feb 2024'));
  const pdf = await readFile(path.join(root,training.certificate));
  assert.equal(pdf.toString('ascii',0,5),'%PDF-');
  const script = await readFile(path.join(root,'script.js'),'utf8');
  assert.match(script,/View Certificate/);
});
