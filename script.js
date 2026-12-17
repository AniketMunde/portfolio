import { profile, projects, videos, additionalProjects, research, thesis, expertise, researchInterests, experience, education, previousResearch } from './content.js';
/** @param {string} value */
const escapeHTML = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char] ?? char));
/** @param {string} selector @returns {HTMLElement} */
function element(selector) { const result = document.querySelector(selector); if (!(result instanceof HTMLElement)) throw new Error(`Missing ${selector}`); return result; }
/** @param {string} url @param {string} label @param {string} [className] */
const link = (url, label, className = '') => `<a class="${className}" href="${escapeHTML(url)}"${url.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${escapeHTML(label)}</a>`;
/** @param {string[]} stack */
const tags = stack => `<ul class="tags" aria-label="Technology stack">${stack.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`;
const playIcon = '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m7 4 9 6-9 6V4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const githubIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-7A5.4 5.4 0 0 0 18.8 5a5 5 0 0 0-.1-3s-1.2-.3-3.8 1.4a13 13 0 0 0-7 0C5.3 1.7 4.1 2 4.1 2A5 5 0 0 0 4 5a5.4 5.4 0 0 0-1.5 3.7c0 5.5 3.2 6.7 6.2 7a3.4 3.4 0 0 0-.9 2.6V22"/></svg>';
const chevronIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
/** @param {string} url */
const projectRepositoryLink = url => `<a class="repo-button" href="${escapeHTML(url)}" target="_blank" rel="noopener">${githubIcon}<span>GitHub</span></a>`;
/** @param {import('./content.js').Project} project */
const engineeringInsight = project => `<details class="project-insight"><summary><span>Behind the Engineering</span><span class="insight-toggle" aria-hidden="true">${chevronIcon}</span></summary><div class="insight-body"><h4>${escapeHTML(project.insight.title)}</h4>${project.insight.body.split('\n\n').map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div></details>`;
element('#intro').textContent = profile.intro;
element('#hero-links').innerHTML = `${link(profile.cv, 'View CV', 'button primary')}${link(profile.github, 'GitHub', 'social-link')}${link(profile.linkedin, 'LinkedIn', 'social-link')}${link(`mailto:${profile.email}`, 'Email', 'social-link')}`;
element('#contact-links').innerHTML = `${link(profile.github,'GitHub')}${link(profile.linkedin,'LinkedIn')}${link(profile.scholar,'Google Scholar')}${link(profile.researchgate,'ResearchGate')}${link(profile.cv,'View CV · PDF')}`;
/** @type {Record<string, import('./content.js').Demo>} */
let demoConfig = { ...videos };
function renderProjects() {
  element('#project-grid').innerHTML = projects.map(project => `<article class="project-card" data-project="${project.id}" aria-labelledby="${project.id}-title"><figure class="project-figure"><div class="project-media ${project.image ? 'project-cover' : 'media-unavailable'}">${project.image
    ? `<img src="${escapeHTML(project.image)}"${project.imageSmall ? ` srcset="${escapeHTML(project.imageSmall)} 640w, ${escapeHTML(project.image)} 1200w" sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1000px) calc((100vw - 94px) / 2), (max-width: 1336px) calc((100vw - 128px) / 2), 604px"` : ''} alt="${escapeHTML(project.alt)}" width="1200" height="675" loading="lazy" decoding="async">`
    : '<div class="unavailable-content"><p>Project preview in preparation</p></div>'}</div><figcaption class="media-caption">${escapeHTML(project.caption)}</figcaption></figure>
    <div class="project-content"><div class="project-title-row"><h3 id="${project.id}-title">${escapeHTML(project.title)}</h3>${project.status ? `<span class="status">${escapeHTML(project.status)}</span>` : ''}</div><p class="project-subtitle">${escapeHTML(project.subtitle)}</p><div class="project-highlight"><strong>${escapeHTML(project.highlight.value)}</strong><span>${escapeHTML(project.highlight.context)}</span></div><p class="project-description">${escapeHTML(project.description)}</p>${tags(project.stack)}<p class="project-note">${escapeHTML(project.note ?? '')}</p><div class="project-actions">${demoConfig[project.id]
    ? `<button type="button" class="button demo-button" data-demo="${project.id}" aria-label="Watch ${escapeHTML(project.title)} demo">${playIcon} Watch Demo</button>`
    : `<span class="unavailable-label">${project.id === 'edgesense' ? 'Demo in preparation' : 'Demo awaiting public link'}</span>`}${project.repo ? projectRepositoryLink(project.repo) : '<span class="private-label">Private repository</span>'}</div>${engineeringInsight(project)}</div></article>`).join('');
}
renderProjects();
// This marker is injected only by the local development server.
if (document.querySelector('meta[name="local-preview"]')) {
  fetch('./__preview-config.json').then(response => { if (!response.ok) throw new Error('No local media'); return response.json(); })
    .then(config => { demoConfig = { ...videos, ...config }; renderProjects(); }).catch(() => { /* Keep unavailable demos noninteractive. */ });
}
element('#additional-projects').innerHTML = additionalProjects.map(project => `<article class="additional-row"><div><h4>${escapeHTML(project.title)}</h4><p>${escapeHTML(project.description)}</p>${tags(project.stack)}</div>${link(project.repo,'GitHub','repo-button')}</article>`).join('');
element('#research-entry').innerHTML = `
  <article class="research-card">
    <div class="research-side"><span class="research-type">Foundation-model research</span><p>${escapeHTML(research.venue)}</p><span class="research-affiliation">${escapeHTML(research.affiliation)}</span><p class="research-status">${escapeHTML(research.status)}</p></div>
    <div class="research-body"><h3>${escapeHTML(research.title)}</h3><p class="authors">${escapeHTML(research.authors)}</p><p>${escapeHTML(research.summary)}</p>
      <ul class="contributions">${research.contributions.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>
      <div class="research-links">${research.paper ? link(research.paper,'Read Paper','button') : '<span class="unavailable-label">Public paper link to follow</span>'}${research.poster ? link(research.poster,'View Poster','button') : ''}${research.repository ? link(research.repository,'Research repository','text-link') : ''}${link(profile.scholar,'Google Scholar','text-link')}</div>
    </div>
  </article>
  <article class="thesis-entry"><span class="research-type">Master’s thesis · ${escapeHTML(thesis.date)}</span><div><h3>${escapeHTML(thesis.title)}</h3><p class="thesis-subtitle">${escapeHTML(thesis.subtitle)}</p><p>${escapeHTML(thesis.institution)}. ${escapeHTML(thesis.description)}</p><div class="research-links">${link(thesis.url,'Read Thesis · PDF','text-link')}</div></div></article>`;
element('#previous-research').innerHTML = previousResearch.map(item => link(item.url,item.title,'earlier-link')).join('');
element('#expertise-grid').innerHTML = expertise.map(category => `<article class="expertise-category"><h3>${escapeHTML(category.title)}</h3><p>${escapeHTML(category.detail)}</p></article>`).join('');
element('#research-interests-list').innerHTML = researchInterests.map(interest => `<li>${escapeHTML(interest)}</li>`).join('');
/** @param {import('./content.js').TimelineEntry[]} entries */
const timeline = entries => entries.map(entry => `<li><p class="timeline-date">${escapeHTML(entry.dates)}</p><h4>${escapeHTML(entry.role)}</h4><p class="timeline-organization">${escapeHTML(entry.organization)}</p><p class="timeline-location">${escapeHTML(entry.location)}</p>${entry.description ? `<p class="timeline-description">${escapeHTML(entry.description)}</p>` : ''}${entry.academicFocus ? `<p class="timeline-detail"><strong>Academic focus:</strong> ${escapeHTML(entry.academicFocus)}</p>` : ''}${entry.thesis ? `<p class="timeline-detail"><strong>Thesis:</strong> ${escapeHTML(entry.thesis)}</p>` : ''}${entry.certificate ? `<p class="timeline-detail">${link(entry.certificate,'View Certificate · PDF ↗','text-link')}</p>` : ''}</li>`).join('');
element('#experience-list').innerHTML = timeline(experience); element('#education-list').innerHTML = timeline(education);
element('#year').textContent = String(new Date().getFullYear());
const themeButton = element('#theme-toggle');
function updateThemeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark ? '#11161e' : '#f8f9fc');
}
updateThemeLabel();
themeButton.addEventListener('click', () => { const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = theme; try { localStorage.setItem('portfolio-theme',theme); } catch { /* Optional storage. */ } updateThemeLabel(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => { try { if (localStorage.getItem('portfolio-theme')) return; } catch { /* Follow the system. */ } document.documentElement.dataset.theme = event.matches ? 'dark' : 'light'; updateThemeLabel(); });
const menuButton = element('.menu-toggle');
function closeMenu() { menuButton.setAttribute('aria-expanded','false'); element('#navigation').classList.remove('is-open'); }
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded',String(open)); element('#navigation').classList.toggle('is-open',open); });
element('#navigation').addEventListener('click', event => { if (event.target instanceof Element && event.target.closest('a')) closeMenu(); });
document.addEventListener('click', event => { if (event.target instanceof Element && !event.target.closest('.nav-controls')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); } });
matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);
const dialogElement = document.querySelector('#demo-dialog');
if (!(dialogElement instanceof HTMLDialogElement)) throw new Error('Missing demonstration dialog');
const dialog = dialogElement;
/** @type {HTMLElement|null} */
let originButton = null;
const playerContainer = element('#demo-player');
const fallbackElement = document.querySelector('#demo-fallback');
if (!(fallbackElement instanceof HTMLAnchorElement)) throw new Error('Missing demo fallback');
const fallback = fallbackElement;
/** @param {import('./content.js').Demo} demo @returns {URL} */
function validatedVideoURL(demo) {
  const url = new URL(demo.url, document.baseURI);
  if (demo.kind === 'youtube' && (!['www.youtube-nocookie.com','youtube-nocookie.com'].includes(url.hostname) || !/^\/embed\/[\w-]{11}$/.test(url.pathname))) throw new Error('Use a privacy-enhanced YouTube embed URL');
  if (demo.kind === 'drive' && (url.hostname !== 'drive.google.com' || url.protocol !== 'https:' || !/^\/file\/d\/[\w-]+\/preview$/.test(url.pathname))) throw new Error('Use an approved Google Drive preview URL');
  if (demo.kind === 'youtube') url.searchParams.set('autoplay','0');
  if (!['https:','http:'].includes(url.protocol)) throw new Error('Unsupported video URL');
  if (url.protocol === 'http:' && url.origin !== location.origin) throw new Error('External demos require HTTPS');
  return url;
}
element('#project-grid').addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest('button[data-demo]'); if (!(button instanceof HTMLButtonElement)) return;
  const id = button.dataset.demo ?? ''; const project = projects.find(item => item.id === id); const demo = demoConfig[id]; if (!project || !demo) return;
  let url; try { url = validatedVideoURL(demo); } catch { return; }
  originButton = button; element('#demo-title').textContent = project.title; element('#demo-error').hidden = true; playerContainer.replaceChildren();
  if (demo.kind === 'mp4') {
    const player = document.createElement('video'); player.controls = true; player.playsInline = true; player.preload = 'metadata'; player.src = url.href; player.setAttribute('aria-label', `${project.title} recorded demonstration`);
    player.addEventListener('error', () => { element('#demo-error').hidden = false; }); playerContainer.append(player); fallback.href = url.href;
  } else {
    const iframe = document.createElement('iframe'); iframe.src = url.href; iframe.title = `${project.title} recorded demonstration`; iframe.allow = 'fullscreen; picture-in-picture; encrypted-media'; iframe.allowFullscreen = true; iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.style.aspectRatio = /^\d+(\.\d+)?\s*\/\s*\d+(\.\d+)?$/.test(demo.aspectRatio ?? '') ? demo.aspectRatio ?? '16 / 9' : '16 / 9'; playerContainer.append(iframe);
    fallback.href = demo.kind === 'drive' ? `https://drive.google.com${url.pathname.replace(/\/preview$/, '/view')}` : `https://www.youtube.com/watch?v=${url.pathname.split('/').pop()}`;
  }
  document.body.classList.add('dialog-open'); dialog.showModal(); element('#close-demo').focus();
});
element('#close-demo').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { const player = playerContainer.querySelector('video'); if (player) { player.pause(); player.removeAttribute('src'); player.load(); } playerContainer.replaceChildren(); fallback.removeAttribute('href'); document.body.classList.remove('dialog-open'); originButton?.focus(); originButton = null; });
const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) { document.querySelectorAll('#navigation a[href^="#"]').forEach(anchor => { if (anchor.getAttribute('href') === `#${entry.target.id}`) anchor.setAttribute('aria-current','location'); else anchor.removeAttribute('aria-current'); }); } }, { rootMargin: '-15% 0px -65% 0px' });
['projects','research','experience'].forEach(id => observer.observe(element(`#${id}`)));
