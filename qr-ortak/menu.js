/* HAZIRKUR QR MENÜ DEMOSU — tek motor, üç paket (standart / pro / platinum) ve platinum şube paneli.
   Sayfa, yüklemeden önce window.DEMO = { plan, page } tanımlar. Veriler menu-data.js'te. */
(function () {
  'use strict';
  var D = window.DEMO || { plan: 'standart' };
  var M = window.MENU;
  var PLAN = D.plan;
  var PRO = PLAN !== 'standart';
  var PLAT = PLAN === 'platinum';
  var BASE = D.base || '../qr-ortak/';
  var app = document.getElementById('app');
  var qs = new URLSearchParams(location.search);
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('hkqr-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('hkqr-' + k, JSON.stringify(v)); } catch (e) { /* gizli sekme */ } }
  };

  var PLAN_NAMES = { standart: 'QR Menü Standart', pro: 'QR Menü Pro', platinum: 'QR Menü Pro Platinum' };
  var FEATURES = {
    standart: [
      ['Tek işletme için sade kurulum', 'Sade, hızlı açılan tek sayfalık menü.'],
      ['Çoklu dil desteği (Türkçe + 1 dil)', 'Sağ üstteki TR / EN düğmesiyle menü İngilizceye geçer.'],
      ['Ürün görselleriyle menü sunumu', 'Her ürün fotoğrafıyla listelenir; dokununca büyük görünür.'],
      ['Alerjen ve etiket yönetimi', 'Ürünlerde alerjen ve etiket rozetleri; Filtre ile glutensiz, vegan veya alerjensiz ürünleri süzün.']
    ],
    pro: [
      ['Tek işletme için profesyonel menü', 'Kapak görseli, büyük fotoğraflı kartlar ve kategori geçişleri.'],
      ['Menü arka plan teması (2 tema)', 'Alttaki Tema düğmesiyle 2 temayı deneyin. Gerçek menüde tema panelden seçilir.'],
      ['Çoklu dil desteği (Türkçe + 1 dil)', 'Sağ üstteki TR / EN düğmesiyle menü İngilizceye geçer.'],
      ['Ürün görselleriyle menü sunumu', 'Büyük, iştah açan ürün fotoğrafları.'],
      ['QR kod ile okutma ve görüntüleme', 'Alttaki QR düğmesi masa QR kodunu gösterir; okutulduğunda menü masa numarasıyla açılır.']
    ],
    platinum: [
      ['2 şube için menü yönetimi', 'Girişte şube seçilir; üstten şube değiştirilebilir.'],
      ['Her şube için ayrı fiyatlandırma', 'Aynı ürünün fiyatı şubeye göre değişir; bazı ürünler yalnızca bir şubede satılır.'],
      ['Menü arka plan teması (5 tema)', 'Alttaki Tema düğmesiyle 5 temayı deneyin.'],
      ['Çoklu dil desteği (Türkçe + 1 dil)', 'Sağ üstteki TR / EN düğmesiyle menü İngilizceye geçer.'],
      ['Ürün görselleriyle menü sunumu', 'Büyük ürün fotoğrafları.'],
      ['QR kod ile okutma ve görüntüleme', 'Her şubenin kendi QR kodu vardır.'],
      ['Her şubeye 1 kullanıcı atama', 'Şube paneline girin: her şube müdürü yalnızca kendi şubesinin fiyatlarını değiştirir.']
    ]
  };
  var THEMES = [
    ['krem', 'Krem', 'Sıcak ve klasik'], ['gece', 'Gece', 'Koyu ve şık'], ['mermer', 'Mermer', 'Açık ve zarif'],
    ['ahsap', 'Ahşap', 'Doğal ve samimi'], ['zeytin', 'Zeytin', 'Taze ve ferah']
  ];
  if (PLAN === 'pro') THEMES = THEMES.slice(0, 2); // Pro paket: 2 tema
  var UI = {
    tr: { all: 'Tümü', filter: 'Filtre', tags: 'Etiketler', excl: 'Bu alerjenleri içermesin', apply: 'Uygula', clear: 'Temizle',
      none: 'Seçtiğiniz filtreye uyan ürün yok.', allergens: 'Alerjenler', noAllergen: 'Bilinen alerjen içermez.', close: 'Kapat',
      table: 'Masa', hours: 'Açık', branch: 'Şube', change: 'Değiştir', notHere: 'Bu şubede yok', qrTitle: 'Masa QR kodu',
      qrText: 'Telefonunuzun kamerasıyla okutun; menü bu masanın numarasıyla açılır.', theme: 'Tema', legend: 'Alerjen bilgisi', photo: 'Fotoğraflar: Unsplash',
      pick: 'Şubenizi seçin', search: 'Menüde ara', results: 'sonuç', price: 'Fiyatlara KDV dahildir.' },
    en: { all: 'All', filter: 'Filter', tags: 'Labels', excl: 'Exclude these allergens', apply: 'Apply', clear: 'Clear',
      none: 'No items match your filter.', allergens: 'Allergens', noAllergen: 'No known allergens.', close: 'Close',
      table: 'Table', hours: 'Open', branch: 'Branch', change: 'Change', notHere: 'Not available here', qrTitle: 'Table QR code',
      qrText: 'Scan with your phone camera; the menu opens with this table number.', theme: 'Theme', legend: 'Allergen info', photo: 'Photos: Unsplash',
      pick: 'Choose your branch', search: 'Search the menu', results: 'results', price: 'Prices include VAT.' }
  };

  var state = {
    lang: store.get('lang', 'tr') === 'en' ? 'en' : 'tr',
    theme: PRO ? store.get('theme-' + PLAN, 'krem') : 'sade',
    branch: null, cat: 'all', tags: [], excl: [], q: ''
  };
  if (PRO && !THEMES.some(function (th) { return th[0] === state.theme; })) state.theme = 'krem';
  if (PLAT) {
    var sb = qs.get('sube') || store.get('branch', null);
    state.branch = M.branches.some(function (b) { return b.id === sb; }) ? sb : null;
  }
  var table = (qs.get('masa') || '').replace(/[^0-9a-zA-Z-]/g, '').slice(0, 6);

  /* ---------- yardımcılar ---------- */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v; // yalnızca kendi sabit SVG'lerimiz
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) { if (c !== null && c !== undefined && c !== false) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }
  function t(k) { return UI[state.lang][k]; }
  function L(o) { return o[state.lang] || o.tr; }
  function name(p) { return (p[state.lang] || p.tr)[0]; }
  function desc(p) { return (p[state.lang] || p.tr)[1]; }
  function tl(n) { return n.toLocaleString('tr-TR') + ' ₺'; }
  function branchObj() { return M.branches.filter(function (b) { return b.id === state.branch; })[0]; }
  function overrides(bid) { return store.get('fiyat-' + bid, {}); }
  function basePrice(p, bid) {
    if (!bid) return p.price;
    if (bid === 'karakopru') return p.k;
    return Object.prototype.hasOwnProperty.call(p, 'h') ? p.h : p.price;
  }
  function priceOf(p) {
    if (!PLAT) return p.price;
    var o = overrides(state.branch)[p.id];
    if (o === 'yok') return null;
    if (typeof o === 'number') return o;
    return basePrice(p, state.branch);
  }
  function img(p) { return BASE + 'img/' + p.id + '.jpg'; }
  var ICON = {
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.9 1.4-1.9-.3-1 .3-2.1 1.4-2.1H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7.5" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
  };
  function ic(n) { return h('span', { class: 'ic', 'aria-hidden': 'true', html: ICON[n] }); }

  /* ---------- alt pencere (sheet) ---------- */
  var sheetEl = null;
  function openSheet(content, cls) {
    closeSheet();
    var box = h('div', { class: 'sheet ' + (cls || ''), role: 'dialog', 'aria-modal': 'true' }, [
      h('button', { class: 'sheet-x', 'aria-label': t('close'), text: '×', onclick: closeSheet }), content
    ]);
    sheetEl = h('div', { class: 'sheet-wrap', onclick: function (e) { if (e.target === sheetEl) closeSheet(); } }, [box]);
    document.body.appendChild(sheetEl);
    document.documentElement.classList.add('lock');
    var w = sheetEl; requestAnimationFrame(function () { w.classList.add('on'); });
  }
  function closeSheet() {
    if (!sheetEl) return;
    sheetEl.remove(); sheetEl = null;
    document.documentElement.classList.remove('lock');
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

  /* ---------- ortak parçalar ---------- */
  function demoBar() {
    return h('div', { class: 'demobar' }, [
      h('span', { class: 'db-l' }, [h('b', { text: 'Hazırkur demo' }), ' · ' + PLAN_NAMES[PLAN]]),
      h('span', { class: 'db-r' }, [
        h('button', { type: 'button', onclick: showFeatures }, [ic('info'), 'Paket özellikleri']),
        h('a', { href: 'https://www.hazirkur.com.tr/fiyatlar/', target: '_blank', rel: 'noopener', text: 'Paketler →' })
      ])
    ]);
  }
  function showFeatures() {
    var list = h('ul', { class: 'feat' }, FEATURES[PLAN].map(function (f) {
      return h('li', null, [h('span', { class: 'fk', html: ICON.check }), h('div', null, [h('b', { text: f[0] }), h('small', { text: f[1] })])]);
    }));
    var kids = [h('h3', { text: PLAN_NAMES[PLAN] }), h('p', { class: 'muted', text: 'Bu demoda paketteki her özelliği deneyebilirsiniz:' }), list];
    if (PLAT) kids.push(h('a', { class: 'btn btn-acc', href: 'panel.html', text: 'Şube panelini aç' }));
    kids.push(h('a', { class: 'btn', href: 'https://www.hazirkur.com.tr/fiyatlar/', target: '_blank', rel: 'noopener', text: 'Paketleri karşılaştır' }));
    openSheet(h('div', { class: 'sheet-in' }, kids));
  }
  function langToggle() {
    return h('div', { class: 'lang', role: 'group', 'aria-label': 'Dil / Language' }, ['tr', 'en'].map(function (l) {
      return h('button', { type: 'button', class: state.lang === l ? 'on' : '', 'aria-pressed': state.lang === l ? 'true' : 'false', text: l.toUpperCase(),
        onclick: function () { state.lang = l; store.set('lang', l); document.documentElement.lang = l; render(); } });
    }));
  }
  function badges(p, small) {
    var out = h('div', { class: 'badges' + (small ? ' sm' : '') });
    p.tags.forEach(function (k) { var g = M.tags[k]; if (g) out.appendChild(h('span', { class: 'tag t-' + g.c, text: L(g) })); });
    return out;
  }
  function allergenDots(p) {
    if (!p.al.length) return null;
    return h('div', { class: 'aldots', title: t('allergens') + ': ' + p.al.map(function (a) { return L(M.allergens[a]); }).join(', ') },
      p.al.map(function (a) { return h('span', { class: 'ald', text: M.allergens[a].i }); }));
  }
  function showProduct(p) {
    var pr = priceOf(p);
    var al = p.al.length
      ? h('ul', { class: 'allist' }, p.al.map(function (a) { return h('li', null, [h('span', { class: 'ald', text: M.allergens[a].i }), L(M.allergens[a])]); }))
      : h('p', { class: 'muted', text: t('noAllergen') });
    openSheet(h('div', { class: 'pd' }, [
      h('img', { class: 'pd-img', src: img(p), alt: name(p) }),
      h('div', { class: 'sheet-in' }, [
        badges(p),
        h('h3', { text: name(p) }),
        h('p', { class: 'muted', text: desc(p) }),
        h('div', { class: 'pd-price', text: pr === null ? t('notHere') : tl(pr) }),
        h('h4', { text: t('allergens') }), al
      ])
    ]), 'sheet-pd');
  }

  /* ---------- filtre ---------- */
  function visible(p) {
    if (state.cat !== 'all' && p.cat !== state.cat) return false;
    if (state.tags.length && !state.tags.every(function (k) { return p.tags.indexOf(k) >= 0; })) return false;
    if (state.excl.length && state.excl.some(function (a) { return p.al.indexOf(a) >= 0; })) return false;
    if (state.q) {
      var q = state.q.toLocaleLowerCase('tr');
      if ((name(p) + ' ' + desc(p)).toLocaleLowerCase('tr').indexOf(q) < 0) return false;
    }
    return true;
  }
  function showFilter() {
    var tags = state.tags.slice(), excl = state.excl.slice();
    function chip(label, on, toggle, cls) {
      var b = h('button', { type: 'button', class: 'fchip ' + (cls || '') + (on ? ' on' : ''), text: label });
      b.addEventListener('click', function () { toggle(); b.classList.toggle('on'); });
      return b;
    }
    function tog(arr, k) { var i = arr.indexOf(k); if (i >= 0) arr.splice(i, 1); else arr.push(k); }
    openSheet(h('div', { class: 'sheet-in' }, [
      h('h3', { text: t('filter') }),
      h('h4', { text: t('tags') }),
      h('div', { class: 'fchips' }, Object.keys(M.tags).map(function (k) { return chip(L(M.tags[k]), tags.indexOf(k) >= 0, function () { tog(tags, k); }); })),
      h('h4', { text: t('excl') }),
      h('div', { class: 'fchips' }, Object.keys(M.allergens).map(function (k) { return chip(L(M.allergens[k]), excl.indexOf(k) >= 0, function () { tog(excl, k); }, 'neg'); })),
      h('div', { class: 'sheet-acts' }, [
        h('button', { type: 'button', class: 'btn', text: t('clear'), onclick: function () { state.tags = []; state.excl = []; closeSheet(); render(); } }),
        h('button', { type: 'button', class: 'btn btn-acc', text: t('apply'), onclick: function () { state.tags = tags; state.excl = excl; closeSheet(); render(); } })
      ])
    ]));
  }

  /* ---------- QR ve tema ---------- */
  function showQR() {
    var file = PLAT ? 'qr-' + (state.branch || 'haliliye') + '.svg' : 'qr.svg';
    var label = PLAT ? branchObj().name + ' · ' + t('table') + ' 5' : t('table') + ' 5';
    var holder = h('div', { class: 'qr-box' }, [h('div', { class: 'qr-card' }, [h('img', { src: file, alt: 'QR', width: '220', height: '220' }), h('b', { text: label }), h('small', { text: M.business.name })])]);
    openSheet(h('div', { class: 'sheet-in center' }, [
      h('h3', { text: t('qrTitle') }), h('p', { class: 'muted', text: t('qrText') }), holder,
      h('p', { class: 'small muted', text: 'Demo: bu kod demo menüyü "Masa 5" ile açar. Gerçek menüde her masanın kodu panelden yüksek çözünürlüklü indirilir.' })
    ]));
  }
  function showTheme() {
    openSheet(h('div', { class: 'sheet-in' }, [
      h('h3', { text: t('theme') }),
      h('p', { class: 'muted', text: 'Menünüzün arka plan temasını seçin. (Demoda deneyin; gerçek menüde panelden seçilir.)' }),
      h('div', { class: 'themes' }, THEMES.map(function (th) {
        return h('button', { type: 'button', class: 'th-opt' + (state.theme === th[0] ? ' on' : ''), 'data-th': th[0], onclick: function () {
          state.theme = th[0]; store.set('theme-' + PLAN, th[0]); applyTheme();
          Array.prototype.forEach.call(document.querySelectorAll('.th-opt'), function (b) { b.classList.toggle('on', b.getAttribute('data-th') === th[0]); });
        } }, [h('span', { class: 'th-sw th-' + th[0] }), h('b', { text: th[1] }), h('small', { text: th[2] })]);
      }))
    ]));
  }
  function applyTheme() { document.documentElement.setAttribute('data-theme', state.theme); }

  /* ---------- şube seçimi (platinum) ---------- */
  function pickBranch() {
    app.textContent = '';
    app.appendChild(demoBar());
    app.appendChild(h('main', { class: 'pick' }, [
      h('div', { class: 'pick-logo', text: 'D' }),
      h('h1', { text: M.business.name }),
      h('p', { class: 'muted', text: t('pick') }),
      h('div', { class: 'pick-list' }, M.branches.map(function (b) {
        return h('button', { type: 'button', class: 'pick-b', onclick: function () { setBranch(b.id); } }, [
          ic('store'), h('div', null, [h('b', { text: b.name }), h('small', { text: b.address }), h('small', { text: t('hours') + ' ' + b.hours })])
        ]);
      })),
      h('div', { class: 'pick-foot' }, [langToggle()])
    ]));
  }
  function setBranch(id) {
    state.branch = id; store.set('branch', id);
    var u = new URL(location.href); u.searchParams.set('sube', id); history.replaceState(null, '', u);
    render(); window.scrollTo(0, 0);
  }

  /* ---------- menü ---------- */
  function header() {
    var b = M.business;
    var info = [h('span', null, [ic('clock'), t('hours') + ' ' + (PLAT ? branchObj().hours : b.hours)]), h('span', null, [ic('wifi'), b.wifi])];
    if (PLAT) info.unshift(h('span', null, [ic('pin'), branchObj().short]));
    var tableBadge = table ? h('span', { class: 'table-badge', text: t('table') + ' ' + table }) : null;
    if (!PRO) {
      return h('header', { class: 'top' }, [
        h('div', { class: 'top-row' }, [
          h('div', { class: 'brand' }, [h('span', { class: 'logo', text: 'D' }), h('div', null, [h('h1', { text: b.name }), h('small', { text: L(b.slogan) })])]),
          langToggle()
        ]),
        tableBadge
      ]);
    }
    return h('header', { class: 'hero' }, [
      h('div', { class: 'hero-img', style: 'background-image:url(' + BASE + 'img/hero-1.jpg)' }),
      h('div', { class: 'hero-in' }, [
        h('div', { class: 'hero-top' }, [h('div', { class: 'hero-tl' }, [h('span', { class: 'logo', text: 'D' }), tableBadge]), langToggle()]),
        h('h1', { text: b.name }),
        h('p', { text: L(b.slogan) }),
        h('div', { class: 'hero-info' }, info),
        PLAT ? h('button', { type: 'button', class: 'branch-sw', onclick: function () { state.branch = null; store.set('branch', null); var u = new URL(location.href); u.searchParams.delete('sube'); history.replaceState(null, '', u); render(); } },
          [ic('store'), branchObj().name, h('u', { text: t('change') })]) : null
      ])
    ]);
  }
  function catBar() {
    var cats = [{ id: 'all', tr: UI.tr.all, en: UI.en.all }].concat(M.categories);
    var nf = state.tags.length + state.excl.length;
    return h('nav', { class: 'cats' }, [
      h('div', { class: 'cats-in' }, cats.map(function (c) {
        return h('button', { type: 'button', class: 'cat' + (state.cat === c.id ? ' on' : ''), text: L(c), onclick: function () { state.cat = c.id; render(); } });
      })),
      h('button', { type: 'button', class: 'fbtn' + (nf ? ' on' : ''), onclick: showFilter, 'aria-label': t('filter') }, [ic('filter'), h('span', { text: t('filter') + (nf ? ' (' + nf + ')' : '') })])
    ]);
  }
  function searchBox() {
    var inp = h('input', { type: 'search', placeholder: t('search'), value: state.q, 'aria-label': t('search') });
    inp.addEventListener('input', function () { state.q = inp.value.trim(); renderList(); });
    return h('label', { class: 'search' }, [ic('search'), inp]);
  }
  function item(p) {
    var pr = priceOf(p);
    var off = pr === null;
    var kids = PRO
      ? [h('div', { class: 'ci-img' }, [h('img', { src: img(p), alt: name(p), loading: 'lazy' }), badges(p, true)]),
         h('div', { class: 'ci-body' }, [
           h('div', { class: 'ci-top' }, [h('h3', { text: name(p) }), h('b', { class: 'price', text: off ? t('notHere') : tl(pr) })]),
           h('p', { text: desc(p) }), allergenDots(p)])]
      : [h('img', { class: 'li-img', src: img(p), alt: name(p), loading: 'lazy' }),
         h('div', { class: 'li-body' }, [h('h3', { text: name(p) }), h('p', { text: desc(p) }), h('div', { class: 'li-meta' }, [badges(p, true), allergenDots(p)])]),
         h('b', { class: 'price', text: off ? t('notHere') : tl(pr) })];
    return h('button', { type: 'button', class: (PRO ? 'card-i' : 'list-i') + (off ? ' off' : ''), onclick: function () { showProduct(p); } }, kids);
  }
  var listEl = null;
  function renderList() {
    listEl.textContent = '';
    var any = false;
    M.categories.forEach(function (c) {
      var items = M.products.filter(function (p) { return p.cat === c.id && visible(p); });
      if (PLAT) items.sort(function (a, b) { return (priceOf(a) === null) - (priceOf(b) === null); });
      if (!items.length) return;
      any = true;
      listEl.appendChild(h('section', { class: 'sec', id: 'k-' + c.id }, [
        h('h2', { text: L(c) }),
        h('div', { class: PRO ? 'grid' : 'list' }, items.map(item))
      ]));
    });
    if (!any) listEl.appendChild(h('p', { class: 'empty', text: t('none') }));
  }
  function footer() {
    var leg = h('div', { class: 'legend' }, Object.keys(M.allergens).map(function (k) {
      return h('span', null, [h('span', { class: 'ald', text: M.allergens[k].i }), L(M.allergens[k])]);
    }));
    return h('footer', { class: 'foot' }, [
      h('h4', { text: t('legend') }), leg,
      h('p', { class: 'small muted', text: t('price') + ' · ' + t('photo') }),
      h('p', { class: 'small' }, [h('a', { href: 'https://www.hazirkur.com.tr/qr-menu/', target: '_blank', rel: 'noopener', text: 'Hazırkur QR Menü ile hazırlandı' })])
    ]);
  }
  function fab() {
    if (!PRO) return null;
    var kids = [h('button', { type: 'button', onclick: showQR }, [ic('qr'), 'QR']), h('button', { type: 'button', onclick: showTheme }, [ic('palette'), t('theme')])];
    if (PLAT) kids.push(h('a', { href: 'panel.html' }, [ic('user'), 'Şube paneli']));
    return h('div', { class: 'fab' }, kids);
  }

  function render() {
    applyTheme();
    document.documentElement.lang = state.lang;
    if (PLAT && !state.branch) { pickBranch(); return; }
    app.textContent = '';
    listEl = h('div', { class: 'secs' });
    app.appendChild(demoBar());
    app.appendChild(header());
    app.appendChild(catBar());
    app.appendChild(h('div', { class: 'wrap' }, [searchBox(), listEl, footer()]));
    var f = fab(); if (f) app.appendChild(f);
    renderList();
  }

  /* ---------- şube paneli (platinum) ---------- */
  function panel() {
    var who = store.get('panel-user', null);
    var br = M.branches.filter(function (b) { return b.user === who; })[0];
    app.textContent = '';
    app.appendChild(demoBar());
    if (!br) {
      app.appendChild(h('main', { class: 'pick' }, [
        h('div', { class: 'pick-logo', text: 'D' }),
        h('h1', { text: 'Şube paneli' }),
        h('p', { class: 'muted', text: 'Her şubenin kendi kullanıcısı var. Bir kullanıcıyla giriş yapın (demo: şifre gerekmez).' }),
        h('div', { class: 'pick-list' }, M.branches.map(function (b) {
          return h('button', { type: 'button', class: 'pick-b', onclick: function () { store.set('panel-user', b.user); panel(); } }, [
            ic('user'), h('div', null, [h('b', { text: b.user }), h('small', { text: b.name + ' yöneticisi' })])
          ]);
        })),
        h('p', { class: 'small' }, [h('a', { href: './', text: '← Menüye dön' })])
      ]));
      return;
    }
    var other = M.branches.filter(function (b) { return b.id !== br.id; })[0];
    var ov = overrides(br.id);
    var rows = M.products.map(function (p) {
      var cur = ov[p.id] === 'yok' ? null : (typeof ov[p.id] === 'number' ? ov[p.id] : basePrice(p, br.id));
      var inp = h('input', { type: 'number', min: '0', step: '5', value: cur === null ? '' : String(cur), 'data-id': p.id, 'aria-label': name(p) + ' fiyatı', disabled: cur === null });
      var sale = h('input', { type: 'checkbox', checked: cur !== null, 'aria-label': 'Satışta' });
      sale.addEventListener('change', function () { inp.disabled = !sale.checked; if (sale.checked && inp.value === '') inp.value = String(basePrice(p, br.id) || p.price); });
      var op = basePrice(p, other.id);
      return h('tr', null, [
        h('td', null, [h('img', { src: img(p), alt: '', loading: 'lazy' }), h('span', { text: name(p) })]),
        h('td', null, [h('label', { class: 'sw' }, [sale, h('i')])]),
        h('td', null, [h('div', { class: 'pin' }, [inp, h('span', { text: '₺' })])]),
        h('td', { class: 'locked', title: other.name + ' fiyatını yalnızca ' + other.user + ' değiştirebilir' }, ['🔒 ' + (op === null ? '—' : tl(op))])
      ]);
    });
    var msg = h('span', { class: 'saved', 'aria-live': 'polite' });
    app.appendChild(h('main', { class: 'panel' }, [
      h('div', { class: 'pn-head' }, [
        h('div', null, [h('h1', { text: br.name + ' · fiyatlar' }), h('p', { class: 'muted' }, ['Giriş yapan: ', h('b', { text: br.user }), '. Bu kullanıcı yalnızca ', h('b', { text: br.short }), ' şubesinin fiyatlarını ve satıştaki ürünlerini değiştirebilir.'])]),
        h('div', { class: 'pn-acts' }, [
          h('a', { class: 'btn', href: './?sube=' + br.id, text: 'Menüde gör' }),
          h('button', { type: 'button', class: 'btn', text: 'Çıkış', onclick: function () { store.set('panel-user', null); panel(); } })
        ])
      ]),
      h('div', { class: 'pn-card' }, [
        h('table', { class: 'pn-t' }, [
          h('thead', null, [h('tr', null, [h('th', { text: 'Ürün' }), h('th', { text: 'Satışta' }), h('th', { text: br.short + ' fiyatı' }), h('th', { text: other.short + ' (kilitli)' })])]),
          h('tbody', null, rows)
        ])
      ]),
      h('div', { class: 'pn-save' }, [
        h('button', { type: 'button', class: 'btn', text: 'Varsayılana dön', onclick: function () { store.set('fiyat-' + br.id, {}); panel(); } }),
        msg,
        h('button', { type: 'button', class: 'btn btn-acc', text: 'Kaydet', onclick: function () {
          var out = {};
          Array.prototype.forEach.call(document.querySelectorAll('.pn-t input[type=number]'), function (el) {
            var id = el.getAttribute('data-id');
            var p = M.products.filter(function (x) { return x.id === id; })[0];
            var bp = basePrice(p, br.id);
            if (el.disabled) { if (bp !== null) out[id] = 'yok'; return; }
            var v = Math.max(0, Math.round(Number(el.value) || 0));
            if (v !== bp) out[id] = v;
          });
          store.set('fiyat-' + br.id, out);
          msg.textContent = 'Kaydedildi. Menüde gör ile kontrol edin.';
        } })
      ]),
      h('p', { class: 'small muted', text: 'Demo: değişiklikler yalnızca bu tarayıcıda saklanır, başkaları görmez.' })
    ]));
  }

  document.documentElement.setAttribute('data-plan', PLAN);
  if (D.page === 'panel') { state.theme = store.get('theme-' + PLAN, 'krem'); applyTheme(); panel(); } else render();
})();
