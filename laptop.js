// mariOS laptop for Blogger: loads laptop.css, then builds the laptop in #mosHome.
// pictures named in settings.js without a full link are found next to this file.
(function () {
'use strict';
var ME = document.currentScript, BASE = ME && ME.src ? ME.src.replace(/[^\/?#]*([?#].*)?$/, '') : '';
function fixLinks(o) {
  Object.keys(o).forEach(function (k) {
    var v = o[k];
    if (typeof v === 'string') { var t = v.trim(); if (t && !/^(https?:|data:|\/\/|#)/i.test(t) && /\.(png|webp|jpe?g|gif|svg)$/i.test(t)) { o[k] = BASE + t; } }
    else if (v && typeof v === 'object') { fixLinks(v); }
  });
}
var started = false;
function start() { if (started) { return; } started = true; if (window.mariOSSettings) { fixLinks(window.mariOSSettings); } mariOS(); }
var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = BASE + 'laptop.css';
css.onload = start; css.onerror = start; setTimeout(start, 5000);
document.head.appendChild(css);

function mariOS() {
// pixel icons
var PAL = { k: '#4a2a3a', w: '#ffffff', c: '#fff4e8', p: '#f7a6c8', P: '#e0478e', m: '#8e2553', g: '#9ccc65', G: '#558b2f', y: '#ffd54f', o: '#f4a340',
  b: '#b3e0fa', B: '#3d85c6', s: '#d9d9e0', S: '#8a8a96', r: '#e8434f', n: '#9a6a46', l: '#d7b8ef', t: '#c4a4b4' };
var PIX = {
  txt: ['..kkkkkkkkk...', '..kwwwwwwwkk..', '..kwwwwwwwkwk.', '..kwtttttwkkkk', '..kwwwwwwwwwwk', '..kwtttttttwwk', '..kwwwwwwwwwwk', '..kwttttttwwwk', '..kwwwwwwwwwwk', '..kwtttttttwwk', '..kwwwwwwwwwwk', '..kwtttttwwwwk', '..kwwwwwwwwwwk', '..kkkkkkkkkkkk'],
  img: ['..kkkkkkkkk...', '..kwwwwwwwkk..', '..kwwwwwwwkwk.', '..kwbbbbbbkkkk', '..kwbbbbbyybwk', '..kwbbbbbyybwk', '..kwbbbbbbbbwk', '..kwbbbgbbbbwk', '..kwbbgggbbbwk', '..kwbgggggpbwk', '..kwggggggppwk', '..kwwwwwwwwwwk', '..kwwwwwwwwwwk', '..kkkkkkkkkkkk'],
  other: ['..kkkkkkkkk...', '..kwwwwwwwkk..', '..kwwwwwwwkwk.', '..kwwwwwwwkkkk', '..kwwwppppwwwk', '..kwwpPwwPPwwk', '..kwwwwwwPPwwk', '..kwwwwwPPwwwk', '..kwwwwPPwwwwk', '..kwwwwPPwwwwk', '..kwwwwwwwwwwk', '..kwwwwPPwwwwk', '..kwwwwwwwwwwk', '..kkkkkkkkkkkk'],
  search: ['..kkkk......', '.kbbbbk.....', 'kbwbbbbk....', 'kbwbbbbk....', 'kbbbbbbk....', 'kbbbbbbk....', '.kbbbbk.....', '..kkkkSk....', '......kSk...', '.......kSk..', '........kSk.', '.........kk.'],
  home: ['.......kk.......', '......kPPk..kk..', '.....kPPPPk.kk..', '....kPPPPPPkkk..', '...kPPPPPPPPk...', '..kPPPPPPPPPPk..', '.kkkkkkkkkkkkkk.', '..kcccccccccck..', '..kcbbkccnnnck..', '..kcbbkccnnnck..', '..kckkkccnnnck..', '..kcccccnnnnck..', '..kkkkkkkkkkkk..'],
  star: ['......kk......', '.....kyyk.....', '.....kyyk.....', 'kkkkkyyyykkkkk', 'kyyyyyyyyyyyyk', '.kyyyyyyyyyyk.', '..kyyyyyyyyk..', '...kyyyyyyk...', '...kyyyyyyk...', '..kyyykkyyyk..', '..kyykk.kkyyk.', '.kyk......kyk.', '.kk........kk.'],
  heart: ['.kkk....kkk.', 'kpppk..kpppk', 'kpwppkkppppk', 'kpwppppppPPk', 'kppppppppPPk', '.kppppppPPk.', '..kppppPPk..', '...kppPPk...', '....kPPk....', '.....kk.....'],
  heart0: ['.kkk....kkk.', 'kwwwk..kwwwk', 'kwwwwkkwwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', '.kwwwwwwwwk.', '..kwwwwwwk..', '...kwwwwk...', '....kwwk....', '.....kk.....'],
  pencil: ['............kk', '...........kmk', '..........kyyk', '.........kyyk.', '........kyyk..', '.......kyyk...', '......kyyk....', '.....kyyk.....', '....kyyk......', '...kcyk.......', '..kccck.......', '..kcck........', '.kkck.........', '.kkk..........'],
  brush: ['.............kk', '............knk', '...........knk.', '..........knk..', '.........knk...', '........kssk...', '.......kssk....', '......kssk.....', '.....kPPk......', '....kPPPk......', '...kPPPk.......', '..kPPPk........', '.kPPk..........', '.kk............'],
  eraser: ['......kkkkkkkk', '.....kpppppppk', '....kpppppppkk', '...kpppppppkwk', '..kpppppppkwwk', '.kkkkkkkkkwwk.', '.kwwwwwwwkwk..', '.kwwwwwwwkk...', '.kkkkkkkkk....'],
  bucket: ['....kk.........', '...k..k........', '...k..kk.......', '..kkkkwwkk.....', '.kwwwwwwwwk....', 'kwwwwwwwwwwk...', 'kwwwwwwwwwwwkP.', '.kwwwwwwwwwkPPP', '..kwwwwwwwk.PPP', '...kwwwwwk...P.', '....kwwwk......', '.....kkk.......'],
  dropper: ['...........kk.', '..........kkkk', '.........kkkkk', '........kkkkk.', '.......kssk...', '......kbbsk...', '.....kbbbk....', '....kbbbk.....', '...kbbbk......', '..kbbbk.......', '.kbbk.........', 'kkk...........', 'k.............'],
  line: ['............kk', '...........kk.', '..........kk..', '.........kk...', '........kk....', '.......kk.....', '......kk......', '.....kk.......', '....kk........', '...kk.........', '..kk..........', '.kk...........', 'kk............'],
  rect: ['kkkkkkkkkkkkk', 'k...........k', 'k...........k', 'k...........k', 'k...........k', 'k...........k', 'k...........k', 'k...........k', 'kkkkkkkkkkkkk'],
  ellipse: ['....kkkkkk....', '..kk......kk..', '.k..........k.', 'k............k', 'k............k', 'k............k', '.k..........k.', '..kk......kk..', '....kkkkkk....'],
  select: ['kk.kk.kk.kk.k', 'k...........k', '.............', 'k...........k', 'k...........k', '.............', 'k...........k', 'k...........k', '.............', 'kk.kk.kk.kk.k'],
  text: ['....kkk....', '....kkk....', '...kk.kk...', '...kk.kk...', '..kk...kk..', '..kk...kk..', '.kkkkkkkkk.', '.kk.....kk.', 'kk.......kk', 'kk.......kk', 'kkk.....kkk'],
  spray: ['.........P.P.', '...kk...P.P.P', '..kssk...P.P.', '..kkkk.......', '.kPPPPk......', '.kPwPPk......', '.kPwPPk......', '.kPwPPk......', '.kPPPPk......', '.kPPPPk......', '.kPPPPk......', '.kkkkkk......'],
  stamp: ['...kkkkkk...', '...knnnnk...', '...knnnnk...', '....knnk....', '....knnk....', '....knnk....', '.kkkkkkkkkk.', 'kssssssssssk', 'kSSSSSSSSSSk', 'kkkkkkkkkkkk', '.PPPPPPPPPP.'],
  notepad: ['kkkkkkkkkkk', 'kbkbkbkbkbk', 'kwwwwwwwwwk', 'kwtttttttwk', 'kwwwwwwwwwk', 'kwtttttttwk', 'kwwwwwwwwwk', 'kwtttttwwwk', 'kwwwwwwwwwk', 'kwttttttwwk', 'kwwwwwwwwwk', 'kkkkkkkkkkk'],
  viewer: ['kkkkkkkkkkkkkk', 'knnnnnnnnnnnnk', 'knbbbbbbbbyynk', 'knbbbbbbbbyynk', 'knbbbbbbbbbbnk', 'knbbbbgbbbbbnk', 'knbbbgggbbpbnk', 'knbbgggggppbnk', 'kngggggggggpnk', 'knnnnnnnnnnnnk', 'kkkkkkkkkkkkkk'],
  speaker: ['......k.....', '.....kk...k.', '....ksk....k', 'kkkkssk..k.k', 'ksssssk...kk', 'ksssssk...kk', 'ksssssk...kk', 'kkkkssk..k.k', '....ksk....k', '.....kk...k.', '......k.....'],
  signal: ['..........GG', '..........GG', '.......GG.GG', '.......GG.GG', '....GG.GG.GG', '....GG.GG.GG', '.GG.GG.GG.GG', '.GG.GG.GG.GG', 'GGG.GG.GG.GG'],
  warn: ['......kk......', '.....kyyk.....', '.....kyyk.....', '....kyyyyk....', '....kykkyk....', '...kyykkyyk...', '...kyykkyyk...', '..kyyykkyyyk..', '..kyyyyyyyyk..', '.kyyyykkyyyyk.', '.kyyyykkyyyyk.', 'kyyyyyyyyyyyyk', 'kkkkkkkkkkkkkk'],
  ask: ['...kkkkkk...', '.kkpppppPkk.', 'kppppkkpppPk', 'kpppkppkpppk', 'kppppppkpppk', 'kpppppkppppk', 'kppppkpppppk', 'kppppkpppppk', 'kppppppppppk', 'kppppkpppppk', '.kkppppppkk.', '...kkkkkk...'],
  views: ['kkkkk.kkkkk', 'kpppk.kbbbk', 'kpppk.kbbbk', 'kkkkk.kkkkk', '...........', 'kkkkk.kkkkk', 'kgggk.kyyyk', 'kgggk.kyyyk', 'kkkkk.kkkkk'],
  page: ['kkkkkkkk...', 'kwwwwwwkk..', 'kwbbbbwkwk.', 'kwbwwbwkkkk', 'kwbbbbwwwwk', 'kwwwwwwwwwk', 'kwtttttttwk', 'kwwwwwwwwwk', 'kwtttttwwwk', 'kwwwwwwwwwk', 'kkkkkkkkkkk'],
  globe: ['...kkkkk...', '.kkbgbbbkk.', 'kbbggbbgbbk', 'kbgggbggbbk', 'kbbggbbbbbk', 'kbbbgbbbggk', 'kbbbbbbgggk', 'kbbgbbbbggk', '.kkbbbbbkk.', '...kkkkk...'],
  restore: ['.....k......', '....kk......', '...kgkkkkk..', '..kgggggggk.', '...kgkkkkgk.', '....kk...kgk', '.....k...kgk', '.........kgk', '....kkkkkgk.', '....kgggggk.', '....kkkkkk..'],
  del: ['kk......kk', 'krk....krk', '.krk..krk.', '..krkkrk..', '...krrk...', '...krrk...', '..krkkrk..', '.krk..krk.', 'krk....krk', 'kk......kk'],
  props: ['kkkkkkkkk..', 'kwwwwwwwk..', 'kwtttttwk..', 'kwwwwwwwk..', 'kwttttkkkkk', 'kwwwwkgggGk', 'kwtttkgGGGk', 'kwwwwkGgggk', 'kkkkkkkkkkk'],
  sparkle: ['......P......', '......P......', '.....PwP.....', '.....PwP.....', '....PwwwP....', 'PPPPwwwwwPPPP', '....PwwwP....', '.....PwP.....', '.....PwP.....', '......P......', '......P......']
};
var GLY = {
  left: ['...w...', '..ww...', '.wwwwww', 'wwwwwww', '.wwwwww', '..ww...', '...w...'],
  up: ['...w...', '..www..', '.wwwww.', 'wwwwwww', '..www..', '..www..', '..www..'],
  x: ['w.....w', '.w...w.', '..w.w..', '...w...', '..w.w..', '.w...w.', 'w.....w'],
  power: ['...w...', '.w.w.w.', 'w..w..w', 'w..w..w', 'w.....w', '.w...w.', '..www..'],
  refresh: ['..wwww.', '.w...ww', 'w...www', 'w......', 'w.....w', '.w...w.', '..www..']
};
function mapDraw(map, size, pal) {
  var c = document.createElement('canvas'), h = map.length, w = 0, i, j;
  for (i = 0; i < h; i++) { w = Math.max(w, map[i].length); }
  c.width = c.height = size; var g = c.getContext('2d');
  var ox = Math.floor((size - w) / 2), oy = Math.floor((size - h) / 2);
  for (i = 0; i < h; i++) { for (j = 0; j < map[i].length; j++) { var ch = map[i].charAt(j); if (ch !== '.' && (pal || PAL)[ch]) { g.fillStyle = (pal || PAL)[ch]; g.fillRect(ox + j, oy + i, 1, 1); } } }
  return c;
}
function roundBtn(col, glyph, flip) {
  var c = document.createElement('canvas'); c.width = c.height = 16; var g = c.getContext('2d'), x, y;
  var cols = { pink: ['#ffd0e4', '#f06aa6', '#b8306f'], lime: ['#e6f9b8', '#8cc63f', '#4d7f1c'], red: ['#ffc2b8', '#e8584a', '#9c2b2b'], blue: ['#d8eeff', '#5aa0e0', '#2a5f9c'] }[col];
  for (y = 0; y < 16; y++) { for (x = 0; x < 16; x++) {
    var d = Math.sqrt((x + .5 - 8) * (x + .5 - 8) + (y + .5 - 8) * (y + .5 - 8));
    if (d > 7.6) { continue; }
    g.fillStyle = d > 6.6 ? cols[2] : (y < 6 ? cols[0] : cols[1]);
    if (d <= 6.6 && y >= 6 && y < 8) { g.fillStyle = x % 2 ? cols[1] : cols[0]; }
    g.fillRect(x, y, 1, 1);
  } }
  var m = GLY[glyph]; g.fillStyle = '#ffffff';
  for (y = 0; y < 7; y++) { for (x = 0; x < 7; x++) { if (m[y].charAt(flip ? 6 - x : x) === 'w') { g.fillRect(4.5 + x | 0, 4 + y, 1, 1); } } }
  return c;
}
var ROLE = { help: 'ask', alert_info: 'heart', start_laptop_view: 'views', forward: 'fwd', favourites: 'star', internet_zone: 'globe', heading_sparkle: 'sparkle', fav_on: 'heart', fav_off: 'heart0',
  up: 'upbtn', empty_bin: 'del', restore_all: 'restore', reset_bin: 'refresh', text_file: 'txt', image_file: 'img', other_file: 'other', properties: 'props',
  picture_viewer: 'viewer', zoom_in: 'search', zoom_out: 'search',
  tool_select: 'select', tool_eraser: 'eraser', tool_fill: 'bucket', tool_picker: 'dropper', tool_pencil: 'pencil', tool_brush: 'brush', tool_airbrush: 'spray',
  tool_text: 'text', tool_line: 'line', tool_rectangle: 'rect', tool_ellipse: 'ellipse', tool_stamp: 'stamp', tool_magnifier: 'search',
  volume: 'speaker', network: 'signal', shut_down: 'power', start_wallpaper: 'img', start_screen_view: 'views', start_reset: 'refresh',
  alert_warning: 'warn', alert_question: 'ask', alert_heart: 'heart',
  ie_adoptme: 'heart', ie_quizzes: 'ask', ie_surf: 'globe', ie_graphics: 'img', ie_news: 'star', ie_star: 'star', ie_lucky: 'sparkle', ie_page: 'page' };
var CUSTOM = (window.mariOSSettings && window.mariOSSettings.icons) || {};
var SHEETMAP = {'text_file':['files',485.12,363.84,3.633,6.636],'page':['files',485.12,363.84,3.633,6.636],'image_file':['files',483.44,362.58,34.937,6.642],'other_file':['files',483.44,362.58,66.457,6.642],'properties':['files',483.44,362.58,98.064,6.642],'notepad':['files',481.77,361.33,3.462,50.828],'picture_viewer':['files',465.65,349.24,34.038,52.258],'restore_all':['files',500.83,375.62,3.49,95.051],'empty_bin':['files',541.75,406.32,34.713,93.605],'zoom_in':['files',491.98,368.99,64.345,94.778],'zoom_out':['files',491.98,368.99,64.345,94.778],'views':['files',486.82,365.12,96.673,95.209],'back':['nav',592.02,252.4,2.804,11.276],'forward':['nav',590.13,251.6,26.371,11.194],'refresh':['nav',566.6,241.56,49.81,9.267],'home':['nav',553.03,235.78,73.925,7.489],'favourites':['nav',568.34,242.31,98.136,8.94],'go':['nav',588.25,250.8,2.867,91.426],'up':['nav',588.25,250.8,26.199,90.309],'help':['nav',579.03,246.87,49.811,92.484],'fav_on':['nav',580.85,247.64,73.675,93.623],'fav_off':['nav',553.03,235.78,98.137,95.798],'shut_down':['system',508.14,381.11,4.129,6.931],'volume':['system',511.88,383.91,34.723,7.478],'network':['system',523.42,392.57,95.161,7.436],'laptop_laptop_view':['system',475.19,356.39,3.423,50.448],'start_laptop_view':['system',475.19,356.39,3.423,50.448],'laptop_screen_view':['system',459.51,344.63,34.244,50.324],'start_screen_view':['system',459.51,344.63,34.244,50.324],'start_wallpaper':['system',458.0,343.5,65.55,50.13],'start_reset':['system',517.59,388.19,95.196,50.186],'reset_bin':['system',517.59,388.19,95.196,50.186],'alert_warning':['system',473.57,355.18,2.987,94.473],'alert_info':['system',499.04,374.28,34.238,94.042],'alert_question':['system',497.25,372.94,64.652,94.288],'internet_zone':['system',497.25,372.94,95.643,94.288]};
['tool_select', 'tool_eraser', 'tool_fill', 'tool_picker', 'tool_pencil', 'tool_brush', 'tool_airbrush', 'tool_text', 'tool_line', 'tool_rectangle', 'tool_ellipse', 'tool_stamp', 'tool_magnifier'].forEach(function (r, i, all) { SHEETMAP[r] = ['tools', all.length * 100, 100, i / (all.length - 1) * 100, 0]; });
SHEETMAP.folder = ['files', 482.67, 362, 65.462, 51.527]; SHEETMAP.folder_open = ['files', 482.67, 362, 97.169, 51.527];
// internet sheet: 512 px cells, cropped 48 px inside each cell edge
['ie_adoptme', 'ie_quizzes', 'ie_surf', 'ie_graphics', 'ie_news', 'ie_star', 'ie_lucky', 'ie_page'].forEach(function (r, i) { SHEETMAP[r] = ['internet', 2048 / 416 * 100, 1024 / 416 * 100, ((i % 4) * 512 + 48) / (2048 - 416) * 100, (Math.floor(i / 4) * 512 + 48) / (1024 - 416) * 100]; });
var SHEETS = (window.mariOSSettings && window.mariOSSettings.sheets) || {}, SHEETCSS = null, SHEETDONE = {};
function trimU(u) { return u == null ? '' : String(u).replace(/^[\s'"`]+|[\s'"`]+$/g, ''); }
function sprite(role) {
  var m = SHEETMAP[role], url = m && trimU(SHEETS[m[0]]); if (!url) { return ''; }
  var ph = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22%3E%3Ctitle%3E' + role + '%3C/title%3E%3C/svg%3E';
  if (!SHEETDONE[role]) {
    SHEETDONE[role] = 1;
    if (!SHEETCSS) { SHEETCSS = document.createElement('style'); document.head.appendChild(SHEETCSS); }
    SHEETCSS.appendChild(document.createTextNode('img[src="' + ph + '"]{background:url("' + url.replace(/"/g, '%22') + '") ' + m[3] + '% ' + m[4] + '% / ' + m[1] + '% ' + m[2] + '% no-repeat !important;background-origin:content-box !important;background-clip:content-box !important;image-rendering:auto !important}\n'));
  }
  return ph;
}
function custom(role) { return trimU(CUSTOM[role]) || sprite(role); }
var ICONS = {};
function icon(name) {
  var cu = custom(name); if (cu) { return cu; }
  if (ROLE[name]) { name = ROLE[name]; }
  if (ICONS[name]) { return ICONS[name]; }
  var c, sp = { back: ['pink', 'left'], fwd: ['pink', 'left', 1], go: ['lime', 'left', 1], upbtn: ['lime', 'up'], power: ['red', 'power'], refresh: ['lime', 'refresh'] }[name];
  c = sp ? roundBtn(sp[0], sp[1], sp[2]) : mapDraw(PIX[name] || PIX.other, 16);
  return (ICONS[name] = c.toDataURL());
}
function ico(name, cls) { return '<img class="mos-px' + (cls ? ' ' + cls : '') + '" src="' + icon(name) + '" alt="">'; }

// setup
var CFG = window.mariOSSettings, home = document.getElementById('mosHome');
if (!home) { return; }
if (!CFG) { home.innerHTML = '<p class="mos-oops">mariOS can&#39;t start: settings.js did not load, or it has a typo. check that every piece of text is wrapped in backticks and every { } block ends with a comma.<\/p>'; return; }
function clean(v) { return String(v == null ? '' : v).replace(/^[\s'"`]+|[\s'"`]+$/g, ''); }
function txt(v) { return String(v == null ? '' : v).replace(/^\s*\n|\n\s*$/g, ''); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/[<]/g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); }
function h(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
var ART = {}, missing = [];
['closed', 'keyboard', 'screen', 'wallpaper', 'logo', 'binFull', 'binEmpty', 'paint', 'ie'].forEach(function (k) { ART[k] = clean(CFG.art[k]); if (!ART[k]) { missing.push(k); } });
if (missing.length) { home.innerHTML = '<p class="mos-oops">mariOS needs its pictures: paste the image links for ' + missing.join(', ') + ' into the SETTINGS.<\/p>'; return; }
var AL = CFG.align || {}, NAME = clean(CFG.user) || 'mari', BR = CFG.brand || {};
['boot', 'bye', 'welcome', 'startPic', 'startBtn', 'ieLoad'].forEach(function (k) { ART[k] = clean(BR[k]) || ART.logo; });
function num(v, d) { v = parseFloat(v); return isFinite(v) ? v : d; }
var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

// saved state
var KEY = 'mariOS.v1', WKEY = 'mariOS.v1.wall', ST;
function loadST() { var s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} s = s || {}; s.icons = s.icons || {}; s.marks = Array.isArray(s.marks) ? s.marks : []; delete s.favs; s.gone = s.gone || {}; s.out = s.out || {}; return s; }
ST = loadST();
function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
var userWall = null; try { userWall = localStorage.getItem(WKEY); } catch (e) {}

// sidebar
var sideW = clamp(num(CFG.sidebarWidth, 230), 80, 600);
home.innerHTML = '<div class="mos-side" role="button" tabindex="0" aria-label="open mari&#39;s laptop" style="width:' + sideW + 'px"><img class="mos-closedimg" src="' + esc(ART.closed) + '" alt="mari&#39;s laptop" draggable="false"><\/div>';
var side = $('.mos-side', home), sideImg = $('.mos-closedimg', home);
var GEMS = [[54.4, 80.4], [56.2, 85], [59.6, 87.4], [62.6, 84.5], [64.2, 79.2], [66.5, 83], [69.8, 81.1], [72.5, 84.5], [76.4, 84], [90.6, 66.6], [91.6, 58], [94.2, 50.2], [96.8, 57], [95.5, 61.8], [93.5, 72.4], [91.9, 76.3]];
var twTimer = null;
function twinkle() {
  var g = GEMS[Math.random() * GEMS.length | 0], s = document.createElement('i');
  s.className = 'mos-tw'; s.style.left = g[0] + '%'; s.style.top = g[1] + '%';
  if (custom('sidebar_sparkle')) { s.classList.add('mos-twimg'); s.style.backgroundImage = 'url("' + custom('sidebar_sparkle') + '")'; }
  side.appendChild(s);
  setTimeout(function () { s.remove(); }, 900);
}
side.addEventListener('mouseenter', function () { if (RM) { return; } twinkle(); twinkle(); clearInterval(twTimer); twTimer = setInterval(twinkle, 260); });
side.addEventListener('mouseleave', function () { clearInterval(twTimer); });
side.addEventListener('click', function () { openLaptop(); });
side.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLaptop(); } });

// open laptop
var pwr, partsOp = 1, root, ov, stage, kbImg, lid, front, back, bezelImg, OS, ctl, G = null;
var cam = { tx: 0, ty: 0, s: 1 }, ang = 180, state = 'closed', screenMode = false, booted = false, anim = null;
function loadImg(src) { return new Promise(function (res) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; }); }
var imgsReady = null;
function preload() { return imgsReady || (imgsReady = Promise.all([loadImg(ART.keyboard), loadImg(ART.screen), loadImg(ART.closed)])); }
side.addEventListener('pointerenter', preload, { once: true });

function build(im) {
  var KW = im[0] ? im[0].naturalWidth : 2172, KH = im[0] ? im[0].naturalHeight : 724;
  var SWn = im[1] ? im[1].naturalWidth : 1553, SHn = im[1] ? im[1].naturalHeight : 1013;
  var CWn = im[2] ? im[2].naturalWidth : 1518, CHn = im[2] ? im[2].naturalHeight : 1036;
  var BW = KW * num(AL.screenW, 78) / 100, BH = BW * SHn / SWn, hinge = BH * num(AL.hingeScr, 99.3) / 100;
  var lidX = (KW - BW) / 2 + KW * num(AL.screenX, 0) / 100;
  var kbTop = hinge - KH * num(AL.hingeKb, 2.2) / 100 + KH * num(AL.kbY, 0) / 100, kbX = KW * num(AL.kbX, 0) / 100;
  var dl = num(AL.dl, 5.92), dt = num(AL.dt, 9.58), dr = num(AL.dr, 94.14), db = num(AL.db, 89.54);
  var dispW = BW * (dr - dl) / 100, dispH = BH * (db - dt) / 100, W0 = 800, H0 = Math.round(W0 * dispH / dispW);
  G = { KW: KW, KH: KH, BW: BW, BH: BH, hinge: hinge, lidX: lidX, kbTop: kbTop, kbX: kbX, SW: KW, SH: Math.max(kbTop + KH, BH),
    osX: BW * dl / 100, osY: BH * dt / 100, k: dispW / W0, W0: W0, H0: H0 };
  // closed lid
  var mg = closedMargins(im[2]) || [1.05, 1.64, 1.12, 1.35];
  var hingeW = KW * num(AL.closedHingeW, 77.1) / 100;
  var sb = hingeW / (CWn * (100 - mg[0] - mg[2]) / 100);
  G.Wb = CWn * sb; G.Hb = CHn * sb; G.bTop = CHn * mg[1] / 100 * sb;
  G.L = CHn * (100 - mg[1] - mg[3]) / 100 * sb;
  G.bX = (KW - G.Wb) / 2 + KW * num(AL.screenX, 0) / 100 - lidX + (CWn * (mg[0] - mg[2]) / 200) * -sb;
  var frontY = kbTop + KH * num(AL.closedFront, 90.5) / 100 - hinge;
  var f = (KW * num(AL.closedFrontW, 98.6) / 100) / hingeW;
  var ca = -frontY / (f * G.L);
  G.shut = Math.acos(clamp(ca, -0.98, -0.05)) * 180 / Math.PI;
  var z = G.L * Math.sin(G.shut * Math.PI / 180);
  G.P = f > 1.01 ? f * z / (f - 1) : KW * 4; G.oy = hinge;
  root = h('<div class="mos-root" aria-hidden="true"><\/div>');
  ov = h('<div class="mos-ov"><\/div>');
  stage = h('<div class="mos-stage"><\/div>');
  stage.style.width = G.SW + 'px'; stage.style.height = G.SH + 'px';
  stage.style.perspective = G.P + 'px'; stage.style.perspectiveOrigin = (lidX + BW / 2) + 'px ' + G.oy + 'px';
  kbImg = h('<img class="mos-kb" alt="" draggable="false">'); kbImg.src = ART.keyboard;
  kbImg.style.cssText = 'left:' + kbX + 'px;top:' + kbTop + 'px;width:' + KW + 'px;height:' + KH + 'px';
  lid = h('<div class="mos-lid"><div class="mos-face mos-front"><\/div><div class="mos-face mos-back"><\/div><\/div>');
  lid.style.cssText = 'left:' + lidX + 'px;top:0;width:' + BW + 'px;height:' + BH + 'px;transform-origin:50% ' + hinge + 'px';
  front = $('.mos-front', lid); back = $('.mos-back', lid);
  back.style.cssText = 'left:' + G.bX + 'px;top:' + (hinge - G.bTop) + 'px;width:' + G.Wb + 'px;height:' + G.Hb + 'px;right:auto;bottom:auto;transform-origin:50% ' + G.bTop + 'px';
  back.innerHTML = '<img alt="" draggable="false" src="' + esc(ART.closed) + '" style="width:100%;height:100%;left:0">';
  bezelImg = h('<img class="mos-bezel" alt="" draggable="false">'); bezelImg.src = ART.screen;
  OS = buildOS();
  OS.style.left = (G.osX - G.k) + 'px'; OS.style.top = (G.osY - G.k) + 'px';
  OS.style.transform = 'scale(' + G.k + ')';
  setOSSize(G.W0 + 2, G.H0 + 2);
  front.appendChild(OS); front.appendChild(bezelImg);
  stage.appendChild(kbImg); stage.appendChild(lid);
  pwr = h('<button class="mos-pwr" title="Shut Down" aria-label="shut down"><\/button>');
  pwr.style.cssText = 'left:' + (kbX + KW * num(AL.powerX, 81.2) / 100) + 'px;top:' + (kbTop + KH * num(AL.powerY, 9.4) / 100) + 'px;width:' + (KW * num(AL.powerW, 5.25) / 100) + 'px;height:' + (KH * num(AL.powerH, 5.3) / 100) + 'px;border-radius:' + (KW * 0.0045) + 'px';
  pwr.onclick = function () { if (state === 'open' && !screenMode && booted) { shutDown(); } };
  stage.appendChild(pwr);
  ctl = h('<div class="mos-ctl"><button class="mos-cb mos-cb-scr" title="bigger screen view">' + scrIcon() + '<\/button><button class="mos-cb mos-cb-x" title="close the laptop (Esc)">' + (custom('laptop_close') ? '<img class="mos-cimg" alt="" src="' + esc(custom('laptop_close')) + '">' : '&#215;') + '<\/button><\/div>');
  $('.mos-cb-x', ctl).onclick = function () { closeLaptop(); };
  $('.mos-cb-scr', ctl).onclick = function () { setScreenMode(!screenMode); };
  root.appendChild(ov); root.appendChild(stage); root.appendChild(ctl);
}
function scrIcon() { var u = custom(screenMode ? 'laptop_laptop_view' : 'laptop_screen_view'); if (u) { return '<img class="mos-cimg" alt="" src="' + esc(u) + '">'; } return screenMode ? '<span class="mos-ci mos-ci-lap"><\/span>' : '<span class="mos-ci mos-ci-scr"><\/span>'; }
function closedMargins(img) {
  try {
    var w = 300, hh = Math.round(300 * img.naturalHeight / img.naturalWidth), c = document.createElement('canvas'); c.width = w; c.height = hh;
    var g = c.getContext('2d'); g.drawImage(img, 0, 0, w, hh); var d = g.getImageData(0, 0, w, hh).data, x0 = w, y0 = hh, x1 = 0, y1 = 0;
    for (var y = 0; y < hh; y++) { for (var x = 0; x < w; x++) { if (d[(y * w + x) * 4 + 3] > 128) { if (x < x0) { x0 = x; } if (x > x1) { x1 = x; } if (y < y0) { y0 = y; } if (y > y1) { y1 = y; } } } }
    if (x1 <= x0) { return null; }
    return [x0 / w * 100, y0 / hh * 100, (w - 1 - x1) / w * 100, (hh - 1 - y1) / hh * 100];
  } catch (e) { return null; }
}
function render() {
  stage.style.transform = 'translate(' + cam.tx + 'px,' + cam.ty + 'px) scale(' + cam.s + ')';
  var flat = ang === 0 && state === 'open';
  lid.style.transform = flat ? 'none' : 'rotateX(' + (-ang) + 'deg)';
  lid.classList.toggle('mos-flat', flat);
  lid.style.zIndex = ang > 90 ? 3 : 1;
  var kbo = ang >= G.shut - 0.01 ? 0 : Math.min(1, (G.shut - ang) / 5);
  kbImg.style.opacity = kbo * partsOp; bezelImg.style.opacity = partsOp;
  pwr.style.visibility = state === 'open' && partsOp > 0.99 ? 'visible' : 'hidden';
}
function vp() { return { w: document.documentElement.clientWidth || innerWidth, h: innerHeight }; }
function camOpen() {
  var v = vp(), f = clamp(num(CFG.expanded, 0.94), 0.5, 1), s = Math.min(v.w * f / G.SW, (v.h * f - 20) / G.SH);
  return { s: s, tx: (v.w - G.SW * s) / 2, ty: (v.h - G.SH * s) / 2 + 8 };
}
function backRect() { return { x: G.lidX + G.bX, y: G.hinge - G.bTop, w: G.Wb, h: G.Hb }; }
function camSide() {
  var r = sideImg.getBoundingClientRect(), b = backRect(), s = r.height / b.h;
  return { s: s, tx: r.left - b.x * s, ty: r.top - b.y * s };
}
function camCentreClosed() {
  var v = vp(), o = camOpen(), b = backRect(), s = o.s * 0.9;
  return { s: s, tx: v.w / 2 - (b.x + b.w / 2) * s, ty: v.h / 2 - (b.y + b.h / 2) * s };
}
function camScreen() {
  var v = vp(), aw = v.w - 24, ahh = v.h - 52;
  var sc = clamp(Math.min(aw / G.W0, ahh / G.H0), 0.84, 1.3);
  return osCam(12, 40, sc, aw / sc, ahh / sc);
}
function osCam(x, y, sc, W, H) { var s = sc / G.k; return { s: s, tx: x - (G.lidX + G.osX - G.k) * s, ty: y - (G.osY - G.k) * s, W: W, H: H, sc: sc }; }
function lerpCam(a, b, t) { return { s: a.s + (b.s - a.s) * t, tx: a.tx + (b.tx - a.tx) * t, ty: a.ty + (b.ty - a.ty) * t }; }
var ease = {
  io: function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  sine: function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; },
  out: function (t) { return 1 - Math.pow(1 - t, 3); },
  inn: function (t) { return t * t * t; },
  settle: function (t) { var s = function (x) { return -(Math.cos(Math.PI * x) - 1) / 2; }; return t < 0.8 ? 1.035 * s(t / 0.8) : 1.035 - 0.035 * s((t - 0.8) / 0.2); }
};
function play(steps, done) {
  if (anim) { cancelAnimationFrame(anim); }
  var t0 = performance.now(), end = 0; steps.forEach(function (s) { end = Math.max(end, s[0] + s[1]); });
  function tick() {
    var e = performance.now() - t0;
    steps.forEach(function (s) { if (e >= s[0]) { s[2](clamp((e - s[0]) / s[1], 0, 1)); } });
    render();
    if (e < end) { anim = requestAnimationFrame(tick); } else { anim = null; if (done) { done(); } }
  }
  anim = requestAnimationFrame(tick);
}
var htmlOverflow = '';
function openLaptop() {
  if (state !== 'closed') { return; }
  state = 'busy';
  preload().then(function (im) {
    if (!root) { build(im); }
    document.body.appendChild(root); petMove(desk);
    htmlOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    root.classList.remove('mos-gone'); ctl.classList.remove('mos-on');
    side.classList.add('mos-away'); clearInterval(twTimer);
    var c0 = camSide(), c1 = camCentreClosed(), c3 = camOpen();
    cam = c0; ang = 180; ov.style.opacity = 0; render();
    if (!booted) { OS.classList.add('mos-dark'); }
    var shut = G.shut, cm = lerpCam(c1, c3, 0.4);
    var finish = function () {
      state = 'open'; ang = 0; render(); petFit(); ctl.classList.add('mos-on'); root.setAttribute('aria-hidden', 'false');
      if (!booted) { boot(); }
      if (vp().w < 760 || vp().h < 480) { setScreenMode(true); }
    };
    if (RM) { cam = c3; ang = 0; play([[0, 250, function (t) { ov.style.opacity = t; }]], finish); return; }
    play([
      [0, 650, function (t) { cam = lerpCam(c0, c1, ease.io(t)); ov.style.opacity = t; }],
      [560, 620, function (t) { ang = 180 - (180 - shut) * ease.sine(t); cam = lerpCam(c1, cm, ease.sine(t)); }],
      [1240, 1250, function (t) { ang = shut * (1 - ease.settle(t)); cam = lerpCam(cm, c3, ease.sine(Math.min(1, t * 1.15))); }]
    ], finish);
  });
}
function closeLaptop(after) {
  if (state !== 'open') { return; }
  closeMenus();
  var go = function () {
    state = 'busy'; ctl.classList.remove('mos-on'); root.setAttribute('aria-hidden', 'true');
    var c3 = camOpen(), c1 = camCentreClosed(), shut = G.shut;
    var done = function () {
      root.classList.add('mos-gone'); side.classList.remove('mos-away');
      setTimeout(function () { root.remove(); state = 'closed'; document.documentElement.style.overflow = htmlOverflow; petMove(document.body); if (after) { after(); } }, 160);
    };
    if (RM) { play([[0, 200, function (t) { ov.style.opacity = 1 - t; }]], function () { ang = 180; done(); }); return; }
    cam = c3; ang = 0;
    play([
      [0, 620, function (t) { ang = shut * ease.inn(t); }],
      [660, 420, function (t) { ang = shut + (180 - shut) * ease.sine(t); cam = lerpCam(c3, c1, ease.sine(t)); }],
      [1080, 600, function (t) { cam = lerpCam(c1, camSide(), ease.io(t)); ov.style.opacity = 1 - t; }]
    ], done);
  };
  if (screenMode) { setScreenMode(false, go); } else { go(); }
}
function setScreenMode(on, done) {
  if (state !== 'open' || on === screenMode) { if (done) { done(); } return; }
  screenMode = on; closeMenus();
  $('.mos-cb-scr', ctl).innerHTML = scrIcon(); $('.mos-cb-scr', ctl).title = on ? 'back to the laptop' : 'bigger screen view';
  root.classList.toggle('mos-scr', on);
  var fin = function () { petFit(); if (done) { done(); } };
  var o = camOpen(), t = camScreen(), W0 = G.W0 + 2, H0 = G.H0 + 2;
  var mid = osCam(12 + (t.W - W0) * t.sc / 2, 40 + (t.H - H0) * t.sc / 2, t.sc, W0, H0);
  var zoom = function (k) { cam = lerpCam(o, mid, k); partsOp = 1 - k; setOSSize(W0, H0); };
  var grow = function (k) {
    var sc = t.sc, x = 12 + (t.W - W0) * sc / 2 * (1 - k), y = 40 + (t.H - H0) * sc / 2 * (1 - k);
    var c = osCam(x, y, sc, W0 + (t.W - W0) * k, H0 + (t.H - H0) * k); cam = c; partsOp = 0; setOSSize(c.W, c.H);
  };
  if (on) { play([[0, RM ? 1 : 380, function (k) { zoom(ease.io(k)); }], [RM ? 1 : 380, RM ? 1 : 240, function (k) { grow(ease.io(k)); }]], fin); }
  else { play([[0, RM ? 1 : 240, function (k) { grow(1 - ease.io(k)); }], [RM ? 1 : 240, RM ? 1 : 380, function (k) { zoom(1 - ease.io(k)); }]], fin); }
}
var resizeT = null;
addEventListener('resize', function () {
  clearTimeout(resizeT);
  resizeT = setTimeout(function () {
    if (state !== 'open') { return; }
    if (screenMode) { var c = camScreen(); setOSSize(c.W, c.H); cam = c; partsOp = 0; } else { cam = camOpen(); partsOp = 1; }
    render();
  }, 80);
});

// mariOS
var desk, wall, iconsBox, winsBox, tbBtns, startBtn, startMenu, clockEl, bootEl, layer, DW = 800, DH = 400, TBH = 30;
function buildOS() {
  var o = h('<div class="mos-os">' +
    '<div class="mos-desk"><div class="mos-wall"><\/div><div class="mos-icons"><\/div><div class="mos-wins"><\/div><\/div>' +
    '<div class="mos-task"><button class="mos-startbtn"><img alt="" src="' + esc(ART.startBtn) + '"><i>start<\/i><\/button><div class="mos-tbbtns"><\/div>' +
    '<div class="mos-tray"><img class="mos-px" title="Volume" src="' + icon('volume') + '" alt=""><img class="mos-px" title="Connected to the internet" src="' + icon('network') + '" alt=""><span class="mos-clock" tabindex="0"><\/span><span class="mos-tip"><\/span><\/div><\/div>' +
    '<div class="mos-layer"><\/div><div class="mos-boot"><\/div><\/div>');
  desk = $('.mos-desk', o); wall = $('.mos-wall', o); iconsBox = $('.mos-icons', o); winsBox = $('.mos-wins', o);
  tbBtns = $('.mos-tbbtns', o); startBtn = $('.mos-startbtn', o); clockEl = $('.mos-clock', o);
  new MutationObserver(function (m) { if (PET && !RM && petMode !== 'nap' && petMode !== 'walk' && m.some(function (x) { return x.addedNodes.length; })) { petFeel('surprised'); } }).observe(winsBox, { childList: true });
  layer = $('.mos-layer', o); bootEl = $('.mos-boot', o);
  setWall();
  var arr = function (rows, role) { return custom(role) || mapDraw(rows, 16, { k: '#8e2553' }).toDataURL(); };
  var up = ['...k...', '..kkk..', '.kkkkk.', 'kkkkkkk'], dn = up.slice().reverse(), lf = ['...k', '..kk', '.kkk', 'kkkk', '.kkk', '..kk', '...k'], rt = lf.map(function (r) { return r.split('').reverse().join(''); });
  var css = '.mos-os ::-webkit-scrollbar-button:single-button:vertical:decrement{background-image:url(' + arr(up, 'scroll_up') + ')}.mos-os ::-webkit-scrollbar-button:single-button:vertical:increment{background-image:url(' + arr(dn, 'scroll_down') + ')}' +
    '.mos-os ::-webkit-scrollbar-button:single-button:horizontal:decrement{background-image:url(' + arr(lf, 'scroll_left') + ')}.mos-os ::-webkit-scrollbar-button:single-button:horizontal:increment{background-image:url(' + arr(rt, 'scroll_right') + ')}';
  o.appendChild(h('<style>' + css + '<\/style>'));
  startBtn.onclick = function (e) { e.stopPropagation(); toggleStart(); };
  clock(); setInterval(clock, 10000);
  var tip = $('.mos-tip', o);
  clockEl.onmouseenter = clockEl.onfocus = function () { tip.textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); tip.classList.add('mos-on'); };
  clockEl.onmouseleave = clockEl.onblur = function () { tip.classList.remove('mos-on'); };
  desk.addEventListener('pointerdown', function (e) { if (e.target === desk || e.target === wall || e.target === iconsBox || e.target === winsBox) { selectIcon(null); } });
  desk.addEventListener('contextmenu', function (e) {
    if (e.target.closest('.mos-win') || e.target.closest('.mos-ic')) { return; }
    e.preventDefault();
    ctxMenu(e, [{ t: 'Arrange Icons', f: arrangeIcons }, { t: 'Restore Original Wallpaper', f: restoreWall, off: !userWall }, '-', { t: screenMode ? 'Laptop View' : 'Screen View', f: function () { setScreenMode(!screenMode); } }, '-', { t: 'Reset this Laptop...', f: askReset }]);
  });
  o.addEventListener('pointerdown', function (e) {
    if (!e.target.closest('.mos-menu') && !e.target.closest('.mos-mbar')) { closeMenus(); }
    if (startMenu && !e.target.closest('.mos-startmenu') && !e.target.closest('.mos-startbtn')) { closeStart(); }
  }, true);
  o.addEventListener('contextmenu', function (e) { if (!e.target.closest('textarea,input')) { e.preventDefault(); } });
  setTimeout(function () { buildIcons(); }, 0);
  return o;
}
function wbg(role) { var u = custom(role); return u ? '<img class="mos-wbimg" alt="" src="' + esc(u) + '">' : '<i><\/i>'; }
function setOSSize(w, hh) {
  OS.style.width = w + 'px'; OS.style.height = hh + 'px';
  DW = w; DH = hh - TBH;
  if (winsBox) { Object.keys(WINS).forEach(function (id) { var x = WINS[id]; if (x.max) { place(x); } else { fit(x); } }); }
  if (iconsBox) { $$('.mos-ic', iconsBox).forEach(function (el) { placeIcon(el, +el.dataset.x, +el.dataset.y); }); }
}
function osScale() { return OS.getBoundingClientRect().width / OS.offsetWidth || 1; }
function osPt(e) { var r = OS.getBoundingClientRect(), s = osScale(); return { x: (e.clientX - r.left) / s, y: (e.clientY - r.top) / s }; }
function setWall() { wall.style.backgroundImage = 'url("' + (userWall || ART.wallpaper).replace(/"/g, '%22') + '")'; }
function restoreWall() { userWall = null; try { localStorage.removeItem(WKEY); } catch (e) {} setWall(); }
function clock() { if (clockEl) { clockEl.textContent = new Date().toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); } }

// windows
var WINS = {}, Z = 10, cascade = 0;
function openWin(id, o) {
  var w = WINS[id];
  if (w) { if (w.min) { unmin(w); } focus(w); return w; }
  var el = h('<div class="mos-win' + (o.cls ? ' ' + o.cls : '') + '" role="dialog">' +
    '<div class="mos-tb"><img class="mos-tbi" alt=""><span class="mos-tt"><\/span>' +
    '<button class="mos-wb mos-wb-min" title="Minimize">' + wbg('window_minimize') + '<\/button><button class="mos-wb mos-wb-max" title="Maximize">' + wbg('window_maximize') + '<\/button><button class="mos-wb mos-wb-x" title="Close">' + wbg('window_close') + '<\/button><\/div>' +
    '<div class="mos-wbody"><\/div>' + ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map(function (d) { return '<b class="mos-rz mos-rz-' + d + '" data-d="' + d + '"><\/b>'; }).join('') + '<\/div>');
  w = { id: id, el: el, body: $('.mos-wbody', el), w: Math.min(o.w || 420, DW - 10), h: Math.min(o.h || 300, DH - 10), minW: o.minW || 220, minH: o.minH || 140, max: false, min: false, o: o };
  w.x = o.x != null ? o.x : clamp(70 + cascade * 24, 4, Math.max(4, DW - w.w - 4)); w.y = o.y != null ? o.y : clamp(16 + cascade * 22, 0, Math.max(0, DH - w.h - 4));
  cascade = (cascade + 1) % 7;
  if (o.noMax) { $('.mos-wb-max', el).remove(); }
  if (o.noResize) { $$('.mos-rz', el).forEach(function (r) { r.remove(); }); }
  if (DW < 560 && !o.noMax) { w.max = true; }
  WINS[id] = w; winsBox.appendChild(el);
  setTitle(w, o.title, o.icon);
  w.btn = h('<button class="mos-tbb"><img alt=""><span><\/span><\/button>');
  $('img', w.btn).src = o.icon; $('span', w.btn).textContent = o.title;
  w.btn.onclick = function () { if (w.min) { unmin(w); focus(w); } else if (w.el.classList.contains('mos-act')) { minimize(w); } else { focus(w); } };
  tbBtns.appendChild(w.btn);
  wireWin(w);
  place(w); focus(w);
  if (o.build) { o.build(w.body, w); }
  if (!RM) { el.animate([{ transform: 'scale(.92)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 140, easing: 'ease-out' }); }
  return w;
}
function setTitle(w, t, ic) { w.title = t; $('.mos-tt', w.el).textContent = t; if (ic) { $('.mos-tbi', w.el).src = ic; if (w.btn) { $('img', w.btn).src = ic; } } if (w.btn) { $('span', w.btn).textContent = t; w.btn.title = t; } }
function fit(w) {
  w.w = Math.min(w.w, DW); w.h = Math.min(w.h, DH);
  w.x = clamp(w.x, 60 - w.w, DW - 60); w.y = clamp(w.y, 0, DH - 24); place(w);
}
function place(w) {
  var s = w.el.style;
  if (w.max) { s.left = '0px'; s.top = '0px'; s.width = DW + 'px'; s.height = DH + 'px'; }
  else { s.left = w.x + 'px'; s.top = w.y + 'px'; s.width = w.w + 'px'; s.height = w.h + 'px'; }
  w.el.classList.toggle('mos-max', w.max);
  var mb = $('.mos-wb-max', w.el); if (mb) { mb.title = w.max ? 'Restore Down' : 'Maximize'; var mi = $('img', mb); if (mi) { mi.src = custom(w.max ? 'window_restore' : 'window_maximize') || custom('window_maximize'); } }
  if (w.o.onResize) { w.o.onResize(w); }
}
function focus(w) {
  closeMenus();
  w.el.style.zIndex = ++Z;
  Object.keys(WINS).forEach(function (k) { var x = WINS[k]; var on = x === w; x.el.classList.toggle('mos-act', on); x.btn.classList.toggle('mos-on', on && !x.min); });
  TOP = w;
}
var TOP = null;
function topWin() { var best = null; Object.keys(WINS).forEach(function (k) { var x = WINS[k]; if (!x.min && (!best || +x.el.style.zIndex > +best.el.style.zIndex)) { best = x; } }); return best; }
function minimize(w) {
  w.min = true; w.btn.classList.remove('mos-on'); w.el.classList.remove('mos-act');
  var hide = function () { w.el.style.display = 'none'; var t = topWin(); if (t) { focus(t); } else { TOP = null; } };
  if (RM) { hide(); return; }
  var b = w.btn.getBoundingClientRect(), r = w.el.getBoundingClientRect(), s = osScale();
  w.el.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (b.left - r.left) / s + 'px,' + (b.top - r.top) / s + 'px) scale(.15)', opacity: 0 }], { duration: 180, easing: 'ease-in' }).onfinish = hide;
}
function unmin(w) { w.min = false; w.el.style.display = ''; if (!RM) { w.el.animate([{ transform: 'translateY(30px) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 150, easing: 'ease-out' }); } }
function toggleMax(w) { if (w.o.noMax) { return; } w.max = !w.max; place(w); }
function closeWin(w, force) {
  if (!force && w.o.onClose && w.o.onClose(w) === false) { return; }
  if (w.o.onGone) { w.o.onGone(w); }
  w.el.remove(); w.btn.remove(); delete WINS[w.id];
  var t = topWin(); if (t) { focus(t); } else { TOP = null; }
}
function wireWin(w) {
  var el = w.el, tb = $('.mos-tb', el), lastTap = 0;
  el.addEventListener('pointerdown', function () { if (TOP !== w) { focus(w); } }, true);
  $('.mos-wb-min', el).onclick = function () { minimize(w); };
  var mb = $('.mos-wb-max', el); if (mb) { mb.onclick = function () { toggleMax(w); }; }
  $('.mos-wb-x', el).onclick = function () { closeWin(w); };
  tb.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.mos-wb') || e.button > 0) { return; }
    var now = Date.now(); if (now - lastTap < 320) { lastTap = 0; toggleMax(w); return; } lastTap = now;
    if (w.max) { return; }
    var sx = e.clientX, sy = e.clientY, ox = w.x, oy = w.y, sc = osScale();
    tb.setPointerCapture(e.pointerId); el.classList.add('mos-drag');
    var mv = function (ev) { w.x = clamp(ox + (ev.clientX - sx) / sc, 60 - w.w, DW - 60); w.y = clamp(oy + (ev.clientY - sy) / sc, 0, DH - 24); place(w); };
    var up = function () { tb.removeEventListener('pointermove', mv); tb.removeEventListener('pointerup', up); tb.removeEventListener('pointercancel', up); el.classList.remove('mos-drag'); };
    tb.addEventListener('pointermove', mv); tb.addEventListener('pointerup', up); tb.addEventListener('pointercancel', up);
  });
  $$('.mos-rz', el).forEach(function (r) {
    r.addEventListener('pointerdown', function (e) {
      if (w.max) { return; }
      e.stopPropagation(); r.setPointerCapture(e.pointerId);
      var d = r.dataset.d, sx = e.clientX, sy = e.clientY, sc = osScale(), o = { x: w.x, y: w.y, w: w.w, h: w.h };
      var mv = function (ev) {
        var dx = (ev.clientX - sx) / sc, dy = (ev.clientY - sy) / sc;
        if (d.indexOf('e') > -1) { w.w = clamp(o.w + dx, w.minW, DW - o.x); }
        if (d.indexOf('s') > -1) { w.h = clamp(o.h + dy, w.minH, DH - o.y); }
        if (d.indexOf('w') > -1) { var nw = clamp(o.w - dx, w.minW, o.x + o.w); w.x = o.x + o.w - nw; w.w = nw; }
        if (d.indexOf('n') > -1) { var nh = clamp(o.h - dy, w.minH, o.y + o.h); w.y = o.y + o.h - nh; w.h = nh; }
        place(w);
      };
      var up = function () { r.removeEventListener('pointermove', mv); r.removeEventListener('pointerup', up); r.removeEventListener('pointercancel', up); };
      r.addEventListener('pointermove', mv); r.addEventListener('pointerup', up); r.addEventListener('pointercancel', up);
    });
  });
}

// menus
var MENU = null;
function closeMenus() { if (MENU) { MENU.el.remove(); if (MENU.bar) { MENU.bar.classList.remove('mos-on'); } MENU = null; } }
function menuEl(items) {
  var m = h('<div class="mos-menu" role="menu"><\/div>');
  items.forEach(function (it) {
    if (it === '-') { m.appendChild(h('<div class="mos-msep"><\/div>')); return; }
    var b = h('<button class="mos-mi' + (it.b ? ' mos-b' : '') + '" role="menuitem"><span class="mos-mck"><\/span><span class="mos-mt"><\/span><span class="mos-mk"><\/span><\/button>');
    $('.mos-mt', b).textContent = it.t; if (it.k) { $('.mos-mk', b).textContent = it.k; } if (it.on) { $('.mos-mck', b).innerHTML = custom('menu_tick') ? '<img class="mos-tick" alt="" src="' + esc(custom('menu_tick')) + '">' : '&#10003;'; }
    if (it.off) { b.disabled = true; }
    b.onclick = function (e) { e.stopPropagation(); closeMenus(); if (it.f) { it.f(); } };
    m.appendChild(b);
  });
  return m;
}
function showMenu(items, x, y, bar) {
  closeMenus();
  var m = menuEl(items); layer.appendChild(m);
  var W = m.offsetWidth, H = m.offsetHeight;
  m.style.left = clamp(x, 0, OS.offsetWidth - W - 2) + 'px'; m.style.top = (y + H > OS.offsetHeight - 2 ? Math.max(0, y - H) : y) + 'px';
  MENU = { el: m, bar: bar };
  if (bar) { bar.classList.add('mos-on'); }
}
function ctxMenu(e, items) { var p = osPt(e); showMenu(items, p.x, p.y); }
function menuBar(defs) {
  var bar = h('<div class="mos-mbar"><\/div>');
  defs.forEach(function (d) {
    var b = h('<button class="mos-mbi"><\/button>'); b.textContent = d[0];
    var openIt = function () { var r = b.getBoundingClientRect(), o = OS.getBoundingClientRect(), s = osScale(); showMenu(d[1](), (r.left - o.left) / s, (r.bottom - o.top) / s, b); };
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); if (MENU && MENU.bar === b) { closeMenus(); } else { openIt(); } });
    b.addEventListener('pointerenter', function () { if (MENU && MENU.bar && MENU.bar !== b && MENU.bar.parentNode === bar) { openIt(); } });
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openIt(); } });
    bar.appendChild(b);
  });
  return bar;
}

// message boxes
function msg(o, cb) {
  closeMenus();
  var shade = h('<div class="mos-shade"><\/div>'), btns = o.buttons || ['OK'];
  var box = h('<div class="mos-win mos-act mos-msg" role="alertdialog"><div class="mos-tb"><span class="mos-tt"><\/span><button class="mos-wb mos-wb-x" title="Close">' + wbg('window_close') + '<\/button><\/div>' +
    '<div class="mos-wbody"><div class="mos-msgrow"><img class="mos-px mos-big" alt="" src="' + icon({ warn: 'alert_warning', ask: 'alert_question', heart: 'alert_heart', info: 'alert_info' }[o.icon || 'warn'] || 'alert_warning') + '"><div class="mos-msgtxt"><\/div><\/div><div class="mos-msgbtns"><\/div><\/div><\/div>');
  $('.mos-tt', box).textContent = o.title || 'mariOS'; $('.mos-msgtxt', box).textContent = o.text;
  var fin = function (v) { shade.remove(); if (cb) { cb(v); } };
  btns.forEach(function (t, i) { var b = h('<button class="mos-btn"><\/button>'); b.textContent = t; b.onclick = function () { fin(t); }; $('.mos-msgbtns', box).appendChild(b); if (i === 0) { setTimeout(function () { b.focus(); }, 30); } });
  $('.mos-wb-x', box).onclick = function () { fin(btns.indexOf('Cancel') > -1 ? 'Cancel' : btns[btns.length - 1]); };
  shade.appendChild(box); layer.appendChild(shade);
  box.style.left = Math.max(4, (OS.offsetWidth - box.offsetWidth) / 2) + 'px'; box.style.top = Math.max(4, (DH - box.offsetHeight) / 2) + 'px';
  if (!RM) { box.animate([{ transform: 'scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 120 }); }
  MSG = { esc: function () { $('.mos-wb-x', box).click(); }, el: shade };
}
var MSG = null;

// desktop icons
var SEL = null, PICKED = [], GX = 8, GY = 8, CW = 84, CH = 80, tidyQ = 0;
function iconDefs() {
  var list = [
    { id: 'bin', label: 'Recycle Bin', img: function () { return binCount() ? ART.binFull : ART.binEmpty; }, open: openBin,
      menu: function () { return [{ t: 'Open', f: openBin, b: 1 }, '-', { t: 'Empty Recycle Bin', f: emptyBin, off: !binCount() }, { t: 'Reset Recycle Bin', f: resetBin }]; } },
    { id: 'paint', label: 'Paint', img: function () { return ART.paint; }, open: openPaint },
    { id: 'ie', label: 'Internet Explorer', img: function () { return ART.ie; }, open: openIE }
  ];
  DIRS.forEach(function (d) { list.push({ id: 'd:' + slug(d.name), label: d.name, img: function () { return icon('folder'); }, open: function () { openFolder(d); } }); });
  FILES.forEach(function (f) {
    if (ST.out[f.id] && !ST.gone[f.id]) {
      list.push({ id: 'f:' + f.id, label: f.name, file: f, img: function () { return fileThumb(f); }, open: function () { openFile(f); },
        menu: function () { return [{ t: 'Open', f: function () { openFile(f); }, b: 1 }, { t: 'Send back to Recycle Bin', f: function () { sendBack(f); } }, '-', { t: 'Properties', f: function () { fileProps(f); } }]; } });
    }
  });
  return list;
}
function gridCols() { return Math.max(1, Math.floor((DW - GX - 76) / CW) + 1); }
function gridRows() { return Math.max(1, Math.floor((DH - GY - 70) / CH) + 1); }
function defaultSpot(i) { var per = gridRows(); return [GX + Math.floor(i / per) * CW, GY + (i % per) * CH]; }
function nearestFree(x, y, taken) {
  var C = gridCols(), R = gridRows(), cx = (x - GX) / CW, cy = (y - GY) / CH, best = null, bd = Infinity;
  for (var i = 0; i < C; i++) { for (var j = 0; j < R; j++) {
    if (taken[i + ',' + j]) { continue; }
    var d = (i - cx) * (i - cx) + (j - cy) * (j - cy);
    if (d < bd) { bd = d; best = [i, j]; }
  } }
  return best || [clamp(Math.round(cx), 0, C - 1), clamp(Math.round(cy), 0, R - 1)];
}
function setXY(el, x, y) { x = clamp(x, 0, DW - 76); y = clamp(y, 0, DH - 70); el.dataset.x = x; el.dataset.y = y; el.style.left = x + 'px'; el.style.top = y + 'px'; }
function toCell(el, c, taken) { taken[c[0] + ',' + c[1]] = 1; el.dataset.cell = c[0] + ',' + c[1]; setXY(el, GX + c[0] * CW, GY + c[1] * CH); }
function settle(moving) {              // drop the moving icons into the nearest empty spots
  var taken = {};
  $$('.mos-ic', iconsBox).forEach(function (x) { if (moving.indexOf(x) < 0 && x.dataset.cell) { taken[x.dataset.cell] = 1; } });
  moving.forEach(function (el) { toCell(el, nearestFree(+el.dataset.x, +el.dataset.y, taken), taken); });
}
function tidy() { tidyQ = 0; if (!iconsBox) { return; } var taken = {}; $$('.mos-ic', iconsBox).forEach(function (el) { toCell(el, nearestFree(+el.dataset.x, +el.dataset.y, taken), taken); }); }
function buildIcons() {
  iconsBox.innerHTML = '';
  var made = [];
  iconDefs().forEach(function (d, i) {
    var el = h('<div class="mos-ic" tabindex="0"><span class="mos-icimg"><img alt="" draggable="false"><\/span><span class="mos-icl"><\/span><\/div>');
    var im = $('img', el); im.src = d.img(); if (/\.jpe?g(\?|$)/i.test(im.src) || /^data:image\/jpe?g/i.test(im.src)) { el.classList.add('mos-jpg'); }
    if (d.file && d.file.type === 'image' && d.file.url) { el.classList.add('mos-thumbic'); }
    $('.mos-icl', el).textContent = d.label; el.title = d.label; el.dataset.id = d.id; el._d = d;
    var p = ST.icons[d.id] || defaultSpot(i); setXY(el, p[0], p[1]);
    wireIcon(el, d); iconsBox.appendChild(el); made.push([!!ST.icons[d.id], el]);
  });
  // icons you placed yourself keep their spots first, then the rest fill in around them
  var taken = {};
  made.filter(function (m) { return m[0]; }).concat(made.filter(function (m) { return !m[0]; })).forEach(function (m) { toCell(m[1], nearestFree(+m[1].dataset.x, +m[1].dataset.y, taken), taken); });
  PICKED = []; wireBand();
}
function refreshIcons() { buildIcons(); }
function placeIcon(el, x, y) { setXY(el, x, y); if (!tidyQ) { tidyQ = requestAnimationFrame(tidy); } }
function selectIcons(list) { PICKED = list.slice(); $$('.mos-ic', iconsBox).forEach(function (x) { x.classList.toggle('mos-sel', PICKED.indexOf(x) >= 0); }); }
function selectIcon(el) { selectIcons(el ? [el] : []); if (el) { SEL = el; } }
function arrangeIcons() { ST.icons = {}; save(); buildIcons(); }
function wireIcon(el, d) {
  var lastClick = 0;
  el.addEventListener('pointerdown', function (e) {
    if (e.button > 0) { if (PICKED.indexOf(el) < 0) { selectIcon(el); } return; }
    e.preventDefault(); el.focus({ preventScroll: true }); SEL = el;
    var group = PICKED.indexOf(el) >= 0 ? PICKED.slice() : [el];
    if (group.length === 1) { selectIcons([]); }
    var sx = e.clientX, sy = e.clientY, sc = osScale(), moved = false, touch = e.pointerType === 'touch';
    var start = group.map(function (x) { return [+x.dataset.x, +x.dataset.y]; });
    el.setPointerCapture(e.pointerId);
    var mv = function (ev) {
      var dx = (ev.clientX - sx) / sc, dy = (ev.clientY - sy) / sc;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 5) { return; }
      moved = true;
      group.forEach(function (x, k) { x.classList.add('mos-dragging'); setXY(x, start[k][0] + dx, start[k][1] + dy); });
    };
    var up = function () {
      el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      group.forEach(function (x) { x.classList.remove('mos-dragging'); });
      if (moved) {
        settle(group);
        group.forEach(function (x) { ST.icons[x.dataset.id] = [+x.dataset.x, +x.dataset.y]; });
        save(); return;
      }
      selectIcons([]);
      var now = Date.now();
      if (touch || now - lastClick < 400) { lastClick = 0; d.open(); } else { lastClick = now; }
    };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
  el.addEventListener('keydown', function (e) { if (e.key === 'Enter') { d.open(); } });
  el.addEventListener('contextmenu', function (e) { e.preventDefault(); if (PICKED.indexOf(el) < 0) { selectIcon(el); } ctxMenu(e, d.menu ? d.menu() : [{ t: 'Open', f: d.open, b: 1 }]); });
}
// dragging on empty desktop draws a selection box
function wireBand() {
  if (!desk || desk._band) { return; }
  desk._band = true;
  var css = document.createElement('style');
  css.textContent = '.mos-band { position: absolute; border: 1px solid #c8337a; background: rgba(200,51,122,.18); pointer-events: none; z-index: 6; }';
  document.head.appendChild(css);
  desk.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.pointerType === 'touch') { return; }
    if (!(e.target === desk || e.target === wall || e.target === iconsBox || e.target === winsBox)) { return; }
    var a = osPt(e), band = null;
    desk.setPointerCapture(e.pointerId);
    var mv = function (ev) {
      var b = osPt(ev), x0 = Math.min(a.x, b.x), y0 = Math.min(a.y, b.y), x1 = Math.max(a.x, b.x), y1 = Math.max(a.y, b.y);
      if (!band) { if (x1 - x0 + y1 - y0 < 4) { return; } band = h('<div class="mos-band"><\/div>'); iconsBox.appendChild(band); }
      band.style.left = x0 + 'px'; band.style.top = y0 + 'px'; band.style.width = (x1 - x0) + 'px'; band.style.height = (y1 - y0) + 'px';
      selectIcons($$('.mos-ic', iconsBox).filter(function (x) {
        var ix = +x.dataset.x, iy = +x.dataset.y;
        return ix < x1 && ix + 76 > x0 && iy < y1 && iy + x.offsetHeight > y0;
      }));
    };
    var up = function () {
      desk.removeEventListener('pointermove', mv); desk.removeEventListener('pointerup', up); desk.removeEventListener('pointercancel', up);
      if (band) { band.remove(); }
    };
    desk.addEventListener('pointermove', mv); desk.addEventListener('pointerup', up); desk.addEventListener('pointercancel', up);
  });
}

// taskbar + start menu
function closeStart() { if (startMenu) { startMenu.remove(); startMenu = null; startBtn.classList.remove('mos-on'); } }
function toggleStart() {
  if (startMenu) { closeStart(); return; }
  closeMenus();
  startMenu = h('<div class="mos-startmenu"><div class="mos-smtop"><span class="mos-smpic"><img alt="" src="' + esc(ART.startPic) + '"><\/span><b><\/b><\/div>' +
    '<div class="mos-smcols"><div class="mos-smleft"><\/div><div class="mos-smright"><\/div><\/div>' +
    '<div class="mos-smbot"><button class="mos-smoff"><img class="mos-px" alt="" src="' + icon('shut_down') + '">Shut Down<\/button><\/div><\/div>');
  $('.mos-smtop b', startMenu).textContent = NAME;
  var L = $('.mos-smleft', startMenu), R = $('.mos-smright', startMenu);
  [['Internet Explorer', 'visit my little websites', ART.ie, openIE], ['Paint', 'make a little drawing', ART.paint, openPaint], ['Recycle Bin', 'things I threw away', binCount() ? ART.binFull : ART.binEmpty, openBin]].forEach(function (a) {
    var b = h('<button class="mos-smapp"><img alt=""><span><b><\/b><small><\/small><\/span><\/button>');
    $('img', b).src = a[2]; if (/\.jpe?g(\?|$)|^data:image\/jpe?g/i.test(a[2])) { $('img', b).classList.add('mos-jpgi'); }
    $('b', b).textContent = a[0]; $('small', b).textContent = a[1];
    b.onclick = function () { closeStart(); a[3](); }; L.appendChild(b);
  });
  [['Restore Original Wallpaper', 'start_wallpaper', restoreWall, !userWall], [screenMode ? 'Laptop View' : 'Screen View', screenMode ? 'start_laptop_view' : 'start_screen_view', function () { setScreenMode(!screenMode); }], ['Reset this Laptop', 'start_reset', askReset]].forEach(function (a) {
    var b = h('<button class="mos-smr"><img class="mos-px" alt=""><span><\/span><\/button>');
    $('img', b).src = icon(a[1]); $('span', b).textContent = a[0]; if (a[3]) { b.disabled = true; }
    b.onclick = function () { closeStart(); a[2](); }; R.appendChild(b);
  });
  $('.mos-smoff', startMenu).onclick = function () { closeStart(); shutDown(); };
  layer.appendChild(startMenu); startBtn.classList.add('mos-on');
}

// boot and shut down
function boot() {
  booted = true; OS.classList.add('mos-dark');
  bootEl.innerHTML = '<div class="mos-b1"><img alt="" src="' + esc(ART.boot) + '"><div class="mos-wm">mari<b>OS<\/b><\/div><div class="mos-bar"><i><\/i><i><\/i><i><\/i><\/div><small>&#169; before mari<\/small><\/div>' +
    '<div class="mos-b2"><div class="mos-wl"><i>welcome<\/i><\/div><div class="mos-wr"><span class="mos-smpic"><img alt="" src="' + esc(ART.welcome) + '"><\/span><b><\/b><\/div><\/div>';
  $('.mos-b2 b', bootEl).textContent = NAME;
  bootEl.className = 'mos-boot mos-on';
  var t = [], done = false;
  var finish = function () { if (done) { return; } done = true; t.forEach(clearTimeout); bootEl.classList.add('mos-fade'); OS.classList.remove('mos-dark'); setTimeout(function () { bootEl.className = 'mos-boot'; bootEl.innerHTML = ''; }, 320); };
  t.push(setTimeout(function () { bootEl.classList.add('mos-s1'); }, 250));
  t.push(setTimeout(function () { bootEl.classList.add('mos-s2'); }, 2000));
  t.push(setTimeout(finish, 2850));
  bootEl.onclick = finish;
}
function shutDown() {
  var go = function () {
    Object.keys(WINS).forEach(function (k) { closeWin(WINS[k], true); });
    bootEl.innerHTML = '<div class="mos-b2 mos-bye"><div class="mos-byet"><img alt="" src="' + esc(ART.bye) + '"><span>mariOS is shutting down...<\/span><\/div><\/div>';
    bootEl.className = 'mos-boot mos-on mos-s2';
    setTimeout(function () { bootEl.className = 'mos-boot mos-on'; bootEl.innerHTML = ''; OS.classList.add('mos-dark'); }, 1500);
    setTimeout(function () { booted = false; closeLaptop(function () { bootEl.className = 'mos-boot'; }); }, 1900);
  };
  if (paintDirty()) { msg({ title: 'Shut Down', icon: 'ask', text: 'your drawing in Paint hasn\'t been saved. shut down anyway? it will disappear.', buttons: ['Shut Down', 'Cancel'] }, function (v) { if (v === 'Shut Down') { go(); } }); }
  else { go(); }
}
function askReset() {
  msg({ title: 'Reset this Laptop', icon: 'warn', text: 'put the laptop back the way mari set it up? your icon spots, restored and deleted files, internet favourites and drawing wallpaper will all be cleared.', buttons: ['Reset', 'Cancel'] }, function (v) {
    if (v !== 'Reset') { return; }
    Object.keys(WINS).forEach(function (k) { closeWin(WINS[k], true); });
    try { localStorage.removeItem(KEY); localStorage.removeItem(WKEY); } catch (e) {}
    ST = loadST(); userWall = null; setWall(); buildIcons();
  });
}

// desktop pets: the adopted one lives on the blog, and on the desktop while the laptop is open
var PETS = CFG.pets || null, PETKEY = 'mariOS.v1.pet', PET = null, petList = null;
var pet, petImg, petPx = 2, petX = null, petMax = 0, petHover = false, petMode = 'idle', petRow = 1, petStep = 0, petFor = 10, petAwake = 0, petBlink = 20, petNext = null, petWalk = null, petT = null, petSeen = new WeakMap();
var PETROW = { left: 0, front: 1, right: 2, playLeft: 4, playRight: 5, nap: 6, rest: 7, moveLeft: 8, moveRight: 9, happy: 10, curious: 11, sleepy: 12, surprised: 13, love: 15 };
var PETIDLE = [0, 0, 1, 0, 2, 0, 0, 0, 0, 0];
// what she reacts to, and how
var PETLIKES = [['.mm-button', 'love'], ['.rc-gadget', 'love'], ['.pn-mini', 'happy'], ['.fp-closed', 'happy'], ['.sc-launch', 'surprised'], ['.mos-side', 'surprised'], ['.kd-root', 'curious'], ['.col-side .widget', 'curious'], ['.entry__title', 'curious']];
function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function petData() {
  if (petList) { return Promise.resolve(petList); }
  var dir = BASE + (clean(PETS.folder) || 'pets/');
  return (PETS.list ? Promise.resolve({ pets: PETS.list }) : fetch(dir + 'pets.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })).then(function (d) {
    petList = d.pets.map(function (p) { if (!/^data:/.test(p.sheet)) { p.sheet = dir + p.sheet; } return p; });
    return petList;
  });
}
function petDraw(col, x, lift) {
  petImg.style.left = -44 * col * petPx + 'px'; petImg.style.top = -34 * petRow * petPx + 'px';
  pet.style.left = (x === undefined ? petX : x) + 'px'; pet.style.transform = lift ? 'translateY(' + -lift * petPx + 'px)' : '';
}
function petSet(mode, row, steps) { petMode = mode; petRow = PETROW[row]; petStep = 0; petFor = steps; petDraw(0); }
function petFeel(mood, next) { petNext = next || null; petSet('feel', mood, 6); }
function petIdle() { petSet('idle', 'front', rnd(6, 20)); }
function petGo(x) {
  var len = PET.motion.stride * petPx, dir = x > petX ? 1 : -1, laps = Math.min(10, Math.round(Math.abs(x - petX) / len), Math.floor((dir > 0 ? petMax - petX : petX - 4) / len));
  if (laps < 1) { petIdle(); return; }
  petWalk = { dir: dir, laps: laps, from: petX }; petSet('walk', dir > 0 ? 'moveRight' : 'moveLeft', 0);
}
// things beside her: x is where she would stand
function petThings() {
  var inOS = desk && desk.contains(pet), box = inOS ? desk.getBoundingClientRect() : { left: 0, bottom: innerHeight }, e = inOS ? box.width / desk.clientWidth : 1, w = 44 * petPx, out = [];
  (inOS ? [['.mos-ic', 'curious']] : PETLIKES).forEach(function (k) {
    $$(k[0], inOS ? iconsBox : document).forEach(function (n) {
      if (out.some(function (o) { return n.contains(o.el); })) { return; }
      var r = n.getBoundingClientRect();
      if (!r.width || r.top > box.bottom - 10 || r.bottom < box.bottom - 150 * e) { return; }
      var l = (r.left - box.left) / e, wd = r.width / e;
      out.push({ el: n, mood: k[1], x: clamp(l + wd / 2 - w / 2, 4, petMax), near: petX + w > l - 12 && petX < l + wd + 12, fresh: !(petSeen.get(n) > Date.now()) });
    });
  });
  return out;
}
function petNotice() {
  var t = petThings().filter(function (o) { return o.near && o.fresh; })[0];
  if (!t) { return false; }
  petSeen.set(t.el, Date.now() + 30000); petFeel(t.mood); return true;
}
function petDecide() {
  if (petAwake > 1500) { petAwake = 0; petFeel('sleepy', function () { petSet('nap', 'nap', 180); }); return; }
  if (petNotice()) { return; }
  var n = Math.random(), t;
  if (n < 0.62 && !petHover) {
    t = petThings().filter(function (o) { return o.fresh && !o.near; });
    if (t.length && Math.random() < 0.6) { petGo(t[rnd(0, t.length - 1)].x); return; }
    var far = PET.motion.stride * petPx * rnd(3, 10), right = petX - far < 4 || (petX + far <= petMax && Math.random() < 0.5);
    petGo(petX + (right ? far : -far));
  }
  else if (n < 0.74) { petSet('play', Math.random() < 0.5 ? 'playLeft' : 'playRight', PET.actionColumns.length); }
  else if (n < 0.92) { petFeel(['happy', 'curious', 'happy', 'surprised'][rnd(0, 3)]); }
  else if (n < 0.97) { petSet('idle', Math.random() < 0.5 ? 'left' : 'right', 12); }
  else { petSet('idle', 'rest', 45); }
}
// draws the next frame and returns how long it stays up
function petFrame() {
  petStep++; petAwake++;
  if (petMode === 'walk') {
    var M = PET.motion, col = petStep % 6, lap = Math.floor(petStep / 6), x = petWalk.from + petWalk.dir * (lap * M.stride + M.offsetX[col]) * petPx;
    if (col === 0) {
      petX = x;
      if (petNotice()) { return 160; }
      if (lap >= petWalk.laps || petHover) { petIdle(); return 130; }
    }
    petDraw(col, x, M.lift[col]); return M.frameMs;
  }
  if (petStep >= petFor) {
    var go = petNext; petNext = null;
    if (go) { go(); } else if (petMode === 'idle' && petRow === 1) { petDecide(); } else if (petMode === 'nap') { petAwake = 0; petFeel('happy'); } else { petIdle(); }
    return petMode === 'feel' ? 160 : 130;
  }
  if (petMode === 'feel') { petDraw(petStep); return 160; }
  if (petMode === 'play') { petDraw(PET.actionColumns[petStep % PET.actionColumns.length]); return PET.frameMs; }
  if (petMode === 'nap') { return 130; }
  if (--petBlink < -1) { petBlink = rnd(18, 40); }
  petDraw(PETIDLE[petStep % PETIDLE.length] + (petBlink <= 0 ? 3 : 0)); return 130;
}
function petLoop() {
  clearTimeout(petT); petT = null;
  if (!PET || (RM && petMode !== 'feel')) { return; }
  petT = setTimeout(petLoop, document.hidden ? 300 : petFrame());
}
function petStay() { if (petMode === 'walk') { petX = parseFloat(pet.style.left); } }
function petTap() {
  if (petMode === 'feel' && petRow === PETROW.love) { return; }
  petStay(); petAwake = 0;
  if (petMode === 'nap') { petFeel('surprised', function () { petFeel('love'); }); } else { petFeel('love'); }
  petLoop();
}
// whole screen pixels only, so the art stays sharp at any laptop size or browser zoom
function petZoom(inOS, size) {
  var e = inOS ? G.k * (state === 'open' ? cam : camOpen()).s : 1, d = window.devicePixelRatio || 1;
  size = size || clamp(num(inOS ? PETS.laptopSize : PETS.blogSize, inOS ? 2 : 3), 1, 8);
  return { e: e, d: d, px: Math.max(Math.round(0.75 * size * d), Math.round(size * e * d - 0.1), 1) / (e * d) };
}
function petFit() {
  if (!PET || !pet) { return; }
  petStay();
  var inOS = desk && desk.contains(pet), at = petX === null ? 0.2 + Math.random() * 0.6 : petX / (petMax || 1), z = petZoom(inOS), d = z.d;
  petPx = z.px; petMax = Math.max(4, (inOS ? desk.clientWidth : document.documentElement.clientWidth) - 44 * petPx - 4); petX = clamp(at * petMax, 4, petMax);
  pet.style.width = 44 * petPx + 'px'; pet.style.height = 32 * petPx + 'px'; pet.style.bottom = 0;
  petImg.style.width = 264 * petPx + 'px'; petImg.style.height = 34 * PET.rows * petPx + 'px';
  if (petMode === 'walk') { petIdle(); } else { petDraw(0); }
  if (state === 'busy') { return; }
  var r = pet.getBoundingClientRect();
  petX += (Math.round(r.left * d) - r.left * d) / (d * z.e); pet.style.left = petX + 'px';
  pet.style.bottom = (r.bottom * d - Math.floor(r.bottom * d)) / (d * z.e) + 'px';
}
function petMove(home) {
  if (!PET || !pet) { return; }
  pet.classList.add('mos-pethide');
  setTimeout(function () {
    pet.classList.remove('mos-pethide', 'mos-pethop'); home.appendChild(pet); petFit(); void pet.offsetWidth; pet.classList.add('mos-pethop');
    if (!RM && petMode !== 'nap') { petFeel('happy'); }
  }, RM ? 0 : 160);
}
function petMake() {
  pet = h('<button type="button" class="mos-pet"><span><img alt="" draggable="false"><\/span><\/button>'); petImg = $('img', pet);
  pet.addEventListener('click', petTap);
  pet.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  pet.addEventListener('pointerenter', function (e) {
    petHover = e.pointerType === 'mouse';
    if (petHover && petMode === 'idle' && !RM && !(petSeen.get(pet) > Date.now())) { petSeen.set(pet, Date.now() + 15000); petFeel('curious'); }
  });
  pet.addEventListener('pointerleave', function () { petHover = false; });
  var wait = null;
  addEventListener('resize', function () { clearTimeout(wait); wait = setTimeout(petFit, 200); });
  addEventListener('scroll', function () { clearTimeout(wait); wait = setTimeout(function () { if (PET && !RM && state === 'closed' && petMode === 'idle') { petNotice(); } }, 250); }, { passive: true });
}
function petAdopt(p) {
  return loadImg(p.sheet).then(function (ok) {
    if (!ok) { return; }
    PET = p; if (!pet) { petMake(); }
    petImg.src = p.sheet; pet.setAttribute('aria-label', p.label);
    if (!pet.isConnected) { (state === 'closed' ? document.body : desk).appendChild(pet); }
    petIdle(); petFit(); petFeel('happy'); petLoop();
  });
}
function petBye() { PET = null; clearTimeout(petT); if (pet) { pet.remove(); } }
function petSave(id) { try { localStorage.setItem(PETKEY, id); } catch (e) {} }

// DesktopPets website: simple selection screen
function petPic(p, cls) { return '<span class="mie-petpic ' + (cls || '') + '" data-sheet="' + esc(p.id) + '"><\/span>'; }
function pagePets(s) {
  return {
    title: s.name,
    html: '<div class="mie-web mie-adopt"><div class="mie-dtop">' + ieLogo(s.id, s.name, 'mie-tlogo') + '<div class="mie-dtag">a happy home for little pixel pets<\/div><\/div><div class="mie-pets"><p class="mie-petload">finding the pets...<\/p><\/div>' + siteFoot(s.name) + '<\/div>',
    init: function (page) {
      var box = $('.mie-pets', page), pick = null, over = null, step = 0, z = petZoom(true, 2).px, dead = false, timer = null;
      var by = function (id) { return petList.filter(function (p) { return p.id === id; })[0]; };
      var show = function (el, p, row, col) { el.style.backgroundPosition = -44 * col * z + 'px ' + -34 * row * z + 'px'; };
      var dress = function (root) {
        $$('.mie-petpic', root).forEach(function (el) {
          var p = by(el.dataset.sheet);
          el.style.cssText = 'width:' + 44 * z + 'px;height:' + 34 * z + 'px;background-image:url("' + p.sheet + '");background-size:' + 264 * z + 'px ' + 34 * p.rows * z + 'px'; show(el, p, 1, 0);
        });
      };
      var bar = function () {
        var b = $('.mie-petbar', box), mine = PET, p = pick || mine;
        b.innerHTML = !p ? '<p>pick a little friend to take home!<\/p>' : petPic(p) + '<p>' + (p === mine ? '<b>' + esc(p.label) + '<\/b> lives with you now! look on your desktop.' : 'adopt <b>' + esc(p.label) + '<\/b>?') + '<\/p>' +
          (p === mine ? '<button type="button" class="mie-petbtn" data-do="bye">send home<\/button>' : '<button type="button" class="mie-petbtn mie-petyes" data-do="adopt">adopt me!<\/button>');
        dress(b);
        $$('.mie-pet', box).forEach(function (c) { c.setAttribute('aria-pressed', !!pick && c.dataset.pet === pick.id); c.classList.toggle('mie-mine', !!mine && c.dataset.pet === mine.id); });
      };
      petData().then(function (all) {
        if (dead) { return; }
        var kinds = [], open = all.filter(function (p) { return p.tier === 'regular'; });
        open.forEach(function (p) { if (kinds.indexOf(p.species) < 0) { kinds.push(p.species); } });
        box.innerHTML = '<div class="mie-petbar" aria-live="polite"><\/div>' + kinds.map(function (k) {
          return '<h3 class="mie-sh">' + esc({ bunny: 'bunnies', fox: 'foxes' }[k] || k + 's') + '<\/h3><div class="mie-petgrid">' + open.filter(function (p) { return p.species === k; }).map(function (p) {
            return '<button type="button" class="mie-pet" data-pet="' + esc(p.id) + '">' + petPic(p) + '<b>' + esc(p.label) + '<\/b><\/button>';
          }).join('') + '<\/div>';
        }).join('');
        dress(box); bar();
        box.addEventListener('click', function (e) {
          var c = e.target.closest('.mie-pet'), d = e.target.closest('[data-do]');
          if (c) { pick = by(c.dataset.pet); bar(); }
          if (d && d.dataset.do === 'adopt') { var p = pick; petAdopt(p).then(function () { if (PET === p) { petSave(p.id); pick = null; bar(); } }); }
          if (d && d.dataset.do === 'bye') { petBye(); petSave(''); pick = null; bar(); }
        });
        if (RM) { return; }
        box.addEventListener('pointerover', function (e) {
          var c = e.target.closest('.mie-pet'); if (c === over) { return; }
          if (over) { show($('.mie-petpic', over), by(over.dataset.pet), 1, 0); }
          over = c; step = 0;
        });
        timer = setInterval(function () { if (over) { step++; show($('.mie-petpic', over), by(over.dataset.pet), 15, step % 6); } }, 160);
      }, function () { box.innerHTML = '<p class="mie-petload">the pets are hiding! try again in a little bit.<\/p>'; });
      return function () { dead = true; clearInterval(timer); };
    }
  };
}
function petStart() {
  if (!PETS) { return; }
  var id = null; try { id = localStorage.getItem(PETKEY); } catch (e) {}
  if (id === null) { id = clean(PETS.start); }
  if (!id) { return; }
  var ready = new Promise(function (res) { if (document.readyState === 'complete') { res(); } else { addEventListener('load', res); } });
  Promise.all([petData(), ready]).then(function (a) { var p = a[0].filter(function (x) { return x.id === id; })[0]; if (p && !PET) { petAdopt(p); } }, function () {});
}
petStart();

// keyboard
document.addEventListener('keydown', function (e) {
  if (state !== 'open') { return; }
  var inField = e.target.closest && e.target.closest('textarea,input');
  if (e.key === 'Escape') {
    e.preventDefault();
    if (MSG && MSG.el.isConnected) { MSG.esc(); return; }
    if (MENU) { closeMenus(); return; }
    if (startMenu) { closeStart(); return; }
    if (paintEsc()) { return; }
    if (screenMode) { setScreenMode(false); return; }
    closeLaptop(); return;
  }
  if (TOP && TOP.o.onKey && TOP.o.onKey(e, inField)) { e.preventDefault(); return; }
  if (!inField && SEL && document.activeElement === SEL) {
    if (e.key === 'Enter') { e.preventDefault(); SEL._d.open(); }
  }
});

// recycle bin
var FILES = [];
(CFG.bin || []).forEach(function (f, i) {
  if (!f) { return; }
  var name = clean(f.name) || 'untitled', type = clean(f.type).toLowerCase(), img = clean(f.image);
  if (img === 'WALLPAPER') { img = ART.wallpaper; } else if (img === 'LOTUS_LOGO') { img = ART.logo; }
  if (type !== 'text' && type !== 'image') { type = 'other'; }
  FILES.push({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + i, name: name, type: type, url: img, text: txt(f.content), date: clean(f.date), from: clean(f.from) });
});
function inBin() { return FILES.filter(function (f) { return !ST.gone[f.id] && !ST.out[f.id]; }); }
function binCount() { return inBin().length; }
function fileThumb(f) { return f.type === 'image' && f.url ? f.url : icon(f.type === 'text' ? 'text_file' : f.type === 'image' ? 'image_file' : 'other_file'); }
function typeName(f) { return f.type === 'text' ? 'Text Document' : f.type === 'image' ? 'Picture' : 'File'; }
function niceDate(d) { if (!d) { return 'unknown'; } var x = new Date(d + 'T12:00:00'); return isNaN(x) ? d : x.toLocaleDateString(); }
function binChanged() {
  save(); buildIcons();
  var w = WINS.bin; if (w) { drawBin(w); setTitle(w, 'Recycle Bin', binCount() ? ART.binFull : ART.binEmpty); }
}
function restoreFile(f) { ST.out[f.id] = 1; binChanged(); }
function sendBack(f) { delete ST.out[f.id]; delete ST.icons['f:' + f.id]; binChanged(); }
function deleteFile(f) {
  msg({ title: 'Confirm File Delete', icon: 'warn', text: 'are you sure you want to permanently delete "' + f.name + '"? (only on your visit, mari\'s copy stays safe)', buttons: ['Yes', 'No'] }, function (v) {
    if (v === 'Yes') { ST.gone[f.id] = 1; delete ST.out[f.id]; binChanged(); }
  });
}
function emptyBin() {
  if (!binCount()) { return; }
  msg({ title: 'Confirm Multiple File Delete', icon: 'warn', text: 'are you sure you want to delete all ' + binCount() + ' items in the Recycle Bin? (only on your visit)', buttons: ['Yes', 'No'] }, function (v) {
    if (v === 'Yes') { inBin().forEach(function (f) { ST.gone[f.id] = 1; }); binChanged(); }
  });
}
function resetBin() { ST.gone = {}; ST.out = {}; FILES.forEach(function (f) { delete ST.icons['f:' + f.id]; }); binChanged(); }
function fileProps(f) {
  var w = openWin('props:' + f.id, { title: f.name + ' Properties', icon: icon('properties'), w: 300, h: 250, noMax: 1, noResize: 1, cls: 'mos-propw',
    build: function (b) {
      b.innerHTML = '<div class="mos-tabs"><span class="mos-tab mos-on">General<\/span><\/div><div class="mos-panel"><div class="mos-prow"><img alt=""><input class="mos-field" readonly><\/div><hr>' +
        '<table class="mos-ptab"><tr><td>Type:<\/td><td class="t1"><\/td><\/tr><tr><td>Location:<\/td><td>Recycle Bin<\/td><\/tr><tr><td>Original location:<\/td><td class="t2"><\/td><\/tr><tr><td>Deleted:<\/td><td class="t3"><\/td><\/tr><tr><td>Size:<\/td><td class="t4"><\/td><\/tr><\/table><\/div>' +
        '<div class="mos-msgbtns"><button class="mos-btn">OK<\/button><\/div>';
      $('img', b).src = f.type === 'image' && f.url ? icon('image_file') : fileThumb(f); $('input', b).value = f.name;
      $('.t1', b).textContent = typeName(f); $('.t2', b).textContent = f.from || 'unknown'; $('.t3', b).textContent = niceDate(f.date);
      $('.t4', b).textContent = f.type === 'text' ? f.text.length + ' characters' : f.type === 'image' ? 'a picture' : 'a mystery';
      $('.mos-btn', b).onclick = function () { closeWin(w); };
    } });
}
function openFile(f) {
  if (f.type === 'text') { openNote(f); }
  else if (f.type === 'image' && f.url) { openViewer(f); }
  else { msg({ title: f.name, icon: 'ask', text: 'mariOS doesn\'t know how to open "' + f.name + '". some things are better left a mystery.', buttons: ['OK'] }); }
}
var binView = 'icons', binSel = null;
function openBin() {
  openWin('bin', { title: 'Recycle Bin', icon: binCount() ? ART.binFull : ART.binEmpty, w: 540, h: 360, minW: 380, minH: 220,
    build: function (b, w) {
      b.classList.add('mos-col');
      b.appendChild(menuBar([
        ['File', function () { var f = selFile(); return [{ t: 'Open', f: function () { openFile(f); }, off: !f }, { t: 'Restore', f: function () { restoreFile(f); }, off: !f }, { t: 'Delete', f: function () { deleteFile(f); }, off: !f }, { t: 'Properties', f: function () { fileProps(f); }, off: !f }, '-', { t: 'Empty Recycle Bin', f: emptyBin, off: !binCount() }, { t: 'Reset Recycle Bin', f: resetBin }, '-', { t: 'Close', f: function () { closeWin(w); } }]; }],
        ['Edit', function () { return [{ t: 'Restore All', f: function () { inBin().forEach(function (f) { ST.out[f.id] = 1; }); binChanged(); }, off: !binCount() }]; }],
        ['View', function () { return [{ t: 'Thumbnails', on: binView === 'icons', f: function () { binView = 'icons'; drawBin(w); } }, { t: 'Details', on: binView === 'details', f: function () { binView = 'details'; drawBin(w); } }]; }],
        ['Help', function () { return [{ t: 'About the Recycle Bin', f: function () { msg({ title: 'About', icon: 'info', text: 'things ' + NAME + ' threw away, abandoned or decided not to post. restore or delete them, it only changes your copy.' }); } }]; }]
      ]));
      b.appendChild(h('<div class="mos-tool"><button class="mos-tbtn" disabled>' + ico('back') + '<span>Back<\/span><\/button><button class="mos-tbtn" disabled>' + ico('forward') + '<\/button><button class="mos-tbtn" disabled>' + ico('up') + '<\/button><i class="mos-tsep"><\/i><button class="mos-tbtn mos-bview">' + ico('views') + '<span>Views<\/span><\/button><\/div>'));
      b.appendChild(h('<div class="mos-addr"><span>Address<\/span><div class="mos-field mos-af"><img alt="" class="mos-bi"><span>Recycle Bin<\/span><\/div><button class="mos-tbtn mos-go">' + ico('go') + '<span>Go<\/span><\/button><\/div>'));
      b.appendChild(h('<div class="mos-tasks"><button class="mos-tbtn mos-t-open">' + ico('text_file') + 'Open<\/button><button class="mos-tbtn mos-t-one">' + ico('restore_all') + 'Restore<\/button><button class="mos-tbtn mos-t-del">' + ico('empty_bin') + 'Delete<\/button><i class="mos-tsep"><\/i>' +
        '<button class="mos-tbtn mos-t-all">' + ico('restore_all') + 'Restore All<\/button><button class="mos-tbtn mos-t-empty">' + ico('empty_bin') + 'Empty Bin<\/button><button class="mos-tbtn mos-t-reset">' + ico('reset_bin') + 'Reset Bin<\/button><\/div>'));
      b.appendChild(h('<div class="mos-exp"><div class="mos-files" tabindex="0"><\/div><\/div>'));
      $('.mos-t-open', b).onclick = function () { var f = selFile(); if (f) { openFile(f); } };
      $('.mos-t-one', b).onclick = function () { var f = selFile(); if (f) { restoreFile(f); } };
      $('.mos-t-del', b).onclick = function () { var f = selFile(); if (f) { deleteFile(f); } };
      b.appendChild(h('<div class="mos-status"><span class="mos-st1"><\/span><span class="mos-st2">Recycle Bin<\/span><\/div>'));
      $('.mos-bview', b).onclick = function () { binView = binView === 'icons' ? 'details' : 'icons'; drawBin(w); };
      $('.mos-t-empty', b).onclick = emptyBin;
      $('.mos-t-all', b).onclick = function () { inBin().forEach(function (f) { ST.out[f.id] = 1; }); binChanged(); };
      $('.mos-t-reset', b).onclick = resetBin;
      var area = $('.mos-files', b);
      area.addEventListener('pointerdown', function (e) { if (!e.target.closest('.mos-fi')) { binSel = null; drawSel(w); } });
      area.addEventListener('contextmenu', function (e) { if (!e.target.closest('.mos-fi')) { e.preventDefault(); ctxMenu(e, [{ t: 'Thumbnails', on: binView === 'icons', f: function () { binView = 'icons'; drawBin(w); } }, { t: 'Details', on: binView === 'details', f: function () { binView = 'details'; drawBin(w); } }, '-', { t: 'Empty Recycle Bin', f: emptyBin, off: !binCount() }, { t: 'Reset Recycle Bin', f: resetBin }]); } });
      drawBin(w);
    },
    onKey: function (e, inField) {
      var f = selFile(); if (inField || !f) { return false; }
      if (e.key === 'Delete') { deleteFile(f); return true; }
      if (e.key === 'Enter') { openFile(f); return true; }
      return false;
    }
  });
}
function selFile() { var f = null; FILES.forEach(function (x) { if (x.id === binSel && !ST.gone[x.id] && !ST.out[x.id]) { f = x; } }); return f; }
function drawBin(w) {
  var b = w.body, area = $('.mos-files', b), list = inBin();
  $('.mos-bi', b).src = list.length ? ART.binFull : ART.binEmpty;
  area.className = 'mos-files mos-v-' + binView;
  if (binView === 'details') {
    area.innerHTML = '<div class="mos-dh"><span>Name<\/span><span>Original Location<\/span><span>Date Deleted<\/span><span>Type<\/span><\/div>';
  } else { area.innerHTML = ''; }
  list.forEach(function (f) {
    var el = binView === 'details'
      ? h('<div class="mos-fi mos-row" tabindex="-1"><span><img class="mos-px" alt=""><em><\/em><\/span><span class="c2"><\/span><span class="c3"><\/span><span class="c4"><\/span><\/div>')
      : h('<div class="mos-fi" tabindex="-1"><span class="mos-fth"><img alt="" draggable="false"><\/span><em><\/em><\/div>');
    var im = $('img', el);
    if (binView === 'details') { im.src = icon(f.type === 'text' ? 'text_file' : f.type === 'image' ? 'image_file' : 'other_file'); $('.c2', el).textContent = f.from || ''; $('.c3', el).textContent = niceDate(f.date); $('.c4', el).textContent = typeName(f); }
    else { im.src = fileThumb(f); if (f.type === 'image' && f.url) { el.classList.add('mos-isimg'); } else { im.className = 'mos-px'; } }
    $('em', el).textContent = f.name; el.title = f.name; el.dataset.id = f.id;
    var last = 0;
    el.addEventListener('pointerdown', function (e) {
      binSel = f.id; drawSel(w);
      if (e.button > 0) { return; }
      var now = Date.now(); if (e.pointerType === 'touch' ? now - last < 450 : now - last < 400) { last = 0; openFile(f); } else { last = now; }
    });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); binSel = f.id; drawSel(w); ctxMenu(e, [{ t: 'Open', b: 1, f: function () { openFile(f); } }, { t: 'Restore', f: function () { restoreFile(f); } }, '-', { t: 'Delete', f: function () { deleteFile(f); } }, '-', { t: 'Properties', f: function () { fileProps(f); } }]); });
    area.appendChild(el);
  });
  if (!list.length) { area.appendChild(h('<p class="mos-empty">the recycle bin is empty.<\/p>')); }
  drawSel(w);
}
function drawSel(w) {
  var b = w.body, f = selFile();
  $$('.mos-fi', b).forEach(function (el) { el.classList.toggle('mos-sel', !!f && el.dataset.id === f.id); });
  var n = binCount();
  $('.mos-st1', b).textContent = f ? '1 object selected' : n + (n === 1 ? ' object' : ' objects');
  ['.mos-t-open', '.mos-t-one', '.mos-t-del'].forEach(function (c) { var x = $(c, b); if (x) { x.disabled = !f; } });
  $('.mos-t-empty', b).disabled = !n; $('.mos-t-all', b).disabled = !n;
}

// folders
var DIRS = [];
function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
function readDir(list, parent) {
  var out = [];
  (list || []).forEach(function (f, i) {
    if (!f) { return; }
    var name = clean(f.name) || 'untitled', type = clean(f.type).toLowerCase(), img = clean(f.image);
    if (img === 'WALLPAPER') { img = ART.wallpaper; } else if (img === 'LOTUS_LOGO') { img = ART.logo; }
    if (!type && f.items) { type = 'folder'; }
    if (type === 'code') { type = 'text'; }
    if (['text', 'image', 'tutorial', 'folder'].indexOf(type) < 0) { type = 'other'; }
    var n = { id: (parent ? parent.id + '/' : 'dir:') + slug(name) + '-' + i, name: name, type: type, url: img, text: txt(f.content), parent: parent };
    if (type === 'folder') { n.items = readDir(f.items, n); }
    out.push(n);
  });
  return out;
}
DIRS = readDir((CFG.folders || []).map(function (f) { return f && { name: f.name, type: 'folder', items: f.items }; }), null);
function dirIcon(n) {
  if (n.type === 'folder') { return icon('folder'); }
  if (n.type === 'image' && n.url) { return n.url; }
  return icon(n.type === 'text' ? 'text_file' : n.type === 'tutorial' ? 'properties' : n.type === 'image' ? 'image_file' : 'other_file');
}
function dirType(n) { return { folder: 'File Folder', text: 'Text Document', image: 'Picture', tutorial: 'Tutorial' }[n.type] || 'File'; }
function dirSize(n) { return n.type === 'folder' ? n.items.length + (n.items.length === 1 ? ' item' : ' items') : n.type === 'text' ? n.text.length + ' characters' : n.type === 'image' ? 'a picture' : n.type === 'tutorial' ? 'a guide' : 'a mystery'; }
function openDirItem(n, w) {
  if (n.type === 'folder') { goDir(w, n); }
  else if (n.type === 'text') { openNote(n); }
  else if (n.type === 'image' && n.url) { openViewer(n); }
  else if (n.type === 'tutorial') { openTutorial(n); }
  else { msg({ title: n.name, icon: 'ask', text: 'mariOS doesn\'t know how to open "' + n.name + '". some things are better left a mystery.', buttons: ['OK'] }); }
}
var dirView = 'icons';
function openFolder(root) {
  var w = openWin('dirw:' + root.id, { title: root.name, icon: icon('folder_open'), w: 520, h: 340, minW: 340, minH: 200,
    build: function (b, w) {
      w.hist = [root]; w.at = 0; w.sel = null;
      b.classList.add('mos-col');
      b.appendChild(menuBar([
        ['File', function () { var n = w.sel; return [{ t: 'Open', b: 1, f: function () { openDirItem(n, w); }, off: !n }, '-', { t: 'Close', f: function () { closeWin(w); } }]; }],
        ['View', function () { return [{ t: 'Thumbnails', on: dirView === 'icons', f: function () { dirView = 'icons'; drawDir(w); } }, { t: 'Details', on: dirView === 'details', f: function () { dirView = 'details'; drawDir(w); } }]; }],
        ['Help', function () { return [{ t: 'About this folder', f: function () { msg({ title: 'About', icon: 'info', text: 'things ' + NAME + ' made and wanted to share. double-click to open, and copy anything you like.' }); } }]; }]
      ]));
      b.appendChild(h('<div class="mos-tool"><button class="mos-tbtn mos-d-back">' + ico('back') + '<span>Back<\/span><\/button><button class="mos-tbtn mos-d-fwd">' + ico('forward') + '<\/button><button class="mos-tbtn mos-d-up" title="Up">' + ico('up') + '<\/button><i class="mos-tsep"><\/i><button class="mos-tbtn mos-d-view" title="Views">' + ico('views') + '<\/button><\/div>'));
      b.appendChild(h('<div class="mos-addr"><span>Address<\/span><div class="mos-field mos-af"><img alt="" class="mos-bi"><span class="mos-d-path"><\/span><\/div><\/div>'));
      b.appendChild(h('<div class="mos-exp"><div class="mos-files" tabindex="0"><\/div><\/div>'));
      b.appendChild(h('<div class="mos-status"><span class="mos-st1"><\/span><span class="mos-st2"><\/span><\/div>'));
      $('.mos-d-back', b).onclick = function () { if (w.at > 0) { w.at--; w.sel = null; drawDir(w); } };
      $('.mos-d-fwd', b).onclick = function () { if (w.at < w.hist.length - 1) { w.at++; w.sel = null; drawDir(w); } };
      $('.mos-d-up', b).onclick = function () { var p = w.hist[w.at].parent; if (p) { goDir(w, p); } };
      $('.mos-d-view', b).onclick = function () { dirView = dirView === 'icons' ? 'details' : 'icons'; drawDir(w); };
      $('.mos-files', b).addEventListener('pointerdown', function (e) { if (!e.target.closest('.mos-fi')) { w.sel = null; dirSel(w); } });
      drawDir(w);
    },
    onKey: function (e, inField) {
      if (inField) { return false; }
      if (e.key === 'Enter' && w.sel) { openDirItem(w.sel, w); return true; }
      if (e.key === 'Backspace') { var p = w.hist[w.at].parent; if (p) { goDir(w, p); } return true; }
      return false;
    }
  });
}
function goDir(w, n) { w.hist = w.hist.slice(0, w.at + 1).concat([n]); w.at = w.hist.length - 1; w.sel = null; drawDir(w); }
function drawDir(w) {
  var b = w.body, cur = w.hist[w.at], area = $('.mos-files', b), path = [], p = cur;
  while (p) { path.unshift(p.name); p = p.parent; }
  setTitle(w, cur.name, icon('folder_open'));
  $('.mos-bi', b).src = icon('folder_open'); $('.mos-d-path', b).textContent = 'Desktop\\' + path.join('\\');
  $('.mos-d-back', b).disabled = w.at === 0; $('.mos-d-fwd', b).disabled = w.at >= w.hist.length - 1; $('.mos-d-up', b).disabled = !cur.parent;
  area.className = 'mos-files mos-d3 mos-v-' + dirView;
  area.innerHTML = dirView === 'details' ? '<div class="mos-dh"><span>Name<\/span><span>Type<\/span><span>Size<\/span><\/div>' : '';
  cur.items.forEach(function (n) {
    var el = dirView === 'details'
      ? h('<div class="mos-fi mos-row" tabindex="-1"><span><img class="mos-px" alt=""><em><\/em><\/span><span class="c2"><\/span><span class="c3"><\/span><\/div>')
      : h('<div class="mos-fi" tabindex="-1"><span class="mos-fth"><img alt="" draggable="false"><\/span><em><\/em><\/div>');
    var im = $('img', el);
    if (dirView === 'details') { im.src = n.type === 'image' ? icon('image_file') : dirIcon(n); $('.c2', el).textContent = dirType(n); $('.c3', el).textContent = dirSize(n); }
    else { im.src = dirIcon(n); if (n.type === 'image' && n.url) { el.classList.add('mos-isimg'); } else { im.className = 'mos-px'; } }
    $('em', el).textContent = n.name; el.title = n.name; el._n = n;
    var last = 0;
    el.addEventListener('pointerdown', function (e) {
      w.sel = n; dirSel(w);
      if (e.button > 0) { return; }
      var now = Date.now(); if (e.pointerType === 'touch' ? now - last < 450 : now - last < 400) { last = 0; openDirItem(n, w); } else { last = now; }
    });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); w.sel = n; dirSel(w); ctxMenu(e, [{ t: 'Open', b: 1, f: function () { openDirItem(n, w); } }]); });
    area.appendChild(el);
  });
  if (!cur.items.length) { area.appendChild(h('<p class="mos-empty">this folder is empty.<\/p>')); }
  $('.mos-st2', b).textContent = cur.name;
  dirSel(w);
}
function dirSel(w) {
  var b = w.body, n = w.hist[w.at].items.length;
  $$('.mos-fi', b).forEach(function (el) { el.classList.toggle('mos-sel', el._n === w.sel); });
  $('.mos-st1', b).textContent = w.sel ? '1 object selected' : n + (n === 1 ? ' object' : ' objects');
}
// tutorials: paragraphs, "# " headings, and a line holding only a picture link shows that picture
function openTutorial(n) {
  openWin('tut:' + n.id, { title: n.name + ' - Tutorial', icon: icon('properties'), w: 460, h: 360, minW: 260, minH: 180,
    build: function (b, w) {
      b.classList.add('mos-col');
      b.appendChild(menuBar([['File', function () { return [{ t: 'Close', f: function () { closeWin(w); } }]; }]]));
      var doc = h('<div class="mos-tut"><\/div>'), para = [];
      b.appendChild(doc);
      var flush = function () { if (para.length) { var p = document.createElement('p'); p.textContent = para.join('\n'); doc.appendChild(p); para = []; } };
      n.text.split('\n').forEach(function (line) {
        var t = line.trim();
        if (/^https?:\/\/\S+$/i.test(t)) { flush(); var im = document.createElement('img'); im.alt = ''; im.src = t; doc.appendChild(im); }
        else if (/^#\s+/.test(t)) { flush(); var hd = document.createElement('h3'); hd.textContent = t.replace(/^#\s+/, ''); doc.appendChild(hd); }
        else if (!t) { flush(); }
        else { para.push(line); }
      });
      flush();
    } });
}

// notepad + picture viewer
function openNote(f) {
  openWin('note:' + f.id, { title: f.name + ' - Notepad', icon: icon('notepad'), w: 380, h: 260, minW: 200, minH: 120,
    build: function (b, w) {
      b.classList.add('mos-col');
      var ta = h('<textarea class="mos-note" spellcheck="false"><\/textarea>'); ta.value = f.text;
      b.appendChild(menuBar([
        ['File', function () { return [{ t: 'Close', f: function () { closeWin(w); } }]; }],
        ['Edit', function () { return [{ t: 'Select All', k: 'Ctrl+A', f: function () { ta.focus(); ta.select(); } }]; }],
        ['Format', function () { return [{ t: 'Word Wrap', on: !ta.classList.contains('mos-nowrap'), f: function () { ta.classList.toggle('mos-nowrap'); } }]; }]
      ]));
      b.appendChild(ta);
    } });
}
function openViewer(f) {
  var z = 0;
  openWin('view:' + f.id, { title: f.name + ' - Picture Viewer', icon: icon('picture_viewer'), w: 440, h: 330, minW: 260, minH: 200,
    build: function (b, w) {
      b.classList.add('mos-col');
      b.innerHTML = '<div class="mos-pv"><img alt="" draggable="false"><\/div><div class="mos-pvbar"><button class="mos-tbtn" data-z="fit" title="Best Fit">Best Fit<\/button><button class="mos-tbtn" data-z="1" title="Actual Size">1:1<\/button><i class="mos-tsep"><\/i><button class="mos-tbtn" data-z="in" title="Zoom In">' + ico('zoom_in') + '+<\/button><button class="mos-tbtn" data-z="out" title="Zoom Out">' + ico('zoom_out') + '&#8211;<\/button><span class="mos-pvz"><\/span><\/div>';
      var im = $('img', b), pv = $('.mos-pv', b), lab = $('.mos-pvz', b);
      im.src = f.url;
      var fitZ = function () { return Math.min(1, (pv.clientWidth - 16) / (im.naturalWidth || 1), (pv.clientHeight - 16) / (im.naturalHeight || 1)); };
      var apply = function () { var s = z || fitZ(); im.style.width = (im.naturalWidth * s) + 'px'; lab.textContent = Math.round(s * 100) + '%'; };
      im.onload = apply;
      $$('[data-z]', b).forEach(function (btn) { btn.onclick = function () { var v = btn.dataset.z, cur = z || fitZ(); z = v === 'fit' ? 0 : v === '1' ? 1 : clamp(cur * (v === 'in' ? 1.25 : 0.8), 0.05, 8); apply(); }; });
      w.o.onResize = function () { if (!z) { apply(); } };
    } });
}

// internet explorer
var IEC = CFG.ie || {}, IEHOME = IEC.home || {}, IELOGO = IEC.logos || {}, IEICON = IEC.icons || {};
IELOGO.home = IEC.mari;
function arr(a) { return Array.isArray(a) ? a : []; }
var WEB = clean(IEHOME.name) || 'Mari!';

// my websites: mari://address
var SITES = {}, SITELIST = [];
arr(IEC.sites).forEach(function (s) {
  if (!s) { return; }
  var id = slug(clean(s.address).replace(/^mari:\/\//i, '')).replace(/^-+|-+$/g, '');
  if (!id || SITES[id] || id === 'home' || id === 'search') { return; }
  SITES[id] = { id: id, name: clean(s.name) || id, about: clean(s.about), keywords: clean(s.keywords) };
  SITELIST.push(SITES[id]);
});

// directories
function makeDir(kind, cats, items) {
  var D = { kind: kind, cats: [], items: [] };
  function cat(n) {
    n = clean(n) || 'Miscellaneous';
    var c = D.cats.filter(function (x) { return x.name.toLowerCase() === n.toLowerCase(); })[0];
    if (!c) { c = { name: n, id: slug(n).replace(/^-+|-+$/g, ''), items: [] }; D.cats.push(c); }
    return c;
  }
  arr(cats).forEach(cat);
  arr(items).forEach(function (x) {
    if (!x) { return; }
    var link = clean(x.link);
    if (!/^https?:\/\/\S+$/i.test(link)) { return; }
    var e = { kind: kind, name: clean(x.name) || link.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, ''), link: link, about: clean(x.about),
      picture: clean(x.picture), button: clean(x.button), keywords: clean(x.keywords), featured: x.featured === true || clean(x.featured) === 'true' };
    e.cat = cat(x.category); e.cat.items.push(e); D.items.push(e);
  });
  D.live = D.cats.filter(function (c) { return c.items.length; });
  return D;
}
var DIR = { surf: makeDir('surf', IEC.surfCats, IEC.surf), graphics: makeDir('graphics', IEC.gfxCats, IEC.gfx) };

// ads: banners that lead to my own websites
var ADS = [];
arr(IEC.ads).forEach(function (a) {
  if (!a || a.on === false || clean(a.on) === 'false') { return; }
  var looks = ['flash', 'glitter', 'lime', 'aqua', 'grape'], look = clean(a.look).toLowerCase();
  ADS.push({ text: clean(a.text), small: clean(a.small), look: looks.indexOf(look) < 0 ? looks[ADS.length % 5] : look, picture: clean(a.picture), goes: addrOf(a.goes) });
});
function adHTML() {
  if (!ADS.length) { return ''; }
  var a = ADS[Math.floor(Math.random() * ADS.length)];
  var inner = a.picture ? '<img alt="' + esc(a.text) + '" src="' + esc(a.picture) + '">'
    : '<span class="mie-adi">' + drawn('star') + '<\/span><span class="mie-adt"><b>' + esc(a.text) + '<\/b>' + (a.small ? '<i>' + esc(a.small) + '<\/i>' : '') + '<\/span><span class="mie-adc">CLICK HERE!<\/span>';
  return '<div class="mie-adw"><small>advertisement<\/small><a href="#" class="mie-ad' + (a.picture ? ' mie-ad-pic' : ' mie-ad-' + a.look) + '" data-go="' + esc(a.goes) + '">' + inner + '<\/a><\/div>';
}

// temporary drawn pictures for the unfinished sites (replaced by IE_ICONS in the settings)
var PXC = { r: '#d6246e', p: '#ff9ec7', g: '#7cc242', y: '#ffd84a', o: '#ff8a3d', a: '#4fcfcf', b: '#2a9a9e', l: '#b49af0', v: '#7a5bc8', w: '#fff', k: '#5a2340', e: '#fff5dc' };
var PXI = {
  star: ['....o....', '...oyo...', '...oyo...', 'oooyyyooo', '.oyyyyyo.', '..oyyyo..', '..oyoyo..', '.oyo.oyo.', '.oo...oo.'],
  egg: ['....eeee....', '...eeeeee...', '..eelleeeee.', '..eelleeeee.', '.eeeeeeeeee.', '.eeeeeeeeee.', '.eekkeekkee.', '.kkeekkeekk.', '.eeeeeelle..', '.eeeeeellee.', '..eeeeeeee..', '...eeeeee...']
};
var PXCACHE = {};
function drawn(n) {
  if (!PXCACHE[n]) {
    var m = PXI[n] || PXI.star, r = '';
    m.forEach(function (row, y) { for (var x = 0; x < row.length;) { var c = row[x], e = x; while (e < row.length && row[e] === c) { e++; } if (PXC[c]) { r += '<rect x="' + x + '" y="' + y + '" width="' + (e - x) + '" height="1" fill="' + PXC[c] + '"/>'; } x = e; } });
    PXCACHE[n] = '<svg class="mie-pxi" viewBox="0 0 ' + m[0].length + ' ' + m.length + '" shape-rendering="crispEdges" aria-hidden="true">' + r + '<\/svg>';
  }
  return PXCACHE[n];
}
// an icon from IE_ICONS, or the drawn one
function ieIcon(n, cls) { var u = clean(IEICON[n]); return '<span class="mie-ic' + (cls ? ' ' + cls : '') + '">' + (u ? '<img alt="" src="' + esc(u) + '">' : drawn(n)) + '<\/span>'; }
// a mariOS icon (sheet, ICONS setting or built-in), as an image
function ieImg(role, cls) { return '<img class="mie-im' + (cls ? ' ' + cls : '') + '" alt="" src="' + icon(role) + '">'; }
// the icon for one of my websites, or the webpage icon
function siteRole(id) { return SHEETMAP['ie_' + id] || trimU(CUSTOM['ie_' + id]) ? 'ie_' + id : 'ie_page'; }
function addrRole(a) { if (/^https?:/i.test(a)) { return 'internet_zone'; } var p = parseAddr(a); return SITES[p.id] && !p.sub ? siteRole(p.id) : 'ie_page'; }
// a logo from IE_LOGOS, or styled text
function ieLogo(id, name, cls) { var u = clean(IELOGO[id]); return u ? '<img class="mie-logoimg ' + cls + '" alt="' + esc(name) + '" src="' + esc(u) + '" draggable="false">' : '<span class="mie-logotxt ' + cls + '">' + esc(name) + '<\/span>'; }

// addresses
function addrOf(s) {
  s = clean(s); if (/^https?:\/\//i.test(s)) { return s; }
  return 'mari://' + (s.replace(/^mari:\/*/i, '') || 'home');
}
function parseAddr(a) {
  var m = /^mari:\/\/([^\/?#]*)\/?([^?#]*)(?:\?q=(.*))?$/i.exec(a) || [];
  var q = null; if (m[3] != null) { try { q = decodeURIComponent(m[3].replace(/\+/g, ' ')); } catch (e) { q = m[3]; } }
  return { id: (m[1] || '').toLowerCase(), sub: (m[2] || '').toLowerCase().replace(/\/+$/, ''), q: q };
}
function typed(v) {
  v = String(v || '').trim();
  if (!v) { return 'mari://home'; }
  if (/^mari:/i.test(v)) { return addrOf(v); }
  if (/^https?:\/\//i.test(v)) { return v; }
  if (/^www\.|^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(v) && !/\s/.test(v)) { return 'https://' + v; }
  var id = v.toLowerCase();
  if (id === 'home' || SITES[id]) { return 'mari://' + id; }
  return 'mari://search?q=' + encodeURIComponent(v);
}
// the name to show for an address, so saved favourites follow renamed sites
function nameOf(a, fallback) {
  var p = parseAddr(a);
  if (p.id === 'home' && !p.sub) { return WEB; }
  if (SITES[p.id] && !p.sub) { return SITES[p.id].name; }
  return fallback || a;
}
function lk(addr, label, cls) { return '<a href="#" data-go="' + esc(addr) + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + label + '<\/a>'; }
function xl(url, label, cls) { return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' + (cls ? ' class="' + cls + '"' : '') + '>' + label + '<\/a>'; }
function openExt(url) {
  if (!/^https?:\/\//i.test(url)) { return; }
  window.open(url, '_blank', 'noopener,noreferrer');
  ieStatus('Opened ' + url + ' in a new window');
}

// favourites
function marks() { if (!Array.isArray(ST.marks)) { ST.marks = []; } return ST.marks; }
function isMarked(a) { return marks().some(function (m) { return m.a === a; }); }
function toggleMark(a, t) {
  var l = marks(), i = -1; l.forEach(function (m, j) { if (m.a === a) { i = j; } });
  if (i >= 0) { l.splice(i, 1); } else { l.push({ a: a, t: t || a }); }
  save(); syncMarks();
}
function heart(a, t) { var on = isMarked(a); return '<button class="mie-heart' + (on ? ' mie-on' : '') + '" data-mark="' + esc(a) + '" data-t="' + esc(t) + '" title="' + (on ? 'remove from Favorites' : 'add to Favorites') + '"><img alt="" src="' + icon(on ? 'fav_on' : 'fav_off') + '"><\/button>'; }
function syncMarks() {
  if (!IEW) { return; }
  $$('[data-mark]', IEW.body).forEach(function (b) {
    var on = isMarked(b.dataset.mark); b.classList.toggle('mie-on', on); b.title = on ? 'remove from Favorites' : 'add to Favorites';
    var im = $('img', b); if (im) { im.src = icon(on ? 'fav_on' : 'fav_off'); }
    if (b.classList.contains('mie-addfav')) { b.textContent = on ? 'Remove from Favorites' : 'Add to Favorites'; }
  });
  drawFavPane();
}
function drawFavPane() {
  if (!IEW) { return; } var l = $('.mos-fpl', IEW.body); l.innerHTML = '';
  if (!marks().length) { l.innerHTML = '<p>no favourites yet! click Add to save the page you are on.<\/p>'; }
  marks().forEach(function (m) {
    var r = h('<div class="mie-fpi"><button class="mos-lnk">' + ico(addrRole(m.a)) + '<span><\/span><\/button><button class="mie-fpd" title="remove">&#215;<\/button><\/div>');
    $('span', r).textContent = nameOf(m.a, m.t); r.firstChild.title = m.a;
    r.firstChild.onclick = function () { ieGo(m.a); };
    $('.mie-fpd', r).onclick = function () { toggleMark(m.a); };
    l.appendChild(r);
  });
}

// pages: each returns { title, html } or null for "cannot be displayed"
var IEH = { list: ['mari://home'], at: 0 }, IEW = null, ieTimer = null, ieCur = null, ieCounted = false, ieKill = null;
function siteFoot(name) { return '<div class="mie-foot">&#169; ' + new Date().getFullYear() + ' ' + esc(name) + ' &#183; best viewed in mariOS<\/div>'; }
function searchForm(q) {
  return '<form class="mie-sf"><input class="mie-q mie-field" type="text" value="' + esc(q || '') + '" spellcheck="false" autocomplete="off" aria-label="Search"><button type="submit">Search<\/button><button type="button" data-lucky="1">' + ieImg('ie_lucky', 'mie-bico') + 'I\'m Feeling Lucky<\/button><\/form>';
}
function visits() {
  // counts once each time the laptop is switched on, not every time the page is drawn
  if (!ieCounted) { ieCounted = true; ST.visits = (ST.visits || 0) + 1; save(); }
  return ST.visits || 1;
}

function pageHome() {
  var d = new Date(), ups = arr(IEHOME.updates).map(clean).filter(Boolean);
  var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], mons = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var count = ('000000' + visits()).slice(-6).split('').map(function (n) { return '<i>' + n + '<\/i>'; }).join('');
  var on = isMarked('mari://home');
  return {
    title: WEB,
    html: '<div class="mie-web mie-home"><div class="mie-hwrap">' +
      '<div class="mie-hhead"><div class="mie-hlogobox">' + ieLogo('home', WEB, 'mie-hlogo') + '<\/div>' +
        '<div class="mie-hmeta"><span>' + days[d.getDay()] + ', ' + mons[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + '<\/span>' +
        '<a href="#" class="mie-addfav" data-mark="mari://home" data-t="' + esc(WEB) + '">' + (on ? 'Remove from Favorites' : 'Add to Favorites') + '<\/a><\/div><\/div>' +
      '<div class="mie-hsearch">' + searchForm('') + '<\/div>' +
      adHTML() +
      '<div class="mie-hcols"><div class="mie-hmain"><div class="mie-hbar">Web Directory<\/div><div class="mie-dir">' +
        SITELIST.map(function (s) {
          return '<div class="mie-dent">' + lk('mari://' + s.id, ieImg(siteRole(s.id), 'mie-dico'), 'mie-dicol') + '<div class="mie-dtx"><div class="mie-dtt">' + lk('mari://' + s.id, esc(s.name), 'mie-dname') + heart('mari://' + s.id, s.name) + '<\/div><div class="mie-dabout">' + esc(s.about) + '<\/div><\/div><\/div>';
        }).join('') +
      '<\/div><\/div>' +
      '<div class="mie-hside"><div class="mie-hbar">Visitors<\/div><div class="mie-hbox"><div class="mie-count">' + count + '<\/div><small>your visits to ' + esc(WEB) + '<\/small><\/div>' +
        (ups.length ? '<div class="mie-hbar">' + ieImg('ie_news', 'mie-hico') + 'What\'s New<\/div><ul class="mie-hbox mie-news">' + ups.map(function (u) { return '<li>' + esc(u) + '<\/li>'; }).join('') + '<\/ul>' : '') +
      '<\/div><\/div>' +
      siteFoot(WEB) + '<\/div><\/div>'
  };
}

function entryHTML(e) {
  var pic = e.button ? '<img class="mie-88" alt="" src="' + esc(e.button) + '" loading="lazy">' : (e.picture ? '<img class="mie-eth" alt="" src="' + esc(e.picture) + '" loading="lazy">' : '');
  return '<div class="mie-ent">' + (pic ? xl(e.link, pic, 'mie-epic') : '') + '<div class="mie-etx">' + xl(e.link, esc(e.name), 'mie-en') + ' ' + heart(e.link, e.name) +
    (e.about ? '<div class="mie-ea">' + esc(e.about) + '<\/div>' : '') + '<div class="mie-eu">' + esc(e.link.replace(/^https?:\/\//i, '').replace(/\/$/, '')) + '<\/div><\/div><\/div>';
}
function pageDir(id, s, sub) {
  var D = DIR[id], c = sub ? D.cats.filter(function (x) { return x.id === sub; })[0] : null;
  if (sub && !c) { return null; }
  var crumbs = c ? lk('mari://' + id, esc(s.name)) + ' &gt; <b>' + esc(c.name) + '<\/b>' : '<b>' + esc(s.name) + '<\/b>';
  var cats = D.live.length ? '<div class="mie-dcats">' + D.live.map(function (x) { return '<span>' + (x === c ? '<b>' + esc(x.name) + '<\/b>' : lk('mari://' + id + '/' + x.id, esc(x.name))) + ' <small>(' + x.items.length + ')<\/small><\/span>'; }).join('') + '<\/div>' : '';
  var body;
  if (!D.items.length) {
    body = '<p class="mie-soon"><b>no links here yet!<\/b><br>' + esc(NAME) + ' is still collecting them. check back soon.<\/p>';
  } else if (c) {
    body = '<h3 class="mie-sh">' + esc(c.name) + '<\/h3>' + c.items.map(entryHTML).join('');
  } else {
    var feat = D.items.filter(function (e) { return e.featured; });
    body = '<h3 class="mie-sh">Categories<\/h3>' + cats + (feat.length ? '<h3 class="mie-sh">Featured<\/h3>' + feat.map(entryHTML).join('') : '') +
      '<h3 class="mie-sh">Newest additions<\/h3>' + D.items.slice(-5).reverse().map(entryHTML).join('');
  }
  return {
    title: (c ? c.name + ' - ' : '') + s.name,
    html: '<div class="mie-web mie-dirsite mie-' + id + '"><div class="mie-dtop">' + ieLogo(id, s.name, 'mie-tlogo') + '<div class="mie-dtag">' + esc(s.about) + '<\/div><\/div>' +
      '<div class="mie-dbar"><span class="mie-crumb">' + crumbs + '<\/span>' + (D.items.length ? '<button type="button" class="mie-rand" data-rand="' + id + '">Random site!<\/button>' : '') + heart(c ? 'mari://' + id + '/' + c.id : 'mari://' + id, c ? c.name + ' - ' + s.name : s.name) + '<\/div>' +
      (c ? cats : '') + '<div class="mie-dbody">' + body + '<\/div>' + siteFoot(s.name) + '<\/div>'
  };
}
function pageAdopt(s) {
  return {
    title: s.name,
    html: '<div class="mie-web mie-adopt"><div class="mie-dtop">' + ieLogo(s.id, s.name, 'mie-tlogo') + '<div class="mie-dtag">a happy home for little pixel pets<\/div><\/div>' +
      '<div class="mie-uc">' + ieIcon('egg', 'mie-egg') + '<h2>our pets are still hatching!<\/h2><p>' + esc(s.name) + ' is under construction. soon you\'ll be able to adopt a tiny friend to live on your desktop.<\/p>' +
      '<div class="mie-hatch"><i><\/i><\/div><small>please come back soon!<\/small><\/div>' + siteFoot(s.name) + '<\/div>'
  };
}
function pageBuild(s) {
  return { title: s.name, html: '<div class="mie-web mie-build"><div class="mie-dtop">' + ieLogo(s.id, s.name, 'mie-tlogo') + '<\/div><p class="mie-soon"><b>this page is under construction!<\/b><br>check back soon.<\/p>' + siteFoot(s.name) + '<\/div>' };
}

function searchAll(q) {
  var terms = q.toLowerCase().split(/\s+/).filter(Boolean), out = [];
  if (!terms.length) { return out; }
  var pool = [{ name: WEB, about: 'the homepage', keywords: 'home homepage portal', cat: 'mariOS site', a: 'mari://home' }]
    .concat(SITELIST.map(function (s) { return { name: s.name, about: s.about, keywords: s.keywords + ' ' + s.id, cat: 'mariOS site', a: 'mari://' + s.id }; }))
    .concat(PQ.map(function (q) { return { name: q.title, about: clean(q.d.mission), keywords: 'quiz quizzes magazine ' + q.id, cat: SITES.quizzes ? SITES.quizzes.name : 'quiz', a: q.addr }; }))
    .concat(DIR.surf.items.concat(DIR.graphics.items).map(function (e) { return { name: e.name, about: e.about, keywords: e.keywords + ' ' + e.link, cat: e.cat.name, a: e.link }; }));
  pool.forEach(function (r) {
    var n = r.name.toLowerCase(), k = (r.keywords + ' ' + r.cat).toLowerCase(), ab = r.about.toLowerCase(), sc = 0;
    var ok = terms.every(function (t) { var hit = 0; if (n.indexOf(t) >= 0) { hit += 3; } if (k.indexOf(t) >= 0) { hit += 2; } if (ab.indexOf(t) >= 0) { hit += 1; } sc += hit; return hit > 0; });
    if (ok) { r.score = sc; out.push(r); }
  });
  return out.sort(function (x, y) { return y.score - x.score; });
}
function pageSearch(q) {
  q = q || ''; var res = searchAll(q);
  var list = res.map(function (r) {
    var ext = /^https?:/i.test(r.a);
    return '<div class="mie-sr">' + (ext ? xl(r.a, esc(r.name), 'mie-en') : lk(r.a, esc(r.name), 'mie-en')) + ' ' + heart(r.a, r.name) + (r.about ? '<div class="mie-ea">' + esc(r.about) + '<\/div>' : '') +
      '<div class="mie-eu">' + esc(r.a.replace(/^https?:\/\//i, '')) + ' - <span>' + esc(r.cat) + '<\/span><\/div><\/div>';
  }).join('');
  return {
    title: (q ? q + ' - ' : '') + WEB + ' Search',
    html: '<div class="mie-web mie-search"><div class="mie-stop">' + lk('mari://home', ieLogo('home', WEB, 'mie-hlogo mie-small'), 'mie-slogo') + searchForm(q) + '<\/div>' +
      '<div class="mie-sbar"><b>' + ieImg('zoom_in', 'mie-hico') + 'Web<\/b><span>' + (q ? (res.length ? 'Results <b>1<\/b> - <b>' + res.length + '<\/b> for <b>' + esc(q) + '<\/b>' : 'No results for <b>' + esc(q) + '<\/b>') : 'type something to search for') + '<\/span><\/div>' +
      (res.length ? '<div class="mie-srl">' + list + '<\/div>' : q ? '<div class="mie-snone"><p>your search - <b>' + esc(q) + '<\/b> - didn\'t find anything.<\/p><p>try:<\/p><ul><li>checking the spelling<\/li><li>different or fewer words<\/li><li>a word like <b>quiz<\/b>, <b>pets<\/b> or <b>blinkies<\/b><\/li><\/ul><\/div>' : '') +
      siteFoot(WEB) + '<\/div>'
  };
}
function lucky(q) {
  var r = searchAll(q)[0];
  if (!r) { ieGo('mari://search?q=' + encodeURIComponent(q)); return; }
  if (/^https?:/i.test(r.a)) { openExt(r.a); } else { ieGo(r.a); }
}
function pageError(a) {
  return {
    title: 'Cannot find page',
    html: '<div class="mie-web mie-err"><div class="mie-eh">' + ieImg('alert_warning', 'mie-eico') + '<h2>The page cannot be displayed<\/h2><\/div>' +
      '<p>the page you are looking for might be taking a little nap, or the address was typed a bit wrong.<\/p><hr>' +
      '<p>Please try the following:<\/p><ul>' +
      '<li>check the spelling in the <b>Address<\/b> bar: <code>' + esc(a) + '<\/code><\/li>' +
      '<li>click the <b>Refresh<\/b> button, or try again later.<\/li>' +
      '<li>go to the ' + lk('mari://home', esc(WEB) + ' home page') + ' and look for links to the page you want.<\/li>' +
      '<li>click the <b>Back<\/b> button to try another link.<\/li><\/ul>' +
      '<p class="mie-ecode">Cannot find page or address<br>Internet Explorer<\/p><\/div>'
  };
}
// to give a site its own page, add  address: function (site, subpage) { return { title: ``, html: `` }; }
var PAGES = {
  adoptme: function (s, sub) { return sub ? null : CFG.pets ? pagePets(s) : pageAdopt(s); },
  quizzes: function (s, sub) { return pageQuiz(s, sub); },
  surf: function (s, sub) { return pageDir('surf', s, sub); },
  graphics: function (s, sub) { return pageDir('graphics', s, sub); }
};
function route(a) {
  var p = parseAddr(a), r = null;
  if (p.id === 'home' && !p.sub) { r = pageHome(); }
  else if (p.id === 'search') { r = pageSearch(p.q); }
  else if (SITES[p.id]) { r = PAGES[p.id] ? PAGES[p.id](SITES[p.id], p.sub) : (p.sub ? null : pageBuild(SITES[p.id])); }
  return r || pageError(a);
}

// the browser window
function openIE(start) {
  qmStart();
  if (!WINS.ie) { IEH = { list: [typeof start === 'string' ? start : 'mari://home'], at: 0 }; }
  IEW = openWin('ie', { title: 'Internet Explorer', icon: ART.ie, w: Math.round(clamp(DW - 40, 640, 780)), h: Math.round(clamp(DH - 24, 450, 580)), minW: 340, minH: 220, cls: 'mos-iew',
    build: function (b, w) {
      IEW = w; b.classList.add('mos-col');
      b.appendChild(h('<div class="mos-tool"><button class="mos-tbtn mos-ie-back">' + ico('back') + '<span>Back<\/span><\/button><button class="mos-tbtn mos-ie-fwd" title="Forward">' + ico('forward') + '<\/button><button class="mos-tbtn mos-ie-ref" title="Refresh">' + ico('refresh') + '<\/button><button class="mos-tbtn mos-ie-home" title="Home">' + ico('home') + '<span>Home<\/span><\/button><i class="mos-tsep"><\/i><button class="mos-tbtn mos-ie-fav">' + ico('favourites') + '<span>Favorites<\/span><\/button><button class="mos-tbtn mos-push mos-ie-help" title="Help">' + ico('help') + '<span>Help<\/span><\/button><span class="mos-throb"><img alt="" src="' + esc(ART.ieLoad) + '"><\/span><\/div>'));
      $('.mos-ie-help', b).onclick = function () { msg({ title: 'Internet Explorer Help', icon: 'info', text: 'type an address like mari://surf in the Address bar and press Enter, or type any words to search. Favorites shows your saved pages, and the little heart next to things saves them there. links to real websites open in a new tab.' }); };
      b.appendChild(h('<div class="mos-addr"><span>Address<\/span><div class="mos-field mos-af mie-af"><img class="mos-px" alt="" src="' + icon('ie_page') + '"><input class="mie-url mie-field" type="text" spellcheck="false" autocomplete="off" aria-label="Address"><\/div><button class="mos-tbtn mos-ie-go">' + ico('go') + '<span>Go<\/span><\/button><\/div>'));
      b.appendChild(h('<div class="mos-iebody"><div class="mos-favpane"><div class="mos-fph">Favorites<button class="mos-lnk mos-fpx" title="Close">&#215;<\/button><\/div><div class="mie-fpt"><button class="mos-btn mie-fpadd">Add...<\/button><\/div><div class="mos-fpl"><\/div><\/div><div class="mos-page mie-page"><\/div><\/div>'));
      b.appendChild(h('<div class="mos-status"><span class="mos-st1"><img class="mos-px" alt="" src="' + icon('ie_page') + '"><span class="mos-stt">Done<\/span><span class="mos-prog"><i><\/i><\/span><\/span><span class="mos-st2"><img class="mos-px" alt="" src="' + icon('internet_zone') + '">Internet<\/span><\/div>'));
      var url = $('.mie-url', b), page = $('.mie-page', b);
      $('.mos-ie-back', b).onclick = function () { if (IEH.at > 0) { IEH.at--; ieShow(); } };
      $('.mos-ie-fwd', b).onclick = function () { if (IEH.at < IEH.list.length - 1) { IEH.at++; ieShow(); } };
      $('.mos-ie-ref', b).onclick = ieShow;
      $('.mos-ie-go', b).onclick = function () { ieGo(typed(url.value)); };
      url.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); ieGo(typed(url.value)); url.blur(); } else if (e.key === 'Escape') { url.value = ieCur || ''; url.select(); } });
      url.addEventListener('focus', function () { setTimeout(function () { url.select(); }, 0); });
      $('.mos-ie-home', b).onclick = function () { ieGo('mari://home'); };
      $('.mos-ie-fav', b).onclick = function () { b.classList.toggle('mos-favs'); drawFavPane(); };
      $('.mos-fpx', b).onclick = function () { b.classList.remove('mos-favs'); };
      $('.mie-fpadd', b).onclick = function () { if (ieCur && !isMarked(ieCur)) { toggleMark(ieCur, IEW.pageTitle || ieCur); } };
      wirePage(page);
      ieShow();
    },
    onGone: function () { IEW = null; clearTimeout(ieTimer); if (ieKill) { ieKill(); ieKill = null; } },
    onKey: function (e, inField) {
      if (e.key === 'F5') { ieShow(); return true; }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'd' || e.key === 'D') && ieCur) { if (!isMarked(ieCur)) { toggleMark(ieCur, IEW.pageTitle || ieCur); } return true; }
      if (!inField && e.key === 'Backspace' && IEH.at > 0) { IEH.at--; ieShow(); return true; }
      return false;
    }
  });
}
function wirePage(page) {
  page.addEventListener('click', function (e) {
    var t = e.target.closest('a,button'); if (!t || !page.contains(t)) { return; }
    if (t.dataset.mark) { e.preventDefault(); toggleMark(t.dataset.mark, t.dataset.t); return; }
    if (t.dataset.go) { e.preventDefault(); ieGo(t.dataset.go); return; }
    if (t.dataset.soon) { e.preventDefault(); msg({ title: 'Coming Soon', icon: 'heart', text: t.dataset.soon + ' is coming in a future issue. check back soon!' }); return; }
    if (t.dataset.lucky) { e.preventDefault(); var q = $('.mie-q', t.form).value.trim(); if (q) { lucky(q); } return; }
    if (t.dataset.rand) { e.preventDefault(); var L = DIR[t.dataset.rand].items; if (L.length) { openExt(L[Math.floor(Math.random() * L.length)].link); } return; }
    if (t.tagName === 'A' && t.target === '_blank') { ieStatus('Opening ' + t.href + ' in a new window'); }
  });
  page.addEventListener('submit', function (e) {
    e.preventDefault(); var q = $('.mie-q', e.target); if (q && q.value.trim()) { ieGo('mari://search?q=' + encodeURIComponent(q.value.trim())); }
  });
  page.addEventListener('keydown', function (e) { if (e.target.classList && e.target.classList.contains('mie-q')) { e.stopPropagation(); } });
  page.addEventListener('mouseover', function (e) {
    if (!IEW || IEW.body.classList.contains('mos-loading')) { return; }
    var t = e.target.closest('a,[data-mark]');
    if (!t || !page.contains(t)) { ieStatus('Done'); return; }
    ieStatus(t.dataset.tip || t.dataset.go || (t.dataset.mark ? (isMarked(t.dataset.mark) ? 'remove from Favorites' : 'add to Favorites') : '') || (t.target === '_blank' ? t.href : '') || 'Done');
  });
  page.addEventListener('mouseleave', function () { if (IEW && !IEW.body.classList.contains('mos-loading')) { ieStatus('Done'); } });
}
function ieStatus(t) { if (IEW) { $('.mos-stt', IEW.body).textContent = t; } }
function ieGo(a) {
  if (/^https?:\/\//i.test(a)) { openExt(a); if (IEW) { $('.mie-url', IEW.body).value = ieCur || ''; } return; }
  if (!IEW) { openIE(a); return; }
  IEH.list = IEH.list.slice(0, IEH.at + 1); if (IEH.list[IEH.at] !== a) { IEH.list.push(a); } IEH.at = IEH.list.length - 1; ieShow();
}
// a page can change its own address without reloading (magazine page turns)
function ieReplace(a) { if (!IEW || a === ieCur) { return; } IEH.list[IEH.at] = a; ieCur = a; var u = $('.mie-url', IEW.body); if (u && document.activeElement !== u) { u.value = a; } drawFavPane(); }
function ieShow() {
  if (!IEW) { return; }
  var b = IEW.body, a = IEH.list[IEH.at], page = $('.mie-page', b);
  ieCur = a;
  $('.mos-ie-back', b).disabled = IEH.at === 0; $('.mos-ie-fwd', b).disabled = IEH.at >= IEH.list.length - 1;
  $('.mie-url', b).value = a;
  b.classList.remove('mos-loading'); void b.offsetWidth; b.classList.add('mos-loading');
  ieStatus('Opening page ' + a + '...');
  clearTimeout(ieTimer);
  // the old page stays up until the new one is ready
  ieTimer = setTimeout(function () {
    if (!IEW) { return; }
    var r = route(a);
    if (ieKill) { ieKill(); ieKill = null; }
    page.innerHTML = r.html; page.scrollTop = 0;
    if (r.init) { ieKill = r.init(page) || null; }
    IEW.pageTitle = r.title; setTitle(IEW, r.title + ' - Internet Explorer', ART.ie);
    b.classList.remove('mos-loading'); ieStatus('Done'); drawFavPane();
  }, RM || !page.firstChild ? 0 : 380);
}

// quiz me, mari!: newsstand, magazine reader, quizzes and the sticker book
// everything for the magazine lives in the quiz-me-mari folder next to laptop.js
var QMU = BASE + 'quiz-me-mari/', QMI = [], QMQ = {}, QMB = [], PQ = [], QMS = { issue: null, view: null, play: null, from: null }, QMWAIT = [], QMSTATE = '';
var QMP = {}; ['wall', 'desk', 'rack', 'note', 'front', 'binder', 'apple', 'album'].forEach(function (k) { QMP[k] = QMU + 'ui/' + k + '.webp'; });
function qmJSON(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) { throw new Error(u); } return r.json(); }); }
function qmStart() {
  if (QMSTATE) { return; } QMSTATE = 'loading';
  qmJSON(QMU + 'magazine.json').then(function (M) {
    return Promise.all(arr(M.quizzes).map(function (q) {
      return qmJSON(QMU + 'quizzes/' + clean(q.address) + '.json').then(function (d) { q.d = d; }, function () { q.d = null; });
    })).then(function () { return M; });
  }).then(function (M) {
    arr(M.quizzes).forEach(function (q) {
      var id = clean(q.address), d = q.d;
      if (id && d && arr(d.questions).length && arr(d.results).length) { QMQ[id] = { id: id, d: d, brief: q.briefing || d.introBounds || null, title: clean(d.title) || id, start: clean(q.start) }; }
    });
    arr(M.issues).forEach(function (s) {
      var id = clean(s.id); if (!id || arr(s.pages).length < 2) { return; }
      var F = QMU + 'issues/' + id + '/', I = { id: id, name: clean(s.name) || id, rack: F + 'issue.webp', pages: [null], spots: arr(s.spots) };
      arr(s.pages).forEach(function (p, i) { p = p || {}; I.pages.push({ n: i + 1, name: clean(p.name) || ('Page ' + (i + 1)), pic: F + 'pages/' + ('0' + (i + 1)).slice(-2) + '.webp', quiz: QMQ[clean(p.quiz)] ? clean(p.quiz) : '', reads: +p.reads || 0 }); });
      I.last = I.pages.length - 1; I.views = Math.floor(I.last / 2) + 1;
      QMI.push(I);
      I.pages.forEach(function (p) { if (p && p.quiz) { var Q = QMQ[p.quiz]; PQ.push({ title: Q.title, d: Q.d, id: p.quiz, addr: 'mari://quizzes/' + I.id + '/' + ('0' + p.n).slice(-2) }); } });
    });
    QMB = arr(M.book); QMSTATE = 'ok';
  }).catch(function () { QMSTATE = 'fail'; }).then(function () { var w = QMWAIT; QMWAIT = []; w.forEach(function (f) { f(); }); });
}
function qmIssue(id) { return QMI.filter(function (x) { return x.id === id; })[0]; }
function qmQuizPage(qid) { var r = null; QMI.forEach(function (I) { I.pages.forEach(function (p) { if (p && p.quiz === qid && !r) { r = { I: I, n: p.n }; } }); }); return r; }

// stickers are saved on their own, per issue, quiz and result
var QMKEY = 'mariOS.qmm';
function qmLoad() {
  var o = null; try { o = JSON.parse(localStorage.getItem(QMKEY)); } catch (e) { o = null; }
  if (!o || typeof o !== 'object' || !o.got) {
    o = { v: 1, got: {} };
    // stickers earned in the first test version of the magazine
    try { var old = JSON.parse(localStorage.getItem('qmm-07-v2')); var I = QMI[0]; if (old && old.results && I) { Object.keys(old.results).forEach(function (k) { var m = /^(\d+)-(\w+)$/.exec(k), pg = m && I.pages[+m[1]]; if (pg && pg.quiz) { o.got[I.id + '/' + pg.quiz + '/' + m[2]] = 1; } }); } } catch (e) {}
  }
  return o;
}
function qmGot(issue, quiz, res) { return !!qmLoad().got[issue + '/' + quiz + '/' + res]; }
function qmEarn(issue, quiz, res) { var o = qmLoad(), k = issue + '/' + quiz + '/' + res; if (!o.got[k]) { o.got[k] = Date.now(); try { localStorage.setItem(QMKEY, JSON.stringify(o)); } catch (e) {} } }

var QMFONTS = false;
function qmFonts() {
  if (QMFONTS) { return; } QMFONTS = true;
  var css = [['Nunito', 'nu'], ['Barlow Condensed', 'bar'], ['Caveat', 'hand'], ['Fraunces', 'fra']].map(function (f) { return "@font-face{font-family:'" + f[0] + "';font-weight:700;font-display:swap;src:url(" + QMU + 'fonts/' + f[1] + '.woff)}'; }).join('');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
}
// one unit for type and chrome sizes, from the space the magazine has
function qmUnit(el) { el.style.setProperty('--qmm-u', (Math.min(el.clientWidth, el.clientHeight * 1.25) / 100).toFixed(2) + 'px'); }
function qmBg(u) { return ' style="background-image:url(\'' + esc(u) + '\')"'; }
function qmImg(u, cls) { return '<img class="' + cls + '" alt="" src="' + esc(u) + '" draggable="false">'; }
var QMKEYF = '<svg class="qmm-svg" aria-hidden="true"><filter id="qmm-key" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 -4.3333 -4.3333 -4.3333 12.745 0"/><\/filter><\/svg>';

// routes inside the magazine site
function pageQuiz(s, sub) {
  qmFonts(); qmStart();
  if (QMSTATE === 'loading') { return { title: s.name, html: '<div class="qmm qmm-stand"><p class="qmm-empty">opening the magazine...<\/p><\/div>', init: function () { var on = true; QMWAIT.push(function () { if (on) { ieShow(); } }); return function () { on = false; }; } }; }
  if (QMSTATE === 'fail') { return { title: s.name, html: '<div class="qmm qmm-stand"><p class="qmm-empty">the magazine files could not be loaded. check the quiz-me-mari folder.<\/p><\/div>' }; }
  var parts = (sub || '').split('/');
  if (!parts[0]) { return qmStand(s); }
  if (parts[0] === 'book') { return qmBookPage(s); }
  var I = qmIssue(parts[0]), n = 1;
  if (!I) { var qp = qmQuizPage(parts[0]); if (!qp) { return null; } I = qp.I; n = qp.n; }
  else if (parts[1]) { n = parseInt(parts[1], 10); if (!(n >= 1 && n <= I.last)) { return null; } }
  return qmReaderPage(s, I, n);
}

// the newsstand
function qmStand(s) {
  var I = QMI[0];
  if (!I) { return { title: s.name, html: '<div class="qmm qmm-stand"><p class="qmm-empty">the first issue is on its way!<\/p><\/div>' }; }
  var more = QMI.length > 1 ? '<div class="qmm-issues">' + QMI.map(function (x, i) { return '<button type="button" data-qi="' + i + '"' + (i ? '' : ' class="qmm-on"') + '>' + esc(x.name) + '<\/button>'; }).join('') + '<\/div>' : '';
  return {
    title: s.name,
    html: '<div class="qmm qmm-stand"' + qmBg(QMP.wall) + '>' + QMKEYF + '<div class="qmm-rack">' + qmImg(QMP.rack, 'qmm-l') + qmImg(QMP.note, 'qmm-l') +
      '<button type="button" class="qmm-mag" data-go="mari://quizzes/' + I.id + '" aria-label="Open ' + esc(I.name) + '"><\/button>' +
      '<button type="button" class="qmm-bnd" data-go="mari://quizzes/book" aria-label="My Quiz Book"><\/button>' +
      qmImg(I.rack, 'qmm-l qmm-magpic') + qmImg(QMP.binder, 'qmm-l qmm-bndpic') + qmImg(QMP.front, 'qmm-l') +
      '<button type="button" class="qmm-charm" aria-label="Swing the apple charm">' + qmImg(QMP.apple, 'qmm-apple') + '<\/button><\/div>' + more + '<\/div>',
    init: function (page) {
      var root = $('.qmm', page), rack = $('.qmm-rack', page);
      function fit() { var W = root.clientWidth, H = root.clientHeight - (QMI.length > 1 ? 34 : 0), w = Math.min(W, H * 112 / 90); rack.style.width = w + 'px'; rack.style.height = (w * 90 / 112) + 'px'; qmUnit(root); }
      var ro = window.ResizeObserver ? new ResizeObserver(fit) : null; if (ro) { ro.observe(root); } fit();
      root.addEventListener('click', function (e) {
        var c = e.target.closest('.qmm-charm');
        if (c && !RM && c.animate) { c.animate([-11, -28, 5, -20, -5, -15, -9, -11].map(function (d) { return { transform: 'rotate(' + d + 'deg)' }; }), { duration: 1600, easing: 'ease-in-out' }); }
        var b = e.target.closest('[data-qi]');
        if (b) {
          var x = QMI[+b.dataset.qi]; $$('[data-qi]', root).forEach(function (o) { o.classList.toggle('qmm-on', o === b); });
          var m = $('.qmm-mag', root); m.dataset.go = 'mari://quizzes/' + x.id; m.setAttribute('aria-label', 'Open ' + x.name);
          $('.qmm-magpic', root).src = x.rack;
        }
      });
      return function () { if (ro) { ro.disconnect(); } };
    }
  };
}

// the sticker book
function qmBookPage(s) {
  var back = QMS.from;
  return {
    title: 'My Quiz Book - ' + s.name,
    html: '<div class="qmm qmm-bookv"' + qmBg(QMP.desk) + '><div class="qmm-top"><span><button type="button" data-go="mari://quizzes">&#8249;&nbsp; Newsstand<\/button><\/span><b>MY QUIZ BOOK<\/b><span>' +
      (back ? '<button type="button" data-qm="return">Go back<\/button>' : '') + '<\/span><\/div><div class="qmm-hold"><div class="qmm-album">' + qmImg(QMP.album, 'qmm-alb') + '<div class="qmm-albin"><\/div><\/div><\/div><\/div>',
    init: function (page) { return qmBook(page); }
  };
}
function qmBook(page) {
  var root = $('.qmm', page), alb = $('.qmm-album', page), inner = $('.qmm-albin', page), hold = $('.qmm-hold', page), tab = 0;
  function draw() {
    var T = QMB[tab] || {}, h = '', got = 0, total = 0;
    if (arr(T.sections).length) {
      T.sections.forEach(function (S) {
        var col = +S.columns || 2, size = +S.size || 170, gap = +S.gap || 200, x = +S.x || 300, y = +S.y || 120;
        h += '<div class="qmm-sub" style="left:' + x / 12 + '%;top:' + y / 8.1 + '%">' + esc(clean(S.title)) + '<\/div>';
        arr(S.stickers).forEach(function (k, a) {
          var cx = x + (a % col - (col - 1) / 2) * gap, cy = y + 37 + size * 0.474 + Math.floor(a / col) * (size + 9);
          var issue = clean(k.issue), quiz = clean(k.quiz), res = clean(k.result), own = !!(res && quiz && qmGot(issue, quiz, res)), name = clean(k.name);
          total++; if (own) { got++; }
          var file = clean(k.file) || name;
          h += '<button type="button" class="qmm-stk' + (own ? ' qmm-own' : '') + '" style="left:' + cx / 12 + '%;top:' + cy / 8.1 + '%;width:' + size / 12 + '%" data-quiz="' + esc(quiz) + '" data-res="' + (own ? esc(res) : '') + '" data-page="' + (+S.page || 0) + '" data-issue="' + esc(issue) + '" aria-label="' + esc(own ? 'Revisit ' + name : name + ' (not collected yet)') + '">' +
            '<img alt="" draggable="false" src="' + esc(QMU + (own ? 'stickers/' : 'outlines/') + file + '.webp') + '"><\/button>';
        });
      });
      h += '<div class="qmm-tally">' + got + ' / ' + total + ' collected<\/div>' + (clean(T.note) ? '<div class="qmm-hint">' + esc(clean(T.note)) + '<\/div>' : '');
    } else {
      h += '<div class="qmm-sub" style="left:24.9%;top:16.8%">Coming soon<\/div><div class="qmm-sub" style="left:74.75%;top:16.8%">Coming soon<\/div>';
      [299, 897].forEach(function (x) { [257, 447, 637].forEach(function (y) { [-111, 111].forEach(function (u) { h += '<div class="qmm-unk" style="left:' + (x + u) / 12 + '%;top:' + y / 8.1 + '%">?<\/div>'; }); }); });
    }
    QMB.forEach(function (t, i) { h += '<button type="button" class="qmm-tab' + (i === tab ? ' qmm-on' : '') + '" data-tab="' + i + '" style="top:' + (102 + i * 90) / 8.1 + '%" aria-label="' + esc(clean(t.tab) || 'Collection ' + (i + 1)) + '"><\/button>'; });
    inner.innerHTML = h;
  }
  function fit() { qmUnit(root); var W = hold.clientWidth, H = hold.clientHeight, w = Math.max(60, Math.min(W * 0.94, H * 0.96 * 1200 / 810)); alb.style.width = w + 'px'; alb.style.height = (w * 810 / 1200) + 'px'; alb.style.fontSize = (w / 100) + 'px'; }
  root.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) { return; }
    if (t.dataset.tab) { tab = +t.dataset.tab; draw(); return; }
    if (t.dataset.qm === 'return') { var f = QMS.from; if (f) { QMS.view = f.view; QMS.play = f.play; QMS.issue = f.issue; ieGo(f.addr); } return; }
    if (t.classList.contains('qmm-stk')) {
      var qp = t.dataset.quiz ? qmQuizPage(t.dataset.quiz) : null, I = qp ? qp.I : (qmIssue(t.dataset.issue) || QMI[0]), n = qp ? qp.n : (+t.dataset.page || 0);
      if (!I || !n) { return; }
      QMS.issue = I.id; QMS.view = Math.floor(n / 2); QMS.play = t.dataset.res && qp ? { n: n, at: t.dataset.res } : null; QMS.jump = !QMS.play;
      ieGo('mari://quizzes/' + I.id + '/' + ('0' + n).slice(-2));
    }
  });
  var ro = window.ResizeObserver ? new ResizeObserver(fit) : null; if (ro) { ro.observe(hold); }
  fit(); draw();
  return function () { if (ro) { ro.disconnect(); } };
}

// the magazine reader
function qmReaderPage(s, I, n) {
  return {
    title: I.name + ' - ' + s.name,
    html: '<div class="qmm qmm-reader" tabindex="-1"' + qmBg(QMP.desk) + '><div class="qmm-top"><span class="qmm-tl"><\/span><b class="qmm-ind"><\/b><span><button type="button" data-qm="book">My Quiz Book<\/button><\/span><\/div>' +
      '<div class="qmm-hold"><div class="qmm-book"><\/div><div class="qmm-world"><\/div><\/div>' +
      '<button type="button" class="qmm-edge qmm-prev" data-qm="prev" aria-label="Previous page">&#8249;<\/button><button type="button" class="qmm-edge qmm-next" data-qm="next" aria-label="Next page">&#8250;<\/button>' +
      '<div class="qmm-foot"><\/div><\/div>',
    init: function (page) { return qmReader(page, I, n); }
  };
}
function qmReader(page, I, startPage) {
  var root = $('.qmm', page), hold = $('.qmm-hold', page), book = $('.qmm-book', page), world = $('.qmm-world', page), foot = $('.qmm-foot', page);
  var tl = $('.qmm-tl', page), ind = $('.qmm-ind', page), alive = true, timers = [], anims = [], turning = false;
  var W = 1, H = 1, pw = 100, single = false, view = 0, spage = startPage, focus = 0, mode = 'read';
  function later(fn, ms) { var t = setTimeout(function () { if (alive) { fn(); } }, ms); timers.push(t); }
  function pad2(x) { return ('0' + x).slice(-2); }
  function P(n) { return I.pages[n]; }
  // which pages a view shows: view 0 is the cover, the last view the back cover
  function leftOf(v) { return v === 0 ? 0 : 2 * v; }
  function rightOf(v) { return 2 * v + 1 <= I.last && !(v > 0 && 2 * v === I.last) ? (v === 0 ? 1 : 2 * v + 1) : 0; }
  function viewOf(n) { return Math.floor(n / 2); }
  function shiftOf(v) { return single ? 0 : (leftOf(v) ? (rightOf(v) ? 0 : 0.5) : -0.5); }
  function face(n, hits) {
    var p = P(n); if (!p) { return '<div class="qmm-blank"><\/div>'; }
    var art = '<img class="qmm-art" alt="' + esc(p.name) + '" src="' + esc(p.pic) + '" draggable="false">';
    return art + (hits ? hitsFor(n) : '');
  }
  function hit(label, act, x, y, w, h, cls) { return '<button type="button" class="qmm-hit' + (cls ? ' ' + cls : '') + '" data-act="' + act + '" aria-label="' + esc(label) + '" data-tip="' + esc(label) + '" style="left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + h + '%"><\/button>'; }
  function hitsFor(n) {
    var p = P(n), h = '';
    if (n === 1) { h += hit('Open the magazine', 'go:2', 0, 0, 100, 100); }
    else if (p.quiz) { h += hit('Take the quiz: ' + QMQ[p.quiz].title, 'play:' + n, 0, 0, 100, 100); }
    else if (p.reads) { h += single ? '' : hit(focus ? 'Back to the spread' : 'Read ' + p.name, 'zoom:' + n, 0, 0, 100, 100, 'qmm-hitz'); }
    else if (n === I.last) { h += hit('Back to the newsstand', 'stand', 0, 0, 100, 100); }
    I.spots.forEach(function (sp) {
      if (+sp.page !== n) { return; }
      var act = sp.play ? 'play:' + (+sp.play) : 'jump:' + (+sp.go);
      h += hit(clean(sp.label) || (sp.play ? 'Take the quiz' : P(+sp.go) ? P(+sp.go).name : 'page'), act, +sp.x, +sp.y, +sp.width, +sp.height);
    });
    return h;
  }
  function size() {
    W = Math.max(1, hold.offsetWidth); H = Math.max(1, hold.clientHeight);
    single = W / H < 1.05 || W < 520;
    pw = Math.max(40, focus ? Math.min(W * 0.86, 1000) : single ? Math.min(W * 0.82, (H - 6) * 0.8) : Math.min(W * 0.42, (H - 6) * 0.8));
    qmUnit(root);
    root.style.setProperty('--qmm-pw', pw + 'px');
    root.classList.toggle('qmm-single', single);
  }
  function label() {
    if (mode === 'play') { return esc(QMQ[P(qpage).quiz].title); }
    var l = single || focus ? spage : leftOf(view), r = single || focus ? 0 : rightOf(view);
    return esc(I.name.toUpperCase()) + ' &nbsp;/&nbsp; ' + (l ? pad2(l) : '') + (l && r ? ' &nbsp;&#8211;&nbsp; ' : '') + (r ? pad2(r) : '');
  }
  function chrome() {
    tl.innerHTML = mode === 'play' ? '<button type="button" data-qm="leave">&#8249;&nbsp; Magazine<\/button>' : focus ? '<button type="button" data-qm="unzoom">&#8249;&nbsp; Spread<\/button>' : '<button type="button" data-go="mari://quizzes">&#8249;&nbsp; Newsstand<\/button>';
    ind.innerHTML = label();
    root.classList.toggle('qmm-playing', mode === 'play');
    var first = single || focus ? spage <= 1 : view === 0, lastv = single || focus ? spage >= I.last : view >= I.views - 1;
    $('.qmm-prev', root).hidden = mode === 'play' || first; $('.qmm-next', root).hidden = mode === 'play' || lastv;
    var a = 'mari://quizzes/' + I.id + '/' + pad2(single || focus ? spage : (leftOf(view) || 1));
    ieReplace(a); IEW.pageTitle = (mode === 'play' ? QMQ[P(qpage).quiz].title + ' - ' : '') + I.name + ' - ' + (SITES.quizzes ? SITES.quizzes.name : 'Quiz Me, Mari!'); setTitle(IEW, IEW.pageTitle + ' - Internet Explorer', ART.ie);
  }
  // draw the open magazine as it rests
  function render() {
    var h; root.classList.toggle('qmm-reading', !!focus); if (!focus) { hold.scrollTop = 0; }
    if (focus) { h = '<div class="qmm-pg qmm-solo">' + face(spage, true) + '<\/div>'; book.className = 'qmm-book qmm-focus'; book.style.width = pw + 'px'; book.style.transform = ''; }
    else if (single) { h = '<div class="qmm-pg qmm-solo">' + face(spage, true) + '<\/div>'; book.className = 'qmm-book qmm-one' + (spage === 1 ? ' qmm-front' : spage === I.last ? ' qmm-backc' : ''); book.style.width = pw + 'px'; book.style.transform = ''; }
    else {
      var l = leftOf(view), r = rightOf(view);
      h = '<div class="qmm-pg qmm-left">' + (l ? face(l, true) : '') + '<\/div><div class="qmm-pg qmm-right">' + (r ? face(r, true) : '') + '<\/div>';
      book.className = 'qmm-book' + (!l ? ' qmm-front' : !r ? ' qmm-backc' : '');
      book.style.width = (2 * pw) + 'px'; book.style.transform = 'translateX(' + (shiftOf(view) * pw) + 'px)';
    }
    book.style.height = (pw * 1.25) + 'px'; book.style.perspective = Math.round(pw * 3.4) + 'px';
    book.innerHTML = h; chrome(); hold1();
  }
  // keys keep working after the focused page is redrawn
  function hold1() { var a = document.activeElement; if (alive && (!a || a === document.body || !a.isConnected || (root.contains(a) && !a.offsetParent && a !== root))) { try { root.focus({ preventScroll: true }); } catch (e) {} } }
  // page turns: a real two-sided leaf per sheet, a fold shade that moves across it and a shadow on the page below
  function leafHTML(front, back, cls) { return '<div class="qmm-leaf ' + cls + '"><div class="qmm-face qmm-fa">' + front + '<i class="qmm-shade"><\/i><\/div><div class="qmm-face qmm-fb">' + back + '<i class="qmm-shade"><\/i><\/div><\/div>'; }
  function play(el, kf, opt) { if (!el.animate) { return null; } var a = el.animate(kf, opt); anims.push(a); return a; }
  function turnTo(tv, tpage, jump, cb) {
    if (turning) { return; }
    var fwd = single ? tpage > spage : tv > view;
    if (RM || !book.animate || (single ? tpage === spage : tv === view)) { view = tv; spage = tpage; render(); if (cb) { cb(); } return; }
    turning = true; root.classList.add('qmm-turning'); setTimeout(hold1, 0);
    var from = single ? spage : view, to = single ? tpage : tv, dist = Math.abs(to - from), n = jump ? Math.max(3, Math.min(5, dist)) : Math.min(dist, 4);
    var steps = []; for (var k = 0; k <= n; k++) { steps.push(Math.round(from + (to - from) * k / n)); }
    var dur = jump || n > 1 ? 520 : 760, gap = jump || n > 1 ? 120 : 0, total = dur + gap * (n - 1), html = '';
    var ease = 'cubic-bezier(.42,.02,.3,1)';
    if (single) {
      html = '<div class="qmm-pg qmm-solo">' + face(fwd ? to : from, false) + '<i class="qmm-cast"><\/i><\/div>';
      for (var j = 0; j < n; j++) {
        var pg = fwd ? steps[j] : steps[j + 1];
        html += leafHTML(face(pg, false), '<div class="qmm-paper"><\/div>', 'qmm-lsingle');
      }
    } else {
      var lpage = fwd ? leftOf(from) : leftOf(to), rpage = fwd ? rightOf(to) : rightOf(from);
      html = '<div class="qmm-pg qmm-left' + (lpage ? '' : ' qmm-none') + '">' + (lpage ? face(lpage, false) : '') + '<i class="qmm-cast"><\/i><\/div><div class="qmm-pg qmm-right' + (rpage ? '' : ' qmm-none') + '">' + (rpage ? face(rpage, false) : '') + '<i class="qmm-cast"><\/i><\/div>';
      for (var i = 0; i < n; i++) {
        var a = steps[i], b = steps[i + 1];
        html += fwd ? leafHTML(face(rightOf(a), false), face(leftOf(b), false), 'qmm-lfwd') : leafHTML(face(leftOf(a), false), face(rightOf(b), false), 'qmm-lback');
      }
      book.className = 'qmm-book' + (!leftOf(from) ? ' qmm-front' : !rightOf(from) ? ' qmm-backc' : '');
    }
    book.innerHTML = html;
    var leaves = $$('.qmm-leaf', book), casts = $$('.qmm-cast', book), sign = fwd ? -1 : 1;
    leaves.forEach(function (lf, j) {
      var o = { duration: dur, delay: j * gap, easing: ease, fill: 'both' };
      // the sheets stack the right way round on both sides of the spine
      play(lf, [{ zIndex: 100 - j }, { zIndex: 100 - j, offset: 0.5 }, { zIndex: 200 + j, offset: 0.501 }, { zIndex: 200 + j }], o);
      if (single) {
        play(lf, fwd ? [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-60deg) skewY(-2deg)', offset: 0.45 }, { transform: 'rotateY(-180deg)' }]
          : [{ transform: 'rotateY(-180deg)' }, { transform: 'rotateY(-60deg) skewY(-2deg)', offset: 0.55 }, { transform: 'rotateY(0deg)' }], o);
      } else {
        play(lf, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(' + sign * 70 + 'deg) skewY(' + sign * -2.5 + 'deg) translateZ(6px)', offset: 0.42 }, { transform: 'rotateY(' + sign * 180 + 'deg)' }], o);
      }
      var sh = $$('.qmm-shade', lf);
      play(sh[0], [{ opacity: 0, backgroundPosition: '100% 0' }, { opacity: 0.8, backgroundPosition: '55% 0', offset: 0.3 }, { opacity: 1, backgroundPosition: '0% 0', offset: 0.5 }, { opacity: 1, backgroundPosition: '0% 0' }], o);
      play(sh[1], [{ opacity: 1, backgroundPosition: '0% 0' }, { opacity: 1, backgroundPosition: '0% 0', offset: 0.5 }, { opacity: 0.6, backgroundPosition: '55% 0', offset: 0.72 }, { opacity: 0, backgroundPosition: '100% 0' }], o);
    });
    casts.forEach(function (c, i) {
      var under = single || (fwd ? i === 1 : i === 0);
      play(c, under ? [{ opacity: 0.55 }, { opacity: 0.2, offset: 0.5 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 0.45, offset: 0.8 }, { opacity: 0 }], { duration: total, easing: 'ease-out', fill: 'both' });
    });
    // the magazine slides to stay centred when it opens from the cover or closes on the back
    if (!single) {
      book.style.transform = '';
      play(book, [{ transform: 'translateX(' + shiftOf(from) * pw + 'px)' }, { transform: 'translateX(' + shiftOf(to) * pw + 'px)' }], { duration: total, easing: 'ease-in-out', fill: 'both' });
    }
    later(function () { anims.forEach(function (x) { try { x.cancel(); } catch (e) {} }); anims = []; turning = false; root.classList.remove('qmm-turning'); view = tv; spage = tpage; render(); if (cb) { cb(); } }, total + 30);
  }
  function goPage(n, jump, cb) {
    n = clamp(n, 1, I.last); if (focus) { focus = 0; size(); }
    turnTo(viewOf(n), n, jump, cb);
  }
  // reading view: one page at the width of the window, scrolled to where it was clicked (0 to 1)
  function read(n, at) { focus = spage = n; size(); render(); hold.scrollTop = at * pw * 1.25 - H / 2; }
  function step(d) {
    if (turning || mode !== 'read') { return; }
    if (focus) {
      var nx = clamp(spage + d, 1, I.last);
      if (viewOf(nx) === view && P(nx).reads) { read(nx, 0); } else { focus = 0; size(); goPage(nx); }
      return;
    }
    if (single) { goPage(spage + d); } else { var v = clamp(view + d, 0, I.views - 1); goPage(v === 0 ? 1 : leftOf(v) || 1); }
  }

  // quizzes: the travelling camera, on the open spread
  var Z = null, cam = { x: 0, y: 0, s: 1 }, raf = 0, busy = false, cur = null, aim = null, pts = {}, OX = 2400, CW = 2400, CH = 3000, qpage = 0, qhits = {};
  function apply() { world.style.transform = 'translate(' + (W / 2 - cam.x * cam.s).toFixed(2) + 'px,' + (H / 2 - cam.y * cam.s).toFixed(2) + 'px) scale(' + cam.s.toFixed(5) + ')'; }
  function off(r) { return { x: r.x + OX, y: r.y, width: r.width, height: r.height }; }
  function camFor(r) {
    var pb = r.padB || 0, c = { x: r.x + r.width / 2, y: r.y + r.height / 2, s: Math.min(W * 0.94 / r.width, Math.max(20, H - pb) / r.height) };
    c.y += pb / 2 / c.s; return c;
  }
  // the camera that shows the quiz page exactly where it sits in the open magazine
  function pageRect() { var pg = single || focus ? $('.qmm-solo', book) : $('.qmm-right', book); return pg ? pg.getBoundingClientRect() : null; }
  function spreadCam(r) {
    var hr = hold.getBoundingClientRect(), sc = hr.width / W || 1;
    if (!r) { return camFor({ x: OX, y: 0, width: CW, height: CH }); }
    var s = r.width / sc / CW, cx = (r.left - hr.left) / sc + r.width / sc / 2, cy = (r.top - hr.top) / sc + r.height / sc / 2;
    return { x: OX + CW / 2 - (cx - W / 2) / s, y: CH / 2 - (cy - H / 2) / s, s: s };
  }
  function route(a) {
    if (pts[a.id]) { return pts[a.id]; }
    var out = [];
    if (a.pathD) {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      svg.setAttribute('class', 'qmm-svg'); p.setAttribute('d', a.pathD); svg.appendChild(p); world.appendChild(svg);
      var L = p.getTotalLength(), k = Math.max(2, Math.ceil(L / 12));
      for (var i = 0; i <= k; i++) { var pt = p.getPointAtLength(L * i / k); out.push([pt.x + OX, pt.y]); }
      world.removeChild(svg);
    } else if (arr(a.waypoints).length) { out = a.waypoints.map(function (q) { return [+q[0] + OX, +q[1]]; }); }
    pts[a.id] = out; return out;
  }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function fly(path, to, cb, ms) {
    cancelAnimationFrame(raf);
    var from = { x: cam.x, y: cam.y, s: cam.s }, poly = [[from.x, from.y]].concat(path || []).concat([[to.x, to.y]]), acc = [0];
    for (var i = 1; i < poly.length; i++) { acc.push(acc[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1])); }
    var total = acc[acc.length - 1], onRoute = path && path.length > 1, dur = ms != null ? ms : clamp(700 + total * 0.3, 700, 1300);
    if (RM || dur <= 0) { cam = { x: to.x, y: to.y, s: to.s }; apply(); busy = false; root.classList.remove('qmm-busy'); if (cb) { cb(); } return; }
    busy = true; root.classList.add('qmm-busy');
    var t0 = 0;
    function stepf(ts) {
      if (!alive) { return; }
      if (!t0) { t0 = ts; }
      var t = Math.min(1, (ts - t0) / dur), e = ease(t), dist = e * total, k = 1;
      while (k < acc.length - 1 && acc[k] < dist) { k++; }
      var seg = acc[k] - acc[k - 1] || 1, f = (dist - acc[k - 1]) / seg;
      cam.x = poly[k - 1][0] + (poly[k][0] - poly[k - 1][0]) * f; cam.y = poly[k - 1][1] + (poly[k][1] - poly[k - 1][1]) * f;
      cam.s = Math.exp(Math.log(from.s) + (Math.log(to.s) - Math.log(from.s)) * e) * (onRoute ? 1 - 0.14 * Math.sin(Math.PI * t) : 1);
      apply();
      if (t < 1) { raf = requestAnimationFrame(stepf); return; }
      busy = false; root.classList.remove('qmm-busy');
      if (aim) { var c = camFor(aim); cam.x = c.x; cam.y = c.y; cam.s = c.s; apply(); }
      if (cb) { cb(); }
    }
    raf = requestAnimationFrame(stepf);
  }
  function go(rect, path, cb, ms) { aim = rect; fly(path, camFor(rect), cb, ms); }
  function briefRect() { var B = off(Z.brief); return { x: B.x - 60, y: B.y - 50, width: B.width + 120, height: B.height + 100, padB: 54 }; }
  function resRect(id) { var r = off(Z.R[id].camera); r.padB = 54; return r; }
  function qhitsOff() { Object.keys(qhits).forEach(function (k) { qhits[k].classList.remove('qmm-on'); qhits[k].tabIndex = -1; }); }
  function showQ(id) {
    cur = id; QMS.play = { n: qpage, at: id }; qhitsOff(); foot.innerHTML = '';
    arr(Z.Q[id].answers).forEach(function (a, i) { var el = qhits[a.id]; el.classList.add('qmm-on'); el.tabIndex = 0; if (kb && i === 0) { el.focus({ preventScroll: true }); } });
  }
  var kb = false;
  function enterPlay(n, at) {
    var p = P(n), q = QMQ[p.quiz]; if (!q || mode === 'play') { return; }
    focus = 0; size();
    if (viewOf(n) !== view || (single && spage !== n)) { view = viewOf(n); spage = n; render(); }
    spage = n; qpage = n;
    Z = { d: q.d, brief: q.brief, Q: {}, R: {} }; q.d.questions.forEach(function (x) { Z.Q[x.id] = x; }); q.d.results.forEach(function (x) { Z.R[x.id] = x; });
    CW = +(q.d.canvas && q.d.canvas.width) || 2400; CH = +(q.d.canvas && q.d.canvas.height) || 3000; qpage = n; pts = {}; qhits = {};
    var lp = !single && P(n - 1) && !P(n - 1).quiz ? n - 1 : 0; OX = lp ? CW : 0;
    world.style.width = (OX + CW) + 'px'; world.style.height = CH + 'px';
    var h = (lp ? '<div class="qmm-wp" style="left:0;width:' + CW + 'px;height:' + CH + 'px">' + face(lp, false) + '<\/div>' : '') + '<div class="qmm-wp" style="left:' + OX + 'px;width:' + CW + 'px;height:' + CH + 'px">' + face(n, false) + '<\/div>';
    if (Z.brief) { var B = off(Z.brief); h += '<button type="button" class="qmm-qhit qmm-mission" data-act="begin" aria-label="Start the quiz" style="left:' + B.x + 'px;top:' + B.y + 'px;width:' + B.width + 'px;height:' + B.height + 'px"><\/button>'; }
    q.d.questions.forEach(function (x) { x.answers.forEach(function (a) { var b = off(a.bounds); h += '<button type="button" class="qmm-qhit" tabindex="-1" data-ans="' + esc(a.id) + '" aria-label="' + esc(clean(a.text)) + '" style="left:' + b.x + 'px;top:' + b.y + 'px;width:' + b.width + 'px;height:' + b.height + 'px;border-radius:' + (+a.cornerRadius || 0) + 'px"><\/button>'; }); });
    var pr = pageRect();
    world.innerHTML = h;
    $$('[data-ans]', world).forEach(function (b) { qhits[b.dataset.ans] = b; });
    mode = 'play'; chrome();
    cam = spreadCam(pr); apply(); aim = null;
    root.classList.add('qmm-zoomed'); try { root.focus({ preventScroll: true }); } catch (e) {}
    if (at && Z.R[at]) { showRes(at, true); }
    else if (at && Z.Q[at]) { go(off(Z.Q[at].camera), null, function () { showQ(at); }, 1000); }
    else { intro(); }
  }
  function intro() {
    cur = null; qhitsOff(); foot.innerHTML = ''; QMS.play = { n: qpage, at: '' };
    var startQ = function () { var q0 = Z.Q[Z.d.startQuestionId] || Z.d.questions[0]; foot.innerHTML = ''; go(off(q0.camera), null, function () { showQ(q0.id); }); };
    Z.start = startQ;
    var m = $('.qmm-mission', world);
    if (!Z.brief) { startQ(); return; }
    go(briefRect(), null, function () {
      if (m) { m.classList.add('qmm-on'); }
      var lbl = clean(QMQ[P(qpage).quiz].start) || clean(Z.d.introButton) || 'Start quiz';
      foot.innerHTML = '<button type="button" data-act="begin">' + esc(lbl) + ' &#8250;<\/button>';
      if (kb) { $('button', foot).focus({ preventScroll: true }); }
    }, 1100);
  }
  function showRes(id, direct) {
    qhitsOff(); foot.innerHTML = ''; cur = null; QMS.play = { n: qpage, at: id };
    qmEarn(I.id, P(qpage).quiz, id);
    var done = function () { foot.innerHTML = '<button type="button" data-act="retake">Retake quiz<\/button><button type="button" data-act="leave">View quiz<\/button>'; if (kb) { $('button', foot).focus({ preventScroll: true }); } };
    if (direct) { go(resRect(id), null, done, 1100); } else { done(); }
  }
  function pick(aid, e) {
    if (busy || mode !== 'play' || !cur) { return; }
    var a = null; arr(Z.Q[cur].answers).forEach(function (x) { if (x.id === aid) { a = x; } }); if (!a) { return; }
    kb = e && e.detail === 0; var to = a.destinationId, el = qhits[aid];
    qhitsOff(); el.classList.add('qmm-picked'); busy = true; cur = null;
    later(function () {
      el.classList.remove('qmm-picked');
      if (Z.Q[to]) { go(off(Z.Q[to].camera), route(a), function () { showQ(to); }); }
      else if (Z.R[to]) { go(resRect(to), route(a), function () { later(function () { showRes(to, false); }, RM ? 0 : 350); }); }
      else { busy = false; }
    }, RM ? 0 : 200);
  }
  function leavePlay() {
    if (mode !== 'play') { return; }
    cancelAnimationFrame(raf); qhitsOff(); foot.innerHTML = ''; aim = null; QMS.play = null;
    size(); render(); mode = 'play'; chrome();
    var to = spreadCam(pageRect());
    fly(null, to, function () { mode = 'read'; root.classList.remove('qmm-zoomed'); world.innerHTML = ''; render(); }, 650);
  }

  root.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || !root.contains(t)) { return; }
    kb = e.detail === 0;
    if (t.dataset.ans) { pick(t.dataset.ans, e); return; }
    var act = t.dataset.act || '', q = t.dataset.qm || '';
    if (q === 'prev') { step(-1); } else if (q === 'next') { step(1); }
    else if (q === 'book') { QMS.from = { addr: ieCur, issue: I.id, view: view, play: mode === 'play' ? QMS.play : null }; QMS.issue = I.id; ieGo('mari://quizzes/book'); }
    else if (q === 'leave' || act === 'leave') { leavePlay(); }
    else if (q === 'unzoom') { focus = 0; size(); render(); }
    else if (act === 'begin') { if (!busy && Z && Z.start && mode === 'play' && !cur) { var m = $('.qmm-mission', world); if (m) { m.classList.remove('qmm-on'); } Z.start(); } }
    else if (act === 'retake') { if (!busy) { intro(); } }
    else if (act === 'stand') { ieGo('mari://quizzes'); }
    else if (act.indexOf('go:') === 0) { if (!turning) { goPage(+act.slice(3), false); } }
    else if (act.indexOf('jump:') === 0) { if (!turning) { var tg = +act.slice(5); goPage(tg, true); } }
    else if (act.indexOf('play:') === 0) {
      if (turning) { return; }
      var pn = +act.slice(5);
      if ((single ? spage === pn : viewOf(pn) === view) || focus) { enterPlay(pn); } else { goPage(pn, true, function () { enterPlay(pn); }); }
    }
    else if (act.indexOf('zoom:') === 0) { if (!turning) { if (focus) { focus = 0; size(); render(); } else { var zr = t.getBoundingClientRect(); read(+act.slice(5), kb ? 0 : (e.clientY - zr.top) / zr.height); } } }
  });
  root.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT') { return; }
    if (focus && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); e.stopPropagation(); hold.scrollTop += e.key === 'ArrowUp' ? -60 : 60; return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { if (mode === 'read') { e.preventDefault(); e.stopPropagation(); step(e.key === 'ArrowLeft' ? -1 : 1); } }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (mode === 'play') { leavePlay(); } else if (focus) { focus = 0; size(); render(); } else { ieGo('mari://quizzes'); } }
  });
  var ro = window.ResizeObserver ? new ResizeObserver(function () {
    if (!alive || turning) { return; }
    var was = single; size();
    if (mode === 'play') { if (!busy && aim) { var c = camFor(aim); cam = c; apply(); } return; }
    if (was !== single && !single) { view = viewOf(spage); }
    render();
  }) : null;
  if (ro) { ro.observe(hold); }
  hold.addEventListener('scroll', function () { if (focus) { return; } hold.scrollTop = 0; hold.scrollLeft = 0; });

  // open where the visitor asked, or where they were before the quiz book
  size(); spage = startPage; view = viewOf(startPage);
  var resume = QMS.issue === I.id ? QMS.play : null, jumpIn = QMS.jump; QMS.play = null; QMS.jump = false; QMS.from = null;
  if (resume && P(resume.n) && P(resume.n).quiz && viewOf(resume.n) === viewOf(startPage)) { spage = resume.n; view = viewOf(resume.n); render(); enterPlay(resume.n, resume.at || ''); }
  else if (jumpIn && startPage > 1) { spage = 1; view = 0; render(); later(function () { goPage(startPage, true); }, 250); }
  else { render(); }
  QMS.issue = I.id;
  try { root.focus({ preventScroll: true }); } catch (e) {}
  return function () { alive = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); anims.forEach(function (x) { try { x.cancel(); } catch (e) {} }); if (ro) { ro.disconnect(); } };
}
// paint
var PT = null;
var TOOLS = [['select', 'Select: drag a box, then drag it to move'], ['eraser', 'Eraser'], ['bucket', 'Fill With Color'], ['dropper', 'Pick Color: left click for main, right click for second'], ['pencil', 'Pencil'], ['brush', 'Brush'],
  ['spray', 'Airbrush'], ['text', 'Text: click where the words go, click again to finish'], ['line', 'Line (hold Shift for straight)'], ['rect', 'Rectangle (hold Shift for a square)'], ['ellipse', 'Ellipse (hold Shift for a circle)'], ['stamp', 'Stamp: pick a stamp below'], ['search', 'Magnifier: left click zooms in, right click zooms out']];
var TOOLROLE = { select: 'tool_select', eraser: 'tool_eraser', bucket: 'tool_fill', dropper: 'tool_picker', pencil: 'tool_pencil', brush: 'tool_brush', spray: 'tool_airbrush', text: 'tool_text', line: 'tool_line', rect: 'tool_rectangle', ellipse: 'tool_ellipse', stamp: 'tool_stamp', search: 'tool_magnifier' };
var SIZES = { pencil: [1, 2, 3], brush: [2, 4, 7, 12], eraser: [4, 8, 12, 20], spray: [8, 14, 22], line: [1, 2, 3, 5], rect: [1, 2, 3, 5], ellipse: [1, 2, 3, 5], stamp: [24, 32, 48, 64], text: [12, 16, 24, 32] };
var PALETTE = ['#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#808040', '#004040', '#0080ff', '#004080', '#8000ff', '#804000',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff0080', '#ff8040',
  '#ffd1e3', '#f7a6c8', '#e0478e', '#c2185b', '#7a1f3d', '#a8325e', '#d7b8ef', '#d4e9b9', '#9ccc65', '#558b2f', '#fff4e8', '#f3e3c3', '#c49a6c', '#8d5b3e'];
var ZOOMS = [0.5, 1, 2, 3, 4, 6, 8];
var STAMPS = [];
(CFG.stamps || []).forEach(function (c) {
  if (!c) { return; }
  var n = clean(c.name) || 'stamp', u = clean(c.image), st = { name: n, cat: clean(c.category).toLowerCase() || 'stamps', size: clamp(num(c.size, 32), 6, 400), img: null, tainted: false };
  if (u === 'LOTUS_LOGO') { u = ART.logo; } else if (u === 'WALLPAPER') { u = ART.wallpaper; }
  if (!u) { return; }
  st.src = u; loadStamp(st, true);
  STAMPS.push(st);
});
function loadStamp(st, cors) {
  var im = new Image(); if (cors && !/^data:/.test(st.src)) { im.crossOrigin = 'anonymous'; }
  im.onload = function () { st.img = im; st.tainted = !cors && !/^data:/.test(st.src); if (PT && PT.tool === 'stamp') { drawStampStrip(); } };
  im.onerror = function () { if (cors) { loadStamp(st, false); } };
  im.src = st.src;
}
(CFG.stampSheets || []).forEach(function (sh) {
  var u = clean(sh && sh.image); if (!u) { return; }
  var names = clean(sh.stamps).split(',').map(function (s) { return s.trim(); }).filter(Boolean); if (!names.length) { return; }
  var gm = /(\d+)\s*x\s*(\d+)/i.exec(clean(sh.grid)), cols = gm ? +gm[1] : Math.min(4, names.length), rows = gm ? +gm[2] : Math.ceil(names.length / cols);
  var cat = clean(sh.category).toLowerCase() || 'stamps', crisp = /^(yes|true)$/i.test(clean(sh.pixel)), size = clamp(num(sh.size, 32), 6, 400);
  var list = names.map(function (n, i) { var st = { name: n, cat: cat, size: size, img: null, crisp: crisp, cell: [i % cols, Math.floor(i / cols)] }; STAMPS.push(st); return st; });
  function ready(im, cors) {
    var cw = im.naturalWidth / cols, ch = im.naturalHeight / rows;
    list.forEach(function (st) {
      var r = [st.cell[0] * cw, st.cell[1] * ch, cw, ch];
      if (cors) { try {
        var c = document.createElement('canvas'), w = Math.round(cw), hh = Math.round(ch); c.width = w; c.height = hh;
        var g = c.getContext('2d'); g.drawImage(im, r[0], r[1], cw, ch, 0, 0, w, hh);
        var d = g.getImageData(0, 0, w, hh).data, x0 = w, y0 = hh, x1 = -1, y1 = -1;
        for (var y = 0; y < hh; y++) { for (var x = 0; x < w; x++) { if (d[(y * w + x) * 4 + 3] > 16) { if (x < x0) { x0 = x; } if (x > x1) { x1 = x; } if (y < y0) { y0 = y; } if (y > y1) { y1 = y; } } } }
        if (x1 >= 0) { r = [r[0] + x0, r[1] + y0, x1 - x0 + 1, y1 - y0 + 1]; }
      } catch (e) { } }
      st.img = im; st.rect = r; st.tainted = !cors;
    });
    if (PT && PT.tool === 'stamp') { drawStampStrip(); }
  }
  (function load(cors) {
    var im = new Image(); if (cors) { im.crossOrigin = 'anonymous'; }
    im.onload = function () { ready(im, cors); };
    im.onerror = function () { if (cors) { load(false); } };
    im.src = u;
  })(true);
});
var STAMPCATS = []; STAMPS.forEach(function (s) { if (STAMPCATS.indexOf(s.cat) < 0) { STAMPCATS.push(s.cat); } });
function paintDirty() { return !!(PT && PT.dirty); }
function paintEsc() { if (!PT || TOP !== PT.win) { return false; } if (PT.textBox) { PT.textBox.remove(); PT.textBox = null; return true; } if (PT.sel) { commitSel(); return true; } return false; }
function openPaint() {
  openWin('paint', { title: 'untitled - Paint', icon: ART.paint, w: 600, h: 420, minW: 380, minH: 280, cls: 'mos-paintw',
    build: buildPaint,
    onClose: function (w) {
      if (!PT || !PT.dirty) { return true; }
      askSave(function () { closeWin(w, true); });
      return false;
    },
    onGone: function () { PT = null; },
    onKey: function (e, inField) {
      if (inField || !PT) { return false; }
      var k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z') { e.shiftKey ? redo() : undo(); return true; }
      if ((e.ctrlKey || e.metaKey) && k === 'y') { redo(); return true; }
      if ((e.ctrlKey || e.metaKey) && k === 's') { savePNG(); return true; }
      if ((k === 'delete' || k === 'backspace') && PT.sel) { deleteSel(); return true; }
      return false;
    }
  });
}
function askSave(then) {
  msg({ title: 'Paint', icon: 'heart', text: 'wait! your drawing hasn\'t been saved yet. do you want to save it before it disappears?', buttons: ['Save', 'Don\'t Save', 'Cancel'] }, function (v) {
    if (v === 'Save') { savePNG(); then(); } else if (v === 'Don\'t Save') { then(); }
  });
}
function buildPaint(b, w) {
  PT = { win: w, W: 480, H: 300, tool: 'pencil', prev: 'pencil', sz: { pencil: 1, brush: 4, eraser: 8, spray: 14, line: 1, rect: 1, ellipse: 1, stamp: 32, text: 16 },
    fill: 0, fg: '#000000', bg: '#ffffff', zoom: 1, undo: [], redo: [], dirty: false, stamp: 0, scat: STAMPS[0] ? STAMPS[0].cat : '', sel: null, textBox: null, pal: PALETTE.slice() };
  b.classList.add('mos-col');
  b.appendChild(menuBar([
    ['File', function () { return [{ t: 'New', f: newPic }, { t: 'Save as PNG...', k: 'Ctrl+S', f: savePNG }, '-', { t: 'Set as Desktop Background', f: setAsWall }, { t: 'Restore Original Wallpaper', f: restoreWall, off: !userWall }, '-', { t: 'Close', f: function () { closeWin(w); } }]; }],
    ['Edit', function () { return [{ t: 'Undo', k: 'Ctrl+Z', f: undo, off: !PT.undo.length }, { t: 'Redo', k: 'Ctrl+Y', f: redo, off: !PT.redo.length }, '-', { t: 'Clear Selection', k: 'Del', f: deleteSel, off: !PT.sel }]; }],
    ['View', function () { return [{ t: 'Zoom In', f: function () { zoomBy(1); } }, { t: 'Zoom Out', f: function () { zoomBy(-1); } }, { t: 'Normal Size', on: PT.zoom === 1, f: function () { setZoom(1); } }, '-', { t: screenMode ? 'Laptop View' : 'Screen View', f: function () { setScreenMode(!screenMode); } }]; }],
    ['Image', function () { return [{ t: 'Clear Image', f: clearPic }]; }],
    ['Colors', function () { return [{ t: 'Edit Colors...', f: function () { pickColor(-1); } }, { t: 'Swap Colors', f: function () { var t = PT.fg; PT.fg = PT.bg; PT.bg = t; drawPal(); } }]; }]
  ]));
  b.appendChild(h('<div class="mos-pmain"><div class="mos-ptools"><div class="mos-ptgrid"><\/div><div class="mos-popts"><\/div><\/div>' +
    '<div class="mos-pscroll"><div class="mos-pdoc"><canvas class="mos-pc"><\/canvas><canvas class="mos-po"><\/canvas><\/div><\/div><\/div>'));
  b.appendChild(h('<div class="mos-pstrip" style="display:none"><\/div>'));
  b.appendChild(h('<div class="mos-ppal"><div class="mos-pfb"><i class="mos-pbg"><\/i><i class="mos-pfg"><\/i><\/div><div class="mos-psw"><\/div><input type="color" class="mos-pcol" tabindex="-1"><\/div>'));
  b.appendChild(h('<div class="mos-status"><span class="mos-st1 mos-phint">For Help, hover over a tool.<\/span><span class="mos-st2 mos-pxy"><\/span><\/div>'));
  var c = $('.mos-pc', b), o = $('.mos-po', b);
  c.width = o.width = PT.W; c.height = o.height = PT.H;
  if (STAMPS[0]) { PT.sz.stamp = STAMPS[0].size; }
  PT.c = c; PT.g = c.getContext('2d'); PT.o = o; PT.og = o.getContext('2d'); PT.b = b; PT.doc = $('.mos-pdoc', b);
  PT.g.fillStyle = '#ffffff'; PT.g.fillRect(0, 0, PT.W, PT.H);
  var grid = $('.mos-ptgrid', b);
  TOOLS.forEach(function (t) {
    var btn = h('<button class="mos-pt" data-t="' + t[0] + '">' + ico(TOOLROLE[t[0]]) + '<\/button>'); btn.title = t[1].split(':')[0];
    btn.onclick = function () { setTool(t[0]); };
    btn.onmouseenter = function () { hint(t[1]); };
    grid.appendChild(btn);
  });
  var sw = $('.mos-psw', b);
  PT.pal.forEach(function (col, i) {
    var s = h('<button class="mos-pswb" title="left click: main colour, right click: second colour, double click: change it"><\/button>'); s.style.background = col; s.dataset.i = i;
    s.addEventListener('pointerdown', function (e) { if (e.button === 2) { PT.bg = PT.pal[i]; } else { PT.fg = PT.pal[i]; } drawPal(); });
    s.addEventListener('dblclick', function () { pickColor(i); });
    sw.appendChild(s);
  });
  $('.mos-pfb', b).onclick = function () { var t = PT.fg; PT.fg = PT.bg; PT.bg = t; drawPal(); };
  $('.mos-pfb', b).title = 'click to swap';
  wireCanvas(o);
  setTool('pencil'); drawPal(); setZoom(1);
}
function hint(t) { if (PT) { $('.mos-phint', PT.b).textContent = t; } }
function pickColor(i) {
  var inp = $('.mos-pcol', PT.b); inp.value = i >= 0 ? PT.pal[i] : PT.fg;
  inp.oninput = inp.onchange = function () { if (i >= 0) { PT.pal[i] = inp.value; $$('.mos-pswb', PT.b)[i].style.background = inp.value; } PT.fg = inp.value; drawPal(); };
  inp.click();
}
function drawPal() { $('.mos-pfg', PT.b).style.background = PT.fg; $('.mos-pbg', PT.b).style.background = PT.bg; }
function setTool(t) {
  commitText(); if (t !== 'select') { commitSel(); }
  if (t !== 'dropper' && t !== 'search') { PT.prev = t; }
  PT.tool = t;
  $$('.mos-pt', PT.b).forEach(function (x) { x.classList.toggle('mos-on', x.dataset.t === t); });
  PT.o.style.cursor = { text: 'text', select: 'crosshair', search: 'zoom-in', dropper: 'crosshair', bucket: 'crosshair', stamp: 'copy' }[t] || 'crosshair';
  drawOpts();
}
function drawOpts() {
  var box = $('.mos-popts', PT.b), t = PT.tool; box.innerHTML = '';
  if (SIZES[t] && t !== 'stamp') {
    SIZES[t].forEach(function (s) {
      var r = h('<button class="mos-po-s' + (PT.sz[t] === s ? ' mos-on' : '') + '"><\/button>');
      r.appendChild(t === 'text' ? h('<span class="mos-po-t">' + s + 'px<\/span>') : h('<i style="height:' + Math.min(s, 10) + 'px;width:' + (t === 'brush' || t === 'eraser' || t === 'spray' ? Math.min(s * 1.4 + 2, 22) + 'px' : '80%') + (t === 'brush' || t === 'spray' ? ';border-radius:50%' : '') + '"><\/i>'));
      r.onclick = function () { PT.sz[t] = s; drawOpts(); }; box.appendChild(r);
    });
  }
  if (t === 'rect' || t === 'ellipse') {
    var f = h('<div class="mos-po-fill"><\/div>');
    ['outline', 'outline + fill', 'fill'].forEach(function (n, i) { var r = h('<button class="mos-po-f' + (PT.fill === i ? ' mos-on' : '') + '" title="' + n + '"><i class="mos-f' + i + (t === 'ellipse' ? ' mos-round' : '') + '"><\/i><\/button>'); r.onclick = function () { PT.fill = i; drawOpts(); }; f.appendChild(r); });
    box.appendChild(f);
  }
  if (t === 'stamp') {
    var z = h('<div class="mos-po-sz"><\/div>');
    [16, 24, 32, 48, 64, 96].forEach(function (v) { var r = h('<button class="mos-po-s mos-po-t' + (PT.sz.stamp === v ? ' mos-on' : '') + '">' + v + '<\/button>'); r.onclick = function () { PT.sz.stamp = v; drawOpts(); }; z.appendChild(r); });
    box.appendChild(z);
  }
  drawStampStrip();
  if (t === 'search') {
    [1, 2, 4, 6, 8].forEach(function (s) { var r = h('<button class="mos-po-s mos-po-t' + (PT.zoom === s ? ' mos-on' : '') + '">' + s + 'x<\/button>'); r.onclick = function () { setZoom(s); }; box.appendChild(r); });
  }
}
function drawStampStrip() {
  var st = $('.mos-pstrip', PT.b); if (!st) { return; }
  st.style.display = PT.tool === 'stamp' ? '' : 'none'; if (PT.tool !== 'stamp') { return; }
  if (STAMPCATS.indexOf(PT.scat) < 0) { PT.scat = STAMPCATS[0]; }
  st.innerHTML = '';
  if (!STAMPS.length) { st.appendChild(h('<span class="mos-pnone">no stamps yet: add some in the STAMPS settings.<\/span>')); return; }
  if (STAMPCATS.length > 1) {
    var tabs = h('<div class="mos-pcats"><\/div>');
    STAMPCATS.forEach(function (c) { var b = h('<button class="mos-pcat' + (c === PT.scat ? ' mos-on' : '') + '"><\/button>'); b.textContent = c; b.onclick = function () { PT.scat = c; drawStampStrip(); }; tabs.appendChild(b); });
    st.appendChild(tabs);
  }
  var row = h('<div class="mos-prow2"><\/div>');
  STAMPS.forEach(function (s, i) {
    if (s.cat !== PT.scat) { return; }
    var r = h('<button class="mos-po-sb' + (PT.stamp === i ? ' mos-on' : '') + '"><\/button>'); r.title = s.name;
    var im = h('<img alt="" draggable="false">');
    if (s.rect) { im = document.createElement('canvas'); im.width = 48; im.height = 48; im.style.width = '24px'; im.style.height = '24px'; im.style.display = 'block'; im.style.margin = 'auto';
      var tg = im.getContext('2d'), k = Math.min(48 / s.rect[2], 48 / s.rect[3]), tw = s.rect[2] * k, th = s.rect[3] * k; tg.imageSmoothingEnabled = !s.crisp;
      tg.drawImage(s.img, s.rect[0], s.rect[1], s.rect[2], s.rect[3], (48 - tw) / 2, (48 - th) / 2, tw, th); }
    else if (s.img) { im.src = s.img.src; } else { im.src = icon('tool_stamp'); im.style.opacity = '.35'; }
    r.appendChild(im); r.onclick = function () { PT.stamp = i; PT.sz.stamp = s.size; drawOpts(); };
    row.appendChild(r);
  });
  st.appendChild(row);
}
function setZoom(z) {
  commitText(); PT.zoom = z;
  [PT.c, PT.o].forEach(function (cv) { cv.style.width = PT.W * z + 'px'; cv.style.height = PT.H * z + 'px'; });
  PT.doc.style.width = PT.W * z + 'px'; PT.doc.style.height = PT.H * z + 'px';
  if (PT.tool === 'search') { drawOpts(); }
  drawOverlay();
}
function zoomBy(d) { var i = ZOOMS.indexOf(PT.zoom); setZoom(ZOOMS[clamp((i < 0 ? 1 : i) + d, 0, ZOOMS.length - 1)]); }
// history
function snap() { return PT.g.getImageData(0, 0, PT.W, PT.H); }
function pushUndo() { PT.undo.push(snap()); if (PT.undo.length > 30) { PT.undo.shift(); } PT.redo = []; PT.dirty = true; markTitle(); }
function undo() { commitText(); dropSel(); if (!PT.undo.length) { return; } PT.redo.push(snap()); PT.g.putImageData(PT.undo.pop(), 0, 0); PT.dirty = true; markTitle(); }
function redo() { commitText(); dropSel(); if (!PT.redo.length) { return; } PT.undo.push(snap()); PT.g.putImageData(PT.redo.pop(), 0, 0); PT.dirty = true; markTitle(); }
function markTitle() { setTitle(PT.win, (PT.dirty ? '*' : '') + 'untitled - Paint'); }
function newPic() {
  var go = function () { commitText(); PT.sel = null; PT.g.fillStyle = '#ffffff'; PT.g.fillRect(0, 0, PT.W, PT.H); PT.undo = []; PT.redo = []; PT.dirty = false; markTitle(); drawOverlay(); };
  if (PT.dirty) { askSave(go); } else { go(); }
}
function clearPic() { commitText(); dropSel(); pushUndo(); PT.g.fillStyle = PT.bg; PT.g.fillRect(0, 0, PT.W, PT.H); }
function savePNG() {
  if (!PT) { return; } commitText(); commitSel();
  try {
    var a = document.createElement('a'); a.href = PT.c.toDataURL('image/png'); a.download = 'my-mariOS-drawing.png';
    document.body.appendChild(a); a.click(); a.remove(); PT.dirty = false; markTitle();
  } catch (e) { msg({ title: 'Paint', icon: 'warn', text: 'this drawing can\'t be saved because one of the stamps came from another website.' }); }
}
function setAsWall() {
  commitText(); commitSel();
  try { userWall = PT.c.toDataURL('image/png'); } catch (e) { msg({ title: 'Paint', icon: 'warn', text: 'this drawing can\'t be used because one of the stamps came from another website.' }); return; }
  setWall();
  try { localStorage.setItem(WKEY, userWall); } catch (e) { msg({ title: 'Paint', icon: 'heart', text: 'your drawing is now the wallpaper! it\'s too big to remember after you leave, though.' }); }
}
// canvas input
function pt(e) { var r = PT.o.getBoundingClientRect(); return { x: (e.clientX - r.left) * PT.W / r.width, y: (e.clientY - r.top) * PT.H / r.height }; }
function px(p) { return { x: Math.floor(p.x), y: Math.floor(p.y) }; }
function wireCanvas(o) {
  var drag = null, sprayT = null;
  o.addEventListener('pointerdown', function (e) {
    e.preventDefault(); o.setPointerCapture(e.pointerId);
    var p = pt(e), right = e.button === 2, col = right ? PT.bg : PT.fg, alt = right ? PT.fg : PT.bg, t = PT.tool;
    if (PT.textBox) { commitText(); if (t === 'text') { return; } }
    drag = { t: t, a: p, last: p, col: col, alt: alt, right: right };
    if (t === 'pencil' || t === 'eraser') { pushUndo(); plotLine(p, p, t === 'eraser' ? PT.bg : col, PT.sz[t]); }
    else if (t === 'brush') { pushUndo(); stroke(p, p, col, PT.sz.brush); }
    else if (t === 'spray') { pushUndo(); spray(p, col); sprayT = setInterval(function () { spray(drag.last, col); }, 30); }
    else if (t === 'bucket') { pushUndo(); flood(px(p).x, px(p).y, col); drag = null; }
    else if (t === 'dropper') { var d = PT.g.getImageData(clamp(px(p).x, 0, PT.W - 1), clamp(px(p).y, 0, PT.H - 1), 1, 1).data, hex = '#' + [d[0], d[1], d[2]].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join(''); if (right) { PT.bg = hex; } else { PT.fg = hex; } drawPal(); setTool(PT.prev); drag = null; }
    else if (t === 'search') { zoomBy(right ? -1 : 1); drag = null; }
    else if (t === 'stamp') { pushUndo(); stampAt(p); drag = null; }
    else if (t === 'text') { openText(p); drag = null; }
    else if (t === 'select') {
      var s = PT.sel;
      if (s && p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h) {
        if (!s.cv) { pushUndo(); s.cv = document.createElement('canvas'); s.cv.width = s.w; s.cv.height = s.h; s.cv.getContext('2d').drawImage(PT.c, s.x, s.y, s.w, s.h, 0, 0, s.w, s.h); PT.g.fillStyle = PT.bg; PT.g.fillRect(s.x, s.y, s.w, s.h); }
        drag.mv = { dx: p.x - s.x, dy: p.y - s.y };
      } else { commitSel(); }
    }
  });
  o.addEventListener('pointermove', function (e) {
    var p = pt(e); $('.mos-pxy', PT.b).textContent = clamp(Math.floor(p.x), 0, PT.W) + ', ' + clamp(Math.floor(p.y), 0, PT.H);
    if (!drag) { return; }
    var t = drag.t;
    if (t === 'pencil' || t === 'eraser') { plotLine(drag.last, p, t === 'eraser' ? PT.bg : drag.col, PT.sz[t]); }
    else if (t === 'brush') { stroke(drag.last, p, drag.col, PT.sz.brush); }
    else if (t === 'line' || t === 'rect' || t === 'ellipse') { PT.og.clearRect(0, 0, PT.W, PT.H); shape(PT.og, t, drag.a, shiftPt(drag.a, p, e.shiftKey, t), drag.col, drag.alt); }
    else if (t === 'select') {
      if (drag.mv) { PT.sel.x = Math.round(p.x - drag.mv.dx); PT.sel.y = Math.round(p.y - drag.mv.dy); drawOverlay(); }
      else { var a = px(drag.a), q = px(p); PT.sel = null; drag.box = { x: Math.max(0, Math.min(a.x, q.x)), y: Math.max(0, Math.min(a.y, q.y)), w: Math.abs(q.x - a.x), h: Math.abs(q.y - a.y) }; drawOverlay(drag.box); }
    }
    drag.last = p;
  });
  var up = function (e) {
    clearInterval(sprayT);
    if (!drag) { return; }
    var t = drag.t, p = e && e.clientX != null ? pt(e) : drag.last;
    if (t === 'line' || t === 'rect' || t === 'ellipse') { PT.og.clearRect(0, 0, PT.W, PT.H); pushUndo(); shape(PT.g, t, drag.a, shiftPt(drag.a, p, e && e.shiftKey, t), drag.col, drag.alt); }
    if (t === 'select' && !drag.mv) { var b = drag.box; if (b && b.w > 1 && b.h > 1) { b.w = Math.min(b.w, PT.W - b.x); b.h = Math.min(b.h, PT.H - b.y); PT.sel = b; } drawOverlay(); }
    drag = null;
  };
  o.addEventListener('pointerup', up); o.addEventListener('pointercancel', up);
  o.addEventListener('pointerleave', function () { if (!drag) { $('.mos-pxy', PT.b).textContent = ''; } });
}
function shiftPt(a, p, sh, t) {
  if (!sh) { return p; }
  var dx = p.x - a.x, dy = p.y - a.y;
  if (t === 'line') { var ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * Math.PI / 4, len = Math.sqrt(dx * dx + dy * dy); return { x: a.x + Math.cos(ang) * len, y: a.y + Math.sin(ang) * len }; }
  var m = Math.max(Math.abs(dx), Math.abs(dy)); return { x: a.x + (dx < 0 ? -m : m), y: a.y + (dy < 0 ? -m : m) };
}
function plotLine(a, b, col, s) {
  var g = PT.g, x0 = Math.floor(a.x), y0 = Math.floor(a.y), x1 = Math.floor(b.x), y1 = Math.floor(b.y), off = Math.floor(s / 2);
  var dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx + dy;
  g.fillStyle = col;
  for (var n = 0; n < 4000; n++) {
    g.fillRect(x0 - off, y0 - off, s, s);
    if (x0 === x1 && y0 === y1) { break; }
    var e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; }
  }
}
function stroke(a, b, col, s) {
  var g = PT.g; g.strokeStyle = col; g.fillStyle = col; g.lineWidth = s; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x + 0.01, b.y); g.stroke();
}
function spray(p, col) {
  var g = PT.g, r = PT.sz.spray / 2; g.fillStyle = col;
  for (var i = 0; i < 10; i++) { var a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random()) * r; g.fillRect(Math.floor(p.x + Math.cos(a) * d), Math.floor(p.y + Math.sin(a) * d), 1, 1); }
}
function shape(g, t, a, b, col, alt) {
  var lw = PT.sz[t] || 1;
  g.lineWidth = lw; g.strokeStyle = col; g.lineCap = 'round';
  if (t === 'line') { g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); return; }
  var x = Math.min(a.x, b.x), y = Math.min(a.y, b.y), w = Math.abs(b.x - a.x), hh = Math.abs(b.y - a.y);
  g.beginPath();
  if (t === 'rect') { var o = lw % 2 ? 0.5 : 0; g.rect(Math.round(x) + o, Math.round(y) + o, Math.round(w), Math.round(hh)); }
  else { g.ellipse(x + w / 2, y + hh / 2, Math.max(0.5, w / 2), Math.max(0.5, hh / 2), 0, 0, Math.PI * 2); }
  if (PT.fill === 1) { g.fillStyle = alt; g.fill(); }
  if (PT.fill === 2) { g.fillStyle = col; g.fill(); } else { g.stroke(); }
}
function stampAt(p) {
  var s = STAMPS[PT.stamp]; if (!s) { return; }
  var z = PT.sz.stamp, g = PT.g, src = s.img; if (!src) { hint('that stamp is still loading (or its link is broken).'); return; }
  var w = z, hh = z, rr = s.rect, r = rr ? rr[2] / rr[3] : s.img.naturalWidth / s.img.naturalHeight; if (r > 1) { hh = z / r; } else { w = z * r; }
  g.imageSmoothingEnabled = !s.crisp;
  if (rr) { g.drawImage(src, rr[0], rr[1], rr[2], rr[3], Math.round(p.x - w / 2), Math.round(p.y - hh / 2), w, hh); }
  else { g.drawImage(src, Math.round(p.x - w / 2), Math.round(p.y - hh / 2), w, hh); }
  g.imageSmoothingEnabled = true;
}
function flood(x, y, col) {
  if (x < 0 || y < 0 || x >= PT.W || y >= PT.H) { return; }
  var W = PT.W, H = PT.H, img = PT.g.getImageData(0, 0, W, H), d = img.data, i0 = (y * W + x) * 4;
  var t = [d[i0], d[i0 + 1], d[i0 + 2], d[i0 + 3]];
  var tmp = document.createElement('canvas').getContext('2d'); tmp.fillStyle = col; tmp.fillRect(0, 0, 1, 1); var f = tmp.getImageData(0, 0, 1, 1).data;
  if (Math.abs(t[0] - f[0]) + Math.abs(t[1] - f[1]) + Math.abs(t[2] - f[2]) < 3 && t[3] === 255) { return; }
  var tol = 60, seen = new Uint8Array(W * H), st = [x, y];
  var match = function (p) { var i = p * 4; return !seen[p] && Math.abs(d[i] - t[0]) + Math.abs(d[i + 1] - t[1]) + Math.abs(d[i + 2] - t[2]) + Math.abs(d[i + 3] - t[3]) <= tol; };
  while (st.length) {
    var cy = st.pop(), cx = st.pop(), p = cy * W + cx;
    while (cx > 0 && match(p - 1)) { cx--; p--; }
    var upOK = false, dnOK = false;
    while (cx < W && match(p)) {
      seen[p] = 1; var i = p * 4; d[i] = f[0]; d[i + 1] = f[1]; d[i + 2] = f[2]; d[i + 3] = 255;
      if (cy > 0) { if (match(p - W)) { if (!upOK) { st.push(cx, cy - 1); upOK = true; } } else { upOK = false; } }
      if (cy < H - 1) { if (match(p + W)) { if (!dnOK) { st.push(cx, cy + 1); dnOK = true; } } else { dnOK = false; } }
      cx++; p++;
    }
  }
  PT.g.putImageData(img, 0, 0);
}
// selection
function drawOverlay(box) {
  if (!PT) { return; }
  var g = PT.og; g.clearRect(0, 0, PT.W, PT.H);
  var s = box || PT.sel; if (!s) { return; }
  if (PT.sel && PT.sel.cv) { g.drawImage(PT.sel.cv, s.x, s.y); }
  g.save(); g.lineWidth = 1 / PT.zoom; g.setLineDash([4 / PT.zoom, 3 / PT.zoom]); g.strokeStyle = '#000'; g.strokeRect(s.x + .5 / PT.zoom, s.y + .5 / PT.zoom, s.w, s.h); g.strokeStyle = '#fff'; g.lineDashOffset = 4 / PT.zoom; g.strokeRect(s.x + .5 / PT.zoom, s.y + .5 / PT.zoom, s.w, s.h); g.restore();
}
function commitSel() { if (!PT || !PT.sel) { return; } if (PT.sel.cv) { PT.g.drawImage(PT.sel.cv, PT.sel.x, PT.sel.y); PT.dirty = true; } PT.sel = null; drawOverlay(); }
function dropSel() { if (PT) { PT.sel = null; drawOverlay(); } }
function deleteSel() { var s = PT.sel; if (!s) { return; } if (!s.cv) { pushUndo(); PT.g.fillStyle = PT.bg; PT.g.fillRect(s.x, s.y, s.w, s.h); } PT.sel = null; drawOverlay(); }
// text
function openText(p) {
  var ta = h('<textarea class="mos-ptext" spellcheck="false" rows="1"><\/textarea>'), z = PT.zoom, s = PT.sz.text;
  ta.style.left = p.x * z + 'px'; ta.style.top = p.y * z + 'px'; ta.style.fontSize = s * z + 'px'; ta.style.color = PT.fg; ta.style.lineHeight = (s * 1.2 * z) + 'px';
  ta.style.width = Math.max(60, (PT.W - p.x) * z - 4) + 'px';
  ta._p = p; ta._s = s;
  ta.addEventListener('input', function () { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; });
  PT.doc.appendChild(ta); PT.textBox = ta; setTimeout(function () { ta.focus(); }, 0);
}
function commitText() {
  var ta = PT && PT.textBox; if (!ta) { return; }
  PT.textBox = null; var v = ta.value; ta.remove();
  if (!v.trim()) { return; }
  pushUndo();
  var g = PT.g, s = ta._s; g.fillStyle = ta.style.color || PT.fg; g.font = s + 'px Tahoma, Verdana, sans-serif'; g.textBaseline = 'top';
  v.split('\n').forEach(function (line, i) { g.fillText(line, ta._p.x + 2, ta._p.y + 2 + i * s * 1.2); });
}
}

})();
