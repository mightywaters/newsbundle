/* News Bundle — a simple news app with big type, local news first. */
'use strict';

/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('pb_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pb_' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem('pb_' + k); } catch (e) {} }
};
let S = store.get('settings', null);
const save = () => store.set('settings', S);

const ICON = {
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
  speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5M8 7.5l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M12 8v6M9 11h6"/></svg>',
  open: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  play: '▶'
};

function toast(msg, ms = 3200) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), ms);
}
function tfetch(url, ms = 9000) {
  const c = new AbortController(); const id = setTimeout(() => c.abort(), ms);
  return fetch(url, { signal: c.signal }).finally(() => clearTimeout(id));
}
function ago(d) {
  if (!d || isNaN(d)) return '';
  const s = (Date.now() - d) / 1000;
  if (s < 0) return 'Just now';
  if (s < 90) return 'Just now';
  if (s < 3600) return Math.round(s / 60) + ' minutes ago';
  if (s < 7200) return '1 hour ago';
  if (s < 86400) return Math.round(s / 3600) + ' hours ago';
  if (s < 172800) return 'Yesterday';
  return new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
}
const greetWord = () => { const h = new Date().getHours(); return h < 4 ? 'Good evening' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

/* ================= countries & places ================= */
const COUNTRIES = {
  US: { n: 'United States', gn: 'hl=en-US&gl=US&ceid=US:en', zp: 'us', label: 'ZIP code', reg: 'US', f: true },
  CA: { n: 'Canada', gn: 'hl=en-CA&gl=CA&ceid=CA:en', zp: 'ca', label: 'Postal code', reg: 'CA' },
  GB: { n: 'United Kingdom', gn: 'hl=en-GB&gl=GB&ceid=GB:en', zp: 'gb', label: 'Postcode', reg: 'UK' },
  IE: { n: 'Ireland', gn: 'hl=en-IE&gl=IE&ceid=IE:en', zp: null, label: 'Town or city', reg: 'UK' },
  AU: { n: 'Australia', gn: 'hl=en-AU&gl=AU&ceid=AU:en', zp: 'au', label: 'Postcode', reg: 'AU' },
  NZ: { n: 'New Zealand', gn: 'hl=en-NZ&gl=NZ&ceid=NZ:en', zp: 'nz', label: 'Postcode', reg: 'AU' },
  IN: { n: 'India', gn: 'hl=en-IN&gl=IN&ceid=IN:en', zp: 'in', label: 'PIN code', reg: 'IN' },
  XX: { n: 'Somewhere else', gn: 'hl=en-US&gl=US&ceid=US:en', zp: null, label: 'Town or city', reg: 'WORLD' }
};
const C = () => COUNTRIES[(S && S.country) || 'US'] || COUNTRIES.US;
function guessCountry() {
  const l = (navigator.language || 'en-US').toUpperCase();
  const m = l.split('-')[1];
  return COUNTRIES[m] ? m : (m === 'UK' ? 'GB' : 'US');
}

async function lookupPlace(cc, code, town) {
  const K = COUNTRIES[cc] || COUNTRIES.US;
  code = (code || '').trim().toUpperCase().replace(/\s+/g, ' ');
  if (K.zp && code) {
    let q = code;
    if (cc === 'US') q = q.replace(/\D/g, '').slice(0, 5);
    if (cc === 'CA') q = q.replace(/\s/g, '').slice(0, 3);
    if (cc === 'GB') q = q.includes(' ') ? q.split(' ')[0] : (q.length > 4 ? q.slice(0, -3) : q);
    try {
      const r = await tfetch(`https://api.zippopotam.us/${K.zp}/${encodeURIComponent(q)}`, 8000);
      if (r.ok) {
        const j = await r.json(); const p = j.places && j.places[0];
        if (p) return {
          city: String(p['place name']).split(' (')[0].replace(/\s+(Central|North|South|East|West|Northeast|Northwest|Southeast|Southwest)$/i, ''),
          region: p['state abbreviation'] || p.state || '', regionName: p.state || '',
          lat: +p.latitude, lon: +p.longitude
        };
      }
    } catch (e) {}
  }
  const name = (town || (K.zp ? '' : code) || '').trim();
  if (!name) return null;
  try {
    const r = await tfetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en${cc !== 'XX' ? '&countryCode=' + cc : ''}`, 8000);
    const j = await r.json(); const p = j.results && j.results[0];
    if (p) return { city: p.name, region: p.admin1 || '', regionName: p.admin1 || '', lat: p.latitude, lon: p.longitude };
  } catch (e) {}
  return null;
}
const placeLine = () => S && S.city ? (S.city + (S.region ? ', ' + S.region : '')) : '';

/* ================= feeds ================= */
const PROXIES = [
  u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
  u => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
  u => 'https://api.codetabs.com/v1/proxy/?quest=' + encodeURIComponent(u)
];
const gnSearch = q => `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&${C().gn}`;
const gnTop = () => `https://news.google.com/rss?${C().gn}`;
const gnSite = site => gnSearch(`site:${site} when:3d`);

const decoder = document.createElement('textarea');
function clean(s) {
  if (!s) return '';
  decoder.innerHTML = String(s).replace(/<[^>]*>/g, ' ');
  return decoder.value.replace(/\s+/g, ' ').trim();
}
const tag = (el, name) => el.getElementsByTagName(name)[0];
const txt = (el, name) => { const t = tag(el, name); return t ? t.textContent : ''; };

function parseFeed(xml) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  if (doc.getElementsByTagName('parsererror').length && !doc.getElementsByTagName('item').length) throw new Error('bad xml');
  let nodes = [...doc.getElementsByTagName('item')];
  const atom = !nodes.length;
  if (atom) nodes = [...doc.getElementsByTagName('entry')];
  const chanImg = (() => { const i = tag(doc, 'itunes:image'); return i ? i.getAttribute('href') : ''; })();
  return nodes.map(n => {
    let link = '';
    if (atom) {
      const ls = [...n.getElementsByTagName('link')];
      const l = ls.find(x => (x.getAttribute('rel') || 'alternate') === 'alternate') || ls[0];
      link = l ? l.getAttribute('href') : '';
    } else {
      link = txt(n, 'link').trim() || (tag(n, 'guid') && /^https?:/.test(txt(n, 'guid')) ? txt(n, 'guid') : '');
    }
    const dateStr = txt(n, 'pubDate') || txt(n, 'published') || txt(n, 'updated') || txt(n, 'dc:date');
    let img = '';
    const mc = [...n.getElementsByTagName('media:content')].find(m => /image/.test(m.getAttribute('medium') || m.getAttribute('type') || 'image') && m.getAttribute('url'));
    const mt = tag(n, 'media:thumbnail');
    const enc = tag(n, 'enclosure');
    if (mc) img = mc.getAttribute('url');
    else if (mt) img = mt.getAttribute('url');
    else if (enc && /image/.test(enc.getAttribute('type') || '')) img = enc.getAttribute('url');
    else {
      const html = txt(n, 'content:encoded') || txt(n, 'description') || txt(n, 'content') || txt(n, 'summary');
      const m = html.match(/<img[^>]+src=["']([^"']+)["']/i); if (m) img = m[1];
    }
    let audio = '';
    if (enc && /audio|mpeg|mp3|m4a/.test((enc.getAttribute('type') || '') + (enc.getAttribute('url') || ''))) audio = enc.getAttribute('url');
    const srcEl = tag(n, 'source');
    const source = srcEl && !atom ? srcEl.textContent.trim() : '';
    let title = clean(txt(n, 'title'));
    if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3));
    const it = { title, link, date: Date.parse(dateStr) || 0, img: img && /^https:/.test(img) ? img : '', source };
    if (audio) { it.audio = audio; it.dur = txt(n, 'itunes:duration'); it.art = chanImg; }
    return it;
  }).filter(i => i.title && (i.link || i.audio));
}

async function fetchFeed(url) {
  const best = store.get('proxy', 0);
  const order = [best, ...PROXIES.keys()].filter((v, i, a) => a.indexOf(v) === i && PROXIES[v]);
  for (const i of order) {
    try {
      const r = await tfetch(PROXIES[i](url), 10000);
      if (!r.ok) continue;
      const t = await r.text();
      if (!t || t.indexOf('<') < 0) continue;
      const items = parseFeed(t);
      if (!items.length) continue;
      store.set('proxy', i);
      return items;
    } catch (e) {}
  }
  // last resort: rss2json
  const r = await tfetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(url), 10000);
  const j = await r.json();
  if (j.status !== 'ok') throw new Error('feed failed');
  return (j.items || []).map(x => ({
    title: clean(x.title), link: x.link, date: Date.parse((x.pubDate || '').replace(' ', 'T') + 'Z') || 0,
    img: x.thumbnail || (x.enclosure && /image/.test(x.enclosure.type || '') ? x.enclosure.link : ''),
    audio: x.enclosure && /audio/.test(x.enclosure.type || '') ? x.enclosure.link : '', source: ''
  })).filter(i => i.title);
}

function cacheKey(url) { let h = 0; for (let i = 0; i < url.length; i++) h = (h * 31 + url.charCodeAt(i)) | 0; return 'f' + (h >>> 0).toString(36); }
async function getFeed(url, ttlMin = 15) {
  const k = cacheKey(url); const c = store.get(k);
  if (c && Date.now() - c.t < ttlMin * 60000) return c.items;
  try {
    const items = (await fetchFeed(url)).slice(0, 25);
    if (!store.set(k, { t: Date.now(), items })) { pruneCache(); store.set(k, { t: Date.now(), items }); }
    return items;
  } catch (e) {
    if (c) return c.items;
    throw e;
  }
}
function pruneCache() {
  try { Object.keys(localStorage).filter(k => /^pb_f[0-9a-z]+$/.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
}

const allSources = () => SOURCES.concat((S && S.custom) || []);
const srcById = id => allSources().find(s => s.id === id);

async function sourceItems(src) {
  if (src.feed) {
    try { const it = await getFeed(src.feed); if (it.length) return it; } catch (e) {}
  }
  return getFeed(gnSite(src.site));
}
const localQuery = () => {
  const q = S.country === 'US' && S.region ? `"${S.city}" ${S.region}` : `"${S.city}"`;
  return gnSearch(q + ' when:7d');
};

/* ================= story lists ================= */
function storyHTML(it, srcName) {
  const src = srcName || it.source || '';
  const img = S.pics !== false && it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : '';
  const when = ago(it.date);
  return `<a class="story" href="${esc(it.link)}" target="_blank" rel="noopener" data-title="${esc(it.title)}" data-src="${esc(src)}">
    <div><h3>${esc(it.title)}</h3><div class="meta">${src ? `<b>${esc(src)}</b>` : ''}${src && when ? ' · ' : ''}${esc(when)}</div></div>${img}</a>`;
}
async function fill(id, loader, n, srcName, fallbackUrl) {
  const el = document.getElementById(id); if (!el) return;
  el.innerHTML = '<div class="loading">Fetching the latest news…</div>';
  try {
    const items = (await loader()).slice(0, n);
    if (!document.body.contains(el)) return;
    if (!items.length) throw new Error('none');
    el.innerHTML = items.map(i => storyHTML(i, srcName)).join('');
  } catch (e) {
    if (!document.body.contains(el)) return;
    el.innerHTML = `<div class="empty">The news isn't coming through right now. Please check your internet connection.
      <div class="btn-row"><button class="btn" data-act="retry">Try again</button>${fallbackUrl ? `<a class="btn" href="${esc(fallbackUrl)}" target="_blank" rel="noopener">Open website</a>` : ''}</div></div>`;
  }
}

async function favMix() {
  const favs = (S.favs || []).map(srcById).filter(Boolean).slice(0, 8);
  const lists = await Promise.all(favs.map(s => sourceItems(s).then(items => items.slice(0, 3).map(i => ({ ...i, source: s.name }))).catch(() => [])));
  return lists.flat().sort((a, b) => b.date - a.date);
}

/* ================= read aloud ================= */
let speaking = false;
function setReadBtns() {
  $$('[data-act="read"]').forEach(b => { b.innerHTML = speaking ? '■ Stop reading' : ICON.speaker + ' ' + (b.dataset.label || 'Read these headlines to me'); });
}
function stopSpeak() { if ('speechSynthesis' in window) speechSynthesis.cancel(); speaking = false; setReadBtns(); }
function readView() {
  if (!('speechSynthesis' in window)) return toast('Sorry, this phone can’t read aloud.');
  if (speaking) return stopSpeak();
  const lines = $$('#view .story').slice(0, 15).map(a => (a.dataset.src ? 'From ' + a.dataset.src + '. ' : '') + a.dataset.title + '.');
  if (!lines.length) return toast('The headlines are still arriving. Please try again in a moment.');
  if (!audio.paused) audio.pause();
  speechSynthesis.cancel();
  speaking = true; setReadBtns();
  let i = 0;
  const next = () => {
    if (!speaking || i >= lines.length) { speaking = false; setReadBtns(); return; }
    const u = new SpeechSynthesisUtterance(lines[i++]);
    u.rate = S.rate || 0.9; u.lang = 'en-US';
    u.onend = () => setTimeout(next, 350);
    u.onerror = () => { speaking = false; setReadBtns(); };
    speechSynthesis.speak(u);
  };
  next();
}
const readBtn = label => `<button class="btn solid read" data-act="read" data-label="${esc(label)}">${ICON.speaker} ${esc(label)}</button>`;

/* ================= audio player ================= */
const audio = new Audio(); audio.preload = 'none';
let nowPlaying = null;
const episodes = {};
function playAudio(ep) {
  stopSpeak();
  nowPlaying = ep;
  audio.src = ep.url;
  audio.play().catch(() => {
    if (ep.fallback) { toast('This one won’t play here, so we’re opening its website.'); window.open(ep.fallback, '_blank', 'noopener'); }
    else toast('Sorry, that wouldn’t play. Please try again.');
    closePlayer();
  });
  $('#p-title').textContent = ep.title; $('#p-show').textContent = ep.show || '';
  $('#player').hidden = false; document.body.classList.add('has-player');
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: ep.title, artist: ep.show || 'News Bundle', artwork: ep.art ? [{ src: ep.art, sizes: '512x512' }] : [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] });
    navigator.mediaSession.setActionHandler('seekbackward', () => skip(-15));
    navigator.mediaSession.setActionHandler('seekforward', () => skip(30));
  }
}
function skip(s) { try { audio.currentTime = Math.max(0, audio.currentTime + s); } catch (e) {} }
function closePlayer() { audio.pause(); audio.removeAttribute('src'); audio.load(); nowPlaying = null; $('#player').hidden = true; document.body.classList.remove('has-player'); }
audio.addEventListener('play', () => ($('#p-pp').textContent = 'Pause'));
audio.addEventListener('pause', () => ($('#p-pp').textContent = 'Play'));
audio.addEventListener('waiting', () => ($('#p-pp').textContent = 'Loading…'));
audio.addEventListener('playing', () => ($('#p-pp').textContent = 'Pause'));

function durWords(d) {
  if (!d) return '';
  let s = 0;
  if (/^\d+$/.test(d)) s = +d; else { const p = d.split(':').map(Number); s = p.reduce((a, b) => a * 60 + b, 0); }
  if (!s) return '';
  const m = Math.round(s / 60);
  return m < 60 ? `${m} minute${m === 1 ? '' : 's'}` : `${Math.floor(m / 60)} hr ${m % 60} min`;
}

/* ================= weather ================= */
const WX = c => c === 0 ? ['☀️', 'Clear'] : c <= 2 ? ['⛅', 'Partly cloudy'] : c === 3 ? ['☁️', 'Cloudy'] : c <= 48 ? ['🌫️', 'Foggy'] : c <= 57 ? ['🌦️', 'Drizzle'] : c <= 67 ? ['🌧️', 'Rain'] : c <= 77 ? ['🌨️', 'Snow'] : c <= 82 ? ['🌧️', 'Showers'] : c <= 86 ? ['🌨️', 'Snow showers'] : ['⛈️', 'Thunderstorms'];
async function getWeather() {
  if (!S.lat) return null;
  const c = store.get('wx');
  if (c && c.at === S.lat + ',' + S.lon && Date.now() - c.t < 30 * 60000) return c.d;
  const unit = S.country === 'US' ? 'fahrenheit' : 'celsius';
  const r = await tfetch(`https://api.open-meteo.com/v1/forecast?latitude=${S.lat}&longitude=${S.lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=${unit}&timezone=auto&forecast_days=4`, 8000);
  const d = await r.json();
  store.set('wx', { t: Date.now(), at: S.lat + ',' + S.lon, d });
  return d;
}

/* ================= share & install ================= */
const appUrl = () => location.href.split('#')[0];
async function shareApp() {
  const data = { title: 'News Bundle', text: 'News Bundle — all my news in one simple place, with big easy-to-read type.', url: appUrl() };
  if (navigator.share) { try { await navigator.share(data); } catch (e) {} return; }
  try { await navigator.clipboard.writeText(data.url); toast('Link copied. You can paste it into a message or email.'); }
  catch (e) { prompt('Copy this link to share News Bundle:', data.url); }
}
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

/* ================= layout pieces ================= */
function topbar(showMini = true) {
  return `<div class="topbar">${showMini ? '<a class="mini bl" href="#/today" aria-label="News Bundle, go to Today">News Bundle</a>' : '<span></span>'}
    <a class="pill" href="#/settings">${ICON.gear} Settings</a></div>`;
}
const section = (title, inner, more) => `<div class="kicker"><h2>${esc(title)}</h2>${more || ''}</div>${inner}`;
const mono = (m, big) => `<span class="mono${big ? ' big' : ''}" aria-hidden="true">${esc(m)}</span>`;
const isFav = id => (S.favs || []).includes(id);
const starBtn = s => `<button class="star" data-act="fav" data-id="${esc(s.id)}" aria-pressed="${isFav(s.id)}" aria-label="${isFav(s.id) ? 'Remove ' + esc(s.name) + ' from' : 'Add ' + esc(s.name) + ' to'} My Favorites">${ICON.star}</button>`;

/* ================= pages ================= */
function pageToday() {
  const now = new Date();
  const date = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const favs = (S.favs || []).map(srcById).filter(Boolean);
  view.innerHTML = `${topbar(false)}
  <header class="mast">
    <div class="ears tw"><span>${esc(date)}</span><span id="ear-wx">${S.city ? esc(S.city) : ''}</span></div>
    <h1 class="title bl">News Bundle</h1>
    <div class="rules"></div>
    <p class="greet os">${greetWord()}, ${esc(S.name || 'friend')}.</p>
    <p class="sub">${S.city ? 'Here is your news for ' + esc(placeLine()) + '.' : 'Here is today’s news.'}</p>
  </header>
  ${readBtn('Read me today’s headlines')}
  ${S.city ? section('Near You · ' + S.city, '<div id="l-local"></div>', '<a href="#/local">More ›</a>') : `<div class="card"><h3>See news from your town</h3><p>Add your ZIP or postal code and News Bundle will put local news first.</p><a class="btn solid" href="#/settings">Add my town</a></div>`}
  ${section('My Favorites', favs.length
    ? `<div class="favs">${favs.map(s => `<a class="fav" href="#/source/${esc(s.id)}">${mono(s.mono)}<span>${esc(s.name)}</span></a>`).join('')}</div>`
    : `<p class="lede">Tap <b>Papers</b> at the bottom of the screen, then tap the star next to any news source to keep it here.</p><a class="btn" href="#/papers">Choose my favorites</a>`,
    favs.length ? '<a href="#/papers">Edit ›</a>' : '')}
  ${section('Top Stories', '<div id="l-top"></div>')}
  ${favs.length ? section('From My Favorites', '<div id="l-favs"></div>') : ''}
  ${section('Good News', '<div id="l-good"></div>', '<a href="#/source/gnn">More ›</a>')}
  <div class="foot">
    <div class="btn-row"><button class="btn" data-act="share">${ICON.share} Share News Bundle</button><a class="btn" href="#/install">${ICON.home} Add to Home Screen</a></div>
    <p>Headlines come from each newspaper and from Google News. Tap any headline to read the full story.</p>
  </div>`;
  if (S.city) fill('l-local', () => getFeed(localQuery()), 4);
  fill('l-top', () => getFeed(gnTop()), 8);
  if (favs.length) fill('l-favs', favMix, 8);
  const gnn = srcById('gnn'); fill('l-good', () => sourceItems(gnn), 3, gnn.name, gnn.url);
  if (S.lat) getWeather().then(d => {
    const el = $('#ear-wx'); if (!el || !d || !d.current) return;
    const [ico, word] = WX(d.current.weather_code);
    el.textContent = `${ico} ${Math.round(d.current.temperature_2m)}° ${word}`;
  }).catch(() => {});
}

function pageLocal() {
  if (!S.city) {
    view.innerHTML = `${topbar()}<h1 class="page">Near You</h1>
      <div class="card"><h3>Which town are you in?</h3><p>Add your ZIP or postal code and News Bundle will show local news, weather and TV.</p><a class="btn solid" href="#/settings">Add my town</a></div>`;
    return;
  }
  const where = `${S.city} ${S.region || ''}`.trim();
  const g = q => 'https://www.google.com/search?q=' + encodeURIComponent(q);
  const radio = { US: 'https://www.npr.org/stations/', CA: 'https://www.cbc.ca/listen/live-radio', GB: 'https://www.bbc.co.uk/sounds/stations', IE: 'https://www.rte.ie/radio/', AU: 'https://www.abc.net.au/listen/live', NZ: 'https://www.rnz.co.nz/live' }[S.country] || 'https://tunein.com/search/?query=' + encodeURIComponent(S.city + ' news');
  view.innerHTML = `${topbar()}
    <h1 class="page">Near You</h1>
    <p class="lede">${esc(placeLine())} · <a href="#/settings">Change my town</a></p>
    <div class="card" id="wx-card"><div class="loading">Checking the weather…</div></div>
    ${readBtn('Read me the local headlines')}
    ${section('Local Headlines', '<div id="l-local"></div>')}
    ${section('More From Your Area', `
      <a class="tile" href="${esc(g(where + ' local TV news live'))}" target="_blank" rel="noopener">${mono('TV')}<span class="txt"><b>Local TV news</b><small>Your nearby stations</small></span><span class="go">Open ›</span></a>
      <a class="tile" href="${esc(radio)}" target="_blank" rel="noopener">${mono('FM')}<span class="txt"><b>Local radio</b><small>Public radio near you</small></span><span class="go">Open ›</span></a>
      <a class="tile" href="${esc('https://www.youtube.com/results?search_query=' + encodeURIComponent(where + ' news'))}" target="_blank" rel="noopener">${mono('▶')}<span class="txt"><b>Local news on YouTube</b><small>Videos from your area</small></span><span class="go">Open ›</span></a>
      <a class="tile" href="${esc(g(where + ' obituaries'))}" target="_blank" rel="noopener">${mono('†')}<span class="txt"><b>Local obituaries</b><small>Remembering neighbors</small></span><span class="go">Open ›</span></a>
      <a class="tile" href="#/add">${mono('+')}<span class="txt"><b>Add my town’s newspaper</b><small>Keep it in your Papers</small></span><span class="go">Add ›</span></a>`)}`;
  fill('l-local', () => getFeed(localQuery()), 20);
  getWeather().then(d => {
    const el = $('#wx-card'); if (!el) return;
    if (!d || !d.current) throw 0;
    const [ico, word] = WX(d.current.weather_code);
    const days = d.daily.time.slice(1, 4).map((t, i) => {
      const k = i + 1; const [di] = WX(d.daily.weather_code[k]);
      const name = new Date(t + 'T12:00').toLocaleDateString('en-US', { weekday: 'long' });
      return `<div><b>${name}</b>${di} ${Math.round(d.daily.temperature_2m_max[k])}° / ${Math.round(d.daily.temperature_2m_min[k])}°</div>`;
    }).join('');
    const rain = d.daily.precipitation_probability_max ? d.daily.precipitation_probability_max[0] : null;
    el.innerHTML = `<div class="wx"><span class="ico">${ico}</span><span class="now">${Math.round(d.current.temperature_2m)}°</span>
      <div><b>${word}</b><div class="note">Today: high ${Math.round(d.daily.temperature_2m_max[0])}°, low ${Math.round(d.daily.temperature_2m_min[0])}°${rain != null ? ` · ${rain}% chance of rain` : ''}</div></div></div>
      <div class="wx-days">${days}</div>`;
  }).catch(() => { const el = $('#wx-card'); if (el) el.innerHTML = '<p class="note">The weather isn’t available right now.</p>'; });
}

function groupOrder() {
  const home = C().reg;
  const regions = ['US', 'UK', 'CA', 'AU', 'IN'];
  return ['PAID', home, ...regions.filter(r => r !== home), 'WORLD', 'GOOD', 'HEALTH', 'BIZ', 'CHECK', 'SPORT', 'FAITH', 'MINE'].filter((v, i, a) => a.indexOf(v) === i && (GROUPS[v] || v === 'MINE'));
}
function rowHTML(s) {
  const signed = s.paid && (S.signed || []).includes(s.id);
  const kind = s.paid ? (signed ? '<span class="signed">✓ Signed in</span>' : 'Subscription') : (s.custom ? 'Added by you' : 'Free');
  return `<div class="row"><a class="row-main" href="#/source/${esc(s.id)}">${mono(s.mono)}<span class="txt"><b>${esc(s.name)}</b><small>${kind}</small></span></a>${starBtn(s)}</div>`;
}
function papersList(filter) {
  const f = (filter || '').trim().toLowerCase();
  const all = allSources();
  if (f) {
    const hits = all.filter(s => s.name.toLowerCase().includes(f) || s.site.toLowerCase().includes(f));
    return hits.length ? hits.map(rowHTML).join('') : `<p class="lede">Nothing matches “${esc(filter)}”. You can add it yourself below.</p>`;
  }
  const favs = (S.favs || []).map(srcById).filter(Boolean);
  let out = favs.length ? section('My Favorites', favs.map(rowHTML).join('')) : '';
  for (const g of groupOrder()) {
    const list = g === 'MINE' ? all.filter(s => s.custom) : SOURCES.filter(s => s.group === g);
    if (!list.length) continue;
    const name = g === 'MINE' ? 'Added by Me' : GROUPS[g];
    const intro = g === 'PAID' ? `<p class="note" style="margin:.3rem 0 0">Already pay for one of these? Open it and sign in once — you’ll stay signed in.</p>` : '';
    out += section(name, intro + list.map(rowHTML).join(''));
  }
  return out;
}
function pagePapers() {
  view.innerHTML = `${topbar()}
    <h1 class="page">Papers</h1>
    <p class="lede">Tap a paper to read it. Tap the <b>star</b> to keep it in My Favorites on the Today page.</p>
    <input class="search" id="q" type="search" placeholder="Find a paper by name" aria-label="Find a paper by name" autocomplete="off">
    <div id="plist">${papersList('')}</div>
    <div class="card"><h3>Don’t see your paper?</h3><p>Add any newspaper or news website, like your town’s paper.</p><a class="btn solid" href="#/add">Add a news source</a></div>`;
  $('#q').addEventListener('input', e => { $('#plist').innerHTML = papersList(e.target.value); });
}

function pageSource(id) {
  const s = srcById(id);
  if (!s) { location.hash = '#/papers'; return; }
  const signed = (S.signed || []).includes(s.id);
  view.innerHTML = `${topbar()}
    <button class="pill" data-act="back">‹ Back</button>
    <div style="display:flex;align-items:center;gap:1rem;margin:1.1rem 0 .4rem">${mono(s.mono, true)}
      <div><h1 class="page" style="margin:0">${esc(s.name)}</h1><div class="note">${s.paid ? 'Subscription newspaper' : s.custom ? 'Added by you' : 'Free to read'}</div></div></div>
    <div class="stack" style="margin-top:1rem">
      <button class="btn${isFav(s.id) ? ' solid' : ''}" data-act="fav" data-id="${esc(s.id)}" data-big="1">${isFav(s.id) ? '★ In My Favorites' : '☆ Add to My Favorites'}</button>
      <a class="btn" href="${esc(s.url)}" target="_blank" rel="noopener">${ICON.open} Open the ${esc(s.name.replace(/^The\s+/i, ''))} website</a>
    </div>
    ${s.paid ? `<div class="card">
      <h3>${signed ? '✓ You’re signed in' : 'Sign in just once'}</h3>
      ${signed ? `<p>Stories from ${esc(s.name)} will open with your subscription. If a story ever asks you to pay, open the website above and sign in again.</p>` : `
      <ol>
        <li>Tap <b>Open the website</b> above.</li>
        <li>Tap <b>Log In</b> on the newspaper’s page and type your email and password.</li>
        <li>When your phone asks <b>“Save password?”</b>, tap <b>Save</b>.</li>
        <li>Come back here and tap <b>I’m signed in</b>.</li>
      </ol>
      <p class="note">That’s it — you’ll stay signed in on this phone. For your safety, News Bundle never sees or stores your password. Your phone keeps it locked away for you.</p>`}
      <button class="btn${signed ? '' : ' solid'}" data-act="signed" data-id="${esc(s.id)}">${signed ? 'Mark as not signed in' : '✓ I’m signed in'}</button>
    </div>` : ''}
    ${readBtn('Read me these headlines')}
    ${section('Latest from ' + s.name, '<div id="l-src"></div>')}
    ${s.custom ? `<div class="foot"><button class="btn ghost" data-act="delsrc" data-id="${esc(s.id)}">Remove ${esc(s.name)} from News Bundle</button></div>` : ''}`;
  fill('l-src', () => sourceItems(s), 20, s.name, s.url);
}

function pageAdd() {
  view.innerHTML = `${topbar()}
    <button class="pill" data-act="back">‹ Back</button>
    <h1 class="page">Add a News Source</h1>
    <p class="lede">For example, your town’s newspaper or a favorite news website.</p>
    <form id="addform">
      <label class="field">Name of the paper<input name="name" required placeholder="The Springfield Gazette" autocomplete="off"></label>
      <label class="field">Its website address<input name="site" required placeholder="springfieldgazette.com" inputmode="url" autocapitalize="off" autocomplete="off"></label>
      <label class="check" style="margin-top:1rem"><input type="checkbox" name="paid"> I pay for a subscription to it</label>
      <details style="margin-top:.8rem"><summary class="note">For experts: news feed (RSS) address</summary>
        <label class="field">RSS address (optional)<input name="feed" placeholder="https://…/feed" inputmode="url" autocapitalize="off"></label></details>
      <button class="btn solid" style="margin-top:1.3rem">Add it</button>
    </form>`;
}

function pageListen(sub) {
  sub = sub === 'radio' ? 'radio' : 'podcasts';
  const seg = `<div class="seg" role="tablist"><a href="#/listen/podcasts" class="${sub === 'podcasts' ? 'on' : ''}" role="tab" aria-selected="${sub === 'podcasts'}">Podcasts</a><a href="#/listen/radio" class="${sub === 'radio' ? 'on' : ''}" role="tab" aria-selected="${sub === 'radio'}">Radio</a></div>`;
  if (sub === 'radio') {
    view.innerHTML = `${topbar()}<h1 class="page">Listen</h1>${seg}
      <p class="lede">Live news radio. Tap <b>Listen</b> to play or open a station.</p>
      ${RADIO.map(r => r.stream
        ? `<button class="tile" data-act="radio" data-id="${esc(r.id)}">${mono(r.mono)}<span class="txt"><b>${esc(r.name)}</b><small>${esc(r.about)}</small></span><span class="go">${ICON.play} Listen</span></button>`
        : `<a class="tile" href="${esc(r.url)}" target="_blank" rel="noopener">${mono(r.mono)}<span class="txt"><b>${esc(r.name)}</b><small>${esc(r.about)}</small></span><span class="go">Open ›</span></a>`).join('')}`;
    return;
  }
  view.innerHTML = `${topbar()}<h1 class="page">Listen</h1>${seg}
    <p class="lede">News you can listen to. Tap <b>Play</b> to hear the newest episode.</p>
    ${PODCASTS.map(p => `<div class="pod"><div class="pod-head">${mono(p.mono)}<div><b>${esc(p.name)}</b><small>${esc(p.by)} · ${esc(p.about)}</small></div></div>
      <div class="ep" id="ep-${p.id}">${p.feed ? '<span class="loading" style="padding:0">Finding the newest episode…</span>' : ''}</div>
      <div id="epb-${p.id}">${p.feed ? '' : `<a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener">${ICON.open} Open in Podcasts</a>`}</div></div>`).join('')}`;
  const queue = PODCASTS.filter(p => p.feed);
  const work = async () => {
    while (queue.length) {
      const p = queue.shift();
      try {
        const items = await getFeed(p.feed, 30);
        const ep = items.find(i => i.audio);
        if (!ep) throw 0;
        episodes[p.id] = { url: ep.audio, title: ep.title, show: p.name, art: ep.art, fallback: p.url };
        const e1 = document.getElementById('ep-' + p.id), e2 = document.getElementById('epb-' + p.id);
        if (e1) e1.innerHTML = `<b>${esc(ep.title)}</b><i>${esc([ago(ep.date), durWords(ep.dur)].filter(Boolean).join(' · '))}</i>`;
        if (e2) e2.innerHTML = `<div class="btn-row" style="margin:0"><button class="btn solid" data-act="play" data-id="${esc(p.id)}">${ICON.play} Play</button><a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener">More episodes</a></div>`;
      } catch (e) {
        const e1 = document.getElementById('ep-' + p.id), e2 = document.getElementById('epb-' + p.id);
        if (e1) e1.innerHTML = '';
        if (e2) e2.innerHTML = `<a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener">${ICON.open} Open this podcast</a>`;
      }
    }
  };
  work(); work(); work();
}

function pageWatch(sub) {
  sub = sub === 'youtube' ? 'youtube' : 'tv';
  const seg = `<div class="seg" role="tablist"><a href="#/watch/tv" class="${sub === 'tv' ? 'on' : ''}" role="tab" aria-selected="${sub === 'tv'}">TV News</a><a href="#/watch/youtube" class="${sub === 'youtube' ? 'on' : ''}" role="tab" aria-selected="${sub === 'youtube'}">YouTube</a></div>`;
  const where = S.city ? `${S.city} ${S.region || ''}`.trim() : '';
  const tile = (m, name, about, url, go) => `<a class="tile" href="${esc(url)}" target="_blank" rel="noopener">${mono(m)}<span class="txt"><b>${esc(name)}</b><small>${esc(about)}</small></span><span class="go">${go} ›</span></a>`;
  if (sub === 'youtube') {
    view.innerHTML = `${topbar()}<h1 class="page">Watch</h1>${seg}
      <p class="lede">News channels on YouTube. Each one opens in YouTube.</p>
      ${tile('LIVE', 'Live news right now', 'Newscasts streaming live on YouTube', 'https://www.youtube.com/results?search_query=news+live&sp=EgJAAQ%253D%253D', 'Watch')}
      ${where ? tile('▶', 'News from ' + S.city, 'Local news videos', 'https://www.youtube.com/results?search_query=' + encodeURIComponent(where + ' news'), 'Watch') : ''}
      ${YOUTUBE.map(y => tile(y.mono, y.name, 'YouTube channel', 'https://www.youtube.com/@' + y.handle, 'Watch')).join('')}`;
    return;
  }
  view.innerHTML = `${topbar()}<h1 class="page">Watch</h1>${seg}
    <p class="lede">Free live TV news. No cable needed — tap a channel to watch.</p>
    ${where ? tile('TV', 'Local TV news', 'Stations near ' + S.city, 'https://www.google.com/search?q=' + encodeURIComponent(where + ' local TV news live'), 'Watch') : ''}
    ${TV.map(t => tile(t.mono, t.name, t.about, t.url, 'Watch')).join('')}`;
}

function pageSettings(msg) {
  const sizes = [['1', 'Large'], ['2', 'Larger'], ['3', 'Largest']];
  const rates = [[0.75, 'Slow'], [0.9, 'Normal'], [1.05, 'Quicker']];
  view.innerHTML = `${topbar()}
    <button class="pill" data-act="back">‹ Back</button>
    <h1 class="page">Settings</h1>
    <form id="setform">
      <label class="field">My first name<input name="name" value="${esc(S.name || '')}" autocomplete="given-name"></label>
      <label class="field">Country<select name="country">${Object.entries(COUNTRIES).map(([k, v]) => `<option value="${k}"${k === S.country ? ' selected' : ''}>${v.n}</option>`).join('')}</select></label>
      <label class="field" id="codefield">${esc(C().label)}<input name="postal" value="${esc(S.postal || '')}" autocomplete="postal-code"></label>
      <label class="field" id="townfield" ${C().zp ? 'hidden' : ''}>Town or city<input name="town" value="${esc(S.town || '')}" autocomplete="address-level2"></label>
      ${msg ? `<p class="msg">${esc(msg)}</p>` : S.city ? `<p class="note">Your town: <b>${esc(placeLine())}</b></p>` : ''}
      <button class="btn solid" style="margin-top:1rem">Save</button>
    </form>
    ${section('Text Size', `<div class="choice">${sizes.map(([v, l]) => `<button data-act="size" data-v="${v}" aria-pressed="${S.size === v}" style="font-size:${0.8 + (+v) * 0.15}rem">${l}</button>`).join('')}</div>`)}
    ${section('Reading Voice Speed', `<div class="choice">${rates.map(([v, l]) => `<button data-act="rate" data-v="${v}" aria-pressed="${(S.rate || 0.9) === v}">${l}</button>`).join('')}</div>
      <button class="btn" style="margin-top:.6rem" data-act="testvoice">${ICON.speaker} Hear a sample</button>`)}
    ${section('Display', `
      <label class="check"><input type="checkbox" data-act="pics" ${S.pics !== false ? 'checked' : ''}> Show pictures next to headlines</label>
      <label class="check"><input type="checkbox" data-act="night" ${S.night ? 'checked' : ''}> Night reading (light text on dark)</label>`)}
    ${section('Share & Install', `<div class="stack" style="margin-top:.7rem">
      <button class="btn" data-act="share">${ICON.share} Share News Bundle with family and friends</button>
      <a class="btn" href="#/install">${ICON.home} Put News Bundle on my Home Screen</a></div>`)}
    ${section('Start Over', `<p class="note">This erases your name, town, favorites and settings from this phone.</p><button class="btn ghost" data-act="reset">Erase and start over</button>`)}`;
  $('#setform select').addEventListener('change', e => {
    const K = COUNTRIES[e.target.value];
    $('#codefield').firstChild.textContent = K.label;
    $('#codefield').hidden = !K.zp; $('#townfield').hidden = !!K.zp;
  });
  if (!C().zp) $('#codefield').hidden = true;
}

function pageInstall() {
  const ios = isIOS(), chromeIOS = /CriOS/.test(navigator.userAgent);
  const safari = `<div class="card" id="i-safari"><h3>iPhone or iPad — Safari</h3><ol>
      <li>Tap the <b>Share</b> button ${ICON.share.replace('<svg', '<svg style="width:1.2em;height:1.2em;vertical-align:-.2em"')} at the bottom of the screen. (On iPad it’s at the top.)</li>
      <li>Scroll down and tap <b>Add to Home Screen</b>. If you don’t see it, tap <b>More</b> or <b>Edit Actions</b> first.</li>
      <li>Tap <b>Add</b> in the top corner.</li></ol>
      <p class="note">News Bundle now has its own icon on your Home Screen, like any other app.</p></div>`;
  const chromeI = `<div class="card" id="i-chrome-ios"><h3>iPhone or iPad — Chrome</h3><ol>
      <li>Tap the <b>Share</b> button ${ICON.share.replace('<svg', '<svg style="width:1.2em;height:1.2em;vertical-align:-.2em"')} at the top right, next to the web address.</li>
      <li>Tap <b>Add to Home Screen</b>. You may need to scroll down to find it.</li>
      <li>Tap <b>Add</b>.</li></ol></div>`;
  const chromeA = `<div class="card" id="i-android"><h3>Android — Chrome</h3><ol>
      <li>Tap the <b>three dots ⋮</b> at the top right of Chrome.</li>
      <li>Tap <b>Add to Home screen</b> (or <b>Install app</b>).</li>
      <li>Tap <b>Install</b> or <b>Add</b>.</li></ol></div>`;
  const order = ios ? (chromeIOS ? [chromeI, safari, chromeA] : [safari, chromeI, chromeA]) : [chromeA, safari, chromeI];
  view.innerHTML = `${topbar()}
    <button class="pill" data-act="back">‹ Back</button>
    <h1 class="page">Put News Bundle on your Home Screen</h1>
    <p class="lede">${isStandalone() ? 'You’re already using News Bundle from your Home Screen. 👍' : 'Then you can open it with one tap, like any other app.'}</p>
    ${installEvt ? `<button class="btn solid" data-act="install">${ICON.home} Install News Bundle now</button>` : ''}
    ${order.join('')}
    <div class="stack"><button class="btn" data-act="share">${ICON.share} Share News Bundle with someone</button></div>`;
}

/* ================= onboarding ================= */
function pageWelcome(step, msg) {
  $('#tabs').hidden = true;
  if (step === 2) {
    const reg = C().reg;
    const ids = STARTERS[reg] || STARTERS.WORLD;
    view.innerHTML = `<div class="welcome"><h1 class="title bl">News Bundle</h1><div class="rules"></div></div>
      <h1 class="page">Pick your favorite papers</h1>
      <p class="lede">Check the ones you like to read. They’ll be one tap away. You can change these anytime.</p>
      <form id="pickform">${ids.map(srcById).filter(Boolean).map(s => `<label class="check"><input type="checkbox" name="f" value="${esc(s.id)}"> ${mono(s.mono)} ${esc(s.name)}${s.paid ? ' <span class="tag">Subscription</span>' : ''}</label>`).join('')}
      <button class="btn solid" style="margin-top:1.3rem">Done — show me the news</button></form>`;
    return;
  }
  const cc = (S && S.country) || guessCountry();
  const K = COUNTRIES[cc];
  view.innerHTML = `<div class="welcome"><h1 class="title bl">News Bundle</h1><div class="rules"></div>
    <p class="greet os">Welcome!</p><p class="sub">Let’s set up your newspaper. It only takes a moment.</p></div>
    <form id="welform">
      <label class="field">What is your first name?<input name="name" required autocomplete="given-name" value="${esc((S && S.name) || '')}"></label>
      <label class="field">Country<select name="country">${Object.entries(COUNTRIES).map(([k, v]) => `<option value="${k}"${k === cc ? ' selected' : ''}>${v.n}</option>`).join('')}</select></label>
      <label class="field" id="codefield" ${K.zp ? '' : 'hidden'}>Your ${esc(K.label)}<input name="postal" inputmode="${cc === 'US' || cc === 'AU' || cc === 'NZ' || cc === 'IN' ? 'numeric' : 'text'}" autocomplete="postal-code"></label>
      <label class="field" id="townfield" ${K.zp ? 'hidden' : ''}>Your town or city<input name="town" autocomplete="address-level2"></label>
      ${msg ? `<p class="msg">${esc(msg)}</p>` : ''}
      <p class="note">We use this to show news and weather from your area first. It stays on this phone.</p>
      <button class="btn solid" style="margin-top:.6rem">Continue</button>
    </form>`;
  $('#welform select').addEventListener('change', e => {
    const k = COUNTRIES[e.target.value];
    $('#codefield').firstChild.textContent = 'Your ' + k.label;
    $('#codefield').hidden = !k.zp; $('#townfield').hidden = !!k.zp;
  });
}

/* ================= router ================= */
function route() {
  stopSpeak();
  if (!S || !S.done) { pageWelcome(S && S.name ? (S.step || 1) : 1); return; }
  $('#tabs').hidden = false;
  const [p, a] = (location.hash.replace(/^#\/?/, '') || 'today').split('/');
  const tab = { today: 'today', local: 'local', papers: 'papers', source: 'papers', add: 'papers', listen: 'listen', watch: 'watch' }[p] || '';
  $$('#tabs a').forEach(x => x.dataset.tab === tab ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  ({ today: pageToday, local: pageLocal, papers: pagePapers, source: () => pageSource(a), add: pageAdd, listen: () => pageListen(a), watch: () => pageWatch(a), settings: () => pageSettings(), install: pageInstall }[p] || pageToday)();
  window.scrollTo(0, 0);
  applyLook();
}
window.addEventListener('hashchange', route);

/* ================= events ================= */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  if (b.tagName === 'INPUT') return; // checkboxes handled on change
  switch (act) {
    case 'fav': {
      e.preventDefault();
      const s = srcById(id); if (!s) return;
      S.favs = S.favs || [];
      if (isFav(id)) { S.favs = S.favs.filter(x => x !== id); toast(s.name + ' removed from My Favorites'); }
      else { S.favs.push(id); toast('★ ' + s.name + ' added to My Favorites'); }
      save();
      if (b.dataset.big) { b.classList.toggle('solid', isFav(id)); b.textContent = isFav(id) ? '★ In My Favorites' : '☆ Add to My Favorites'; }
      else $$(`.star[data-id="${CSS.escape(id)}"]`).forEach(x => { x.setAttribute('aria-pressed', isFav(id)); });
      break;
    }
    case 'signed': {
      S.signed = S.signed || [];
      S.signed = S.signed.includes(id) ? S.signed.filter(x => x !== id) : S.signed.concat(id);
      save(); pageSource(id); break;
    }
    case 'delsrc': {
      const s = srcById(id);
      if (s && confirm('Remove ' + s.name + ' from News Bundle?')) {
        S.custom = (S.custom || []).filter(x => x.id !== id); S.favs = (S.favs || []).filter(x => x !== id); save(); location.hash = '#/papers';
      }
      break;
    }
    case 'read': readView(); break;
    case 'retry': route(); break;
    case 'back': history.length > 1 ? history.back() : (location.hash = '#/today'); break;
    case 'share': shareApp(); break;
    case 'install': if (installEvt) { installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; pageInstall(); }); } break;
    case 'play': if (episodes[id]) playAudio(episodes[id]); break;
    case 'radio': { const r = RADIO.find(x => x.id === id); if (r) playAudio({ url: r.stream, title: r.name, show: 'Live radio', fallback: r.url }); break; }
    case 'pp': if (audio.paused) audio.play().catch(() => {}); else audio.pause(); break;
    case 'back15': skip(-15); break;
    case 'fwd30': skip(30); break;
    case 'pclose': closePlayer(); break;
    case 'size': S.size = b.dataset.v; save(); applyLook(); pageSettings(); break;
    case 'rate': S.rate = +b.dataset.v; save(); pageSettings(); break;
    case 'testvoice': {
      if (!('speechSynthesis' in window)) return toast('Sorry, this phone can’t read aloud.');
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(`${greetWord()}, ${S.name || 'friend'}. This is how News Bundle will read your headlines.`); u.rate = S.rate || 0.9; speechSynthesis.speak(u); break;
    }
    case 'reset':
      if (confirm('Erase your name, town, favorites and settings and start over?')) {
        closePlayer(); try { Object.keys(localStorage).filter(k => k.startsWith('pb_')).forEach(k => localStorage.removeItem(k)); } catch (err) {}
        S = null; location.hash = ''; route();
      }
      break;
  }
});
document.addEventListener('change', e => {
  const act = e.target.dataset.act;
  if (act === 'pics') { S.pics = e.target.checked; save(); toast(S.pics ? 'Pictures on' : 'Pictures off'); }
  if (act === 'night') { S.night = e.target.checked; save(); applyLook(); }
});
document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  const btn = f.querySelector('button.solid:last-of-type') || f.querySelector('button');
  if (f.id === 'welform' || f.id === 'setform') {
    const name = (d.name || '').trim();
    if (!name && f.id === 'welform') return;
    const cc = d.country || 'US', K = COUNTRIES[cc];
    const postal = (d.postal || '').trim(), town = (d.town || '').trim();
    const changed = !S || cc !== S.country || postal !== (S.postal || '') || town !== (S.town || '');
    S = Object.assign(S || { favs: [], signed: [], custom: [], size: '1', pics: true, night: false, rate: 0.9 }, { name, country: cc, postal: K.zp ? postal : '', town: K.zp ? '' : town });
    let msg = '';
    if (changed && (postal || town)) {
      if (btn) { btn.disabled = true; btn.textContent = 'Finding your town…'; }
      const p = await lookupPlace(cc, K.zp ? postal : '', K.zp ? '' : town);
      if (p) { Object.assign(S, p); store.del('wx'); }
      else { msg = `We couldn’t find that ${K.zp ? K.label : 'town'}. Please check it and try again.`; S.city = ''; S.lat = null; }
    } else if (changed) { S.city = ''; S.region = ''; S.lat = null; }
    save();
    if (f.id === 'welform') {
      if (msg) { pageWelcome(1, msg); const inp = $('#welform [name=postal]'); if (inp) inp.value = postal; const tn = $('#welform [name=town]'); if (tn) tn.value = town; return; }
      S.step = 2; save(); pageWelcome(2);
    } else {
      if (msg) { pageSettings(msg); return; }
      toast('Saved'); pageSettings();
    }
    return;
  }
  if (f.id === 'pickform') {
    S.favs = new FormData(f).getAll('f'); S.done = true; delete S.step; save();
    location.hash = '#/today'; route();
    return;
  }
  if (f.id === 'addform') {
    const name = (d.name || '').trim();
    let site = (d.site || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');
    if (!name || !site) return;
    const words = name.replace(/^the\s+/i, '').split(/\s+/).filter(Boolean);
    const src = {
      id: 'c' + Date.now().toString(36), name, site, url: 'https://' + site, custom: true,
      mono: (words.length > 1 ? words.slice(0, 3).map(w => w[0]).join('') : words[0].slice(0, 3)).toUpperCase(),
      paid: !!d.paid, feed: (d.feed || '').trim() || undefined, group: 'MINE'
    };
    S.custom = (S.custom || []).concat(src); S.favs = (S.favs || []).concat(src.id); save();
    toast('★ ' + name + ' added to your Papers and Favorites');
    location.hash = '#/source/' + src.id;
  }
});

/* ================= look & start ================= */
function applyLook() {
  const h = document.documentElement;
  h.dataset.size = (S && S.size) || '1';
  if (S && S.night) h.dataset.theme = 'night'; else delete h.dataset.theme;
  $('meta[name="theme-color"]').setAttribute('content', S && S.night ? '#14130F' : '#F4EFE3');
  requestAnimationFrame(() => { const n = $('#tabs'); if (n && !n.hidden) document.documentElement.style.setProperty('--navh', n.querySelector('.in').offsetHeight + 'px'); });
}
window.addEventListener('resize', applyLook);
applyLook();
route();
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
