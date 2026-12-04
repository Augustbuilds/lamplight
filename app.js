// app.js: builds the page from config.js. You shouldn't need to edit this file.
{
const S = window.SITE || {};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>');
const url = u => /^(https?:|mailto:|#|\/|\.\/|[\w-]+\.(jpe?g|png|webp|gif|svg)$|[\w-]+\/)/i.test(String(u || '')) ? esc(u) : '#';

// ---------- icons ----------
const P = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  route:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  arrow:'<path d="M7 17 17 7M9 7h8v8"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
  play:'<path d="M7 4.5v15l12-7.5z"/>',
  code:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  dribbble:'<circle cx="12" cy="12" r="9"/><path d="M8.5 3.7c3.5 4.5 6 10.5 6.8 16.5M3.2 10.5c5.5.5 11-.6 15-4.2M5.5 18.3c3.5-4.6 9.5-6 15.3-3.8"/>',
  discord:'<path d="M8 5.5a13 13 0 0 0-3.5 1.2C2.5 10 2 13.2 2.3 16.3A13 13 0 0 0 6.6 18.5l1-1.6M16 5.5a13 13 0 0 1 3.5 1.2c2 3.3 2.5 6.5 2.2 9.6a13 13 0 0 1-4.3 2.2l-1-1.6M7.5 16c3 1.4 6 1.4 9 0M8 7.5c2.6-.9 5.4-.9 8 0"/><circle cx="9" cy="12.5" r="1.2"/><circle cx="15" cy="12.5" r="1.2"/>'
};
const F = { // brand marks, filled, 16px grid
  github:'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z',
  linkedin:'M0 1.15C0 .52.53 0 1.18 0h13.64C15.47 0 16 .52 16 1.15v13.7c0 .63-.53 1.15-1.18 1.15H1.18C.53 16 0 15.48 0 14.85V1.15zM4.94 13.4V6.17h-2.4v7.23h2.4zM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.25-1.34-1.25-.82 0-1.36.54-1.36 1.25 0 .7.52 1.25 1.32 1.25h.02zm2.53 8.22h2.4V9.36c0-.21.02-.43.08-.58.17-.43.57-.88 1.23-.88.87 0 1.22.66 1.22 1.63v3.87h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.28 0-1.84.7-2.16 1.2v.03h-.02l.02-.03V6.17h-2.4c.03.68 0 7.23 0 7.23z',
  x:'M12.6.75h2.45L9.7 6.88 16 15.25h-4.93L7.2 10.2l-4.42 5.05H.33L6.06 8.7 0 .75h5.06l3.5 4.62L12.6.75zm-.86 13.03h1.36L4.32 2.15H2.86l8.88 11.63z',
  youtube:'M15.67 4.15a2 2 0 0 0-1.41-1.42C13.02 2.4 8 2.4 8 2.4s-5.02 0-6.26.33A2 2 0 0 0 .33 4.15C0 5.4 0 8 0 8s0 2.6.33 3.85a2 2 0 0 0 1.41 1.42c1.24.33 6.26.33 6.26.33s5.02 0 6.26-.33a2 2 0 0 0 1.41-1.42C16 10.6 16 8 16 8s0-2.6-.33-3.85zM6.4 10.4V5.6L10.56 8 6.4 10.4z',
  medium:'M4.5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm7.2.3c1.2 0 2.2 1.9 2.2 4.2s-1 4.2-2.2 4.2S9.5 10.3 9.5 8s1-4.2 2.2-4.2zm3.5.4c.4 0 .8 1.7.8 3.8s-.4 3.8-.8 3.8-.8-1.7-.8-3.8.4-3.8.8-3.8z'
};
const icon = (k, cls='') => F[k] ? `<svg class="i f ${cls}" viewBox="0 0 16 16" aria-hidden="true"><path d="${F[k]}"/></svg>` : `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[k] || P.arrow}</svg>`;
const paintIcons = root => root.querySelectorAll('[data-i]').forEach(el => { el.insertAdjacentHTML('afterbegin', icon(el.dataset.i)); });

// ---------- head ----------
document.title = S.title || S.name || 'Portfolio';
const md = document.querySelector('meta[name=description]'); if (md && S.description) md.content = S.description;
if (S.palette) document.documentElement.dataset.palette = S.palette;
if (S.accent) document.documentElement.style.setProperty('--accent', S.accent);
const fav = document.createElement('link'); fav.rel = 'icon';
fav.href = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="${S.accent || '#ff7a45'}"/><text x="16" y="22" text-anchor="middle" font-family="Georgia,serif" font-size="19" fill="#141210">${esc(S.initial || '')}</text></svg>`);
document.head.appendChild(fav);

// ---------- hero ----------
document.querySelectorAll('[data-f]').forEach(el => { el.textContent = S[el.dataset.f] ?? ''; });
$('avatar').innerHTML = S.avatar ? `<img src="${url(S.avatar)}" alt="${esc(S.name)}">` : `<div aria-hidden="true">${esc(S.initial || (S.name || '?')[0])}</div>`;
$('bio').innerHTML = rich(S.bio);
const tick = () => {
  if (!S.timezone) { $('clock').textContent = S.location || ''; return; }
  try {
    const t = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit', timeZone: S.timezone }).format(new Date()).toLowerCase();
    $('clock').innerHTML = `it's <b>${esc(t)}</b> in ${esc(S.location || S.timezone)} right now`;
  } catch (e) { $('clock').textContent = S.location || ''; }
};
tick(); setInterval(tick, 30000);
$('stats').innerHTML = (S.stats || []).slice(0, 4).map(s => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span>${s.note ? (s.url ? `<a href="${url(s.url)}"><small>${esc(s.note)}</small></a>` : `<small>${esc(s.note)}</small>`) : ''}</li>`).join('');
if (!(S.stats || []).length) $('stats').remove();
const email = S.email || '';
if (email) { $('mailbtn').href = $('mail2').href = 'mailto:' + email; $('mailtxt').textContent = email; } else { $('mailbtn').remove(); $('mail2').remove(); $('copy').remove(); }
if (!S.available) $('live').remove();
$('soc').innerHTML = (S.socials || []).map(s => `<li><a href="${url(s.url)}" aria-label="${esc(s.label)}" title="${esc(s.label)}">${icon(s.icon || 'globe')}</a></li>`).join('');
$('yr').textContent = new Date().getFullYear();

// ---------- drawn covers ----------
const rnd = seed => { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0; s = s % 2147483646 + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const cover = (p, i) => {
  const c = p.cover || {};
  if (c.image) return `<img src="${url(c.image)}" alt="" loading="lazy">`;
  const h = +c.hue || (i * 67 + 20) % 360, r = rnd(p.name), id = 'c' + i;
  const A = `hsl(${h} 90% 64%)`, A2 = `hsl(${h} 70% 78%)`, D = `hsl(${h} 30% 12%)`, M = `hsl(${h} 32% 20%)`, L = `hsl(${h} 30% 30%)`;
  let art = '';
  const art_ = c.art || ['phone','graph','chart','grid','waves'][i % 5];
  if (art_ === 'phone') {
    art = `<g transform="rotate(-8 200 140)"><rect x="140" y="30" width="120" height="236" rx="22" fill="${D}" stroke="${L}" stroke-width="3"/><rect x="180" y="40" width="40" height="7" rx="3.5" fill="${L}"/>`;
    for (let k = 0; k < 4; k++) art += `<rect x="154" y="${62 + k * 46}" width="92" height="36" rx="9" fill="${k === 1 ? A : M}"/><rect x="164" y="${74 + k * 46}" width="${40 + r() * 30}" height="5" rx="2.5" fill="${k === 1 ? D : L}"/><rect x="164" y="${84 + k * 46}" width="${24 + r() * 20}" height="5" rx="2.5" fill="${k === 1 ? D : L}" opacity=".6"/>`;
    art += `</g><circle cx="300" cy="70" r="20" fill="${A}" opacity=".9"/><path d="M290 70l7 7 13-14" stroke="${D}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="96" cy="190" r="12" fill="${A2}" opacity=".7"/><path d="M110 186 C130 160 140 150 150 140" stroke="${A2}" stroke-dasharray="3 6" stroke-width="2" fill="none" opacity=".7"/>`;
  } else if (art_ === 'graph') {
    const n = []; for (let k = 0; k < 14; k++) n.push([40 + r() * 320, 30 + r() * 190, 4 + r() * 9]);
    n.push([200, 125, 22]);
    for (let a = 0; a < n.length; a++) for (let b = a + 1; b < n.length; b++) { const d = Math.hypot(n[a][0] - n[b][0], n[a][1] - n[b][1]); if (d < 105 || (b === n.length - 1 && d < 170)) art += `<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="${b === n.length - 1 ? A : L}" stroke-width="${b === n.length - 1 ? 1.6 : 1}" opacity=".85"/>`; }
    art += n.map((q, k) => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="${k === n.length - 1 ? A : k % 4 === 0 ? A2 : M}" stroke="${D}" stroke-width="3"/>`).join('');
    art += `<text x="200" y="131" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="${D}">{ }</text>`;
  } else if (art_ === 'chart') {
    let y = 150, pts = [];
    for (let k = 0; k < 22; k++) { const o = y, cl = Math.max(50, Math.min(215, y + (r() - .44) * 36)), x = 30 + k * 16; const hi = Math.min(o, cl) - r() * 14, lo = Math.max(o, cl) + r() * 14, up = cl < o;
      art += `<line x1="${x}" y1="${hi}" x2="${x}" y2="${lo}" stroke="${up ? A : L}" stroke-width="1.5"/><rect x="${x - 5}" y="${Math.min(o, cl)}" width="10" height="${Math.max(3, Math.abs(cl - o))}" rx="1.5" fill="${up ? A : L}"/>`; pts.push([x, cl]); y = cl; }
    art = `<path d="M${pts.map(q => q.join(' ')).join('L')}L${pts[pts.length - 1][0]} 250L30 250Z" fill="url(#${id}g)" opacity=".35"/>` + art + `<circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="5" fill="${A2}"/>`;
  } else if (art_ === 'grid') {
    for (let gx = 0; gx < 10; gx++) for (let gy = 0; gy < 6; gy++) art += `<circle cx="${30 + gx * 38}" cy="${25 + gy * 40}" r="1.6" fill="${L}"/>`;
    art += `<g transform="rotate(-10 200 130)"><rect x="110" y="70" width="170" height="106" rx="14" fill="${M}" stroke="${L}" stroke-width="2"/><rect x="128" y="92" width="26" height="19" rx="4" fill="${A2}" opacity=".8"/><rect x="128" y="146" width="80" height="7" rx="3.5" fill="${L}"/></g>`;
    art += `<g transform="rotate(6 220 150)"><rect x="150" y="100" width="170" height="106" rx="14" fill="${A}"/><rect x="168" y="122" width="26" height="19" rx="4" fill="${D}" opacity=".35"/><rect x="168" y="176" width="90" height="7" rx="3.5" fill="${D}" opacity=".5"/><circle cx="284" cy="130" r="13" fill="${D}" opacity=".25"/><circle cx="298" cy="130" r="13" fill="${D}" opacity=".25"/></g>`;
  } else {
    for (let k = 0; k < 6; k++) { const a = 10 + r() * 20, f = .015 + r() * .02, b = 60 + k * 30; let d = `M0 ${b}`; for (let x = 0; x <= 400; x += 10) d += `L${x} ${b + Math.sin(x * f + k) * a}`; art += `<path d="${d}" stroke="${k === 2 ? A : L}" stroke-width="${k === 2 ? 3 : 1.5}" fill="none"/>`; }
  }
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h} 30% 17%)"/><stop offset="1" stop-color="hsl(${h} 34% 9%)"/></linearGradient><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${A}"/><stop offset="1" stop-color="${A}" stop-opacity="0"/></linearGradient><radialGradient id="${id}l" cx=".2" cy="0" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="400" height="250" fill="url(#${id}b)"/>${art}<rect width="400" height="250" fill="url(#${id}l)"/></svg>`;
};

// ---------- sections ----------
const projects = S.projects || [], exp = S.experience || [], about = S.about || [], posts = S.posts || [];
$('cards').innerHTML = projects.map((p, i) => `<li class="card"><div class="cover">${cover(p, i)}</div><div class="cb"><div class="ct"><h3>${esc(p.name)}</h3><span class="when ${esc(p.status || '')}"><i></i>${esc(p.when)}</span></div><p>${esc(p.text)}</p>${(p.tags || []).length ? `<ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}${(p.links || []).length ? `<div class="btns">${p.links.map(l => `<a href="${url(l.url)}">${icon(l.icon || 'arrow')}${esc(l.label)}</a>`).join('')}</div>` : ''}</div></li>`).join('');
if (S.moreWork && S.moreWork.url) { $('more').href = url(S.moreWork.url); $('more').innerHTML = esc(S.moreWork.label || 'More') + icon('arrow'); } else $('more').remove();
$('tl').innerHTML = exp.map((e, i) => `<li><span class="d">${esc(e.when)}</span><details${i === 0 ? ' open' : ''}><summary><b>${esc(e.org)}</b>${icon('plus')}<span>${esc(e.role)}</span>${e.text ? `<em>${rich(e.text)}</em>` : ''}</summary>${(e.details || []).length || e.url ? `<ul>${(e.details || []).map(d => `<li>${rich(d)}</li>`).join('')}${e.url ? `<li><a href="${url(e.url)}">${esc(e.url.replace(/^https?:\/\//, ''))}</a></li>` : ''}</ul>` : ''}</details></li>`).join('');
$('rows').innerHTML = about.map(a => `<div><dt>${esc(a.label)}</dt><dd>${rich(a.text)}</dd></div>`).join('');
$('posts').innerHTML = posts.map(p => { const d = p.date ? new Date(p.date + 'T12:00:00') : null; return `<li><a href="${url(p.url)}"><time>${d && !isNaN(d) ? d.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}</time><span>${esc(p.title)}</span></a></li>`; }).join('');
const drop = (id, cond) => { if (!cond) { $(id).remove(); document.querySelector(`.dock a[href="#${id}"]`)?.remove(); } };
drop('work', projects.length); drop('experience', exp.length); drop('about', about.length || S.github); drop('writing', posts.length);

// ---------- GitHub contributions (live) ----------
if (S.github) {
  const get = u => fetch(u).then(r => r.ok ? r.json() : Promise.reject());
  // live data first; an optional contributions.json beside index.html is used if the live service can't be reached
  get(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(S.github)}?y=last`).catch(() => get('contributions.json')).then(j => {
    const days = (j.contributions || []).slice(-371); if (!days.length) return;
    const pad = new Date(days[0].date + 'T12:00:00').getDay();
    const cells = Array(pad).fill('<i style="visibility:hidden"></i>').concat(days.map(d => `<i data-l="${+d.level || 0}" title="${+d.count || 0} on ${esc(d.date)}"></i>`));
    $('ghg').innerHTML = cells.join('');
    const weeks = Math.ceil(cells.length / 7); let m = '', last = -1;
    for (let w = 0; w < weeks; w++) { const d = days[Math.max(0, w * 7 - pad)]; const mo = d ? new Date(d.date + 'T12:00:00').getMonth() : -1; m += `<span>${mo !== last && w > 0 && w < weeks - 2 ? new Date(2000, mo, 1).toLocaleDateString('en', { month: 'short' }) : ''}</span>`; last = mo; }
    $('ghm').innerHTML = m;
    $('ghm').style.gridTemplateColumns = `repeat(${weeks},minmax(9px,1fr))`; $('ghg').style.gridAutoColumns = 'minmax(9px,1fr)';
    const total = (j.total && (j.total.lastYear ?? Object.values(j.total)[0])) || days.reduce((a, d) => a + (+d.count || 0), 0);
    $('ght').innerHTML = `${esc(total)} contributions in the last year · <a href="https://github.com/${encodeURIComponent(S.github)}" style="color:inherit">@${esc(S.github)}</a>`;
    $('gh').hidden = false;
  }).catch(() => {});
}

// ---------- globe sketch in the margin ----------
const orb = $('orb'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const drawOrb = t => {
  let s = '<circle r="100"/>';
  for (let la = -60; la <= 60; la += 30) { const y = 100 * Math.sin(la * Math.PI / 180), rx = 100 * Math.cos(la * Math.PI / 180); s += `<ellipse cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * .16).toFixed(1)}"/>`; }
  for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI + t; s += `<ellipse rx="${Math.abs(100 * Math.cos(a)).toFixed(1)}" ry="100"/>`; }
  orb.innerHTML = s;
};
drawOrb(0.3);
if (!still) { let t0 = 0; const step = ts => { if (ts - t0 > 80) { drawOrb(ts / 9000); t0 = ts; } requestAnimationFrame(step); }; requestAnimationFrame(step); }

// ---------- theme ----------
const root = document.documentElement;
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const themeIcon = () => { const b = $('theme'); b.innerHTML = icon(isDark() ? 'sun' : 'moon'); };
const toggleTheme = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {} themeIcon(); };
$('theme').addEventListener('click', toggleTheme);

// ---------- copy + toast ----------
const toast = $('toast'); let tt;
const say = m => { toast.textContent = m; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 1800); };
const copy = async () => { try { await navigator.clipboard.writeText(email); say('Email copied'); } catch (e) { say(email); } };
$('copy')?.addEventListener('click', copy);

// ---------- dock: highlight current section ----------
const links = [...document.querySelectorAll('.dock a')];
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['top', 'work', 'experience', 'about', 'contact'].forEach(id => $(id) && io.observe($(id)));

// ---------- search palette (Cmd/Ctrl K or /) ----------
const go = h => () => { const el = document.querySelector(h); if (el) el.scrollIntoView(); };
const open = u => () => { location.href = u; };
const cmds = [
  ...links.map(a => ({ t: a.getAttribute('aria-label'), k: 'Section', i: a.dataset.i, f: go(a.getAttribute('href')) })),
  ...projects.flatMap(p => (p.links || []).slice(0, 1).map(l => ({ t: p.name, k: 'Project', i: 'folder', f: open(l.url) }))),
  ...posts.map(p => ({ t: p.title, k: 'Post', i: 'arrow', f: open(p.url) })),
  ...(email ? [{ t: 'Copy email', k: email, i: 'copy', f: copy }] : []),
  ...(S.socials || []).map(s => ({ t: s.label, k: 'Link', i: s.icon || 'globe', f: open(s.url) })),
  { t: 'Switch light or dark', k: 'Theme', i: 'moon', f: toggleTheme }
];
const pal = $('pal'), q = $('q'), res = $('res'); let list = [], sel = 0, last = null;
const render = () => {
  const s = q.value.trim().toLowerCase();
  list = cmds.filter(c => (c.t + ' ' + c.k).toLowerCase().includes(s));
  sel = Math.min(sel, Math.max(0, list.length - 1));
  res.innerHTML = list.length ? list.map((c, i) => `<li role="option" data-n="${i}" class="${i === sel ? 'sel' : ''}" aria-selected="${i === sel}">${icon(c.i)}${esc(c.t)}<small>${esc(c.k)}</small></li>`).join('') : '<li class="empty">Nothing matches that.</li>';
};
const show = () => { last = document.activeElement; pal.classList.add('on'); q.value = ''; sel = 0; render(); q.focus(); };
const hide = () => { pal.classList.remove('on'); last?.focus?.(); };
const run = n => { const c = list[n]; if (!c) return; hide(); c.f(); };
$('kbtn').addEventListener('click', show);
pal.addEventListener('click', e => { if (e.target === pal) hide(); const li = e.target.closest('li[data-n]'); if (li) run(+li.dataset.n); });
q.addEventListener('input', () => { sel = 0; render(); });
document.addEventListener('keydown', e => {
  const typing = /input|textarea/i.test(document.activeElement?.tagName || '');
  if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) { e.preventDefault(); pal.classList.contains('on') ? hide() : show(); return; }
  if (!pal.classList.contains('on')) return;
  if (e.key === 'Escape') hide();
  else if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, list.length); render(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + list.length) % Math.max(1, list.length); render(); }
  else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
});

paintIcons(document);
themeIcon();
}
