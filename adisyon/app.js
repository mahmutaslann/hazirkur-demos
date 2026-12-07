/* HAZIRKUR ADİSYON & KASA DEMOSU — kasa, garson, mutfak, rapor, yönetim.
   Veriler yalnızca bu tarayıcıda (localStorage) tutulur; aynı tarayıcıdaki sekmeler anlık eşitlenir. */
(function () {
  'use strict';
  var A = window.AD, KEY = 'hk-adisyon-v1', VER = 1;
  var VIEWS = [['kasa', 'Kasa', 'grid'], ['garson', 'Garson', 'phone'], ['mutfak', 'Mutfak', 'chef'], ['rapor', 'Raporlar', 'chart'], ['yonetim', 'Yönetim', 'gear']];

  /* ---------- yardımcılar ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var sum = function (a, f) { return a.reduce(function (s, x) { return s + (f ? f(x) : x); }, 0); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var now = function () { return Date.now(); };
  var tl = function (n) { n = r2(n || 0); return n.toLocaleString('tr-TR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' ₺'; };
  var tl2 = function (n) { return r2(n || 0).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var hm = function (ts) { var d = new Date(ts); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
  var mins = function (ts) { return Math.max(0, Math.floor((now() - ts) / 60000)); };
  var dur = function (ts) { var m = mins(ts); return m < 60 ? m + ' dk' : Math.floor(m / 60) + ' sa ' + (m % 60) + ' dk'; };
  var ago = function (ts) { return mins(ts) < 1 ? 'az önce' : dur(ts) + ' önce'; };
  var mmss = function (ts) { var s = Math.max(0, Math.floor((now() - ts) / 1000)); return pad(Math.floor(s / 60)) + ':' + pad(s % 60); };
  var fold = function (s) { return String(s).toLocaleLowerCase('tr').replace(/[çğıöşü]/g, function (c) { return { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u' }[c]; }); };
  var initials = function (n) { return String(n).split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); };
  var dayStart = function () { var d = new Date(); d.setHours(A.business.opens, 0, 0, 0); if (now() < d.getTime()) d.setDate(d.getDate() - 1); return d.getTime(); };
  var dayKey = function () { var d = new Date(dayStart()); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var kb = function (v) { return (v / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' bin'; };
  var parseAmt = function (v) { return parseFloat(String(v).replace(/\s|₺/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')) || 0; };
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  var IC = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    chef: '<path d="M7 14v6h10v-6"/><path d="M7 14a4 4 0 0 1-1-7.9A5 5 0 0 1 15.6 5 4 4 0 0 1 17 14"/><path d="M7 17h10"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 15H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.7 4.6V4a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.6 1.6 0 0 0 20.4 11H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 0z"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-4-6.3"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    ticket: '<path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6z"/>',
    send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    split: '<path d="M16 3h5v5M8 3H3v5M21 3l-7 7M3 3l7 7M12 22v-8"/>',
    move: '<path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>',
    merge: '<path d="M8 6l4-4 4 4M12 2v10.3a4 4 0 0 1-1.2 2.8L6 20M18 20l-3.5-3.5"/>',
    percent: '<path d="M19 5L5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9H5v-9"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    note: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>',
    sound: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
    mute: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M23 9l-6 6M17 9l6 6"/>',
    refresh: '<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.8-3.4L23 10M1 14l4.7 4.4A9 9 0 0 0 20.5 15"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
    bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h3l-3.5 11.5M5.5 17.5L9 9h6M12 17.5L9 9"/>',
    bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
    receipt: '<path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 1 .7V2l-1 .7-3-2-3 2-3-2-3 2-3-2z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    dots: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'
  };
  var ic = function (n, s) { return '<svg class="ic" width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>'; };

  /* ---------- sabit veri ---------- */
  var CAT = {}; A.categories.forEach(function (c) { CAT[c.id] = c; });
  var AREA = {}; A.areas.forEach(function (a) { AREA[a.id] = a; });
  var AREA_LABEL = { salon: 'Masa', bahce: 'Bahçe', teras: 'Teras' };

  /* ---------- durum ---------- */
  var S = null, ui = {
    view: 'kasa',
    k: { area: 'salon', tid: null, oid: null, cat: 'kahvalti', q: '', sheet: false },
    g: { who: null, area: 'all', tid: null, tab: 'menu', cat: 'sicak', q: '', cart: [] },
    m: { st: 'all', sound: true },
    r: { q: '' },
    y: { tab: 'urun', cat: 'all' }
  };
  var tabId = Math.random().toString(36).slice(2), seenEv = {}, seenTk = {}, bc = null;
  try { bc = new BroadcastChannel('hk-adisyon'); } catch (e) {}

  function read() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === VER && s.day === dayKey()) return s; } catch (e) {} return null; }
  function write() { S.rev = (S.rev || 0) + 1; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (bc) bc.postMessage({ rev: S.rev, from: tabId }); }
  function mut(fn) { var f = read(); if (f && f.rev !== S.rev) { S = f; notify(); } var r = fn(); markSeen(); write(); render(); return r; }

  function prods() {
    return A.products.concat(S.extra || []).map(function (p) {
      var o = S.prod[p[0]] || {};
      return { id: p[0], cat: p[1], name: p[2], price: o.price != null ? o.price : p[3], img: p[4] || '', out: !!o.out, st: CAT[p[1]] ? CAT[p[1]].st : 'mutfak' };
    });
  }
  function prod(id) { return prods().filter(function (p) { return p.id === id; })[0]; }
  function tables(area) {
    var out = [];
    A.areas.forEach(function (a) {
      if (area && area !== 'all' && a.id !== area) return;
      var n = S.areaCount[a.id] || a.tables.length;
      for (var i = 1; i <= n; i++) { var d = a.tables[i - 1]; out.push({ id: a.id + '-' + i, area: a.id, no: i, seats: d ? d[1] : 4, name: AREA_LABEL[a.id] + ' ' + i }); }
    });
    return out;
  }
  function table(id) { return tables().filter(function (t) { return t.id === id; })[0] || { id: id, area: String(id).split('-')[0], no: String(id).split('-')[1], seats: 4, name: id }; }
  function staff(id) { return S.staff.filter(function (s) { return s.id === id; })[0]; }
  function staffName(id) { if (id === 'qr') return 'QR menü'; var s = staff(id); return s ? s.name.split(' ')[0] : '—'; }
  function openOrders() { return S.orders.filter(function (o) { return o.status === 'acik'; }); }
  function closedOrders() { return S.orders.filter(function (o) { return o.status === 'kapali'; }); }
  function orderOf(tid) { return openOrders().filter(function (o) { return o.table === tid; })[0]; }
  function order(id) { return S.orders.filter(function (o) { return o.id === id; })[0]; }
  function label(o) { if (o.type === 'paket') return 'Paket #' + o.no; if (o.type === 'gelal') return 'Gel-al #' + o.no; return table(o.table).name; }
  function ticket(id) { return S.tickets.filter(function (t) { return t.id === id; })[0]; }
  function lineStatus(l) { if (l.iptal) return 'iptal'; if (!l.sent) return 'taslak'; var t = l.tk && ticket(l.tk); return t ? t.status : 'teslim'; }
  var ST_LABEL = { taslak: 'Gönderilmedi', yeni: 'Mutfakta', hazirlaniyor: 'Hazırlanıyor', hazir: 'Hazır', teslim: 'Servis edildi', iptal: 'İptal' };

  function totals(o) {
    var sub = 0, ikram = 0, iptal = 0;
    o.lines.forEach(function (l) { var v = l.price * l.qty; if (l.iptal) iptal += v; else if (l.ikram) ikram += v; else sub += v; });
    var disc = o.disc ? (o.disc.t === '%' ? sub * o.disc.v / 100 : Math.min(sub, o.disc.v)) : 0;
    var svc = o.type === 'masa' ? (sub - disc) * (S.settings.service || 0) / 100 : 0;
    var total = r2(sub - disc + svc), paid = r2(sum(o.pays, function (p) { return p.amt; }));
    return { sub: r2(sub), ikram: r2(ikram), iptal: r2(iptal), disc: r2(disc), svc: r2(svc), total: total, paid: paid, rest: r2(Math.max(0, total - paid)) };
  }
  function itemCount(o) { return sum(o.lines.filter(function (l) { return !l.iptal; }), function (l) { return l.qty; }); }

  function addEvent(s, type, o, text) { var e = { id: s.seq.ev++, ts: now(), type: type, oid: o ? o.id : null, tid: o ? o.table : null, text: text, done: false }; s.events.push(e); if (s.events.length > 80) s.events = s.events.slice(-80); return e; }
  function newOrder(s, type, tid, waiter, extra) {
    var o = { id: 'o' + s.seq.order, no: s.seq.order++, type: type, table: tid || null, waiter: waiter, guests: type === 'masa' ? Math.min(4, table(tid).seats) : 1, opened: now(), lines: [], pays: [], disc: null, status: 'acik', src: waiter === 'qr' ? 'qr' : 'pos' };
    if (extra) for (var k in extra) o[k] = extra[k];
    s.orders.push(o); return o;
  }
  function addLine(s, o, p, qty, note, sent) {
    var l = { id: 'l' + s.seq.line++, pid: p.id, name: p.name, cat: p.cat, price: p.price, qty: qty || 1, note: note || '', sent: !!sent, ts: now(), ikram: false, iptal: false };
    o.lines.push(l); return l;
  }
  function sendLines(s, o, lines, ts) {
    var by = {};
    lines.forEach(function (l) { var st = CAT[l.cat] ? CAT[l.cat].st : 'mutfak'; (by[st] = by[st] || []).push(l); });
    var made = [];
    Object.keys(by).forEach(function (st) {
      var t = { id: 't' + s.seq.ticket++, oid: o.id, no: o.no, label: label(o), area: o.table ? table(o.table).area : o.type, waiter: o.waiter, src: o.src, st: st, ts: ts || now(), status: 'yeni', items: by[st].map(function (l) { return { lid: l.id, name: l.name, qty: l.qty, note: l.note, done: false, x: false }; }) };
      by[st].forEach(function (l) { l.sent = true; l.tk = t.id; });
      s.tickets.push(t); made.push(t);
    });
    return made;
  }

  /* ---------- başlangıç verisi (her gün yeniden) ---------- */
  function seed() {
    var key = dayKey(), h = 0; for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
    var R = rng(h), pick = function (a) { return a[Math.floor(R() * a.length)]; }, rint = function (a, b) { return a + Math.floor(R() * (b - a + 1)); };
    var s = { v: VER, day: key, rev: 1, seq: { order: 1001, line: 1, ticket: 1, ev: 1 }, orders: [], tickets: [], events: [], prod: {}, extra: [], areaCount: {}, staff: JSON.parse(JSON.stringify(A.staff)), settings: { sim: true, service: 0, printers: { mutfak: true, bar: true, kasa: true } }, welcomed: false, sim: { next: now() + 25000 } };
    var keep = S; S = s; // tables()/prod() S'i kullanır
    A.areas.forEach(function (a) { s.areaCount[a.id] = a.tables.length; });
    var P = prods(), byCat = function (c) { return P.filter(function (p) { return p.cat === c; }); };
    var waiters = s.staff.filter(function (x) { return x.role === 'garson'; }).map(function (x) { return x.id; });
    var tbs = tables();
    function fill(o, ts, g) {
      var hr = new Date(ts).getHours(), mains = hr < 12 ? ['kahvalti'] : ['izgara', 'firin', 'burger', 'izgara'];
      var srp = hr < 12 && g > 1 && R() < .35;
      if (srp) addLine(s, o, byCat('kahvalti')[0], 1);
      for (var k = srp ? 2 : 0; k < g; k++) if (R() < .8) { var p = pick(byCat(pick(mains))); var ex = o.lines.filter(function (l) { return l.pid === p.id; })[0]; if (ex) ex.qty++; else addLine(s, o, p, 1, R() < .15 ? pick(A.notes[p.cat] || ['']) : ''); }
      var dr = hr < 12 ? ['sicak', 'sicak', 'soguk'] : ['soguk', 'soguk', 'sicak'];
      for (k = 0; k < g; k++) { var d = pick(byCat(pick(dr))); var ex2 = o.lines.filter(function (l) { return l.pid === d.id; })[0]; if (ex2) ex2.qty++; else addLine(s, o, d, 1); }
      if (R() < .45) addLine(s, o, pick(byCat('tatli')), rint(1, 2));
      o.lines.forEach(function (l) { l.ts = ts + 60000; l.sent = true; });
    }
    // kapanmış adisyonlar
    var ds = dayStart(), end = now() - 10 * 60000, t = ds + 20 * 60000;
    var wgt = function (hr) { return hr < 10 ? 1.1 : hr < 12 ? .8 : hr < 15 ? 1.7 : hr < 18 ? .8 : hr < 19 ? 1.2 : hr < 22 ? 1.8 : .9; };
    while (t < end) {
      var hr = new Date(t).getHours(), typ = R() < .1 ? (R() < .6 ? 'paket' : 'gelal') : 'masa';
      var g = typ === 'masa' ? rint(1, 5) : rint(1, 3);
      var o = newOrder(s, typ, typ === 'masa' ? pick(tbs).id : null, R() < .14 && typ === 'masa' ? 'qr' : pick(waiters));
      o.opened = t; o.guests = g; fill(o, t, g);
      if (R() < .1) o.lines[o.lines.length - 1].ikram = true;
      if (R() < .05 && o.lines.length > 2) { o.lines[1].iptal = true; o.lines[1].reason = pick(A.cancelReasons); }
      if (R() < .08) o.disc = { t: '%', v: 10, why: 'Müdavim' };
      var close = Math.min(t + rint(28, 80) * 60000, now() - 3 * 60000), tot = totals(o).total, m = R();
      var meth = m < .32 ? 'nakit' : m < .9 ? 'kart' : 'yemek';
      if (R() < .1 && tot > 200) { var half = Math.round(tot / 2); o.pays.push({ m: 'kart', amt: half, ts: close }); o.pays.push({ m: 'nakit', amt: r2(tot - half), ts: close }); }
      else o.pays.push({ m: meth, amt: tot, ts: close });
      o.status = 'kapali'; o.closed = close; o.by = 'ayse';
      if (typ === 'paket') o.cust = { name: pick(['Selin K.', 'Burak T.', 'Ahmet Y.', 'Gül D.']), phone: '0 (500) 000 00 ' + rint(10, 99), addr: 'Demo Mah. Örnek Sok. No: ' + rint(1, 40) + ', Karaköprü', stage: 'teslim' };
      t += Math.round(rint(10, 20) / wgt(hr)) * 60000;
    }
    // açık masalar
    var openT = ['salon-2', 'salon-6', 'salon-9', 'salon-11', 'bahce-3', 'bahce-7', 'teras-4'], ages = [74, 48, 31, 19, 12, 7, 3];
    openT.forEach(function (tid, i) {
      var o = newOrder(s, 'masa', tid, i === 4 ? 'qr' : waiters[i % waiters.length]), op = now() - ages[i] * 60000;
      o.opened = op; o.guests = Math.min(table(tid).seats, rint(2, 5)); o.sim = false;
      fill(o, op, o.guests);
      o.lines.forEach(function (l) { l.sent = false; });
      var tks = sendLines(s, o, o.lines, op + 90000), age = ages[i];
      tks.forEach(function (tk) {
        var bar = tk.st === 'bar';
        tk.status = age > 22 || (bar && age > 8) ? 'teslim' : age > 15 || (bar && age > 4) ? 'hazir' : age > 5 ? 'hazirlaniyor' : 'yeni';
        if (tk.status !== 'yeni') tk.started = tk.ts + 60000;
        if (tk.status === 'hazir' || tk.status === 'teslim') { tk.readyAt = tk.ts + Math.min(age - 2, bar ? 4 : 14) * 60000; tk.items.forEach(function (it) { it.done = true; }); }
      });
      if (i === 1) { // ikinci tur: tatlı + çay
        var a2 = [addLine(s, o, byCat('tatli')[0], 2), addLine(s, o, byCat('sicak')[1], 4)];
        sendLines(s, o, a2, now() - 2 * 60000);
      }
    });
    var o0 = orderOf('salon-2'); o0.billReq = now() - 3 * 60000; var e0 = addEvent(s, 'bill', o0, 'Masa 2 hesap istiyor'); e0.ts = o0.billReq;
    var o3 = orderOf('salon-11'); var e1 = addEvent(s, 'call', o3, 'Masa 11 garson çağırıyor'); e1.ts = now() - 60000; o3.call = e1.ts;
    var oq = orderOf('bahce-3'); oq.src = 'qr'; var e2 = addEvent(s, 'qr', oq, 'Bahçe 3 · QR menüden sipariş'); e2.ts = oq.opened; e2.done = true;
    // açık paket
    var pk = newOrder(s, 'paket', null, 'ayse', { cust: { name: 'Selin K.', phone: '0 (500) 000 00 12', addr: 'Demo Mah. Örnek Sok. No: 4, Karaköprü', stage: 'hazirlaniyor' } });
    pk.opened = now() - 9 * 60000; addLine(s, pk, prods().filter(function (p) { return p.id === 'lahmacun'; })[0], 4); addLine(s, pk, prods().filter(function (p) { return p.id === 'ayran'; })[0], 4);
    sendLines(s, pk, pk.lines, pk.opened + 30000).forEach(function (tk) { tk.status = tk.st === 'bar' ? 'hazir' : 'hazirlaniyor'; tk.started = tk.ts + 60000; });
    s.tickets.forEach(function (tk) { tk.seen = now(); });
    // geçmiş 6 gün
    s.hist = [];
    for (var d = 6; d >= 1; d--) { var dt = new Date(ds - d * 864e5); s.hist.push({ d: dt.getTime(), ciro: rint(16, 29) * 1000 + rint(0, 9) * 100, n: rint(48, 86) }); }
    S = keep;
    return s;
  }

  /* ---------- simülasyon: QR siparişi, garson çağırma, mutfak (ekranı açık değilse) ---------- */
  function hb(name) { try { localStorage.setItem('hk-ad-hb-' + name, String(now())); } catch (e) {} }
  function alive(name) { var v = +localStorage.getItem('hk-ad-hb-' + name) || 0; return now() - v < 9000; }
  function leader() {
    if (document.visibilityState !== 'visible') return false;
    var l = {}; try { l = JSON.parse(localStorage.getItem('hk-ad-lead')) || {}; } catch (e) {}
    if (!l.id || l.id === tabId || now() - l.t > 12000) { localStorage.setItem('hk-ad-lead', JSON.stringify({ id: tabId, t: now() })); return true; }
    return false;
  }
  function tick() {
    if (ui.view === 'mutfak') hb('mutfak');
    if (ui.view === 'garson') hb('garson');
    if (!leader()) return;
    var fresh = read(); if (!fresh) return;
    S = fresh;
    var changed = false, t = now(), kdsOn = alive('mutfak'), garOn = alive('garson');
    // mutfak ekranı açık değilse siparişler kendiliğinden hazırlanır
    if (!kdsOn) S.tickets.forEach(function (tk) {
      var spd = tk.st === 'bar' ? 0.35 : 1, seed = parseInt(tk.id.slice(1), 10) % 5, base = Math.max(tk.ts, tk.seen || 0);
      if (tk.status === 'yeni' && t - base > (20000 + seed * 4000) * spd + 5000) { tk.status = 'hazirlaniyor'; tk.started = t; changed = true; }
      else if (tk.status === 'hazirlaniyor' && t - Math.max(tk.started || 0, base) > (60000 + seed * 20000) * spd) { tk.status = 'hazir'; tk.readyAt = t; tk.items.forEach(function (i) { i.done = true; }); var o = order(tk.oid); if (o) addEvent(S, 'ready', o, label(o) + ' · ' + (tk.st === 'bar' ? 'içecekler' : 'yemekler') + ' hazır'); changed = true; }
    });
    // garson ekranı açık değilse hazır siparişler servis edilir, çağrılar karşılanır
    if (!garOn) {
      S.tickets.forEach(function (tk) { if (tk.status === 'hazir' && t - Math.max(tk.readyAt || t, tk.seen || 0) > 100000) { tk.status = 'teslim'; changed = true; } });
      S.events.forEach(function (e) { if (e.type === 'call' && !e.done && t - e.ts > 150000) { e.done = true; var o = order(e.oid); if (o) o.call = null; changed = true; } });
    }
    S.events.forEach(function (e) { if (e.type === 'ready' && !e.done) { var tk = S.tickets.filter(function (x) { return x.oid === e.oid && x.status === 'hazir'; }); if (!tk.length) { e.done = true; changed = true; } } });
    // eski teslim fişlerini temizle
    var before = S.tickets.length;
    S.tickets = S.tickets.filter(function (tk) { var o = order(tk.oid); return !(tk.status === 'teslim' && (!o || o.status !== 'acik') && t - (tk.readyAt || tk.ts) > 1800000); });
    if (S.tickets.length !== before) changed = true;
    if (S.settings.sim && t >= (S.sim.next || 0)) { simEvent(); S.sim.next = t + (38 + Math.random() * 40) * 1000; changed = true; }
    if (changed) { write(); render(); notify(); }
  }
  function simEvent(force) {
    var P = prods().filter(function (p) { return !p.out; }), pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    var open = openOrders().filter(function (o) { return o.type === 'masa'; }), busy = {}; open.forEach(function (o) { busy[o.table] = 1; });
    var empty = tables().filter(function (t) { return !busy[t.id]; }), r = Math.random(), hr = new Date().getHours();
    var mains = P.filter(function (p) { return hr < 12 ? p.cat === 'kahvalti' : ['izgara', 'firin', 'burger'].indexOf(p.cat) > -1; }), drinks = P.filter(function (p) { return p.cat === 'sicak' || p.cat === 'soguk'; });
    var simReady = open.filter(function (o) { return o.sim && o.billReq && now() - o.billReq > 90000 && ui.k.oid !== o.id; });
    if (!force && simReady.length && r < .3) { // QR müşterisi kartla öder, masa boşalır
      var c = simReady[0], tt = totals(c); c.pays.push({ m: Math.random() < .7 ? 'kart' : 'nakit', amt: tt.rest, ts: now() }); c.status = 'kapali'; c.closed = now(); c.by = 'ayse';
      S.events.forEach(function (e) { if (e.oid === c.id) e.done = true; }); return;
    }
    if (force && !empty.length) r = .9;
    if ((force || open.length > 13 || r < .5) && empty.length) {
      var tb = pick(empty), o = newOrder(S, 'masa', tb.id, 'qr', { sim: true }); o.guests = 2;
      addLine(S, o, pick(mains), 1); addLine(S, o, pick(mains), 1); addLine(S, o, pick(drinks), 2);
      sendLines(S, o, o.lines);
      return addEvent(S, 'qr', o, label(o) + ' · QR menüden yeni sipariş (' + itemCount(o) + ' ürün)');
    } else if (!force && r < .7 && open.length) {
      var o2 = pick(open); if (o2.call) return; o2.call = now(); addEvent(S, 'call', o2, label(o2) + ' garson çağırıyor');
    } else if (!force && r < .85 && open.length) {
      var cand = open.filter(function (o) { return !o.billReq && now() - o.opened > 20 * 60000; }); if (!cand.length) return;
      var o3 = pick(cand); o3.billReq = now(); addEvent(S, 'bill', o3, label(o3) + ' hesap istiyor');
    } else if (open.length) {
      var o4 = pick(open), d = pick(drinks), l = addLine(S, o4, d, 1 + Math.floor(Math.random() * 2));
      sendLines(S, o4, [l]); o4.src = o4.src === 'pos' ? 'mix' : o4.src;
      return addEvent(S, 'qr', o4, label(o4) + ' · QR menüden ek sipariş: ' + l.qty + ' × ' + l.name);
    }
  }

  /* ---------- bildirimler / ses ---------- */
  var actx = null;
  function beep(f) { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); var o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = f || 880; o.type = 'sine'; g.gain.setValueAtTime(.0001, actx.currentTime); g.gain.exponentialRampToValueAtTime(.18, actx.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + .35); o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + .4); } catch (e) {} }
  function toast(msg, kind, icon) {
    var box = $('#toasts'), d = document.createElement('div');
    d.className = 'toast ' + (kind || ''); d.innerHTML = ic(icon || 'info', 18) + '<span>' + msg + '</span>';
    box.appendChild(d); setTimeout(function () { d.classList.add('out'); setTimeout(function () { d.remove(); }, 400); }, 4200);
    while (box.children.length > 4) box.firstChild.remove();
  }
  function markSeen() { S.events.forEach(function (e) { seenEv[e.id] = 1; }); S.tickets.forEach(function (t) { seenTk[t.id] = 1; }); }
  function notify() {
    var v = ui.view;
    S.events.forEach(function (e) {
      if (seenEv[e.id]) return; seenEv[e.id] = 1;
      if (v === 'kasa' && (e.type === 'qr' || e.type === 'bill' || e.type === 'call')) toast(esc(e.text), e.type === 'bill' ? 'warn' : '', e.type === 'qr' ? 'qr' : e.type === 'bill' ? 'receipt' : 'hand');
      if (v === 'garson' && (e.type === 'ready' || e.type === 'call' || e.type === 'bill')) { toast(esc(e.text), e.type === 'ready' ? 'ok' : 'warn', e.type === 'ready' ? 'check' : 'hand'); if (navigator.vibrate) navigator.vibrate(120); }
    });
    var nw = 0; S.tickets.forEach(function (t) { if (!seenTk[t.id]) { seenTk[t.id] = 1; if (ui.m.st === 'all' || ui.m.st === t.st) nw++; } });
    if (v === 'mutfak' && nw) { if (ui.m.sound) { beep(880); setTimeout(function () { beep(1175); }, 180); } toast(nw + ' yeni fiş', 'ok', 'ticket'); }
  }

  /* ---------- çatı ---------- */
  function renderShell() {
    $('#demobar').innerHTML = '<span class="db-txt">' + ic('info', 16) + '<b>Canlı demo</b> · Defne Kafe hayali bir işletmedir. Veriler yalnızca bu tarayıcıda saklanır, her gün yenilenir.</span>'
      + '<span class="db-act"><button class="db-btn" data-act="welcome">Nasıl denerim?</button><button class="db-btn" data-act="reset">' + ic('refresh', 14) + ' Sıfırla</button><a class="db-cta" href="' + A.trial + '" target="_blank" rel="noopener">Ön kayıt ol</a></span>';
  }
  function renderTop() {
    var calls = S.events.filter(function (e) { return !e.done && (e.type === 'call' || e.type === 'bill'); }).length;
    var me = ui.view === 'garson' ? (ui.g.who ? staff(ui.g.who) : null) : ui.view === 'mutfak' ? staff('hasan') : ui.view === 'yonetim' || ui.view === 'rapor' ? staff('defne') : staff('ayse');
    $('#top').className = 'top v-' + ui.view;
    $('#top').innerHTML = '<a class="brand" href="#kasa" data-act="go" data-v="kasa"><span class="brand-mark">D</span><span><b>' + esc(A.business.short) + '</b><small>Adisyon &amp; Kasa</small></span></a>'
      + '<nav class="nav">' + VIEWS.map(function (v) { return '<a href="#' + v[0] + '" data-act="go" data-v="' + v[0] + '" class="' + (ui.view === v[0] ? 'on' : '') + '">' + ic(v[2], 17) + '<span>' + v[1] + '</span></a>'; }).join('') + '</nav>'
      + '<div class="top-r"><span class="clock" data-clock>' + hm(now()) + '</span>'
      + '<button class="bell' + (calls ? ' has' : '') + '" data-act="bell" aria-label="Bildirimler">' + ic('bell', 19) + (calls ? '<i>' + calls + '</i>' : '') + '</button>'
      + (me ? '<span class="me"><span class="av">' + initials(me.name) + '</span><span class="me-t"><b>' + esc(me.name.split(' ')[0]) + '</b><small>' + A.roles[me.role] + '</small></span></span>' : '') + '</div>';
  }

  var keepScroll = {};
  function render() {
    if (!S) return;
    var a = document.activeElement, aid = a && a.id, ss = a && a.selectionStart;
    $$('[data-keep]').forEach(function (el) { keepScroll[el.getAttribute('data-keep')] = el.scrollTop; });
    document.body.className = 'v-' + ui.view;
    renderTop();
    var v = $('#view');
    v.innerHTML = ({ kasa: vKasa, garson: vGarson, mutfak: vMutfak, rapor: vRapor, yonetim: vYonetim }[ui.view] || vKasa)();
    $$('[data-keep]').forEach(function (el) { var k = el.getAttribute('data-keep'); if (keepScroll[k]) el.scrollTop = keepScroll[k]; });
    if (aid) { var n = document.getElementById(aid); if (n) { n.focus(); try { if (ss != null) n.setSelectionRange(ss, ss); } catch (e) {} } }
  }

  /* =========================================================
     KASA
     ========================================================= */
  function vKasa() { return (ui.k.tid || ui.k.oid) ? vOrder() : vPlan(); }

  function tableCard(t) {
    var o = orderOf(t.id), cls = 'tb seats-' + Math.min(t.seats, 8), inner;
    if (!o) {
      inner = '<span class="tb-no">' + t.no + '</span><span class="tb-name">' + esc(t.name) + '</span><span class="tb-empty">' + ic('users', 14) + ' ' + t.seats + ' kişilik</span>';
      cls += ' st-bos';
    } else {
      var tt = totals(o), tks = S.tickets.filter(function (x) { return x.oid === o.id; });
      var ready = tks.some(function (x) { return x.status === 'hazir'; }), cooking = tks.some(function (x) { return x.status === 'yeni' || x.status === 'hazirlaniyor'; });
      cls += o.billReq ? ' st-hesap' : ' st-dolu';
      if (mins(o.opened) > 90) cls += ' late';
      inner = '<span class="tb-no">' + t.no + '</span><span class="tb-name">' + esc(t.name) + '</span>'
        + '<span class="tb-total">' + tl(tt.total) + '</span>'
        + '<span class="tb-meta">' + ic('clock', 13) + ' <span data-since="' + o.opened + '" data-fmt="dur">' + dur(o.opened) + '</span> · ' + ic('user', 13) + ' ' + o.guests + ' · ' + esc(staffName(o.waiter)) + '</span>'
        + '<span class="tb-badges">'
        + (o.call ? '<i class="bd bd-call">' + ic('hand', 12) + 'Garson</i>' : '')
        + (o.billReq ? '<i class="bd bd-bill">' + ic('receipt', 12) + 'Hesap</i>' : '')
        + (ready ? '<i class="bd bd-ready">' + ic('check', 12) + 'Hazır</i>' : cooking ? '<i class="bd bd-cook">' + ic('chef', 12) + 'Mutfakta</i>' : '')
        + (o.src === 'qr' || o.src === 'mix' ? '<i class="bd bd-qr">' + ic('qr', 12) + 'QR</i>' : '')
        + '</span>';
    }
    return '<button class="' + cls + '" data-act="table" data-id="' + t.id + '">' + inner + '</button>';
  }

  function vPlan() {
    var open = openOrders(), masa = open.filter(function (o) { return o.type === 'masa'; });
    var openSum = sum(open, function (o) { return totals(o).total; }), today = sum(closedOrders(), function (o) { return totals(o).total; });
    var waiting = S.tickets.filter(function (t) { return t.status === 'yeni' || t.status === 'hazirlaniyor'; }).length;
    var areaTabs = A.areas.map(function (a) {
      var all = tables(a.id), busy = all.filter(function (t) { return orderOf(t.id); }).length, alert = all.some(function (t) { var o = orderOf(t.id); return o && (o.call || o.billReq); });
      return '<button class="seg-b' + (ui.k.area === a.id ? ' on' : '') + '" data-act="area" data-id="' + a.id + '">' + a.name + ' <small>' + busy + '/' + all.length + '</small>' + (alert ? '<i class="dot"></i>' : '') + '</button>';
    }).join('') + '<button class="seg-b' + (ui.k.area === 'all' ? ' on' : '') + '" data-act="area" data-id="all">Tümü</button>';
    var list = tables(ui.k.area);
    var pk = open.filter(function (o) { return o.type !== 'masa'; });
    var evs = S.events.filter(function (e) { return !e.done && (e.type === 'call' || e.type === 'bill' || e.type === 'ready'); }).slice(-6).reverse();
    var recent = S.events.filter(function (e) { return e.type === 'qr'; }).slice(-3).reverse();
    return '<section class="plan">'
      + '<div class="kpis">'
      + kpi('Açık masa', masa.length + ' / ' + tables().length, 'grid')
      + kpi('Açık hesaplar', tl(openSum), 'receipt')
      + kpi('Bugün kapanan', tl(today), 'chart', closedOrders().length + ' adisyon')
      + kpi('Mutfakta bekleyen', waiting + ' fiş', 'chef')
      + '</div>'
      + '<div class="plan-body"><div class="plan-main">'
      + '<div class="plan-head"><div class="seg">' + areaTabs + '</div>'
      + '<div class="legend"><span><i class="lg bos"></i>Boş</span><span><i class="lg dolu"></i>Dolu</span><span><i class="lg hesap"></i>Hesap istendi</span><span><i class="lg late"></i>90 dk+</span></div></div>'
      + '<div class="tables">' + list.map(tableCard).join('') + '</div></div>'
      + '<aside class="plan-side">'
      + '<div class="side-card"><div class="side-h"><b>' + ic('bike', 17) + ' Paket & gel-al</b><button class="mini" data-act="new-paket">' + ic('plus', 14) + ' Yeni</button></div>'
      + (pk.length ? pk.map(function (o) {
        var tt = totals(o), stg = o.cust && o.cust.stage || 'hazirlaniyor';
        return '<button class="pk" data-act="open-order" data-id="' + o.id + '"><span class="pk-ic">' + ic(o.type === 'paket' ? 'bike' : 'bag', 16) + '</span><span class="pk-t"><b>' + esc(label(o)) + (o.cust ? ' · ' + esc(o.cust.name) : '') + '</b><small>' + itemCount(o) + ' ürün · <span data-since="' + o.opened + '" data-fmt="dur">' + dur(o.opened) + '</span></small></span><span class="pk-r"><b>' + tl(tt.total) + '</b><i class="stg stg-' + stg + '">' + ({ hazirlaniyor: 'Hazırlanıyor', yolda: 'Yolda', teslim: 'Teslim' }[stg]) + '</i></span></button>';
      }).join('') : '<p class="muted sm">Açık paket sipariş yok.</p>')
      + '</div>'
      + '<div class="side-card"><div class="side-h"><b>' + ic('bell', 17) + ' Bekleyen çağrılar</b></div>'
      + (evs.length ? evs.map(evRow).join('') : '<p class="muted sm">Bekleyen çağrı yok.</p>')
      + '</div>'
      + '<div class="side-card"><div class="side-h"><b>' + ic('qr', 17) + ' QR menüden son siparişler</b></div>'
      + (recent.length ? recent.map(function (e) { return '<div class="ev ev-qr"><span>' + esc(e.text) + '</span><small>' + hm(e.ts) + '</small></div>'; }).join('') : '<p class="muted sm">QR menüden gelen siparişler burada görünür.</p>')
      + '<button class="link sm" data-act="sim-now">' + ic('qr', 14) + ' Örnek QR siparişi gelsin</button></div>'
      + '</aside></div></section>';
  }
  function kpi(t, v, icn, sub) { return '<div class="kpi"><span class="kpi-ic">' + ic(icn, 18) + '</span><span><small>' + t + '</small><b>' + v + '</b>' + (sub ? '<em>' + sub + '</em>' : '') + '</span></div>'; }
  function evRow(e) {
    var lbl = { call: 'Garson çağırıyor', bill: 'Hesap istiyor', ready: 'Sipariş hazır' }[e.type], icn = { call: 'hand', bill: 'receipt', ready: 'check' }[e.type];
    return '<div class="ev ev-' + e.type + '"><span class="ev-ic">' + ic(icn, 16) + '</span><span class="ev-t"><b>' + esc(e.text) + '</b><small>' + lbl + ' · <span data-since="' + e.ts + '" data-fmt="ago">' + ago(e.ts) + '</span></small></span>'
      + (e.oid ? '<button class="mini" data-act="open-order" data-id="' + e.oid + '">Aç</button>' : '') + '<button class="mini ghost" data-act="ev-done" data-id="' + e.id + '" aria-label="Tamam">' + ic('check', 14) + '</button></div>';
  }

  function curOrder() { return ui.k.oid ? order(ui.k.oid) : ui.k.tid ? orderOf(ui.k.tid) : null; }
  function vOrder() {
    var o = curOrder();
    if ((o && o.status !== 'acik') || (!o && !ui.k.tid)) { ui.k.oid = ui.k.tid = null; return vPlan(); }
    var tid = o ? o.table : ui.k.tid, title = o ? label(o) : table(tid).name;
    var P = prods(), q = fold(ui.k.q.trim());
    var list = q ? P.filter(function (p) { return fold(p.name).indexOf(q) > -1; }) : P.filter(function (p) { return p.cat === ui.k.cat; });
    var draft = {}; if (o) o.lines.forEach(function (l) { if (!l.sent) draft[l.pid] = (draft[l.pid] || 0) + l.qty; });
    var sub = o ? (o.type === 'masa' ? AREA[table(o.table).area].name + ' · ' + o.guests + ' kişi · ' + staffName(o.waiter) + ' · <span data-since="' + o.opened + '" data-fmt="dur">' + dur(o.opened) + '</span>' : (o.cust ? esc(o.cust.name) + ' · ' + esc(o.cust.phone) : 'Gel-al')) : AREA[table(tid).area].name + ' · ' + table(tid).seats + ' kişilik · boş masa';
    var tt = o ? totals(o) : null, unsent = o ? o.lines.filter(function (l) { return !l.sent && !l.iptal; }) : [];
    return '<section class="ord' + (ui.k.sheet ? ' sheet-open' : '') + '">'
      + '<div class="ord-menu">'
      + '<div class="ord-top"><button class="back" data-act="back">' + ic('back', 18) + '<span>Masalar</span></button>'
      + '<div class="ord-title"><b>' + esc(title) + '</b><small>' + sub + '</small></div>'
      + '<label class="search">' + ic('search', 16) + '<input id="k-q" type="search" placeholder="Ürün ara…" value="' + esc(ui.k.q) + '" data-in="k-q" autocomplete="off"></label></div>'
      + (o && o.billReq ? '<div class="alert warn">' + ic('receipt', 16) + ' Bu masa ' + ago(o.billReq) + ' hesap istedi.</div>' : '')
      + (o && o.call ? '<div class="alert">' + ic('hand', 16) + ' Masa garson çağırıyor. <button class="link" data-act="call-done" data-id="' + o.id + '">Karşılandı</button></div>' : '')
      + '<div class="cats">' + A.categories.map(function (c) { return '<button class="cat' + (!q && ui.k.cat === c.id ? ' on' : '') + '" style="--c:' + c.c + '" data-act="cat" data-id="' + c.id + '">' + c.name + '</button>'; }).join('') + '</div>'
      + '<div class="prods" data-keep="prods">' + (list.length ? list.map(function (p) {
        return '<button class="pt' + (p.out ? ' out' : '') + '" data-act="add" data-id="' + p.id + '"' + (p.out ? ' disabled' : '') + ' style="--c:' + CAT[p.cat].c + '">'
          + (p.img ? '<span class="pt-img" style="background-image:url(' + A.img + p.img + ')"></span>' : '<span class="pt-img pt-ph">' + esc(initials(p.name)) + '</span>')
          + '<span class="pt-n">' + esc(p.name) + '</span><span class="pt-p">' + (p.out ? 'Tükendi' : tl(p.price)) + '</span>'
          + (draft[p.id] ? '<i class="pt-q">' + draft[p.id] + '</i>' : '') + '</button>';
      }).join('') : '<p class="muted">“' + esc(ui.k.q) + '” için ürün bulunamadı.</p>') + '</div>'
      + '</div>'
      + '<aside class="bill">'
      + '<div class="bill-h"><div><b>Adisyon' + (o ? ' #' + o.no : '') + '</b><small>' + (o ? 'Açılış ' + hm(o.opened) : 'Ürün ekleyince açılır') + '</small></div>'
      + (o ? '<button class="icon-b" data-act="order-menu" aria-label="Diğer işlemler">' + ic('dots', 20) + '</button>' : '') + '<button class="icon-b sheet-x" data-act="sheet" aria-label="Kapat">' + ic('x', 20) + '</button></div>'
      + '<div class="lines" data-keep="lines">' + (o && o.lines.length ? linesHtml(o) : '<div class="empty-bill">' + ic('receipt', 34) + '<p>Soldan ürün seçin.<br><small>Ürünler önce “gönderilmedi” olarak eklenir; <b>Mutfağa gönder</b> ile mutfak ve bar ekranına düşer.</small></p></div>') + '</div>'
      + (o ? '<div class="sums">'
        + row('Ara toplam', tl(tt.sub))
        + (tt.ikram ? row('İkram', '− ' + tl(tt.ikram), 'gift') : '')
        + (tt.disc ? row('İndirim' + (o.disc.t === '%' ? ' %' + o.disc.v : ''), '− ' + tl(tt.disc), 'disc', '<button class="x-mini" data-act="disc-clear" aria-label="İndirimi kaldır">' + ic('x', 12) + '</button>') : '')
        + (tt.svc ? row('Servis %' + S.settings.service, tl(tt.svc)) : '')
        + (tt.paid ? row('Ödenen', '− ' + tl(tt.paid), 'paid') : '')
        + '<div class="sum-total"><span>' + (tt.paid ? 'Kalan' : 'Toplam') + '</span><b>' + tl(tt.paid ? tt.rest : tt.total) + '</b></div></div>' : '')
      + '<div class="bill-act">'
      + '<div class="bill-tools">' + tool('percent', 'İndirim', 'disc', !o) + tool('move', 'Taşı', 'move', !o || o.type !== 'masa') + tool('merge', 'Birleştir', 'merge', !o || o.type !== 'masa') + tool('print', 'Adisyon', 'print-bill', !o) + '</div>'
      + '<div class="bill-main"><button class="btn send" data-act="send"' + (unsent.length ? '' : ' disabled') + '>' + ic('send', 18) + ' Mutfağa gönder' + (unsent.length ? ' <i>' + sum(unsent, function (l) { return l.qty; }) + '</i>' : '') + '</button>'
      + '<button class="btn pay" data-act="pay"' + (o && o.lines.some(function (l) { return !l.iptal; }) ? '' : ' disabled') + '>' + ic('card', 18) + ' Ödeme al</button></div>'
      + '</div></aside>'
      + '<button class="sheet-bar" data-act="sheet">' + ic('receipt', 18) + '<span>Adisyon' + (o ? ' · ' + itemCount(o) + ' ürün' : '') + '</span><b>' + (o ? tl(tt.rest || tt.total) : '') + '</b>' + (unsent.length ? '<i>' + unsent.length + ' gönderilmedi</i>' : '') + '</button>'
      + '</section>';
  }
  function row(a, b, cls, extra) { return '<div class="sum-r ' + (cls || '') + '"><span>' + a + (extra || '') + '</span><b>' + b + '</b></div>'; }
  function tool(icn, t, act, dis) { return '<button class="tool" data-act="' + act + '"' + (dis ? ' disabled' : '') + '>' + ic(icn, 17) + '<span>' + t + '</span></button>'; }
  function linesHtml(o) {
    var draft = o.lines.filter(function (l) { return !l.sent && !l.iptal; }), sent = o.lines.filter(function (l) { return l.sent || l.iptal; });
    var h = '';
    if (draft.length) h += '<div class="ln-group new"><small>Gönderilmedi</small>' + draft.map(function (l) {
      return '<div class="ln draft"><button class="ln-main" data-act="line" data-id="' + l.id + '"><span class="ln-n">' + esc(l.name) + (l.note ? '<small>' + ic('note', 11) + ' ' + esc(l.note) + '</small>' : '') + (l.ikram ? '<small class="g">İkram</small>' : '') + '</span><span class="ln-p">' + tl(l.ikram ? 0 : l.price * l.qty) + '</span></button>'
        + '<span class="qty"><button data-act="qty" data-id="' + l.id + '" data-d="-1" aria-label="Azalt">' + ic('minus', 14) + '</button><b>' + l.qty + '</b><button data-act="qty" data-id="' + l.id + '" data-d="1" aria-label="Artır">' + ic('plus', 14) + '</button></span></div>';
    }).join('') + '</div>';
    if (sent.length) h += '<div class="ln-group"><small>Siparişte</small>' + sent.map(function (l) {
      var st = lineStatus(l);
      return '<button class="ln sent' + (l.iptal ? ' cancel' : '') + (l.ikram ? ' ikram' : '') + '" data-act="line" data-id="' + l.id + '"><span class="ln-q">' + l.qty + '×</span><span class="ln-n">' + esc(l.name) + (l.note ? '<small>' + ic('note', 11) + ' ' + esc(l.note) + '</small>' : '') + (l.iptal ? '<small class="r">İptal: ' + esc(l.reason || '') + '</small>' : '') + (l.ikram ? '<small class="g">' + ic('gift', 11) + ' İkram</small>' : '') + '</span>'
        + '<span class="pill p-' + st + '">' + ST_LABEL[st] + '</span><span class="ln-p">' + tl(l.iptal || l.ikram ? 0 : l.price * l.qty) + '</span></button>';
    }).join('') + '</div>';
    if (o.pays.length) h += '<div class="ln-group"><small>Ödemeler</small>' + o.pays.map(function (p, i) { return '<div class="ln pay-ln"><span class="ln-n">' + ic(p.m === 'nakit' ? 'cash' : 'card', 15) + ' ' + A.pay[p.m] + ' <small>' + hm(p.ts) + '</small></span><span class="ln-p">' + tl(p.amt) + '</span><button class="x-mini" data-act="pay-undo" data-i="' + i + '" aria-label="Ödemeyi geri al">' + ic('x', 12) + '</button></div>'; }).join('') + '</div>';
    return h;
  }

  /* ---------- modallar ---------- */
  function modal(html, cls) { $('#modal').innerHTML = '<div class="mask" data-act="close-modal"><div class="dlg ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div></div>'; document.body.classList.add('has-modal'); var f = $('#modal [autofocus]'); if (f) f.focus(); }
  function closeModal() { $('#modal').innerHTML = ''; document.body.classList.remove('has-modal'); }
  function dlgHead(t, sub) { return '<div class="dlg-h"><div><b>' + t + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div><button class="icon-b" data-act="close-modal" aria-label="Kapat">' + ic('x', 20) + '</button></div>'; }

  function lineModal(lid) {
    var o = curOrder(); if (!o) return; var l = o.lines.filter(function (x) { return x.id === lid; })[0]; if (!l) return;
    var chips = (A.notes[l.cat] || []).map(function (n) { return '<button class="chip' + (l.note.indexOf(n) > -1 ? ' on' : '') + '" data-act="note-chip" data-id="' + l.id + '" data-n="' + esc(n) + '">' + esc(n) + '</button>'; }).join('');
    var st = lineStatus(l);
    modal(dlgHead(esc(l.name), tl(l.price) + ' · ' + ST_LABEL[st])
      + '<div class="dlg-b">'
      + (!l.sent ? '<label class="fld"><span>Adet</span><span class="qty big"><button data-act="qty" data-id="' + l.id + '" data-d="-1" data-m="1">' + ic('minus', 16) + '</button><b>' + l.qty + '</b><button data-act="qty" data-id="' + l.id + '" data-d="1" data-m="1">' + ic('plus', 16) + '</button></span></label>' : '')
      + (!l.iptal ? '<div class="fld"><span>Not</span><div class="chips">' + chips + '</div><input id="ln-note" class="inp" value="' + esc(l.note) + '" placeholder="Örn. ayrı tabakta" data-ch="ln-note" data-id="' + l.id + '"' + (l.sent ? ' disabled' : '') + '>' + (l.sent ? '<small class="muted">Gönderilmiş ürünün notu değiştirilemez.</small>' : '') + '</div>' : '')
      + '</div><div class="dlg-f">'
      + (!l.iptal ? '<button class="btn ghost" data-act="ikram" data-id="' + l.id + '">' + ic('gift', 16) + (l.ikram ? ' İkramı kaldır' : ' İkram et') + '</button>' : '')
      + (!l.sent ? '<button class="btn danger" data-act="del-line" data-id="' + l.id + '">' + ic('trash', 16) + ' Sil</button>' : !l.iptal ? '<button class="btn danger" data-act="cancel-line" data-id="' + l.id + '">' + ic('x', 16) + ' İptal et</button>' : '')
      + '<button class="btn" data-act="close-modal">Tamam</button></div>');
  }
  function cancelModal(lid) {
    modal(dlgHead('Ürün iptali', 'İptaller raporda nedenleriyle görünür')
      + '<div class="dlg-b"><div class="chips col">' + A.cancelReasons.map(function (r) { return '<button class="chip big" data-act="cancel-do" data-id="' + lid + '" data-r="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</div></div>');
  }
  function discModal() {
    var o = curOrder(); if (!o) return; var tt = totals(o);
    modal(dlgHead('İndirim uygula', 'Ara toplam ' + tl(tt.sub))
      + '<div class="dlg-b"><div class="fld"><span>Yüzde</span><div class="chips">' + [5, 10, 15, 20, 25].map(function (p) { return '<button class="chip big" data-act="disc-do" data-t="%" data-v="' + p + '">%' + p + ' <small>−' + tl(tt.sub * p / 100) + '</small></button>'; }).join('') + '</div></div>'
      + '<div class="fld"><span>Tutar (₺)</span><div class="row-in"><input id="disc-tl" class="inp" type="number" min="0" step="1" inputmode="decimal" placeholder="Örn. 50"><button class="btn" data-act="disc-tl">Uygula</button></div></div>'
      + '<div class="fld"><span>Neden</span><div class="chips">' + ['Müdavim', 'Personel', 'Şikâyet', 'Kampanya'].map(function (r, i) { return '<label class="chip"><input type="radio" name="dwhy" value="' + r + '"' + (i ? '' : ' checked') + '> ' + r + '</label>'; }).join('') + '</div></div></div>');
  }
  function pickTableModal(kind) {
    var o = curOrder(); if (!o) return;
    var list = tables().filter(function (t) { var x = orderOf(t.id); return t.id !== o.table && (kind === 'move' ? !x : !!x); });
    modal(dlgHead(kind === 'move' ? 'Masayı taşı' : 'Masa birleştir', kind === 'move' ? label(o) + ' adisyonunu boş bir masaya taşıyın' : 'Seçtiğiniz masanın ürünleri ' + label(o) + ' adisyonuna eklenir')
      + '<div class="dlg-b"><div class="pick-grid">' + (list.length ? list.map(function (t) { var x = orderOf(t.id); return '<button class="pick" data-act="' + kind + '-do" data-id="' + t.id + '"><b>' + esc(t.name) + '</b><small>' + (x ? tl(totals(x).total) : t.seats + ' kişilik') + '</small></button>'; }).join('') : '<p class="muted">' + (kind === 'move' ? 'Boş masa yok.' : 'Birleştirilecek dolu masa yok.') + '</p>') + '</div></div>', 'wide');
  }
  function orderMenu() {
    var o = curOrder(); if (!o) return;
    modal(dlgHead(esc(label(o)) + ' · #' + o.no, 'Adisyon işlemleri')
      + '<div class="dlg-b menu-list">'
      + (o.type === 'masa' ? '<div class="fld"><span>Kişi sayısı</span><span class="qty big"><button data-act="guests" data-d="-1">' + ic('minus', 16) + '</button><b>' + o.guests + '</b><button data-act="guests" data-d="1">' + ic('plus', 16) + '</button></span></div>' : '')
      + (o.type === 'masa' ? '<div class="fld"><span>Garson</span><div class="chips">' + S.staff.filter(function (s) { return s.role === 'garson'; }).map(function (s) { return '<button class="chip' + (o.waiter === s.id ? ' on' : '') + '" data-act="set-waiter" data-id="' + s.id + '">' + esc(s.name.split(' ')[0]) + '</button>'; }).join('') + '</div></div>' : '')
      + (o.cust ? '<div class="fld"><span>Paket durumu</span><div class="chips">' + [['hazirlaniyor', 'Hazırlanıyor'], ['yolda', 'Yolda (kurye)']].map(function (s) { return '<button class="chip' + (o.cust.stage === s[0] ? ' on' : '') + '" data-act="stage" data-id="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div><small class="muted">' + esc(o.cust.addr) + '</small></div>' : '')
      + (o.billReq ? '<button class="menu-i" data-act="bill-clear">' + ic('receipt', 18) + ' Hesap isteğini kaldır</button>' : '')
      + '<button class="menu-i" data-act="print-bill">' + ic('print', 18) + ' Adisyonu yazdır (hesap fişi)</button>'
      + '<button class="menu-i danger" data-act="void-order">' + ic('trash', 18) + ' Adisyonu iptal et</button>'
      + '</div>');
  }

  /* ---------- ödeme ---------- */
  var pay = { mode: 'all', amt: '', persons: 2, sel: {}, change: 0 };
  function payModal(reset) {
    var o = curOrder(); if (!o) return; var tt = totals(o);
    if (reset) pay = { mode: 'all', amt: '', persons: Math.max(2, o.guests || 2), sel: {}, change: 0 };
    var units = [];
    o.lines.forEach(function (l) { if (l.iptal || l.ikram) return; var left = l.qty - (l.paidQty || 0); if (left > 0) units.push({ l: l, left: left }); });
    var ratio = tt.sub ? (tt.total / tt.sub) : 1;
    var suggest = pay.mode === 'all' ? tt.rest : pay.mode === 'kisi' ? Math.min(tt.rest, r2(tt.total / pay.persons)) : r2(sum(units, function (u) { return (pay.sel[u.l.id] || 0) * u.l.price; }) * ratio);
    suggest = r2(Math.min(suggest, tt.rest)); pay.due = suggest;
    var amt = pay.amt !== '' ? parseAmt(pay.amt) : suggest;
    var done = tt.rest <= 0.009;
    var body;
    if (done) {
      body = '<div class="paid-ok">' + ic('check', 40) + '<b>Hesap ödendi</b>' + (pay.change ? '<p class="change">Para üstü <strong>' + tl(pay.change) + '</strong></p>' : '') + '<label class="chk"><input type="checkbox" id="pr-rcpt" checked> Bilgi fişi yazdır</label></div>';
    } else {
      body = (pay.change ? '<p class="change">Son nakit ödemede para üstü: <strong>' + tl(pay.change) + '</strong></p>' : '') + '<div class="pay-tabs">' + [['all', 'Tamamı'], ['kisi', 'Kişi başı'], ['urun', 'Ürün seç']].map(function (m) { return '<button class="' + (pay.mode === m[0] ? 'on' : '') + '" data-act="pay-mode" data-id="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>'
        + (pay.mode === 'kisi' ? '<div class="split-n"><span>Kaç kişiye bölünsün?</span><span class="qty big"><button data-act="persons" data-d="-1">' + ic('minus', 16) + '</button><b>' + pay.persons + '</b><button data-act="persons" data-d="1">' + ic('plus', 16) + '</button></span><small>Kişi başı <b>' + tl(tt.total / pay.persons) + '</b> · ' + Math.min(pay.persons, Math.floor(tt.paid / (tt.total / pay.persons) + 0.01)) + ' / ' + pay.persons + ' kişi ödedi</small></div>' : '')
        + (pay.mode === 'urun' ? '<div class="unit-list">' + (units.length ? units.map(function (u) { var n = pay.sel[u.l.id] || 0; return '<div class="unit' + (n ? ' on' : '') + '"><span>' + esc(u.l.name) + ' <small>' + tl(u.l.price) + '</small></span><span class="qty"><button data-act="usel" data-id="' + u.l.id + '" data-d="-1">' + ic('minus', 14) + '</button><b>' + n + '/' + u.left + '</b><button data-act="usel" data-id="' + u.l.id + '" data-d="1">' + ic('plus', 14) + '</button></span></div>'; }).join('') : '<p class="muted">Ödenmemiş ürün kalmadı.</p>') + '</div>' : '')
        + '<div class="pay-amt"><label for="pay-amt">Tahsil edilecek / alınan</label><input id="pay-amt" class="amt" inputmode="decimal" value="' + (pay.amt !== '' ? esc(pay.amt) : tl2(suggest)) + '" data-in="pay-amt"></div>'
        + '<div class="keypad">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', '⌫'].map(function (k) { return '<button data-act="key" data-k="' + k + '">' + k + '</button>'; }).join('') + '</div>'
        + '<div class="bills">' + [50, 100, 200, 500, 1000].map(function (b) { return '<button class="chip" data-act="bill-note" data-v="' + b + '">' + b + ' ₺</button>'; }).join('') + '<button class="chip" data-act="bill-note" data-v="exact">Tam tutar</button></div>'
        + (amt > suggest + 0.009 ? '<p class="change">Nakit ödemede para üstü: <strong>' + tl(amt - suggest) + '</strong></p>' : '')
        + '<div class="methods">' + ['nakit', 'kart', 'yemek'].map(function (m) { return '<button class="meth m-' + m + '" data-act="pay-do" data-m="' + m + '"' + (amt > 0 ? '' : ' disabled') + '>' + ic(m === 'nakit' ? 'cash' : 'card', 22) + '<span>' + A.pay[m] + '</span><small>' + tl(m === 'nakit' ? Math.min(amt, suggest) : Math.min(amt, tt.rest)) + '</small></button>'; }).join('') + '</div>';
    }
    modal(dlgHead('Ödeme · ' + esc(label(o)), 'Adisyon #' + o.no)
      + '<div class="pay-wrap"><div class="pay-sum">'
      + '<div class="ps-row"><span>Toplam</span><b>' + tl(tt.total) + '</b></div>'
      + (tt.disc ? '<div class="ps-row sm"><span>İndirim dahil</span><b>−' + tl(tt.disc) + '</b></div>' : '')
      + (tt.ikram ? '<div class="ps-row sm"><span>İkram</span><b>' + tl(tt.ikram) + '</b></div>' : '')
      + '<div class="ps-row"><span>Ödenen</span><b>' + tl(tt.paid) + '</b></div>'
      + '<div class="ps-row big' + (done ? ' ok' : '') + '"><span>Kalan</span><b>' + tl(tt.rest) + '</b></div>'
      + (o.pays.length ? '<div class="ps-pays">' + o.pays.map(function (p, i) { return '<span>' + ic(p.m === 'nakit' ? 'cash' : 'card', 14) + A.pay[p.m] + ' <b>' + tl(p.amt) + '</b><button class="x-mini" data-act="pay-undo" data-i="' + i + '" data-m="1" aria-label="Geri al">' + ic('x', 11) + '</button></span>'; }).join('') + '</div>' : '')
      + '</div><div class="pay-main">' + body + '</div></div>'
      + (done ? '<div class="dlg-f"><button class="btn pay wide" data-act="close-order" autofocus>' + ic('check', 18) + ' Hesabı kapat, masayı boşalt</button></div>' : ''), 'pay-dlg');
  }

  function receiptHtml(o, isBill) {
    var tt = totals(o), d = new Date(o.closed || now());
    var date = pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + hm(d.getTime());
    return '<div class="rcpt"><b class="r-h">' + esc(A.business.name.toLocaleUpperCase('tr')) + '</b><span>' + esc(A.business.city) + '</span>'
      + '<span class="r-tag">' + (isBill ? 'HESAP ÖZETİ' : 'BİLGİ FİŞİ') + ' · MALİ DEĞERİ YOKTUR</span>'
      + '<div class="r-meta"><span>Adisyon #' + o.no + '</span><span>' + esc(label(o)) + '</span><span>' + date + '</span><span>' + (o.type === 'masa' ? 'Garson: ' + esc(staffName(o.waiter)) : esc(o.cust ? o.cust.name : '')) + '</span></div>'
      + '<div class="r-lines">' + o.lines.filter(function (l) { return !l.iptal; }).map(function (l) { return '<div><span>' + l.qty + ' x ' + esc(l.name) + (l.ikram ? ' (ikram)' : '') + '</span><b>' + tl2(l.ikram ? 0 : l.qty * l.price) + '</b></div>'; }).join('') + '</div>'
      + '<div class="r-sum"><div><span>Ara toplam</span><b>' + tl2(tt.sub) + '</b></div>'
      + (tt.disc ? '<div><span>İndirim</span><b>-' + tl2(tt.disc) + '</b></div>' : '')
      + (tt.svc ? '<div><span>Servis</span><b>' + tl2(tt.svc) + '</b></div>' : '')
      + '<div class="r-tot"><span>TOPLAM</span><b>' + tl2(tt.total) + ' ₺</b></div>'
      + (isBill ? '' : o.pays.map(function (p) { return '<div><span>' + A.pay[p.m] + '</span><b>' + tl2(p.amt) + '</b></div>'; }).join(''))
      + '</div><span class="r-foot">Mali fiş yazar kasanızdan (ÖKC) ayrıca kesilir.<br>Afiyet olsun · Yine bekleriz</span></div>';
  }
  function printHtml(html) { $('#print').innerHTML = html; setTimeout(function () { window.print(); }, 60); }

  function paketModal() {
    modal(dlgHead('Yeni paket / gel-al sipariş', 'Telefonla gelen siparişler için')
      + '<div class="dlg-b"><div class="seg full"><label class="seg-b on"><input type="radio" name="pk-type" value="paket" checked> ' + ic('bike', 16) + ' Adrese paket</label><label class="seg-b"><input type="radio" name="pk-type" value="gelal"> ' + ic('bag', 16) + ' Gel-al</label></div>'
      + '<label class="fld"><span>Müşteri adı</span><input id="pk-name" class="inp" placeholder="Örn. Selin K." autofocus></label>'
      + '<label class="fld"><span>Telefon</span><input id="pk-phone" class="inp" inputmode="tel" placeholder="0 (5__) ___ __ __"></label>'
      + '<label class="fld"><span>Adres</span><textarea id="pk-addr" class="inp" rows="2" placeholder="Mahalle, sokak, no, tarif"></textarea></label>'
      + '<p class="muted sm">Demo: telefon ve adres yalnızca bu tarayıcıda kalır; gerçek bilgi girmeyin.</p></div>'
      + '<div class="dlg-f"><button class="btn" data-act="close-modal">Vazgeç</button><button class="btn pay" data-act="paket-do">' + ic('plus', 16) + ' Siparişi aç</button></div>');
  }
  function welcome() {
    modal('<div class="wel"><span class="wel-badge">' + ic('star', 14) + ' Hazırkur Adisyon demosu</span><h2>Defne Kafe’nin bugünkü kasasındasınız</h2>'
      + '<p>Gerçek bir gün gibi: açık masalar, mutfakta bekleyen fişler, QR menüden gelen siparişler. Üç adımda deneyin:</p>'
      + '<ol class="wel-steps"><li><span><b>Kasa:</b> boş bir masaya dokunun, ürün ekleyin, <em>Mutfağa gönder</em>.</span></li><li><span><b>Mutfak:</b> fişin anında düştüğünü görün, <em>Hazır</em> yapın.</span></li><li><span><b>Ödeme:</b> hesabı bölün veya kartla kapatın; <em>Raporlar</em>’da ciroyu izleyin.</span></li></ol>'
      + '<div class="wel-open"><span>Ekranları yan yana açın, siparişin akışını izleyin:</span><div><button class="btn ghost" data-act="win" data-v="garson">' + ic('phone', 16) + ' Garson ekranı ' + ic('ext', 13) + '</button><button class="btn ghost" data-act="win" data-v="mutfak">' + ic('chef', 16) + ' Mutfak ekranı ' + ic('ext', 13) + '</button></div></div>'
      + '<button class="btn pay wide" data-act="wel-ok" autofocus>Başlayalım</button>'
      + '<small class="muted">Defne Kafe hayali bir işletmedir. Adisyon sistemi mali fiş kesmez; yazar kasanızla birlikte kullanılır.</small></div>', 'wel-dlg');
  }
  function bellModal() {
    var evs = S.events.filter(function (e) { return !e.done && e.type !== 'qr'; }).reverse();
    modal(dlgHead('Bildirimler', evs.length ? evs.length + ' bekleyen' : 'Hepsi tamam')
      + '<div class="dlg-b">' + (evs.length ? evs.map(evRow).join('') : '<p class="muted">Bekleyen çağrı veya hesap isteği yok.</p>') + '</div>');
  }

  /* =========================================================
     GARSON (telefon ekranı)
     ========================================================= */
  function vGarson() {
    var g = ui.g, out;
    if (!g.who) {
      out = '<div class="g-login"><span class="g-logo">D</span><h2>Kim çalışıyor?</h2><p class="muted">Garson kendi adını seçer; siparişler onun adına açılır.</p><div class="g-people">'
        + S.staff.filter(function (s) { return s.role === 'garson'; }).map(function (s) { var n = openOrders().filter(function (o) { return o.waiter === s.id; }).length; return '<button data-act="g-who" data-id="' + s.id + '"><span class="av big">' + initials(s.name) + '</span><b>' + esc(s.name) + '</b><small>' + n + ' açık masa</small></button>'; }).join('')
        + '</div><p class="muted sm">Gerçek kurulumda her personel kendi PIN koduyla girer.</p></div>';
    } else if (!g.tid) out = gHome();
    else out = gTable();
    return '<div class="g-wrap"><aside class="g-hint">' + ic('phone', 22) + '<b>Garsonun telefonu</b><p>Bu ekran garsonun cebindeki telefonda açılır. Gönderdiğiniz sipariş aynı anda kasaya ve mutfak ekranına düşer.</p>'
      + '<button class="btn ghost" data-act="win" data-v="mutfak">' + ic('chef', 16) + ' Mutfak ekranını aç ' + ic('ext', 13) + '</button>'
      + '<button class="btn ghost" data-act="win" data-v="kasa">' + ic('grid', 16) + ' Kasayı aç ' + ic('ext', 13) + '</button><small class="muted">Yan pencerede açılır; ekranlar anında eşitlenir.</small></aside>'
      + '<div class="phone"><div class="phone-in">' + out + '</div></div></div>';
  }
  function gHome() {
    var me = staff(ui.g.who), mine = {}; openOrders().forEach(function (o) { if (o.waiter === me.id) mine[o.table] = 1; });
    var ready = S.tickets.filter(function (t) { return t.status === 'hazir'; });
    var calls = S.events.filter(function (e) { return !e.done && (e.type === 'call' || e.type === 'bill'); });
    var areas = [['all', 'Tümü']].concat(A.areas.map(function (a) { return [a.id, a.name]; }));
    return '<div class="g-top"><span class="av">' + initials(me.name) + '</span><div><b>Merhaba ' + esc(me.name.split(' ')[0]) + '</b><small>' + Object.keys(mine).length + ' masan açık</small></div><button class="icon-b" data-act="g-out" aria-label="Çıkış">' + ic('x', 18) + '</button></div>'
      + '<div class="g-scroll" data-keep="g-home">'
      + (ready.length || calls.length ? '<div class="g-alerts">'
        + calls.map(function (e) { return '<div class="ga ga-' + e.type + '">' + ic(e.type === 'call' ? 'hand' : 'receipt', 18) + '<span><b>' + esc(e.text) + '</b><small><span data-since="' + e.ts + '" data-fmt="ago">' + ago(e.ts) + '</span></small></span><button class="mini" data-act="ev-done" data-id="' + e.id + '">' + (e.type === 'call' ? 'Gidiyorum' : 'Tamam') + '</button></div>'; }).join('')
        + ready.map(function (t) { return '<div class="ga ga-ready">' + ic('check', 18) + '<span><b>' + esc(t.label) + ' · ' + (t.st === 'bar' ? 'içecekler' : 'yemekler') + ' hazır</b><small>' + t.items.map(function (i) { return i.qty + '× ' + esc(i.name); }).join(', ') + '</small></span><button class="mini" data-act="served" data-id="' + t.id + '">Servis ettim</button></div>'; }).join('')
        + '</div>' : '<div class="g-calm">' + ic('check', 18) + ' Bekleyen çağrı yok</div>')
      + '<div class="g-areas">' + areas.map(function (a) { return '<button class="' + (ui.g.area === a[0] ? 'on' : '') + '" data-act="g-area" data-id="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>'
      + '<div class="g-tables">' + tables(ui.g.area).map(function (t) {
        var o = orderOf(t.id); return '<button class="gt' + (o ? (o.billReq ? ' hesap' : ' dolu') : '') + (mine[t.id] ? ' mine' : '') + (o && o.call ? ' call' : '') + '" data-act="g-table" data-id="' + t.id + '"><b>' + esc(t.name) + '</b><small>' + (o ? tl(totals(o).total) : 'Boş') + '</small>' + (o && o.call ? '<i>' + ic('hand', 12) + '</i>' : '') + '</button>';
      }).join('') + '</div></div>';
  }
  function gTable() {
    var t = table(ui.g.tid), o = orderOf(t.id), cart = ui.g.cart, P = prods(), q = fold(ui.g.q.trim());
    var list = q ? P.filter(function (p) { return fold(p.name).indexOf(q) > -1; }) : P.filter(function (p) { return p.cat === ui.g.cat; });
    var inCart = {}; cart.forEach(function (c) { inCart[c.pid] = (inCart[c.pid] || 0) + c.qty; });
    var cartN = sum(cart, function (c) { return c.qty; }), cartT = sum(cart, function (c) { return c.qty * prod(c.pid).price; });
    var head = '<div class="g-top"><button class="icon-b" data-act="g-back" aria-label="Geri">' + ic('back', 20) + '</button><div><b>' + esc(t.name) + '</b><small>' + (o ? '#' + o.no + ' · ' + tl(totals(o).total) + ' · ' + dur(o.opened) : 'Boş masa · ' + t.seats + ' kişilik') + '</small></div></div>'
      + '<div class="g-tabs"><button class="' + (ui.g.tab === 'menu' ? 'on' : '') + '" data-act="g-tab" data-id="menu">Menü</button><button class="' + (ui.g.tab === 'adisyon' ? 'on' : '') + '" data-act="g-tab" data-id="adisyon">Adisyon' + (o ? ' (' + itemCount(o) + ')' : '') + '</button></div>';
    var body;
    if (ui.g.tab === 'menu') {
      body = '<label class="search g-search">' + ic('search', 16) + '<input id="g-q" type="search" placeholder="Ürün ara" value="' + esc(ui.g.q) + '" data-in="g-q" autocomplete="off"></label>'
        + '<div class="g-cats">' + A.categories.map(function (c) { return '<button class="' + (!q && ui.g.cat === c.id ? 'on' : '') + '" data-act="g-cat" data-id="' + c.id + '">' + c.name + '</button>'; }).join('') + '</div>'
        + '<div class="g-scroll" data-keep="g-menu">' + list.map(function (p) {
          var n = inCart[p.id] || 0;
          return '<div class="gp' + (p.out ? ' out' : '') + '">' + (p.img ? '<span class="gp-img" style="background-image:url(' + A.img + p.img + ')"></span>' : '<span class="gp-img pt-ph" style="--c:' + CAT[p.cat].c + '">' + esc(initials(p.name)) + '</span>')
            + '<span class="gp-t"><b>' + esc(p.name) + '</b><small>' + (p.out ? 'Tükendi' : tl(p.price)) + '</small></span>'
            + (p.out ? '' : n ? '<span class="qty"><button data-act="g-add" data-id="' + p.id + '" data-d="-1">' + ic('minus', 14) + '</button><b>' + n + '</b><button data-act="g-add" data-id="' + p.id + '" data-d="1">' + ic('plus', 14) + '</button></span>' : '<button class="g-plus" data-act="g-add" data-id="' + p.id + '" data-d="1" aria-label="Ekle">' + ic('plus', 18) + '</button>') + '</div>';
        }).join('') + '</div>'
        + (cartN ? '<div class="g-cart"><button class="g-cart-list" data-act="g-cartnote">' + cart.map(function (c) { return c.qty + '× ' + esc(prod(c.pid).name) + (c.note ? ' (' + esc(c.note) + ')' : ''); }).join(', ') + ' <u>not ekle</u></button><button class="btn send wide" data-act="g-send">' + ic('send', 18) + ' Gönder · ' + cartN + ' ürün · ' + tl(cartT) + '</button></div>' : '');
    } else {
      body = '<div class="g-scroll">' + (o ? o.lines.map(function (l) { var st = lineStatus(l); return '<div class="gl' + (l.iptal ? ' cancel' : '') + '"><span>' + l.qty + '× ' + esc(l.name) + (l.note ? '<small>' + esc(l.note) + '</small>' : '') + '</span><span class="pill p-' + st + '">' + ST_LABEL[st] + '</span></div>'; }).join('')
        + '<div class="g-total"><span>Toplam</span><b>' + tl(totals(o).total) + '</b></div>'
        + (o.billReq ? '<p class="alert warn">' + ic('receipt', 16) + ' Hesap kasaya bildirildi.</p>' : '<button class="btn ghost wide" data-act="g-bill">' + ic('receipt', 16) + ' Hesabı kasaya bildir</button>')
        : '<p class="muted pad">Bu masada açık adisyon yok. Menü sekmesinden sipariş ekleyin.</p>') + '</div>';
    }
    return head + body;
  }
  function gCartNote() {
    modal(dlgHead('Sipariş notları', 'Her ürüne mutfak için not ekleyin')
      + '<div class="dlg-b">' + ui.g.cart.map(function (c, i) { var p = prod(c.pid); return '<div class="fld"><span>' + c.qty + '× ' + esc(p.name) + '</span><div class="chips">' + (A.notes[p.cat] || []).map(function (n) { return '<button class="chip' + (c.note === n ? ' on' : '') + '" data-act="g-note" data-i="' + i + '" data-n="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div>'
      + '<div class="dlg-f"><button class="btn" data-act="close-modal">Tamam</button></div>');
  }

  /* =========================================================
     MUTFAK EKRANI (KDS)
     ========================================================= */
  function vMutfak() {
    var st = ui.m.st, f = function (t) { return st === 'all' || t.st === st; };
    var act = S.tickets.filter(function (t) { return f(t) && (t.status === 'yeni' || t.status === 'hazirlaniyor'); }).sort(function (a, b) { return a.ts - b.ts; });
    var ready = S.tickets.filter(function (t) { return f(t) && t.status === 'hazir'; }).sort(function (a, b) { return b.readyAt - a.readyAt; });
    var doneToday = S.tickets.filter(function (t) { return f(t) && t.readyAt && t.started; });
    var avg = doneToday.length ? Math.round(sum(doneToday, function (t) { return (t.readyAt - t.ts) / 60000; }) / doneToday.length) : 0;
    var cnt = function (s) { return S.tickets.filter(function (t) { return (s === 'all' || t.st === s) && (t.status === 'yeni' || t.status === 'hazirlaniyor'); }).length; };
    return '<section class="kds">'
      + '<div class="kds-bar"><div class="seg dark">' + [['all', 'Tümü'], ['mutfak', 'Mutfak'], ['bar', 'Bar']].map(function (x) { return '<button class="seg-b' + (st === x[0] ? ' on' : '') + '" data-act="m-st" data-id="' + x[0] + '">' + x[1] + ' <small>' + cnt(x[0]) + '</small></button>'; }).join('') + '</div>'
      + '<div class="kds-stats"><span><b>' + act.filter(function (t) { return t.status === 'yeni'; }).length + '</b> yeni</span><span><b>' + act.filter(function (t) { return t.status === 'hazirlaniyor'; }).length + '</b> hazırlanıyor</span><span><b>' + (avg || '—') + '</b> dk ort. hazırlık</span></div>'
      + '<button class="icon-b dark" data-act="m-sound" aria-label="Ses">' + ic(ui.m.sound ? 'sound' : 'mute', 20) + '</button></div>'
      + '<div class="kds-body"><div class="kds-grid">' + (act.length ? act.map(kdsCard).join('') : '<div class="kds-empty">' + ic('chef', 40) + '<b>Bekleyen fiş yok</b><p>Kasadan veya garson ekranından sipariş gönderin; burada sesli uyarıyla belirir.</p><button class="btn ghost" data-act="win" data-v="garson">' + ic('phone', 16) + ' Garson ekranını aç ' + ic('ext', 13) + '</button></div>') + '</div>'
      + '<aside class="kds-ready"><b class="kr-h">' + ic('check', 16) + ' Hazır · servis bekliyor</b>' + (ready.length ? ready.map(function (t) {
        return '<div class="kr"><span><b>' + esc(t.label) + '</b><small>' + t.items.filter(function (i) { return !i.x; }).map(function (i) { return i.qty + '× ' + esc(i.name); }).join(', ') + '</small></span><button class="mini dark" data-act="m-undo" data-id="' + t.id + '">Geri al</button></div>';
      }).join('') : '<p class="muted sm">Hazır olan fişler garsona bildirilir ve burada görünür.</p>') + '</aside></div></section>';
  }
  function kdsCard(t) {
    var m = mins(t.ts), lvl = m >= 15 ? 'red' : m >= 8 ? 'amber' : 'green';
    return '<article class="kc kc-' + t.status + ' lvl-' + lvl + '"><header><div><b>' + esc(t.label) + '</b><small>#' + t.no + ' · ' + esc(staffName(t.waiter)) + (t.src === 'qr' && t.waiter !== 'qr' ? ' · QR' : '') + ' · ' + (t.st === 'bar' ? 'Bar' : 'Mutfak') + '</small></div><span class="kc-time" data-since="' + t.ts + '" data-fmt="mmss">' + mmss(t.ts) + '</span></header>'
      + '<ul>' + t.items.map(function (it, i) { return '<li class="' + (it.done ? 'done' : '') + (it.x ? ' x' : '') + '"><button data-act="m-item" data-id="' + t.id + '" data-i="' + i + '"' + (it.x ? ' disabled' : '') + '><b>' + it.qty + '</b><span>' + esc(it.name) + (it.note ? '<em>' + esc(it.note) + '</em>' : '') + (it.x ? '<em class="xx">İPTAL</em>' : '') + '</span></button></li>'; }).join('') + '</ul>'
      + '<footer>' + (t.status === 'yeni' ? '<button class="kb start" data-act="m-start" data-id="' + t.id + '">Hazırlamaya başla</button>' : '<button class="kb ready" data-act="m-ready" data-id="' + t.id + '">' + ic('check', 18) + ' Hazır</button>') + '</footer></article>';
  }

  /* =========================================================
     RAPORLAR
     ========================================================= */
  function vRapor() {
    var cl = closedOrders(), op = openOrders();
    var ciro = sum(cl, function (o) { return totals(o).total; }), n = cl.length, guests = sum(cl, function (o) { return o.guests || 1; });
    var disc = sum(cl, function (o) { return totals(o).disc; }), ikram = sum(S.orders, function (o) { return totals(o).ikram; }), iptal = sum(S.orders, function (o) { return totals(o).iptal; });
    var byPay = { nakit: 0, kart: 0, yemek: 0 }; cl.forEach(function (o) { o.pays.forEach(function (p) { byPay[p.m] += p.amt; }); });
    var hours = {}, ds = dayStart(); cl.forEach(function (o) { var h = new Date(o.closed).getHours(); hours[h] = (hours[h] || 0) + totals(o).total; });
    var prodQ = {}, catT = {}, wait = {};
    cl.forEach(function (o) {
      var tt = totals(o), ratio = tt.sub ? tt.total / tt.sub : 1;
      o.lines.forEach(function (l) { if (l.iptal) return; prodQ[l.pid] = prodQ[l.pid] || { n: l.name, q: 0, t: 0 }; prodQ[l.pid].q += l.qty; if (!l.ikram) { prodQ[l.pid].t += l.qty * l.price * ratio; catT[l.cat] = (catT[l.cat] || 0) + l.qty * l.price * ratio; } });
      var w = o.waiter || '—'; wait[w] = wait[w] || { n: 0, t: 0, g: 0 }; wait[w].n++; wait[w].t += tt.total; wait[w].g += o.guests || 1;
    });
    var top = Object.keys(prodQ).map(function (k) { return prodQ[k]; }).sort(function (a, b) { return b.q - a.q; }).slice(0, 8), topMax = top.length ? top[0].q : 1;
    var hist = (S.hist || []).concat([{ d: ds, ciro: ciro, n: n, today: true }]);
    var q = fold(ui.r.q.trim()), list = cl.slice().reverse().filter(function (o) { return !q || fold(label(o) + ' ' + o.no + ' ' + staffName(o.waiter)).indexOf(q) > -1; });
    var dn = new Date(ds), days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'], months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    return '<section class="rep">'
      + '<div class="rep-h"><div><h1>Bugün</h1><p class="muted">' + dn.getDate() + ' ' + months[dn.getMonth()] + ' ' + days[dn.getDay()] + ' · ' + pad(A.business.opens) + ':00’dan beri · ' + hm(now()) + ' itibarıyla</p></div>'
      + '<div class="rep-act"><button class="btn ghost" data-act="csv">' + ic('dl', 16) + ' Excel (CSV)</button><button class="btn" data-act="z">' + ic('print', 16) + ' Gün sonu özeti</button></div></div>'
      + '<div class="kpis six">'
      + kpi('Net ciro', tl(ciro), 'chart', 'Açık masalarda ' + tl(sum(op, function (o) { return totals(o).total; })))
      + kpi('Adisyon', n, 'receipt', op.length + ' açık')
      + kpi('Ortalama adisyon', tl(n ? ciro / n : 0), 'ticket')
      + kpi('Kişi başı', tl(guests ? ciro / guests : 0), 'users', guests + ' misafir')
      + kpi('İndirim + ikram', tl(disc + ikram), 'gift')
      + kpi('İptal', tl(iptal), 'x', S.orders.reduce(function (s, o) { return s + o.lines.filter(function (l) { return l.iptal; }).length; }, 0) + ' kalem')
      + '</div>'
      + '<div class="rep-grid">'
      + '<div class="card span2"><div class="card-h"><b>Saatlik ciro</b><small>Kapanan adisyonlar</small></div>' + hourChart(hours) + '</div>'
      + '<div class="card"><div class="card-h"><b>Ödeme tipleri</b></div>' + donut(byPay) + '</div>'
      + '<div class="card"><div class="card-h"><b>En çok satanlar</b><small>adet</small></div><div class="hbars">' + top.map(function (p, i) { return '<div class="hb"><span class="hb-n"><i>' + (i + 1) + '</i>' + esc(p.n) + '</span><span class="hb-bar"><span style="width:' + Math.max(6, p.q / topMax * 100) + '%"></span></span><b>' + p.q + '</b></div>'; }).join('') + '</div></div>'
      + '<div class="card"><div class="card-h"><b>Kategoriler</b><small>ciro payı</small></div>' + catBars(catT) + '</div>'
      + '<div class="card"><div class="card-h"><b>Personel</b></div><table class="tbl"><thead><tr><th>Garson</th><th>Adisyon</th><th>Misafir</th><th>Ciro</th></tr></thead><tbody>' + Object.keys(wait).sort(function (a, b) { return wait[b].t - wait[a].t; }).map(function (k) { return '<tr><td>' + esc(staffName(k)) + '</td><td>' + wait[k].n + '</td><td>' + wait[k].g + '</td><td><b>' + tl(wait[k].t) + '</b></td></tr>'; }).join('') + '</tbody></table></div>'
      + '<div class="card span2"><div class="card-h"><b>Son 7 gün</b><small>günlük ciro</small></div>' + weekChart(hist) + '</div>'
      + '<div class="card"><div class="card-h"><b>İptal ve ikramlar</b></div><div class="mini-list">' + S.orders.reduce(function (a, o) { o.lines.forEach(function (l) { if (l.iptal || l.ikram) a.push('<div><span>' + (l.iptal ? '<i class="tag r">İptal</i>' : '<i class="tag g">İkram</i>') + l.qty + '× ' + esc(l.name) + '<small>' + esc(label(o)) + (l.reason ? ' · ' + esc(l.reason) : '') + '</small></span><b>' + tl(l.qty * l.price) + '</b></div>'); }); return a; }, []).slice(-8).reverse().join('') + '</div></div>'
      + '</div>'
      + '<div class="card"><div class="card-h"><b>Kapanan adisyonlar</b><label class="search sm">' + ic('search', 15) + '<input id="r-q" type="search" placeholder="Masa, no, garson" value="' + esc(ui.r.q) + '" data-in="r-q"></label></div>'
      + '<div class="tbl-wrap" data-keep="r-list"><table class="tbl click"><thead><tr><th>Saat</th><th>No</th><th>Masa</th><th>Garson</th><th>Ödeme</th><th class="r">Tutar</th></tr></thead><tbody>'
      + list.map(function (o) { return '<tr data-act="rcpt" data-id="' + o.id + '"><td>' + hm(o.closed) + '</td><td>#' + o.no + '</td><td>' + esc(label(o)) + '</td><td>' + esc(staffName(o.waiter)) + '</td><td>' + o.pays.map(function (p) { return A.pay[p.m]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(' + ') + '</td><td class="r"><b>' + tl(totals(o).total) + '</b></td></tr>'; }).join('')
      + '</tbody></table></div></div></section>';
  }
  function hourChart(hours) {
    var from = A.business.opens, to = Math.max(new Date().getHours(), from + 6), keys = [];
    if (new Date(dayStart()).getDate() !== new Date().getDate()) to = 23;
    for (var h = from; h <= to; h++) keys.push(h);
    var max = Math.max.apply(null, keys.map(function (h) { return hours[h] || 0; }).concat([1])), W = 640, H = 190, bw = W / keys.length;
    var peak = keys.reduce(function (a, h) { return (hours[h] || 0) > (hours[a] || 0) ? h : a; }, keys[0]);
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + (H + 26) + '" role="img" aria-label="Saatlik ciro">'
      + [0.25, 0.5, 0.75, 1].map(function (f) { return '<line x1="0" x2="' + W + '" y1="' + (H - H * f * .9) + '" y2="' + (H - H * f * .9) + '" class="gl"/>'; }).join('')
      + keys.map(function (h, i) { var v = hours[h] || 0, bh = v / max * H * .9; return '<g><rect x="' + (i * bw + bw * .18) + '" y="' + (H - bh) + '" width="' + bw * .64 + '" height="' + Math.max(bh, 1) + '" rx="4" class="' + (h === peak ? 'pk' : '') + '"><title>' + pad(h) + ':00 · ' + tl(v) + '</title></rect><text x="' + (i * bw + bw / 2) + '" y="' + (H + 18) + '" text-anchor="middle">' + pad(h) + '</text>' + (h === peak && v ? '<text class="lbl" x="' + (i * bw + bw / 2) + '" y="' + (H - bh - 7) + '" text-anchor="middle">' + kb(v) + ' ₺</text>' : '') + '</g>'; }).join('')
      + '</svg>';
  }
  function donut(byPay) {
    var tot = byPay.nakit + byPay.kart + byPay.yemek || 1, a0 = -Math.PI / 2, R = 62, r = 40, cols = { nakit: 'var(--c-nakit)', kart: 'var(--c-kart)', yemek: 'var(--c-yemek)' };
    var segs = ['kart', 'nakit', 'yemek'].map(function (k) {
      var v = byPay[k] / tot, a1 = a0 + v * Math.PI * 2; if (v <= 0) return '';
      if (v >= .999) { a1 = a0 + Math.PI * 1.9999; }
      var large = v > .5 ? 1 : 0, p = function (rr, a) { return (80 + rr * Math.cos(a)).toFixed(2) + ' ' + (80 + rr * Math.sin(a)).toFixed(2); };
      var d = 'M' + p(R, a0) + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + p(R, a1) + ' L' + p(r, a1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 0 ' + p(r, a0) + 'Z';
      a0 = a1; return '<path d="' + d + '" fill="' + cols[k] + '"><title>' + A.pay[k] + ' ' + tl(byPay[k]) + '</title></path>';
    }).join('');
    return '<div class="donut"><svg viewBox="0 0 160 160" role="img" aria-label="Ödeme tipleri">' + segs + '<text x="80" y="76" text-anchor="middle" class="d-s">Toplam</text><text x="80" y="96" text-anchor="middle" class="d-b">' + kb(tot) + ' ₺</text></svg>'
      + '<ul>' + ['kart', 'nakit', 'yemek'].map(function (k) { return '<li><i style="background:' + cols[k] + '"></i>' + A.pay[k] + '<b>' + tl(byPay[k]) + '</b><small>%' + Math.round(byPay[k] / tot * 100) + '</small></li>'; }).join('') + '</ul></div>';
  }
  function catBars(catT) {
    var tot = sum(Object.keys(catT), function (k) { return catT[k]; }) || 1;
    return '<div class="stack">' + A.categories.map(function (c) { var v = catT[c.id] || 0; return v ? '<span style="width:' + (v / tot * 100) + '%;background:' + c.c + '" title="' + c.name + '"></span>' : ''; }).join('') + '</div>'
      + '<ul class="cat-l">' + A.categories.filter(function (c) { return catT[c.id]; }).sort(function (a, b) { return catT[b.id] - catT[a.id]; }).map(function (c) { return '<li><i style="background:' + c.c + '"></i>' + c.name + '<b>' + tl(catT[c.id]) + '</b><small>%' + Math.round(catT[c.id] / tot * 100) + '</small></li>'; }).join('') + '</ul>';
  }
  function weekChart(hist) {
    var W = 640, H = 170, max = Math.max.apply(null, hist.map(function (h) { return h.ciro; }).concat([1])), bw = W / hist.length, dn = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + (H + 26) + '" role="img" aria-label="Son 7 gün ciro">' + hist.map(function (h, i) {
      var bh = h.ciro / max * H * .82;
      return '<g><rect x="' + (i * bw + bw * .2) + '" y="' + (H - bh) + '" width="' + bw * .6 + '" height="' + Math.max(1, bh) + '" rx="5" class="' + (h.today ? 'pk' : 'wk') + '"><title>' + tl(h.ciro) + ' · ' + h.n + ' adisyon</title></rect><text class="lbl" x="' + (i * bw + bw / 2) + '" y="' + (H - bh - 7) + '" text-anchor="middle">' + kb(h.ciro) + '</text><text x="' + (i * bw + bw / 2) + '" y="' + (H + 18) + '" text-anchor="middle">' + (h.today ? 'Bugün' : dn[new Date(h.d).getDay()]) + '</text></g>';
    }).join('') + '</svg>';
  }
  function zReport() {
    var cl = closedOrders(), byPay = { nakit: 0, kart: 0, yemek: 0 }; cl.forEach(function (o) { o.pays.forEach(function (p) { byPay[p.m] += p.amt; }); });
    var ciro = sum(cl, function (o) { return totals(o).total; }), op = openOrders();
    var html = '<div class="rcpt"><b class="r-h">' + esc(A.business.name.toLocaleUpperCase('tr')) + '</b><span class="r-tag">GÜN SONU ÖZETİ · MALİ DEĞERİ YOKTUR</span>'
      + '<div class="r-meta"><span>' + dayKey().split('-').reverse().join('.') + '</span><span>' + hm(now()) + '</span></div>'
      + '<div class="r-sum">' + ['nakit', 'kart', 'yemek'].map(function (k) { return '<div><span>' + A.pay[k] + '</span><b>' + tl2(byPay[k]) + '</b></div>'; }).join('')
      + '<div class="r-tot"><span>TOPLAM</span><b>' + tl2(ciro) + ' ₺</b></div>'
      + '<div><span>Adisyon sayısı</span><b>' + cl.length + '</b></div><div><span>İndirim</span><b>' + tl2(sum(cl, function (o) { return totals(o).disc; })) + '</b></div><div><span>İkram</span><b>' + tl2(sum(S.orders, function (o) { return totals(o).ikram; })) + '</b></div><div><span>İptal</span><b>' + tl2(sum(S.orders, function (o) { return totals(o).iptal; })) + '</b></div>'
      + '<div><span>Açık adisyon (' + op.length + ')</span><b>' + tl2(sum(op, function (o) { return totals(o).total; })) + '</b></div></div>'
      + '<span class="r-foot">Kasa sayımını bu özetle karşılaştırın.<br>Mali Z raporu yazar kasanızdan alınır.</span></div>';
    modal(dlgHead('Gün sonu özeti', 'Kasa kapanışı için') + '<div class="dlg-b rc-b">' + html + '</div><div class="dlg-f"><button class="btn ghost" data-act="close-modal">Kapat</button><button class="btn" data-act="print-z">' + ic('print', 16) + ' Yazdır</button></div>', 'rc-dlg');
    ui._z = html;
  }
  function csv() {
    var rows = [['Saat', 'Adisyon No', 'Masa', 'Garson', 'Kişi', 'Ara toplam', 'İndirim', 'Toplam', 'Ödeme']];
    closedOrders().forEach(function (o) { var tt = totals(o); rows.push([hm(o.closed), o.no, label(o), staffName(o.waiter), o.guests || 1, tl2(tt.sub), tl2(tt.disc), tl2(tt.total), o.pays.map(function (p) { return A.pay[p.m] + ' ' + tl2(p.amt); }).join(' + ')]); });
    var txt = '﻿' + rows.map(function (r) { return r.map(function (c) { c = String(c); return /[";\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(';'); }).join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })); a.download = 'defne-adisyonlar-' + dayKey() + '.csv'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Adisyon listesi indirildi (Excel ile açılır).', 'ok', 'dl');
  }

  /* =========================================================
     YÖNETİM
     ========================================================= */
  function vYonetim() {
    var tab = ui.y.tab, tabs = [['urun', 'Ürünler & fiyatlar', 'receipt'], ['masa', 'Masalar', 'grid'], ['personel', 'Personel', 'users'], ['ayar', 'Ayarlar', 'gear']];
    var body;
    if (tab === 'urun') {
      var P = prods().filter(function (p) { return ui.y.cat === 'all' || p.cat === ui.y.cat; });
      body = '<div class="y-tools"><div class="chips">' + [['all', 'Tümü']].concat(A.categories.map(function (c) { return [c.id, c.name]; })).map(function (c) { return '<button class="chip' + (ui.y.cat === c[0] ? ' on' : '') + '" data-act="y-cat" data-id="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div></div>'
        + '<div class="tbl-wrap"><table class="tbl y-tbl"><thead><tr><th>Ürün</th><th>Kategori</th><th>Ekran / yazıcı</th><th>Fiyat (₺)</th><th>Satışta</th></tr></thead><tbody>'
        + P.map(function (p) { return '<tr class="' + (p.out ? 'off' : '') + '"><td><span class="y-p">' + (p.img ? '<span class="y-img" style="background-image:url(' + A.img + p.img + ')"></span>' : '<span class="y-img pt-ph" style="--c:' + CAT[p.cat].c + '">' + esc(initials(p.name)) + '</span>') + esc(p.name) + '</span></td><td>' + CAT[p.cat].name + '</td><td><i class="tag ' + (p.st === 'bar' ? 'b' : 'm') + '">' + (p.st === 'bar' ? 'Bar' : 'Mutfak') + '</i></td><td><input class="inp price" type="number" min="0" step="5" value="' + p.price + '" data-ch="price" data-id="' + p.id + '" aria-label="' + esc(p.name) + ' fiyatı"></td><td><label class="sw"><input type="checkbox" data-ch="stock" data-id="' + p.id + '"' + (p.out ? '' : ' checked') + '><i></i></label></td></tr>'; }).join('')
        + '</tbody></table></div>'
        + '<div class="card add-card"><b>' + ic('plus', 16) + ' Yeni ürün</b><div class="add-row"><input id="np-name" class="inp" placeholder="Ürün adı"><select id="np-cat" class="inp">' + A.categories.map(function (c) { return '<option value="' + c.id + '">' + c.name + '</option>'; }).join('') + '</select><input id="np-price" class="inp" type="number" min="0" placeholder="Fiyat"><button class="btn" data-act="np-add">Ekle</button></div><small class="muted">Fiyat değişikliği kasa ve garson ekranında anında görünür; açık adisyonlardaki eski fiyat korunur.</small></div>';
    } else if (tab === 'masa') {
      body = '<div class="y-areas">' + A.areas.map(function (a) {
        var list = tables(a.id); return '<div class="card"><div class="card-h"><b>' + a.name + '</b><span class="qty"><button data-act="area-n" data-id="' + a.id + '" data-d="-1" aria-label="Masa azalt">' + ic('minus', 14) + '</button><b>' + list.length + '</b><button data-act="area-n" data-id="' + a.id + '" data-d="1" aria-label="Masa ekle">' + ic('plus', 14) + '</button></span></div><div class="y-tbls">' + list.map(function (t) { var o = orderOf(t.id); return '<span class="y-t' + (o ? ' busy' : '') + '"><b>' + t.no + '</b><small>' + t.seats + ' kişi</small></span>'; }).join('') + '</div></div>';
      }).join('') + '</div><p class="muted sm">Dolu masalar silinemez. Gerçek kurulumda her masaya QR kod basılır; müşteri okutunca menü o masanın numarasıyla açılır.</p>';
    } else if (tab === 'personel') {
      body = '<div class="staff">' + S.staff.map(function (s) {
        var n = closedOrders().filter(function (o) { return o.waiter === s.id; }).length;
        return '<div class="st-card"><span class="av big">' + initials(s.name) + '</span><b>' + esc(s.name) + '</b><i class="tag r-' + s.role + '">' + A.roles[s.role] + '</i><small>PIN <code>' + (ui.y.showPin === s.id ? s.pin : '••••') + '</code> <button class="link" data-act="pin" data-id="' + s.id + '">' + (ui.y.showPin === s.id ? 'gizle' : 'göster') + '</button></small>' + (s.role === 'garson' ? '<small>Bugün ' + n + ' adisyon</small>' : '') + '</div>';
      }).join('') + '</div>'
        + '<div class="card add-card"><b>' + ic('plus', 16) + ' Personel ekle</b><div class="add-row"><input id="ns-name" class="inp" placeholder="Ad Soyad"><select id="ns-role" class="inp">' + Object.keys(A.roles).map(function (r) { return '<option value="' + r + '">' + A.roles[r] + '</option>'; }).join('') + '</select><button class="btn" data-act="ns-add">Ekle</button></div><small class="muted">Her personel kendi PIN koduyla girer; yetkiler rolüne göre ayarlanır.</small></div>';
    } else {
      var pr = S.settings.printers;
      body = '<div class="y-set">'
        + '<div class="card"><div class="card-h"><b>Servis ücreti</b><small>Masa adisyonlarına eklenir</small></div><div class="chips">' + [0, 5, 10].map(function (v) { return '<button class="chip big' + (S.settings.service === v ? ' on' : '') + '" data-act="svc" data-v="' + v + '">' + (v ? '%' + v : 'Yok') + '</button>'; }).join('') + '</div></div>'
        + '<div class="card"><div class="card-h"><b>Yazıcılar</b><small>Fiş yazıcısı bağlıysa sipariş otomatik basılır</small></div>'
        + [['mutfak', 'Mutfak fiş yazıcısı'], ['bar', 'Bar fiş yazıcısı'], ['kasa', 'Kasa (hesap fişi)']].map(function (p) { return '<label class="set-r"><span>' + ic('print', 16) + ' ' + p[1] + '</span><span class="sw"><input type="checkbox" data-ch="printer" data-id="' + p[0] + '"' + (pr[p[0]] ? ' checked' : '') + '><i></i></span></label>'; }).join('') + '</div>'
        + '<div class="card"><div class="card-h"><b>Canlı demo olayları</b><small>Yalnızca demoda</small></div><label class="set-r"><span>' + ic('qr', 16) + ' QR siparişleri, garson çağırma ve hesap isteği kendiliğinden gelsin</span><span class="sw"><input type="checkbox" data-ch="sim"' + (S.settings.sim ? ' checked' : '') + '><i></i></span></label></div>'
        + '<div class="card"><div class="card-h"><b>Demoyu sıfırla</b><small>Bugünün örnek verisine döner</small></div><button class="btn danger" data-act="reset">' + ic('refresh', 16) + ' Sıfırla</button></div>'
        + '</div>';
    }
    return '<section class="yon"><div class="yon-side">' + tabs.map(function (t) { return '<button class="' + (tab === t[0] ? 'on' : '') + '" data-act="y-tab" data-id="' + t[0] + '">' + ic(t[2], 18) + '<span>' + t[1] + '</span></button>'; }).join('')
      + '<div class="yon-note">' + ic('info', 16) + '<span>Burada yaptığınız değişiklik kasa, garson ve mutfak ekranlarına anında yansır.</span></div></div><div class="yon-main"><h1>' + tabs.filter(function (t) { return t[0] === tab; })[0][1] + '</h1>' + body + '</div></section>';
  }

  /* =========================================================
     EYLEMLER
     ========================================================= */
  function chipIntoView(sel) { var c = $(sel); if (!c) return; var p = c.parentNode; p.scrollLeft = c.offsetLeft - p.offsetLeft - p.clientWidth / 2 + c.offsetWidth / 2; }
  function go(v) { if (ui.view === v) return; ui.view = v; closeModal(); if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v); render(); window.scrollTo(0, 0); }
  function openWin(v) {
    var w = v === 'garson' ? 'width=430,height=860' : 'width=1100,height=760';
    var win = window.open(location.pathname + '#' + v, 'hk-ad-' + v, w + ',left=' + (v === 'garson' ? 40 : 160) + ',top=60');
    if (!win) { location.hash = v; }
  }
  function printNote(lines) {
    var p = S.settings.printers, st = {};
    lines.forEach(function (l) { st[CAT[l.cat] ? CAT[l.cat].st : 'mutfak'] = 1; });
    var names = Object.keys(st).filter(function (k) { return p[k]; }).map(function (k) { return k === 'bar' ? 'bar' : 'mutfak'; });
    return names.length ? ' · ' + names.join(' ve ') + ' yazıcısına basıldı' : '';
  }
  function kSend(silent) {
    var o = curOrder(); if (!o) return;
    var un = o.lines.filter(function (l) { return !l.sent && !l.iptal; }); if (!un.length) return;
    var n = sum(un, function (l) { return l.qty; });
    mut(function () { var x = curOrder(); x.sim = false; sendLines(S, x, x.lines.filter(function (l) { return !l.sent && !l.iptal; })); });
    if (!silent) toast(n + ' ürün mutfak ve bar ekranına gönderildi' + printNote(un), 'ok', 'send');
  }

  var ACT = {
    go: function (el, e) { e.preventDefault(); go(el.dataset.v); },
    win: function (el) { openWin(el.dataset.v); },
    welcome: function () { welcome(); },
    'wel-ok': function () { mut(function () { S.welcomed = true; }); closeModal(); },
    reset: function () {
      modal(dlgHead('Demoyu sıfırla', 'Yaptığınız değişiklikler silinir') + '<div class="dlg-b"><p>Masalar, adisyonlar ve ayarlar bugünün örnek verisine döner.</p></div><div class="dlg-f"><button class="btn ghost" data-act="close-modal">Vazgeç</button><button class="btn danger" data-act="reset-do">' + ic('refresh', 16) + ' Sıfırla</button></div>');
    },
    'reset-do': function () { S = seed(); S.welcomed = true; write(); markSeen(); ui.k.tid = ui.k.oid = null; ui.g.tid = null; ui.g.cart = []; closeModal(); render(); toast('Demo sıfırlandı.', 'ok', 'refresh'); },
    'close-modal': function () { closeModal(); if (ui.view === 'kasa') render(); },
    bell: function () { bellModal(); },
    'ev-done': function (el) {
      var id = +el.dataset.id;
      mut(function () { S.events.forEach(function (e) { if (e.id === id) { e.done = true; var o = order(e.oid); if (o && e.type === 'call') o.call = null; } }); });
      if ($('#modal .dlg')) bellModal();
    },
    'sim-now': function () { var e = mut(function () { return simEvent('qr'); }); if (e) toast(esc(e.text), '', 'qr'); },
    area: function (el) { ui.k.area = el.dataset.id; render(); },
    table: function (el) { var o = orderOf(el.dataset.id); ui.k.tid = el.dataset.id; ui.k.oid = o ? o.id : null; ui.k.q = ''; ui.k.sheet = false; render(); },
    'open-order': function (el) { var o = order(el.dataset.id); if (!o || o.status !== 'acik') return; closeModal(); if (ui.view !== 'kasa') go('kasa'); ui.k.oid = o.id; ui.k.tid = o.table; ui.k.q = ''; render(); },
    back: function () {
      var o = curOrder();
      if (o && o.lines.some(function (l) { return !l.sent && !l.iptal; })) {
        modal(dlgHead('Gönderilmemiş ürünler var', label(o)) + '<div class="dlg-b"><p>' + o.lines.filter(function (l) { return !l.sent && !l.iptal; }).map(function (l) { return l.qty + '× ' + esc(l.name); }).join(', ') + '</p></div><div class="dlg-f"><button class="btn danger" data-act="drop-draft">Sil ve çık</button><button class="btn send" data-act="send-back">' + ic('send', 16) + ' Gönder ve çık</button></div>');
        return;
      }
      ui.k.tid = ui.k.oid = null; render();
    },
    'drop-draft': function () { mut(function () { var o = curOrder(); o.lines = o.lines.filter(function (l) { return l.sent || l.iptal; }); if (!o.lines.length && !o.pays.length) S.orders = S.orders.filter(function (x) { return x !== o; }); }); closeModal(); ui.k.tid = ui.k.oid = null; render(); },
    'send-back': function () { closeModal(); kSend(); ui.k.tid = ui.k.oid = null; render(); },
    cat: function (el) { ui.k.cat = el.dataset.id; ui.k.q = ''; keepScroll.prods = 0; render(); chipIntoView('.cats .on'); },
    add: function (el) {
      var p = prod(el.dataset.id); if (!p || p.out) return;
      mut(function () {
        var o = curOrder();
        if (!o) { var t = ui.k.tid; o = newOrder(S, 'masa', t, 'ayse'); var w = S.staff.filter(function (s) { return s.role === 'garson'; }); o.waiter = w[table(t).no % w.length].id; ui.k.oid = o.id; }
        o.sim = false;
        var ex = o.lines.filter(function (l) { return l.pid === p.id && !l.sent && !l.iptal && !l.note && !l.ikram; })[0];
        if (ex) ex.qty++; else addLine(S, o, p, 1);
      });
      var b = $('.pt[data-id="' + p.id + '"]'); if (b) { b.classList.add('bump'); }
    },
    qty: function (el) {
      var id = el.dataset.id, d = +el.dataset.d;
      mut(function () { var o = curOrder(), l = o.lines.filter(function (x) { return x.id === id; })[0]; if (!l || l.sent) return; l.qty += d; if (l.qty <= 0) o.lines = o.lines.filter(function (x) { return x !== l; }); });
      if (el.dataset.m) { var o = curOrder(); if (o && o.lines.some(function (x) { return x.id === id; })) lineModal(id); else closeModal(); }
    },
    line: function (el) { lineModal(el.dataset.id); },
    'note-chip': function (el) {
      var id = el.dataset.id, n = el.dataset.n;
      mut(function () { var l = curOrder().lines.filter(function (x) { return x.id === id; })[0]; if (l.sent) return; var parts = l.note ? l.note.split(', ') : [], i = parts.indexOf(n); if (i > -1) parts.splice(i, 1); else parts.push(n); l.note = parts.join(', '); });
      lineModal(id);
    },
    ikram: function (el) { var id = el.dataset.id; mut(function () { var l = curOrder().lines.filter(function (x) { return x.id === id; })[0]; l.ikram = !l.ikram; }); closeModal(); render(); toast('İkram güncellendi.', 'ok', 'gift'); },
    'del-line': function (el) { var id = el.dataset.id; mut(function () { var o = curOrder(); o.lines = o.lines.filter(function (x) { return x.id !== id; }); }); closeModal(); render(); },
    'cancel-line': function (el) { cancelModal(el.dataset.id); },
    'cancel-do': function (el) {
      var id = el.dataset.id, r = el.dataset.r;
      mut(function () { var o = curOrder(), l = o.lines.filter(function (x) { return x.id === id; })[0]; l.iptal = true; l.reason = r; var t = l.tk && ticket(l.tk); if (t) t.items.forEach(function (it) { if (it.lid === l.id) it.x = true; }); });
      closeModal(); render(); toast('Ürün iptal edildi; mutfak ekranında da iptal görünür.', 'warn', 'x');
    },
    send: function () { kSend(); },
    sheet: function () { ui.k.sheet = !ui.k.sheet; render(); },
    disc: function () { discModal(); },
    'disc-do': function (el) { var w = ($('input[name=dwhy]:checked') || {}).value || ''; mut(function () { curOrder().disc = { t: el.dataset.t, v: +el.dataset.v, why: w }; }); closeModal(); render(); toast('İndirim uygulandı.', 'ok', 'percent'); },
    'disc-tl': function () { var v = parseFloat(($('#disc-tl') || {}).value); if (!(v > 0)) return; var w = ($('input[name=dwhy]:checked') || {}).value || ''; mut(function () { curOrder().disc = { t: 'tl', v: v, why: w }; }); closeModal(); render(); },
    'disc-clear': function () { mut(function () { curOrder().disc = null; }); },
    move: function () { pickTableModal('move'); },
    merge: function () { pickTableModal('merge'); },
    'move-do': function (el) {
      var to = el.dataset.id, from = label(curOrder());
      mut(function () { var o = curOrder(); o.table = to; S.tickets.forEach(function (t) { if (t.oid === o.id) t.label = table(to).name; }); });
      ui.k.tid = to; closeModal(); render(); toast(esc(from) + ' → ' + esc(table(to).name) + ' taşındı.', 'ok', 'move');
    },
    'merge-do': function (el) {
      var src = orderOf(el.dataset.id); if (!src) return;
      mut(function () { var o = curOrder(), s2 = order(src.id); o.lines = o.lines.concat(s2.lines); o.pays = o.pays.concat(s2.pays); o.guests += s2.guests; S.tickets.forEach(function (t) { if (t.oid === s2.id) { t.oid = o.id; t.label = label(o); } }); S.orders = S.orders.filter(function (x) { return x !== s2; }); });
      closeModal(); render(); toast(esc(table(el.dataset.id).name) + ' bu adisyona eklendi.', 'ok', 'merge');
    },
    'order-menu': function () { orderMenu(); },
    guests: function (el) { mut(function () { var o = curOrder(); o.guests = Math.max(1, Math.min(20, o.guests + (+el.dataset.d))); }); orderMenu(); },
    'set-waiter': function (el) { mut(function () { curOrder().waiter = el.dataset.id; }); orderMenu(); },
    stage: function (el) { mut(function () { curOrder().cust.stage = el.dataset.id; }); orderMenu(); },
    'bill-clear': function () { mut(function () { var o = curOrder(); o.billReq = null; S.events.forEach(function (e) { if (e.oid === o.id && e.type === 'bill') e.done = true; }); }); closeModal(); render(); },
    'print-bill': function () { var o = curOrder(); if (!o) return; closeModal(); printHtml(receiptHtml(o, true)); },
    'void-order': function () {
      modal(dlgHead('Adisyonu iptal et', 'Tüm ürünler iptal edilir, masa boşalır') + '<div class="dlg-b"><div class="chips col">' + A.cancelReasons.map(function (r) { return '<button class="chip big" data-act="void-do" data-r="' + esc(r) + '">' + esc(r) + '</button>'; }).join('') + '</div></div>');
    },
    'void-do': function (el) {
      mut(function () { var o = curOrder(); o.lines.forEach(function (l) { if (!l.iptal) { l.iptal = true; l.reason = el.dataset.r; } }); o.pays = []; o.status = 'kapali'; o.closed = now(); o.void = true; S.tickets.forEach(function (t) { if (t.oid === o.id) t.items.forEach(function (i) { i.x = true; }); }); S.tickets = S.tickets.filter(function (t) { return t.oid !== o.id || t.status === 'teslim'; }); S.events.forEach(function (e) { if (e.oid === o.id) e.done = true; }); });
      closeModal(); ui.k.tid = ui.k.oid = null; render(); toast('Adisyon iptal edildi.', 'warn', 'trash');
    },
    'call-done': function (el) { mut(function () { var o = order(el.dataset.id); o.call = null; S.events.forEach(function (e) { if (e.oid === o.id && e.type === 'call') e.done = true; }); }); },
    pay: function () {
      var o = curOrder(); if (!o) return;
      if (o.lines.some(function (l) { return !l.sent && !l.iptal; })) { kSend(true); toast('Gönderilmemiş ürünler mutfağa iletildi.', 'ok', 'send'); }
      payModal(true);
    },
    'pay-mode': function (el) { pay.mode = el.dataset.id; pay.amt = ''; payModal(); },
    persons: function (el) { pay.persons = Math.max(2, Math.min(20, pay.persons + (+el.dataset.d))); pay.amt = ''; payModal(); },
    usel: function (el) { var o = curOrder(), l = o.lines.filter(function (x) { return x.id === el.dataset.id; })[0], left = l.qty - (l.paidQty || 0); pay.sel[l.id] = Math.max(0, Math.min(left, (pay.sel[l.id] || 0) + (+el.dataset.d))); pay.amt = ''; payModal(); },
    key: function (el) {
      var k = el.dataset.k, cur = pay.amt === '' ? '' : String(pay.amt);
      if (k === '⌫') cur = cur.slice(0, -1); else if (k === ',') { if (cur.indexOf(',') < 0) cur = (cur || '0') + ','; } else cur = (cur === '0' ? '' : cur) + k;
      pay.amt = cur; payModal();
    },
    'bill-note': function (el) { var v = el.dataset.v; pay.amt = v === 'exact' ? '' : String(v); payModal(); },
    'pay-do': function (el) {
      var o = curOrder(), tt = totals(o), m = el.dataset.m;
      var input = $('#pay-amt'), amt = parseAmt(input ? input.value : '');
      if (amt <= 0) return;
      var due = pay.due != null ? pay.due : tt.rest, take, change = 0;
      if (m === 'nakit' && amt > due + 0.009) { take = due; change = r2(amt - due); } else take = r2(Math.min(amt, tt.rest));
      if (m !== 'nakit' && amt > tt.rest + 0.009) toast('Kartla kalan tutar kadar (' + tl(tt.rest) + ') çekildi.', '', 'card');
      var sel = pay.mode === 'urun' ? JSON.parse(JSON.stringify(pay.sel)) : null;
      mut(function () { var x = curOrder(); x.pays.push({ m: m, amt: take, ts: now() }); x.sim = false; if (sel) x.lines.forEach(function (l) { if (sel[l.id]) l.paidQty = (l.paidQty || 0) + sel[l.id]; }); });
      pay.change = change; pay.amt = ''; pay.sel = {};
      payModal();
    },
    'pay-undo': function (el) { var i = +el.dataset.i; mut(function () { curOrder().pays.splice(i, 1); }); pay.change = 0; if (el.dataset.m || $('#modal .pay-dlg')) payModal(); },
    'close-order': function () {
      var o = curOrder(); if (!o) return; var pr = $('#pr-rcpt'), doPrint = pr && pr.checked;
      mut(function () { var x = curOrder(); x.status = 'kapali'; x.closed = now(); x.by = 'ayse'; x.billReq = null; x.call = null; S.events.forEach(function (e) { if (e.oid === x.id) e.done = true; }); S.tickets.forEach(function (t) { if (t.oid === x.id && t.status === 'hazir') t.status = 'teslim'; }); if (x.cust) x.cust.stage = 'teslim'; });
      var closed = order(o.id); closeModal(); ui.k.tid = ui.k.oid = null; render();
      toast(esc(label(closed)) + ' kapandı · ' + tl(totals(closed).total), 'ok', 'check');
      if (doPrint) printHtml(receiptHtml(closed));
    },
    'new-paket': function () { paketModal(); },
    'paket-do': function () {
      var type = ($('input[name=pk-type]:checked') || {}).value || 'paket', name = ($('#pk-name').value || '').trim() || 'Müşteri';
      var o = mut(function () { return newOrder(S, type, null, 'ayse', { cust: { name: name, phone: ($('#pk-phone').value || '').trim(), addr: ($('#pk-addr').value || '').trim(), stage: 'hazirlaniyor' } }); });
      closeModal(); ui.k.oid = o.id; ui.k.tid = null; ui.k.q = ''; render();
    },
    rcpt: function (el) { var o = order(el.dataset.id); modal(dlgHead('Adisyon #' + o.no, esc(label(o)) + ' · ' + hm(o.opened) + '–' + hm(o.closed)) + '<div class="dlg-b rc-b">' + receiptHtml(o) + '</div><div class="dlg-f"><button class="btn ghost" data-act="close-modal">Kapat</button><button class="btn" data-act="print-o" data-id="' + o.id + '">' + ic('print', 16) + ' Yazdır</button></div>', 'rc-dlg'); },
    'print-o': function (el) { printHtml(receiptHtml(order(el.dataset.id))); },
    z: function () { zReport(); },
    'print-z': function () { printHtml(ui._z); },
    csv: function () { csv(); },
    // garson
    'g-who': function (el) { ui.g.who = el.dataset.id; render(); },
    'g-out': function () { ui.g.who = null; ui.g.tid = null; ui.g.cart = []; render(); },
    'g-area': function (el) { ui.g.area = el.dataset.id; render(); },
    'g-table': function (el) { ui.g.tid = el.dataset.id; ui.g.tab = orderOf(el.dataset.id) ? 'adisyon' : 'menu'; ui.g.cart = []; ui.g.q = ''; render(); },
    'g-back': function () { ui.g.tid = null; ui.g.cart = []; render(); },
    'g-tab': function (el) { ui.g.tab = el.dataset.id; render(); },
    'g-cat': function (el) { ui.g.cat = el.dataset.id; ui.g.q = ''; keepScroll['g-menu'] = 0; render(); chipIntoView('.g-cats .on'); },
    'g-add': function (el) {
      var id = el.dataset.id, d = +el.dataset.d, c = ui.g.cart.filter(function (x) { return x.pid === id && !x.note; })[0] || ui.g.cart.filter(function (x) { return x.pid === id; })[0];
      if (c) { c.qty += d; if (c.qty <= 0) ui.g.cart.splice(ui.g.cart.indexOf(c), 1); } else if (d > 0) ui.g.cart.push({ pid: id, qty: 1, note: '' });
      render();
    },
    'g-cartnote': function () { gCartNote(); },
    'g-note': function (el) { var c = ui.g.cart[+el.dataset.i]; c.note = c.note === el.dataset.n ? '' : el.dataset.n; gCartNote(); render(); },
    'g-send': function () {
      var cart = ui.g.cart.slice(); if (!cart.length) return; var tid = ui.g.tid;
      var lines = [];
      mut(function () {
        var o = orderOf(tid); if (!o) o = newOrder(S, 'masa', tid, ui.g.who);
        o.sim = false;
        cart.forEach(function (c) { lines.push(addLine(S, o, prod(c.pid), c.qty, c.note)); });
        sendLines(S, o, lines);
      });
      ui.g.cart = []; ui.g.tab = 'adisyon'; render();
      toast('Sipariş gönderildi · kasada ve mutfak ekranında' + printNote(lines), 'ok', 'send');
    },
    'g-bill': function () { mut(function () { var o = orderOf(ui.g.tid); o.billReq = now(); addEvent(S, 'bill', o, label(o) + ' hesap istiyor'); }); toast('Hesap kasaya bildirildi.', 'ok', 'receipt'); },
    served: function (el) { mut(function () { var t = ticket(el.dataset.id); t.status = 'teslim'; S.events.forEach(function (e) { if (e.type === 'ready' && e.oid === t.oid) e.done = true; }); }); },
    // mutfak
    'm-st': function (el) { ui.m.st = el.dataset.id; render(); },
    'm-sound': function () { ui.m.sound = !ui.m.sound; if (ui.m.sound) beep(880); render(); },
    'm-item': function (el) { mut(function () { var t = ticket(el.dataset.id), it = t.items[+el.dataset.i]; it.done = !it.done; if (t.status === 'yeni') { t.status = 'hazirlaniyor'; t.started = now(); } }); },
    'm-start': function (el) { mut(function () { var t = ticket(el.dataset.id); t.status = 'hazirlaniyor'; t.started = now(); }); },
    'm-ready': function (el) {
      var lbl = '';
      mut(function () { var t = ticket(el.dataset.id); t.status = 'hazir'; t.readyAt = now(); if (!t.started) t.started = t.ts; t.items.forEach(function (i) { i.done = true; }); var o = order(t.oid); lbl = t.label; if (o) addEvent(S, 'ready', o, t.label + ' · ' + (t.st === 'bar' ? 'içecekler' : 'yemekler') + ' hazır'); });
      toast(esc(lbl) + ' hazır · garsona bildirildi', 'ok', 'check');
    },
    'm-undo': function (el) { mut(function () { var t = ticket(el.dataset.id); t.status = 'hazirlaniyor'; t.readyAt = null; S.events.forEach(function (e) { if (e.type === 'ready' && e.oid === t.oid) e.done = true; }); }); },
    // yönetim
    'y-tab': function (el) { ui.y.tab = el.dataset.id; render(); },
    'y-cat': function (el) { ui.y.cat = el.dataset.id; render(); },
    'area-n': function (el) {
      var a = el.dataset.id, d = +el.dataset.d, n = S.areaCount[a] + d;
      if (n < 1 || n > 30) return;
      if (d < 0 && orderOf(a + '-' + S.areaCount[a])) { toast('Son masa dolu; önce hesabı kapatın.', 'warn', 'info'); return; }
      mut(function () { S.areaCount[a] = n; });
    },
    pin: function (el) { ui.y.showPin = ui.y.showPin === el.dataset.id ? null : el.dataset.id; render(); },
    'ns-add': function () {
      var n = ($('#ns-name').value || '').trim(), r = $('#ns-role').value; if (!n) { $('#ns-name').focus(); return; }
      mut(function () { S.staff.push({ id: 's' + now(), name: n, role: r, pin: String(1000 + Math.floor(Math.random() * 9000)) }); });
      toast(esc(n) + ' eklendi.', 'ok', 'user');
    },
    'np-add': function () {
      var n = ($('#np-name').value || '').trim(), c = $('#np-cat').value, p = parseFloat($('#np-price').value);
      if (!n) { $('#np-name').focus(); return; } if (!(p > 0)) { $('#np-price').focus(); return; }
      mut(function () { S.extra.push(['x' + now(), c, n, p, '']); });
      toast(esc(n) + ' menüye eklendi.', 'ok', 'plus');
    },
    svc: function (el) { mut(function () { S.settings.service = +el.dataset.v; }); }
  };

  var CH = {
    price: function (el) { var v = parseFloat(el.value); if (!(v >= 0)) return; mut(function () { S.prod[el.dataset.id] = S.prod[el.dataset.id] || {}; S.prod[el.dataset.id].price = v; }); toast('Fiyat güncellendi.', 'ok', 'check'); },
    stock: function (el) { mut(function () { S.prod[el.dataset.id] = S.prod[el.dataset.id] || {}; S.prod[el.dataset.id].out = !el.checked; }); },
    printer: function (el) { mut(function () { S.settings.printers[el.dataset.id] = el.checked; }); },
    sim: function (el) { mut(function () { S.settings.sim = el.checked; S.sim.next = now() + 15000; }); },
    'ln-note': function (el) { var id = el.dataset.id; mut(function () { var l = curOrder().lines.filter(function (x) { return x.id === id; })[0]; if (!l.sent) l.note = el.value.trim().slice(0, 60); }); }
  };
  var IN = {
    'k-q': function (el) { ui.k.q = el.value; render(); },
    'g-q': function (el) { ui.g.q = el.value; render(); },
    'r-q': function (el) { ui.r.q = el.value; render(); },
    'pay-amt': function (el) { pay.amt = el.value; }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || el.disabled) return; if (el.classList.contains('mask') && e.target !== el) return;
    var f = ACT[el.dataset.act]; if (f) { if (el.tagName === 'A' && el.dataset.act !== 'go') return; f(el, e); }
  });
  document.addEventListener('change', function (e) { var el = e.target; if (el.dataset && CH[el.dataset.ch]) CH[el.dataset.ch](el); if (el.name === 'pk-type') $$('.seg.full .seg-b').forEach(function (l) { l.classList.toggle('on', l.querySelector('input').checked); }); });
  document.addEventListener('input', function (e) { var el = e.target; if (el.dataset && IN[el.dataset.in]) IN[el.dataset.in](el); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $('#modal .dlg')) { closeModal(); return; }
    if (e.key === 'Enter' && e.target.id === 'pay-amt') { e.preventDefault(); var b = $('.meth.m-nakit'); if (b) b.click(); }
    if (e.key === '/' && ui.view === 'kasa' && (ui.k.tid || ui.k.oid) && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); var q = $('#k-q'); if (q) q.focus(); }
  });
  window.addEventListener('hashchange', function () { var v = location.hash.slice(1); if (VIEWS.some(function (x) { return x[0] === v; })) go(v); });

  function sync() { var s = read(); if (!s) { if (!S || S.day !== dayKey()) { S = seed(); write(); markSeen(); render(); } return; } if (s.rev !== S.rev) { S = s; render(); notify(); } }
  if (bc) bc.onmessage = function (m) { if (m.data && m.data.from !== tabId) sync(); };
  window.addEventListener('storage', function (e) { if (e.key === KEY) sync(); });

  // canlı saat / süreler
  setInterval(function () {
    $$('[data-since]').forEach(function (el) { var ts = +el.getAttribute('data-since'); var f = el.getAttribute('data-fmt'); el.textContent = f === 'mmss' ? mmss(ts) : f === 'ago' ? ago(ts) : dur(ts); });
    if (ui.view === 'mutfak') $$('.kc').forEach(function (c) { var t = c.querySelector('[data-since]'); if (!t) return; var m = mins(+t.getAttribute('data-since')); c.classList.toggle('lvl-red', m >= 15); c.classList.toggle('lvl-amber', m >= 8 && m < 15); c.classList.toggle('lvl-green', m < 8); });
    var ck = $('[data-clock]'); if (ck) ck.textContent = hm(now());
  }, 1000);
  setInterval(function () { tick(); if (S && S.day !== dayKey()) { S = seed(); write(); render(); } }, 4000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') sync(); });

  /* ---------- başlat ---------- */
  S = read();
  if (!S) { S = seed(); write(); }
  var h0 = location.hash.slice(1); if (VIEWS.some(function (x) { return x[0] === h0; })) ui.view = h0;
  try { var qs = new URLSearchParams(location.search); if (qs.get('garson')) ui.g.who = qs.get('garson'); } catch (e) {}
  markSeen(); renderShell(); render();
  if (!S.welcomed && ui.view === 'kasa') welcome();
  setTimeout(tick, 1500);
})();
