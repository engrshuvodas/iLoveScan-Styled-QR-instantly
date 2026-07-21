/* ================================================================
   ROUNDRECT POLYFILL FOR OLDER BROWSERS
   ================================================================ */
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, radii) {
    var r;
    if (typeof radii === 'number') r = [radii, radii, radii, radii];
    else if (Array.isArray(radii)) {
      if (radii.length === 1) r = [radii[0], radii[0], radii[0], radii[0]];
      else if (radii.length === 2) r = [radii[0], radii[1], radii[0], radii[1]];
      else if (radii.length === 3) r = [radii[0], radii[1], radii[2], radii[1]];
      else r = radii.slice(0, 4);
    } else { r = [0, 0, 0, 0]; }
    var max = Math.min(w, h) / 2;
    r = r.map(function(v) { return Math.min(Math.abs(v), max); });
    this.moveTo(x + r[0], y);
    this.lineTo(x + w - r[1], y);
    this.quadraticCurveTo(x + w, y, x + w, y + r[1]);
    this.lineTo(x + w, y + h - r[2]);
    this.quadraticCurveTo(x + w, y + h, x + w - r[2], y + h);
    this.lineTo(x + r[3], y + h);
    this.quadraticCurveTo(x, y + h, x, y + h - r[3]);
    this.lineTo(x, y + r[0]);
    this.quadraticCurveTo(x, y, x + r[0], y);
    this.closePath();
    return this;
  };
}

/* ================================================================
   APPLICATION STATE
   ================================================================ */
var S = {
  type: 'url',
  url: 'https://engr-shuvo-portfolio.vercel.app/',
  dotStyle: 'circle',
  eyeStyle: 'square',
  fgColor: '#FFFFFF',
  bgColor: 'transparent',
  gradient: { on: false, c1: '#FFFFFF', c2: '#00BCD4', angle: 135 },
  margin: 4,
  format: 'png',
  resolution: 2048,
  shortenOn: true,
  shortUrl: null,
  logoUrl: null,
  logoOn: false
};
var HKEY = 'ilovescan_h_v2';
var _lastQR = null;

/* ================================================================
   QR GENERATOR WRAPPER
   ================================================================ */
function makeQR(text) {
  var t = text && text.trim() ? text.trim() : 'https://engr-shuvo-portfolio.vercel.app/';
  for (var v = 1; v <= 40; v++) {
    try {
      var q = qrcode(v, 'H');
      q.addData(t);
      q.make();
      return q;
    } catch(e) { /* continue */ }
  }
  return null;
}

/* ================================================================
   CANVAS DRAWING FUNCTIONS
   ================================================================ */
function drawModule(ctx, x, y, cs, style) {
  var pad = cs * 0.12;
  var s = cs - pad;
  var cx = x + cs / 2;
  var cy = y + cs / 2;
  ctx.beginPath();
  switch (style) {
    case 'square':
      ctx.rect(x + pad / 2, y + pad / 2, s, s);
      break;
    case 'circle':
      ctx.arc(cx, cy, s / 2, 0, Math.PI * 2);
      break;
    case 'diamond':
      ctx.moveTo(cx, y + pad / 2);
      ctx.lineTo(x + cs - pad / 2, cy);
      ctx.lineTo(cx, y + cs - pad / 2);
      ctx.lineTo(x + pad / 2, cy);
      ctx.closePath();
      break;
    case 'leaf':
      ctx.roundRect(x + pad/2, y + pad/2, s, s, [s/2, 0, s/2, 0]);
      break;
    case 'ring':
      ctx.arc(cx, cy, s / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.fillStyle = S.bgColor === 'transparent' ? 'rgba(0,0,0,0)' : S.bgColor;
      ctx.arc(cx, cy, s / 4.2, 0, Math.PI * 2);
      ctx.fill();
      return;
    default:
      ctx.rect(x + pad / 2, y + pad / 2, s, s);
  }
  ctx.fill();
}

function drawFinderFrame(ctx, ox, oy, cs, eyeStyle) {
  var w = 7 * cs;
  var iOff = cs;
  var iw = 5 * cs;
  var ix = ox + iOff;
  var iy = oy + iOff;
  ctx.beginPath();
  switch (eyeStyle) {
    case 'circle':
      ctx.arc(ox + w/2, oy + w/2, w/2, 0, Math.PI*2, false);
      ctx.arc(ox + w/2, oy + w/2, iw/2, 0, Math.PI*2, true);
      break;
    case 'rounded':
      ctx.roundRect(ox, oy, w, w, cs * 1.4);
      ctx.roundRect(ix, iy, iw, iw, cs * 0.5);
      break;
    case 'leaf':
      ctx.roundRect(ox, oy, w, w, [cs*2, cs*.3, cs*2, cs*.3]);
      ctx.roundRect(ix, iy, iw, iw, [cs*1.2, 0, cs*1.2, 0]);
      break;
    default:
      ctx.fill();
      ctx.beginPath();
      ctx.rect(ox, oy, w, cs);
      ctx.fill();
      ctx.beginPath();
      ctx.rect(ox, oy + w - cs, w, cs);
      ctx.fill();
      ctx.beginPath();
      ctx.rect(ox, oy + cs, cs, w - 2 * cs);
      ctx.fill();
      ctx.beginPath();
      ctx.rect(ox + w - cs, oy + cs, cs, w - 2 * cs);
      ctx.fill();
      return;
  }
  ctx.fill('evenodd');
}

function drawFinderCenter(ctx, ox, oy, cs, eyeStyle) {
  var cw = 3 * cs;
  var cx = ox + 2 * cs;
  var cy2 = oy + 2 * cs;
  ctx.beginPath();
  switch (eyeStyle) {
    case 'circle':
      ctx.arc(cx + cw/2, cy2 + cw/2, cw/2, 0, Math.PI*2);
      break;
    case 'rounded':
      ctx.roundRect(cx, cy2, cw, cw, cs * 0.7);
      break;
    case 'leaf':
      ctx.roundRect(cx, cy2, cw, cw, [cw*.4, 0, cw*.4, 0]);
      break;
    default:
      ctx.rect(cx, cy2, cw, cw);
  }
  ctx.fill();
}

/* ================================================================
   MAIN RENDER
   ================================================================ */
function renderQR() {
  var canvas = document.getElementById('qcanvas');
  if (!canvas) return;

  var qrcard = document.getElementById('qrcard');
  if (qrcard) {
    qrcard.style.transition = 'all 0.3s ease';
    qrcard.style.opacity = '0.4';
    qrcard.style.filter = 'blur(8px) scale(0.98)';
  }

  clearTimeout(window._qrRenderTimer);
  window._qrRenderTimer = setTimeout(function() {
    var text = (S.shortenOn && S.shortUrl) ? S.shortUrl : S.url;
    var qr = makeQR(text);
    if (!qr) { showToast('Text too long for QR code', 'err'); return; }
    _lastQR = qr;

    drawQRToCanvas(canvas, qr, canvas.width);

    var n = qr.getModuleCount();
    var verBadge = document.getElementById('ver-badge');
    if (verBadge) verBadge.textContent = 'v' + ((n - 17) / 4 | 0 || 1);

    var len = (S.url || '').length;
    var pct = Math.max(55, Math.min(99, 98 - Math.floor(len / 4)));
    if (S.gradient.on) pct = Math.max(pct - 4, 55);
    if (S.logoOn && S.logoUrl) pct = Math.max(pct - 3, 55);

    var scanFill = document.getElementById('scan-fill');
    var scanPct = document.getElementById('scan-pct');
    if (scanFill) scanFill.style.width = pct + '%';
    if (scanPct) scanPct.textContent = pct + '%';

    var lov = document.getElementById('logo-ov');
    if (lov) {
      if (S.logoOn && S.logoUrl) {
        document.getElementById('logo-img').src = S.logoUrl;
        lov.style.display = 'flex';
      } else {
        lov.style.display = 'none';
      }
    }

    if (qrcard) {
      qrcard.style.opacity = '1';
      qrcard.style.filter = 'none';
    }
  }, 1000);
}

function drawQRToCanvas(canvas, qr, size) {
  canvas.width = size;
  canvas.height = size;
  var ctx = canvas.getContext('2d');
  var n = qr.getModuleCount();
  var margin = S.margin;
  var cs = size / (n + 2 * margin);
  var offX = margin * cs;
  var offY = margin * cs;

  ctx.clearRect(0, 0, size, size);

  if (S.bgColor !== 'transparent') {
    ctx.fillStyle = S.bgColor;
    ctx.fillRect(0, 0, size, size);
  }

  var fillStyle = S.fgColor;
  if (S.gradient.on) {
    var rad = S.gradient.angle * Math.PI / 180;
    var grd = ctx.createLinearGradient(
      size/2 - Math.cos(rad)*size/2, size/2 - Math.sin(rad)*size/2,
      size/2 + Math.cos(rad)*size/2, size/2 + Math.sin(rad)*size/2
    );
    grd.addColorStop(0, S.gradient.c1);
    grd.addColorStop(1, S.gradient.c2);
    fillStyle = grd;
  }

  var eyes = [
    { c: 0, r: 0 },
    { c: n - 7, r: 0 },
    { c: 0, r: n - 7 }
  ];

  function inEye(row, col) {
    if (row < 8 && col < 8) return true;
    if (row < 8 && col >= n - 8) return true;
    if (row >= n - 8 && col < 8) return true;
    return false;
  }

  ctx.fillStyle = fillStyle;
  for (var r = 0; r < n; r++) {
    for (var c = 0; c < n; c++) {
      if (inEye(r, c)) continue;
      if (qr.isDark(r, c)) {
        var x = offX + c * cs;
        var y = offY + r * cs;
        ctx.fillStyle = fillStyle;
        drawModule(ctx, x, y, cs, S.dotStyle);
      }
    }
  }

  ctx.fillStyle = fillStyle;
  eyes.forEach(function(e) {
    var ox = offX + e.c * cs;
    var oy = offY + e.r * cs;
    ctx.fillStyle = fillStyle;
    drawFinderFrame(ctx, ox, oy, cs, S.eyeStyle);
    ctx.fillStyle = fillStyle;
    drawFinderCenter(ctx, ox, oy, cs, S.eyeStyle);
  });
}

/* ================================================================
   DOWNLOAD ACTIONS
   ================================================================ */
function doDownload() {
  var btn = document.getElementById('dl-btn');
  if (!btn) return;
  var orig = btn.innerHTML;
  btn.innerHTML = '<span class="material-symbols-outlined">hourglass_empty</span><span>Preparing…</span>';
  btn.disabled = true;

  setTimeout(function() {
    try {
      var res = parseInt(document.getElementById('res-sel').value) || 2048;
      if (S.format === 'svg') {
        dlSVG();
      } else if (S.format === 'pdf') {
        dlPDF();
      } else {
        dlPNG(res);
      }
      showToast('Download started!', 'ok');
      saveToHistory();
    } catch(e) {
      showToast('Download failed: ' + e.message, 'err');
    }
    btn.innerHTML = orig;
    btn.disabled = false;
  }, 200);
}

function dlPNG(res) {
  if (!_lastQR) return;
  var off = document.createElement('canvas');
  drawQRToCanvas(off, _lastQR, res);
  var link = document.createElement('a');
  link.download = 'ilovescan-qr.png';
  link.href = off.toDataURL('image/png');
  link.click();
}

function dlSVG() {
  if (!_lastQR) return;
  var qr = _lastQR;
  var n = qr.getModuleCount();
  var cs = 10;
  var total = (n + 2 * S.margin) * cs;
  var parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + total + '" height="' + total + '" viewBox="0 0 ' + total + ' ' + total + '">'];
  if (S.bgColor !== 'transparent') {
    parts.push('<rect width="' + total + '" height="' + total + '" fill="' + S.bgColor + '"/>');
  }
  var color = S.gradient.on ? S.gradient.c1 : S.fgColor;
  for (var r = 0; r < n; r++) {
    for (var c = 0; c < n; c++) {
      if (qr.isDark(r, c)) {
        var x = (S.margin + c) * cs;
        var y = (S.margin + r) * cs;
        parts.push('<rect x="' + x + '" y="' + y + '" width="' + cs + '" height="' + cs + '" fill="' + color + '"/>');
      }
    }
  }
  parts.push('</svg>');
  var blob = new Blob([parts.join('')], { type: 'image/svg+xml' });
  var url = URL.createObjectURL(blob);
  var link = document.createElement('a');
  link.download = 'ilovescan-qr.svg';
  link.href = url;
  link.click();
  setTimeout(function() { URL.revokeObjectURL(url); }, 1000);
}

function dlPDF() {
  if (!_lastQR) return;
  var off = document.createElement('canvas');
  drawQRToCanvas(off, _lastQR, 800);
  var dataUrl = off.toDataURL('image/png');
  var urlText = (S.url || '').substring(0, 70);
  var win = window.open('', '_blank');
  if (!win) { showToast('Allow popups to download PDF', 'err'); return; }
  win.document.write('<!DOCTYPE html><html><head><title>iLoveScan — QR Code Generator</title><style>');
  win.document.write('body{margin:0;background:#141315;display:flex;align-items:center;justify-content:center;min-height:100vh;font-family:Inter,sans-serif}');
  win.document.write('.w{text-align:center;padding:40px}img{max-width:400px;width:100%;border-radius:16px;background:#363436;padding:16px}');
  win.document.write('h2{color:#dff536;margin-bottom:16px;font-size:22px}p{color:#c7c8ad;font-size:13px;margin-top:14px;word-break:break-all}');
  win.document.write('@media print{body{background:#fff}h2{color:#2e3400}p{color:#555}}');
  win.document.write('</style></head><body><div class="w"><h2>iLoveScan — QR Code Generator</h2>');
  win.document.write('<img src="' + dataUrl + '" alt="QR Code"/>');
  win.document.write('<p>' + urlText + '</p></div><' + '/body><' + '/html>');
  win.document.close();
  setTimeout(function() { win.print(); }, 700);
}

/* ================================================================
   COPY & SHARE
   ================================================================ */
function copyQR() {
  var canvas = document.getElementById('qcanvas');
  if (!canvas) return;
  if (canvas.toBlob && typeof ClipboardItem !== 'undefined') {
    canvas.toBlob(function(blob) {
      try {
        navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(function() {
          showToast('QR image copied to clipboard!', 'ok');
        }).catch(function() {
          copyUrl();
        });
      } catch(e) { copyUrl(); }
    }, 'image/png');
  } else { copyUrl(); }
}

function copyUrl() {
  var url = S.url || '';
  navigator.clipboard.writeText(url).then(function() {
    showToast('URL copied to clipboard!', 'ok');
  }).catch(function() {
    showToast('Clipboard not available', 'err');
  });
}

function shareQR() {
  var url = S.url || 'https://ilovescan.com';
  if (navigator.share) {
    navigator.share({ title: 'iLoveScan — QR Code Generator', url: url }).catch(function(e) {
      if (e.name !== 'AbortError') copyUrl();
    });
  } else {
    copyUrl();
  }
}

/* ================================================================
   URL SHORTENING (is.gd API)
   ================================================================ */
var _shortenTimer = null;
function triggerShorten(url) {
  if (!S.shortenOn) { S.shortUrl = null; renderQR(); return; }
  if (!url || !url.startsWith('http')) { S.shortUrl = null; renderQR(); return; }
  clearTimeout(_shortenTimer);
  _shortenTimer = setTimeout(function() {
    var loader = document.getElementById('sloader');
    if (loader) loader.style.display = 'block';
    fetch('https://is.gd/create.php?format=json&url=' + encodeURIComponent(url))
      .then(function(r) { return r.json(); })
      .then(function(d) {
        if (d.shorturl) {
          S.shortUrl = d.shorturl;
          showToast('Shortened: ' + d.shorturl, 'ok');
        } else {
          S.shortUrl = null;
        }
        renderQR();
      })
      .catch(function() {
        S.shortUrl = null;
        renderQR();
      })
      .finally(function() {
        if (loader) loader.style.display = 'none';
      });
  }, 900);
}

/* ================================================================
   HISTORY MANAGEMENT
   ================================================================ */
function getHist() {
  try { return JSON.parse(localStorage.getItem(HKEY) || '[]'); } catch(e) { return []; }
}
function setHist(h) {
  try { localStorage.setItem(HKEY, JSON.stringify(h)); } catch(e) {}
}

function saveToHistory() {
  var canvas = document.getElementById('qcanvas');
  if (!canvas) return;
  var thumb = canvas.toDataURL('image/png');
  var h = getHist();
  h.unshift({
    id: Date.now(),
    ts: Date.now(),
    url: S.url,
    thumb: thumb,
    dot: S.dotStyle,
    eye: S.eyeStyle,
    fg: S.fgColor,
    grad: S.gradient.on
  });
  if (h.length > 24) h.pop();
  setHist(h);
  showToast('Saved to history!', 'ok');
}

function renderHistory() {
  var wrap = document.getElementById('hist-wrap');
  if (!wrap) return;
  var h = getHist();
  if (!h.length) {
    wrap.innerHTML = '<div class="empty-st"><span class="material-symbols-outlined">history</span><div class="empty-ttl">No history yet</div><div class="empty-sub">Download or save QR codes on the Dashboard to see them here</div></div>';
    return;
  }
  var grid = document.createElement('div');
  grid.className = 'hgrid';
  h.forEach(function(item) {
    var card = document.createElement('div');
    card.className = 'hcard';
    var relTime = timeAgo(item.ts);
    var disp = (item.url || 'QR Code').length > 40 ? item.url.substring(0, 40) + '…' : (item.url || 'QR Code');
    card.innerHTML = '<div class="hqr"><img src="' + item.thumb + '" alt="QR"/></div>' +
      '<div class="hinfo"><div class="hurl">' + disp + '</div><div class="htime">' + relTime + '</div>' +
      '<div class="hbadges"><span class="hbadge">' + (item.dot || 'circle') + '</span>' +
      '<span class="hbadge">' + (item.eye || 'square') + '</span>' +
      (item.grad ? '<span class="hbadge">gradient</span>' : '') + '</div></div>' +
      '<button class="hdel" data-id="' + item.id + '" title="Delete"><span class="material-symbols-outlined">delete</span></button>';

    card.addEventListener('click', function(e) {
      if (e.target.closest('.hdel')) return;
      loadHistory(item);
    });
    var delBtn = card.querySelector('.hdel');
    if (delBtn) {
      delBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        delHistory(item.id);
      });
    }
    grid.appendChild(card);
  });
  wrap.innerHTML = '';
  wrap.appendChild(grid);
}

function loadHistory(item) {
  sessionStorage.setItem('qrm_load_item', JSON.stringify(item));
  window.location.href = 'index.html';
}

function delHistory(id) {
  setHist(getHist().filter(function(x) { return x.id !== id; }));
  renderHistory();
  showToast('Deleted', 'ok');
}

function clearHistory() {
  if (!confirm('Clear all history? This cannot be undone.')) return;
  setHist([]);
  renderHistory();
  showToast('History cleared', 'ok');
}

function timeAgo(ts) {
  var diff = Date.now() - ts;
  var m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return m + 'm ago';
  var h = Math.floor(m / 60);
  if (h < 24) return h + 'h ago';
  return Math.floor(h / 24) + 'd ago';
}

function syncDotButtons() {
  document.querySelectorAll('.dbtn').forEach(function(b) {
    b.classList.toggle('active', b.dataset.style === S.dotStyle);
  });
}
function syncEyeButtons() {
  document.querySelectorAll('.ebtn').forEach(function(b) {
    b.classList.toggle('active', b.dataset.eye === S.eyeStyle);
  });
}

/* ================================================================
   PRESET TEMPLATES
   ================================================================ */
var TEMPLATES = [
  { name: 'Social Media', icon: 'thumb_up', color: '#E91E8C', bg: 'rgba(233,30,140,.12)',
    desc: 'Perfect for Instagram, TikTok or any social profile.',
    url: 'https://instagram.com/username', fg: '#E91E8C', dot: 'circle', eye: 'circle',
    tags: ['Social', 'Circle', 'Vibrant'] },
  { name: 'Business Card', icon: 'business_center', color: '#C3D809', bg: 'rgba(195,216,9,.1)',
    desc: 'Professional design for networking and business cards.',
    url: 'https://mycompany.com', fg: '#C3D809', dot: 'square', eye: 'square',
    tags: ['Business', 'Square', 'Classic'] },
  { name: 'Wi-Fi Access', icon: 'wifi', color: '#00BCD4', bg: 'rgba(0,188,212,.12)',
    desc: 'Share Wi-Fi credentials with a single scan.',
    url: 'WIFI:S:MyNetwork;T:WPA;P:mypassword;;', fg: '#00BCD4', dot: 'circle', eye: 'rounded',
    tags: ['Wi-Fi', 'Rounded', 'Cyan'] },
  { name: 'Email Campaign', icon: 'mail', color: '#FF6B35', bg: 'rgba(255,107,53,.12)',
    desc: 'Drive email signups and newsletter subscriptions.',
    url: 'mailto:hello@example.com?subject=Hello', fg: '#FF6B35', dot: 'diamond', eye: 'rounded',
    tags: ['Email', 'Diamond', 'Orange'] },
  { name: 'Portfolio', icon: 'person', color: '#9C27B0', bg: 'rgba(156,39,176,.12)',
    desc: 'Showcase your work with a stylish portfolio link.',
    url: 'https://myportfolio.com', fg: '#9C27B0', dot: 'leaf', eye: 'leaf',
    tags: ['Portfolio', 'Leaf', 'Purple'] },
  { name: 'App Download', icon: 'install_mobile', color: '#4CAF50', bg: 'rgba(76,175,80,.12)',
    desc: 'Direct users to your app on iOS or Android.',
    url: 'https://play.google.com/store/apps', fg: '#4CAF50', dot: 'ring', eye: 'circle',
    tags: ['App', 'Ring', 'Green'] }
];

function renderTemplates() {
  var grid = document.getElementById('tmpl-grid');
  if (!grid) return;
  grid.innerHTML = '';
  TEMPLATES.forEach(function(t) {
    var card = document.createElement('div');
    card.className = 'tcard';
    card.style.background = 'linear-gradient(135deg,' + t.bg + ',rgba(20,19,21,.8))';
    card.innerHTML = '<div class="ticon" style="background:' + t.color + '22;color:' + t.color + '">' +
      '<span class="material-symbols-outlined">' + t.icon + '</span></div>' +
      '<div class="tname">' + t.name + '</div>' +
      '<div class="tdesc">' + t.desc + '</div>' +
      '<div class="ttags">' + t.tags.map(function(tg) { return '<span class="ttag">' + tg + '</span>'; }).join('') + '</div>' +
      '<button class="applybtn">Apply Template →</button>';
    card.querySelector('.applybtn').addEventListener('click', function() { applyTemplate(t); });
    grid.appendChild(card);
  });
}

function applyTemplate(t) {
  sessionStorage.setItem('qrm_tmpl_item', JSON.stringify(t));
  window.location.href = 'index.html';
}

/* ================================================================
   NAVIGATION LOGIC (MOBILE OVERLAY)
   ================================================================ */
function openMob() { var ov = document.getElementById('mob-ov'); if (ov) ov.classList.add('open'); }
function closeMob() { var ov = document.getElementById('mob-ov'); if (ov) ov.classList.remove('open'); }

/* ================================================================
   TOAST NOTIFICATION
   ================================================================ */
function showToast(msg, type) {
  var wrap = document.getElementById('toast-wrap');
  if (!wrap) return;
  var t = document.createElement('div');
  t.className = 'toast' + (type === 'err' ? ' err' : '');
  t.textContent = msg;
  wrap.appendChild(t);
  setTimeout(function() {
    t.style.animation = 'tOut .3s ease forwards';
    setTimeout(function() { if (t.parentNode) t.remove(); }, 300);
  }, 3000);
}

/* ================================================================
   SLIDER BACKGROUND UPDATE
   ================================================================ */
function updateSliderBG(el) {
  if (!el) return;
  var min = +el.min || 0, max = +el.max || 100, val = +el.value;
  var pct = ((val - min) / (max - min)) * 100;
  el.style.background = 'linear-gradient(to right,var(--p) 0%,var(--p) ' + pct + '%,rgba(70,72,52,.6) ' + pct + '%,rgba(70,72,52,.6) 100%)';
}

/* ================================================================
   DATA TYPE PRESETS
   ================================================================ */
var TYPE_DATA = {
  url: { label: 'DESTINATION URL', ph: 'https://example.com', sample: 'https://ilovescan.com' },
  vcard: { label: 'VCARD DATA', ph: 'BEGIN:VCARD\nFN:Your Name\nTEL:+1234567890\nEND:VCARD', sample: 'BEGIN:VCARD\nVERSION:3.0\nFN:iLoveScan\nORG:iLoveScan Corp\nTEL:+1-555-0100\nEMAIL:hello@ilovescan.com\nURL:https://ilovescan.com\nEND:VCARD' },
  wifi: { label: 'WI-FI DETAILS', ph: 'WIFI:S:NetworkName;T:WPA;P:password;;', sample: 'WIFI:S:MyNetwork;T:WPA;P:SecurePass;;' },
  email: { label: 'EMAIL ADDRESS', ph: 'mailto:name@example.com?subject=Hello', sample: 'mailto:hello@ilovescan.com?subject=Hello&body=Hi there!' },
  sms: { label: 'SMS DETAILS', ph: 'smsto:+1234567890:Your message', sample: 'smsto:+15550100:Hello from iLoveScan!' },
  phone: { label: 'PHONE NUMBER', ph: 'tel:+1234567890', sample: 'tel:+15550100' }
};

/* ================================================================
   INITIALIZATION
   ================================================================ */
document.addEventListener('DOMContentLoaded', function() {
  // Mobile drawer controls
  var ham = document.getElementById('ham-btn');
  var mclose = document.getElementById('mob-close');
  var mov = document.getElementById('mob-ov');
  if (ham) ham.addEventListener('click', openMob);
  if (mclose) mclose.addEventListener('click', closeMob);
  if (mov) mov.addEventListener('click', function(e) { if (e.target === this) closeMob(); });

  // Topbar notifications / upgrade
  var nbtn = document.getElementById('notif-btn');
  var sbtn = document.getElementById('settings-btn');
  var ubtn = document.getElementById('upgrade-btn');
  if (nbtn) nbtn.addEventListener('click', function() { showToast('No new notifications', 'ok'); });
  if (sbtn) sbtn.addEventListener('click', function() { showToast('Settings panel coming soon!', 'ok'); });
  if (ubtn) ubtn.addEventListener('click', function() { showToast('Upgrade coming soon! 🚀', 'ok'); });

  // Page Specific Initializations
  var canvas = document.getElementById('qcanvas');
  var histWrap = document.getElementById('hist-wrap');
  var tmplGrid = document.getElementById('tmpl-grid');

  if (canvas) {
    // DASHBOARD PAGE
    var loadItemStr = sessionStorage.getItem('qrm_load_item');
    if (loadItemStr) {
      sessionStorage.removeItem('qrm_load_item');
      try {
        var item = JSON.parse(loadItemStr);
        S.url = item.url || '';
        S.dotStyle = item.dot || 'circle';
        S.eyeStyle = item.eye || 'square';
        S.fgColor = item.fg || '#C3D809';
      } catch(e) {}
    }

    var tmplItemStr = sessionStorage.getItem('qrm_tmpl_item');
    if (tmplItemStr) {
      sessionStorage.removeItem('qrm_tmpl_item');
      try {
        var t = JSON.parse(tmplItemStr);
        S.url = t.url; S.fgColor = t.fg; S.dotStyle = t.dot; S.eyeStyle = t.eye;
      } catch(e) {}
    }

    var destInp = document.getElementById('dest-inp');
    if (destInp) destInp.value = S.url;

    var fgSw = document.getElementById('fg-sw');
    var fgPick = document.getElementById('fg-pick');
    if (fgSw && fgPick) {
      fgPick.value = S.fgColor;
      fgSw.style.background = S.fgColor;
      var fgHex = document.getElementById('fg-hex');
      if (fgHex) fgHex.textContent = S.fgColor.toUpperCase();
    }
    syncDotButtons();
    syncEyeButtons();

    var typeChips = document.getElementById('type-chips');
    if (typeChips) {
      typeChips.addEventListener('click', function(e) {
        var btn = e.target.closest('.chip');
        if (!btn) return;
        document.querySelectorAll('.chip').forEach(function(c) { c.classList.remove('active'); });
        btn.classList.add('active');
        var td = TYPE_DATA[btn.dataset.type] || TYPE_DATA.url;
        S.type = btn.dataset.type;
        var ilbl = document.getElementById('inp-label');
        if (ilbl) ilbl.textContent = td.label;
        var inp = document.getElementById('dest-inp');
        if (inp) { inp.placeholder = td.ph; inp.value = td.sample; }
        S.url = td.sample;
        S.shortUrl = null;
        renderQR();
      });
    }

    var _urlTimer = null;
    if (destInp) {
      destInp.addEventListener('input', function() {
        S.url = this.value;
        S.shortUrl = null;
        clearTimeout(_urlTimer);
        _urlTimer = setTimeout(function() {
          renderQR();
          if (S.shortenOn && S.url && S.url.startsWith('http')) triggerShorten(S.url);
        }, 350);
      });
    }

    var pasteBtn = document.getElementById('paste-btn');
    if (pasteBtn) {
      pasteBtn.addEventListener('click', function() {
        navigator.clipboard.readText().then(function(t) {
          if (destInp) destInp.value = t;
          S.url = t; S.shortUrl = null;
          renderQR();
          if (S.shortenOn && t.startsWith('http')) triggerShorten(t);
          showToast('Pasted!', 'ok');
        }).catch(function() { showToast('Clipboard access denied — paste manually', 'err'); });
      });
    }

    var shortenSw = document.getElementById('shorten-sw');
    if (shortenSw) {
      shortenSw.addEventListener('click', function() {
        S.shortenOn = !S.shortenOn;
        this.classList.toggle('off', !S.shortenOn);
        this.setAttribute('aria-pressed', String(S.shortenOn));
        if (S.shortenOn && S.url && S.url.startsWith('http')) {
          triggerShorten(S.url);
        } else {
          S.shortUrl = null;
          renderQR();
        }
      });
    }

    var dotGrid = document.getElementById('dot-grid');
    if (dotGrid) {
      dotGrid.addEventListener('click', function(e) {
        var btn = e.target.closest('.dbtn');
        if (!btn) return;
        document.querySelectorAll('.dbtn').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        S.dotStyle = btn.dataset.style;
        renderQR();
      });
    }

    var eyeGrid = document.getElementById('eye-grid');
    if (eyeGrid) {
      eyeGrid.addEventListener('click', function(e) {
        var btn = e.target.closest('.ebtn');
        if (!btn) return;
        document.querySelectorAll('.ebtn').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        S.eyeStyle = btn.dataset.eye;
        renderQR();
      });
    }

    var msl = document.getElementById('margin-sl');
    var dens = { 1:'Min',2:'Low',3:'Low',4:'Medium',5:'Medium',6:'High',7:'High',8:'Max' };
    if (msl) {
      msl.addEventListener('input', function() {
        S.margin = parseInt(this.value);
        var mlbl = document.getElementById('margin-lbl');
        var dbadge = document.getElementById('dens-badge');
        if (mlbl) mlbl.textContent = S.margin + ' modules';
        if (dbadge) dbadge.textContent = 'Density: ' + (dens[S.margin] || 'Medium');
        updateSliderBG(this);
        renderQR();
      });
      updateSliderBG(msl);
    }

    if (fgSw && fgPick) {
      fgSw.addEventListener('click', function() { fgPick.click(); });
      fgSw.addEventListener('keydown', function(e) { if (e.key === 'Enter' || e.key === ' ') fgPick.click(); });
      fgPick.addEventListener('input', function() {
        S.fgColor = this.value;
        fgSw.style.background = this.value;
        fgSw.style.boxShadow = '0 0 10px ' + this.value + '88';
        fgSw.className = 'sw';
        var fgHex = document.getElementById('fg-hex');
        if (fgHex) fgHex.textContent = this.value.toUpperCase();
        renderQR();
      });
    }

    var bgSw = document.getElementById('bg-sw');
    var bgPick = document.getElementById('bg-pick');
    if (bgSw && bgPick) {
      bgSw.addEventListener('click', function() {
        if (S.bgColor === 'transparent') { S.bgColor = '#ffffff'; bgPick.value = '#ffffff'; }
        bgPick.click();
      });
      bgSw.addEventListener('dblclick', function() {
        S.bgColor = 'transparent';
        bgSw.className = 'sw tchk';
        bgSw.style.background = '';
        bgSw.style.backgroundImage = '';
        var bgHex = document.getElementById('bg-hex');
        if (bgHex) { bgHex.textContent = 'Transparent'; bgHex.className = 'chex muted'; }
        renderQR();
      });
      bgPick.addEventListener('input', function() {
        S.bgColor = this.value;
        bgSw.className = 'sw';
        bgSw.style.background = this.value;
        bgSw.style.boxShadow = 'none';
        bgSw.style.backgroundImage = 'none';
        var bgHex = document.getElementById('bg-hex');
        if (bgHex) { bgHex.textContent = this.value.toUpperCase(); bgHex.className = 'chex'; }
        renderQR();
      });
    }

    var gradBtn = document.getElementById('grad-btn');
    var gpanel = document.getElementById('grad-panel');
    if (gradBtn && gpanel) {
      gradBtn.addEventListener('click', function() {
        S.gradient.on = !S.gradient.on;
        gpanel.classList.toggle('open', S.gradient.on);
        var gtxt = document.getElementById('grad-btn-txt');
        if (gtxt) gtxt.textContent = S.gradient.on ? 'Remove Gradient' : 'Add Gradient';
        renderQR();
      });
      var g1sw = document.getElementById('g1-sw');
      var g1pick = document.getElementById('g1-pick');
      if (g1sw && g1pick) {
        g1sw.addEventListener('click', function() { g1pick.click(); });
        g1pick.addEventListener('input', function() {
          S.gradient.c1 = this.value;
          g1sw.style.background = this.value;
          if (S.gradient.on) renderQR();
        });
      }
      var g2sw = document.getElementById('g2-sw');
      var g2pick = document.getElementById('g2-pick');
      if (g2sw && g2pick) {
        g2sw.addEventListener('click', function() { g2pick.click(); });
        g2pick.addEventListener('input', function() {
          S.gradient.c2 = this.value;
          g2sw.style.background = this.value;
          if (S.gradient.on) renderQR();
        });
      }
      var gaSl = document.getElementById('gang-sl');
      if (gaSl) {
        gaSl.addEventListener('input', function() {
          S.gradient.angle = parseInt(this.value);
          var galbl = document.getElementById('gang-lbl');
          if (galbl) galbl.textContent = S.gradient.angle + '°';
          updateSliderBG(this);
          if (S.gradient.on) renderQR();
        });
        updateSliderBG(gaSl);
      }
    }

    var upzone = document.getElementById('upzone');
    var logoFile = document.getElementById('logo-file');
    var brandSw = document.getElementById('brand-sw');

    function handleLogo(file) {
      if (file.size > 2 * 1024 * 1024) { showToast('File too large (max 2MB)', 'err'); return; }
      var reader = new FileReader();
      reader.onload = function(ev) {
        S.logoUrl = ev.target.result;
        S.logoOn = true;
        if (brandSw) brandSw.classList.remove('off');
        upzone.innerHTML = '<img src="' + ev.target.result + '" style="max-height:65px;max-width:90%;border-radius:6px;object-fit:contain" alt="logo"/>' +
          '<p class="uplabel" style="margin-top:6px">' + file.name + '</p><p class="upsub">Dbl-click to remove</p>';
        upzone.appendChild(logoFile);
        renderQR();
      };
      reader.readAsDataURL(file);
    }

    if (upzone && logoFile) {
      upzone.addEventListener('click', function() { logoFile.click(); });
      upzone.addEventListener('dblclick', function() {
        S.logoUrl = null; S.logoOn = false;
        if (brandSw) brandSw.classList.add('off');
        upzone.innerHTML = '<span class="material-symbols-outlined">cloud_upload</span><p class="uplabel">Upload Logo</p><p class="upsub">SVG or PNG up to 2MB</p>';
        upzone.appendChild(logoFile);
        renderQR();
      });
      upzone.addEventListener('dragover', function(e) { e.preventDefault(); this.style.borderColor = 'rgba(195,216,9,.7)'; });
      upzone.addEventListener('dragleave', function() { this.style.borderColor = ''; });
      upzone.addEventListener('drop', function(e) { e.preventDefault(); this.style.borderColor = ''; if (e.dataTransfer.files[0]) handleLogo(e.dataTransfer.files[0]); });
      logoFile.addEventListener('change', function() { if (this.files[0]) handleLogo(this.files[0]); });
    }

    if (brandSw) {
      brandSw.addEventListener('click', function() {
        if (!S.logoUrl) { showToast('Upload a logo first', 'err'); return; }
        S.logoOn = !S.logoOn;
        this.classList.toggle('off', !S.logoOn);
        renderQR();
      });
    }

    document.querySelectorAll('.fbtn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        document.querySelectorAll('.fbtn').forEach(function(b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        this.classList.add('active');
        this.setAttribute('aria-pressed', 'true');
        S.format = this.id.replace('fmt-', '');
      });
    });

    var dlBtn = document.getElementById('dl-btn');
    var copyBtn = document.getElementById('copy-btn');
    var shareBtn = document.getElementById('share-btn');
    var saveBtn = document.getElementById('save-btn');
    if (dlBtn) dlBtn.addEventListener('click', doDownload);
    if (copyBtn) copyBtn.addEventListener('click', copyQR);
    if (shareBtn) shareBtn.addEventListener('click', shareQR);
    if (saveBtn) saveBtn.addEventListener('click', saveToHistory);

    var qrstage = document.getElementById('qrstage');
    var qrcard = document.getElementById('qrcard');
    if (qrstage && qrcard) {
      qrstage.addEventListener('mousemove', function(e) {
        var rect = this.getBoundingClientRect();
        var dx = (e.clientX - rect.left - rect.width / 2) / rect.width;
        var dy = (e.clientY - rect.top - rect.height / 2) / rect.height;
        qrcard.style.transition = 'transform .1s ease';
        qrcard.style.transform = 'rotateX(' + (-dy * 18) + 'deg) rotateY(' + (dx * 18) + 'deg) translateZ(24px)';
      });
      qrstage.addEventListener('mouseleave', function() {
        qrcard.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
        qrcard.style.transform = 'rotateX(10deg) rotateY(-6deg) translateZ(0)';
      });
    }

    renderQR();
  }

  if (histWrap) {
    // HISTORY PAGE
    renderHistory();
    var clrHist = document.getElementById('clr-hist');
    if (clrHist) clrHist.addEventListener('click', clearHistory);
  }

  if (tmplGrid) {
    // TEMPLATES PAGE
    renderTemplates();
  }
});
