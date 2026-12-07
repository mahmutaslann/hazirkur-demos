/* Hazırkur QR Menü — Lux tasarım demosu. Veriler data.js'te (window.MENU). */
(function () {
  'use strict';
  var M = window.MENU, B = M.business;
  var app = document.getElementById('app');
  var view = document.getElementById('view');

  /* ---------- durum ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('lux_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('lux_' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var lang = store.get('lang', 'tr');
  var favs = store.get('favs', []);
  var qs = new URLSearchParams(location.search);
  var table = qs.get('masa') || sessionStorage.getItem('lux_table') || '';
  var BR = {}; (M.branches || []).forEach(function (b) { BR[b.id] = b; });
  var branch = qs.get('sube') || store.get('branch', '');
  if (!BR[branch]) branch = '';
  var THEMES = [
    ['orman', { tr: 'Orman', en: 'Forest' }, '#263d31', '#c9a96e'],
    ['gece', { tr: 'Gece', en: 'Midnight' }, '#1f2a40', '#d4b277'],
    ['bordo', { tr: 'Bordo', en: 'Bordeaux' }, '#4a1f28', '#d8b27a'],
    ['kahve', { tr: 'Kahve', en: 'Espresso' }, '#3e2c20', '#d6b07a'],
    ['mermer', { tr: 'Mermer', en: 'Marble' }, '#3b4048', '#c7a76c']
  ];
  var theme = store.get('theme', 'orman');
  if (!THEMES.some(function (x) { return x[0] === theme; })) theme = 'orman';

  var T = {
    tr: { welcome: 'Hoş geldiniz, afiyet olsun', table: 'Masa', open: 'Şu an açık', closed: 'Şu an kapalı', search: 'Menüde ara…', info: 'Bilgi', menu: 'Menü', lang: 'Dil',
      waiter: 'Garson', back: 'Geri', items: 'ürün', perPortion: '/ porsiyon', nutrition: 'Besin değerleri', kcal: 'Kalori', fat: 'Yağ', carb: 'Karb.', protein: 'Protein',
      prep: 'Hazırlık süresi', min: 'dk', allergens: 'Alerjenler', noAllergen: 'Bilinen alerjen içermez.', similar: 'Benzer ürünler', featuredT: 'Öne Çıkanlar',
      featuredP: 'Şefimizin seçtikleri ve misafirlerimizin favorileri.', chef: 'Şefin önerileri', loved: 'En çok sevilenler', newT: 'Yeni gelenler', myFavs: 'Favorilerim',
      today: 'Bugün', hours: 'Çalışma saatleri', address: 'Adres', openMap: 'Haritada aç', call: 'Ara', phone: 'Telefon', wifi: 'Wi-Fi', copy: 'Şifreyi kopyala', copied: 'Kopyalandı',
      days: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'], weekly: 'Haftalık', made: 'Hazırkur QR Menü ile hazırlandı',
      waiterT: 'Nasıl yardımcı olalım?', waiterL: 'İsteğiniz anında garson ekranına düşer.', callW: 'Garson çağır', callWs: 'Masanıza gelsin',
      bill: 'Hesap iste', bills: 'Nakit ya da kart', water: 'Su', waters: 'Bir şişe su', napkin: 'Peçete', napkins: 'Islak mendil & peçete',
      payHow: 'Nasıl ödemek istersiniz?', cash: 'Nakit', card: 'Kredi kartı', pickTable: 'Masanızı seçin', pickTableL: 'Masadaki QR kodu okuttuysanız bu adım otomatik geçilir.',
      sent: 'İsteğiniz iletildi', sentL: 'Garsonumuz birazdan masanızda olacak.', demoNote: 'Bu bir demodur, istek hiçbir yere gönderilmedi. Canlı kullanımda garson çağırma ve hesap isteği işletmenin paneline bağlanır.',
      ok: 'Tamam', changeTable: 'Masayı değiştir', searchPh: 'Yemek, içecek ya da içerik ara', cancel: 'Vazgeç', quick: 'Hızlı filtre', noRes: 'Aradığınızı bulamadık. Başka bir kelime deneyin.',
      favEmpty: 'Beğendiğiniz ürünlerde ♥ simgesine dokunun, burada listelensin.', suggestT: 'Bana öner', suggestL: 'Canınız ne çekiyor? Size uygun üç lezzet seçelim.',
      light: 'Hafif bir şey', hearty: 'Doyurucu', sweet: 'Tatlı krizi', cool: 'Serinletici', spicy: 'Acı sever', coffee: 'Kahve molası', again: 'Başka öner',
      promoTag: 'Kampanya', promoBtn: 'Menüye göz at', added: 'Favorilere eklendi', removed: 'Favorilerden çıkarıldı', linkCopied: 'Bağlantı kopyalandı',
      demo: 'Demo', socialDemo: 'Demo menüde sosyal medya bağlantıları kapalı', results: 'sonuç',
      branch: 'Şube', pickBranch: 'Şubenizi seçin', pickBranchL: 'Menü ve fiyatlar şubeye göre değişir. Masadaki QR kodu okuttuğunuzda şube otomatik seçilir.',
      notHere: 'Bu şubede yok', theme: 'Tema', themeL: 'Menünün arka plan temasını seçin. Gerçek menüde tema yönetim panelinden seçilir.',
      pkg: 'Lux paket özellikleri', pkgL: 'Bu demo QR Menü Lux paketindeki her özelliği gösterir.', tryIt: 'Dene', panelTry: 'Şube panelini aç', branchSet: 'Şube', change: 'Değiştir' },
    en: { welcome: 'Welcome, enjoy your meal', table: 'Table', open: 'Open now', closed: 'Closed now', search: 'Search the menu…', info: 'Info', menu: 'Menu', lang: 'Language',
      waiter: 'Waiter', back: 'Back', items: 'items', perPortion: '/ portion', nutrition: 'Nutrition', kcal: 'Calories', fat: 'Fat', carb: 'Carbs', protein: 'Protein',
      prep: 'Preparation', min: 'min', allergens: 'Allergens', noAllergen: 'No known allergens.', similar: 'You may also like', featuredT: 'Highlights',
      featuredP: "Our chef's picks and our guests' favourites.", chef: "Chef's picks", loved: 'Most loved', newT: 'New arrivals', myFavs: 'My favourites',
      today: 'Today', hours: 'Opening hours', address: 'Address', openMap: 'Open map', call: 'Call', phone: 'Phone', wifi: 'Wi-Fi', copy: 'Copy password', copied: 'Copied',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], weekly: 'Weekly', made: 'Made with Hazırkur QR Menu',
      waiterT: 'How can we help?', waiterL: 'Your request goes straight to the waiter screen.', callW: 'Call a waiter', callWs: 'To your table',
      bill: 'Ask for the bill', bills: 'Cash or card', water: 'Water', waters: 'A bottle of water', napkin: 'Napkins', napkins: 'Wet wipes & napkins',
      payHow: 'How would you like to pay?', cash: 'Cash', card: 'Credit card', pickTable: 'Choose your table', pickTableL: 'If you scanned the QR code on your table, this step is skipped.',
      sent: 'Request sent', sentL: 'Our waiter will be with you shortly.', demoNote: 'This is a demo; nothing was sent. In live use, waiter and bill requests connect to the venue panel.',
      ok: 'OK', changeTable: 'Change table', searchPh: 'Search dishes, drinks or ingredients', cancel: 'Cancel', quick: 'Quick filters', noRes: "We couldn't find that. Try another word.",
      favEmpty: 'Tap ♥ on dishes you like to see them here.', suggestT: 'Suggest something', suggestL: "What are you in the mood for? We'll pick three for you.",
      light: 'Something light', hearty: 'Hearty', sweet: 'Sweet tooth', cool: 'Refreshing', spicy: 'Spicy', coffee: 'Coffee break', again: 'Suggest again',
      promoTag: 'Offer', promoBtn: 'Browse the menu', added: 'Added to favourites', removed: 'Removed from favourites', linkCopied: 'Link copied',
      demo: 'Demo', socialDemo: 'Social links are disabled in the demo menu', results: 'results',
      branch: 'Branch', pickBranch: 'Choose your branch', pickBranchL: 'Menu and prices depend on the branch. Scanning the QR code on your table selects it automatically.',
      notHere: 'Not available here', theme: 'Theme', themeL: 'Choose the menu background theme. In the live menu it is set from the admin panel.',
      pkg: 'Lux package features', pkgL: 'This demo shows every feature of the QR Menu Lux package.', tryIt: 'Try', panelTry: 'Open branch panel', branchSet: 'Branch', change: 'Change' }
  };
  function t(k) { return (T[lang] || T.tr)[k]; }
  function L(o) { return o[lang] || o.tr; }

  /* ---------- yardımcılar ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n) { return n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺'; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var P = {}; M.products.forEach(function (p) { P[p.id] = p; });
  var S = {}; M.subs.forEach(function (s) { S[s.id] = s; });
  var G = {}; M.groups.forEach(function (g) { G[g.id] = g; });
  function groupOf(p) { return G[S[p.sub].group]; }
  function img(p) { return 'img/' + p.id + '.jpg'; }
  function priceOf(p) { var f = branch && BR[branch] ? BR[branch].priceFactor || 1 : 1; return f === 1 ? p.price : Math.round(p.price * f / 5) * 5; }
  function here(p) { var o = (M.branchOnly || {})[p.id]; return !o || !branch || o === branch; }
  function priceHtml(p, cls) { return here(p) ? '<span class="' + (cls || 'price') + '">' + money(priceOf(p)) + '</span>' : '<span class="' + (cls || 'price') + ' na-p">' + esc(t('notHere')) + '</span>'; }
  function brName() { return branch ? L(BR[branch]) : t('pickBranch'); }
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    var th = THEMES.filter(function (x) { return x[0] === theme; })[0], m = document.querySelector('meta[name=theme-color]');
    if (m && th) m.setAttribute('content', th[2]);
  }
  function trLower(s) { return s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i'); }

  /* ---------- ikonlar ---------- */
  var IC = {
    cloche: '<path d="M3 17h18"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M12 10V8"/><circle cx="12" cy="6.5" r="1.3"/><path d="M2.5 20h19"/>',
    cake: '<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15c2 1.5 3.8 1.5 5.3 0 1.4 1.5 4 1.5 5.4 0 1.3 1.5 3.3 1.5 5.3 0"/><path d="M12 11V7.5"/><path d="M12 3.5c1 1 1 2.2 0 3.2-1-1-1-2.2 0-3.2z"/>',
    cup: '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 2.5c-.8 1 .8 2 0 3.5M12 2.5c-.8 1 .8 2 0 3.5"/>',
    glass: '<path d="M6 7h12l-1.5 13a1.5 1.5 0 0 1-1.5 1.3H9a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M13 7l2-5 3 .5"/><path d="M6.6 12h10.8"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    egg: '<path d="M12 3c3.5 0 6.5 6 6.5 10a6.5 6.5 0 0 1-13 0C5.5 9 8.5 3 12 3z"/>',
    leaf: '<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z"/><path d="M5 19l8-8"/>',
    flame: '<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6z"/>',
    oven: '<path d="M12 3L3.5 18.5A16 16 0 0 0 12 21a16 16 0 0 0 8.5-2.5z"/><path d="M5.5 15a13 13 0 0 0 13 0"/><circle cx="12" cy="10" r="1"/><circle cx="10" cy="14.5" r="1"/><circle cx="14.5" cy="15" r="1"/>',
    burger: '<path d="M4 10a8 6 0 0 1 16 0z"/><path d="M3 13.5h18"/><path d="M4 17h16v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>',
    diamond: '<path d="M12 3l8 9-8 9-8-9z"/><path d="M4 12h16"/><path d="M8 7.5h8M8 16.5h8"/>',
    bean: '<ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(35 12 12)"/><path d="M8.5 17.5c1-3 6-6 7-11"/>',
    tea: '<path d="M8 4h8c0 3-2 4-2 8s2 5 2 8H8c0-3 2-4 2-8S8 7 8 4z"/><path d="M6 20.5h12"/>',
    lemon: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="6"/><path d="M12 6v12M6 12h12M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    book: '<path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1z"/><path d="M21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z"/>',
    bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    spark: '<path d="M12 2.5c.7 5 2.5 7 7.5 7.8-5 .7-6.8 2.7-7.5 7.7-.7-5-2.5-7-7.5-7.7 5-.8 6.8-2.8 7.5-7.8z"/><path d="M19 15.5c.3 2 1 2.8 3 3.1-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.3 2.7-1.1 3-3.1z"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.2 10.8l6.6-3.6M8.2 13.2l6.6 3.6"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.5 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.6 0-.9.7-1.6 1.7-1.6H17a4 4 0 0 0 4-4C21 6.7 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    phone: '<path d="M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.2" r=".9"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8"/>',
    facebook: '<path d="M14 21v-8h3l.5-3.5H14V7.8c0-1 .4-1.8 1.9-1.8H18V3a22 22 0 0 0-2.8-.2c-2.9 0-4.7 1.7-4.7 4.8v2H7.5V13h3v8"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.4 5 4.6"/>',
    google: '<path d="M19.5 12H12"/><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/>',
    whatsapp: '<path d="M4 20l1.2-4A8.5 8.5 0 1 1 8 18.8z"/><path d="M9 9.5c.3 2.5 2.5 4.8 5 5.3l1.2-1.2-1.8-1-1 .8a5 5 0 0 1-2-2l.8-1-1-1.8z"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    receipt: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    napkin: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M9 9c0-3 1.5-5 3-6 1.5 1 3 3 3 6"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5A6 6 0 0 1 5 18l-2-4a1.5 1.5 0 0 1 2.6-1.5L8 15"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
    cash: '<rect x="3" y="7" width="18" height="11" rx="2"/><circle cx="12" cy="12.5" r="2.5"/><path d="M6.5 10v.01M17.5 15v.01"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    // alerjenler
    gluten: '<path d="M12 21V9"/><path d="M12 12.5c-2.2 0-3.6-1.5-3.6-3.6 2.1 0 3.6 1.5 3.6 3.6zM12 12.5c2.2 0 3.6-1.5 3.6-3.6-2.1 0-3.6 1.5-3.6 3.6zM12 17c-2.2 0-3.6-1.5-3.6-3.6 2.1 0 3.6 1.5 3.6 3.6zM12 17c2.2 0 3.6-1.5 3.6-3.6-2.1 0-3.6 1.5-3.6 3.6zM12 8.5c-1.1-1.1-1.1-3.2 0-4.6 1.1 1.4 1.1 3.5 0 4.6z"/>',
    sut: '<path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3z"/><path d="M7 12.5h10"/>',
    yumurta: '<path d="M12 3c3.5 0 6.5 6 6.5 10a6.5 6.5 0 0 1-13 0C5.5 9 8.5 3 12 3z"/>',
    kuruyemis: '<path d="M12 4c4 0 7 3 7 7 0 5-4 9-7 9s-7-4-7-9c0-4 3-7 7-7z"/><path d="M12 4.5c-1.5 3-1.5 12 0 15"/>',
    susam: '<ellipse cx="8" cy="9" rx="2" ry="3.2" transform="rotate(-20 8 9)"/><ellipse cx="15.5" cy="8" rx="2" ry="3.2" transform="rotate(20 15.5 8)"/><ellipse cx="12" cy="16" rx="2" ry="3.2"/>',
    hardal: '<path d="M8.5 3h7v3h-7z"/><path d="M7 6h10l1 3v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9z"/><path d="M9 13.5h6"/>'
  };
  function ic(n, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }
  var LOGO = '<svg class="logo" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width=".7" opacity=".6"/>' +
    '<path d="M50 17c4 5 4 10 0 14-4-4-4-9 0-14z" fill="currentColor"/><text x="50" y="69" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="38" font-weight="500" fill="currentColor">L</text>' +
    '<path d="M30 78h40" stroke="currentColor" stroke-width="1" opacity=".6"/></svg>';

  /* ---------- çalışma saatleri ---------- */
  function openState() {
    var now = new Date(), d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    function toM(s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; }
    function within(day, m) {
      var h = B.hours[day], o = toM(h[0]), c = toM(h[1]);
      if (c <= o) return m >= o; // gece yarısını geçen kapanış: bugünün kısmı
      return m >= o && m < c;
    }
    var prev = (d + 6) % 7, ph = B.hours[prev], pc = toM(ph[1]), po = toM(ph[0]);
    var openNow = within(d, mins) || (pc <= po && mins < pc);
    return { open: openNow, today: B.hours[d], day: d };
  }

  /* ---------- kabuk ---------- */
  function renderShell() {
    var dock = $('#dock');
    dock.innerHTML =
      '<button class="search" data-act="search" aria-label="' + esc(t('search')) + '">' + ic('search') + '<span class="ph">' + esc(t('search')) + '</span>' +
      '<span class="spark" data-act="suggest" role="button" aria-label="' + esc(t('suggestT')) + '">' + ic('spark') + '</span></button>' +
      '<nav class="nav"><button data-act="info">' + ic('info') + '<span>' + esc(t('info')) + '</span></button>' +
      '<a href="#/" class="on">' + ic('book') + '<span>' + esc(t('menu')) + '</span></a>' +
      '<button data-act="theme">' + ic('palette') + '<span>' + esc(t('theme')) + '</span></button>' +
      '<button data-act="lang"><span class="flag">' + (lang === 'tr' ? '🇹🇷' : '🇬🇧') + '</span><span>' + esc(t('lang')) + '</span></button></nav>';
    $('#fab').innerHTML = ic('bell') + '<span>' + esc(t('waiter')) + '</span>';
    document.documentElement.lang = lang;
  }

  /* ---------- sayfalar ---------- */
  function home() {
    app.classList.add('is-home');
    var st = openState();
    var slides = ['img/hero-1.jpg', 'img/serpme-kahvalti.jpg', 'img/adana-kebap.jpg', 'img/baklava.jpg'];
    var tiles = M.groups.map(function (g, i) {
      var wide = M.groups.length % 2 === 1 && i === M.groups.length - 1;
      return '<a class="tile' + (wide ? ' wide' : '') + '" href="#/g/' + g.id + '">' + ic(g.icon) + '<span>' + esc(L(g)) + '</span></a>';
    }).join('');
    view.innerHTML = '<div class="home">' +
      '<div class="home-bg">' + slides.map(function (s) { return '<div class="sl" style="background-image:url(' + s + ')"></div>'; }).join('') + '</div>' +
      '<div class="home-top"><span class="pill"><i class="dot' + (st.open ? '' : ' off') + '"></i>' + esc(st.open ? t('open') : t('closed')) + '</span>' +
      '<span class="pills"><button class="pill pill-br" data-act="branch">' + ic('pin') + esc(brName()) + ic('down') + '</button>' +
      (table ? '<span class="pill">' + esc(t('table')) + ' ' + esc(table) + '</span>' : '') + '</span></div>' +
      '<div class="brand">' + LOGO + '<h1>' + esc(B.name.toUpperCase()) + '</h1><div class="sub" lang="en">' + esc(B.sub) + '</div></div>' +
      '<p class="welcome">' + esc(t('welcome')) + '</p>' +
      '<button class="pkg-link" data-act="pkg">' + ic('spark') + esc(t('pkg')) + '</button>' +
      '<nav class="tiles">' + tiles + '</nav></div>';
  }

  function itemRow(p) {
    var tx = L(p), fav = favs.indexOf(p.id) > -1;
    var badge = p.tags.indexOf('sef') > -1 ? '<span class="badge">' + esc(L(M.tags.sef)) + '</span>' : (p.tags.indexOf('yeni') > -1 ? '<span class="badge">' + esc(L(M.tags.yeni)) + '</span>' : '');
    return '<button class="item' + (here(p) ? '' : ' na') + '" data-p="' + p.id + '"><div class="th"><img loading="lazy" src="' + img(p) + '" alt="">' + (fav ? '<span class="fav-dot">' + ic('heart') + '</span>' : '') + '</div>' +
      '<div class="item-b"><div class="item-h"><h3>' + esc(tx[0]) + '</h3>' + priceHtml(p) + '</div>' +
      '<p class="desc">' + esc(tx[1]) + '</p><div class="item-f"><span class="kcal">' + p.n[0] + ' kcal</span>' +
      p.al.map(function (a) { return '<span class="al" style="background:' + M.allergens[a].c + '" title="' + esc(L(M.allergens[a])) + '">' + ic(a) + '</span>'; }).join('') +
      badge + '</div></div></button>';
  }

  function topbar() {
    return '<header class="topbar"><a class="mini-brand" href="#/">' + LOGO + '<span><b>' + esc(B.name.toUpperCase()) + '</b>' +
      (branch ? '<small>' + esc(L(BR[branch])) + '</small>' : '') + '</span></a>' +
      '<a class="back" href="#/">' + ic('back') + esc(t('back')) + '</a></header>';
  }

  var spy;
  function groupPage(gid) {
    app.classList.remove('is-home');
    var g = G[gid];
    if (g.featured) return featuredPage();
    var subs = M.subs.filter(function (s) { return s.group === gid; });
    var chips = subs.map(function (s, i) { return '<button class="chip' + (i ? '' : ' on') + '" data-sub="' + s.id + '">' + ic(s.icon) + esc(L(s)[0]) + '</button>'; }).join('');
    var secs = subs.map(function (s) {
      var items = M.products.filter(function (p) { return p.sub === s.id; });
      return '<section class="sec" id="s-' + s.id + '"><div class="sec-hero" style="background-image:url(' + s.img + ')"><div>' +
        '<div class="ic">' + ic(s.icon) + '</div><h2>' + esc(L(s)[0]) + '</h2><p>' + esc(L(s)[1]) + '</p><small>' + items.length + ' ' + esc(t('items')) + '</small></div></div>' +
        '<div class="sec-list">' + items.map(itemRow).join('') + '</div></section>';
    }).join('');
    view.innerHTML = '<div class="view-in">' + topbar() + '<div class="chips">' + chips + '</div>' + secs + '</div>';

    // kaydırınca aktif bölüm
    if (spy) spy.disconnect();
    var chipsEl = $('.chips');
    spy = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id.slice(2);
        $$('.chip', chipsEl).forEach(function (c) {
          var on = c.dataset.sub === id; c.classList.toggle('on', on);
          if (on) chipsEl.scrollTo({ left: c.offsetLeft - 16, behavior: 'smooth' });
        });
      });
    }, { rootMargin: '-140px 0px -60% 0px' });
    $$('.sec').forEach(function (s) { spy.observe(s); });
  }

  function featuredPage() {
    var chef = M.products.filter(function (p) { return p.tags.indexOf('sef') > -1; });
    var loved = M.products.filter(function (p) { return p.tags.indexOf('populer') > -1 && p.tags.indexOf('sef') < 0; });
    var fresh = M.products.filter(function (p) { return p.tags.indexOf('yeni') > -1; });
    var my = favs.map(function (id) { return P[id]; }).filter(Boolean);
    function grid(list, badgeKey) {
      return '<div class="grid">' + list.map(function (p) {
        return '<button class="card" data-p="' + p.id + '"><div class="ph"><img loading="lazy" src="' + img(p) + '" alt="">' +
          (badgeKey ? '<span class="badge">' + esc(L(M.tags[badgeKey])) + '</span>' : '') + '</div>' +
          '<div class="cb"><h3>' + esc(L(p)[0]) + '</h3>' + priceHtml(p) + '</div></button>';
      }).join('') + '</div>';
    }
    function block(icon, title, list, b) { return list.length ? '<div class="feat-sec-t">' + ic(icon) + esc(title) + '</div>' + grid(list, b) : ''; }
    view.innerHTML = '<div class="view-in">' + topbar() +
      '<div class="feat-head"><h2>' + esc(t('featuredT')) + '</h2><p>' + esc(t('featuredP')) + '</p></div>' +
      block('heart', t('myFavs'), my) + block('star', t('chef'), chef, 'sef') + block('flame', t('loved'), loved) + block('spark', t('newT'), fresh, 'yeni') +
      '<div class="feat-pad"></div></div>';
  }

  /* ---------- yönlendirme ---------- */
  function route() {
    closeAllSheets(true);
    var h = location.hash.replace(/^#\/?/, '').split('/');
    window.scrollTo(0, 0);
    if (h[0] === 'g' && G[h[1]]) groupPage(h[1]);
    else if (h[0] === 'p' && P[h[1]]) { groupPage(groupOf(P[h[1]]).id); openProduct(h[1]); }
    else home();
    $$('.nav a').forEach(function (a) { a.classList.toggle('on', true); });
  }

  /* ---------- alt sayfalar ---------- */
  var sheets = [];
  function openSheet(html, opts) {
    opts = opts || {};
    var w = document.createElement('div');
    w.className = 'sheet-wrap';
    w.innerHTML = '<div class="sheet-bd"></div><div class="sheet' + (opts.full ? ' full' : '') + '" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(w);
    document.body.style.overflow = 'hidden';
    sheets.push(w);
    history.pushState({ sheet: sheets.length }, '');
    requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('open'); }); });
    $('.sheet-bd', w).addEventListener('click', function () { history.back(); });
    // aşağı sürükleyerek kapatma
    var sh = $('.sheet', w), y0 = null, dy = 0;
    sh.addEventListener('touchstart', function (e) { y0 = sh.scrollTop <= 0 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    sh.addEventListener('touchmove', function (e) {
      if (y0 == null) return; dy = e.touches[0].clientY - y0;
      if (dy > 0) { sh.style.transition = 'none'; sh.style.transform = 'translateY(' + dy + 'px)'; }
    }, { passive: true });
    sh.addEventListener('touchend', function () {
      if (y0 == null) return; sh.style.transition = ''; sh.style.transform = '';
      if (dy > 110) history.back(); y0 = null;
    });
    return w;
  }
  function removeSheet(w) {
    w.classList.remove('open');
    setTimeout(function () { w.remove(); if (!sheets.length) document.body.style.overflow = ''; }, 420);
  }
  function closeAllSheets(silent) {
    while (sheets.length) removeSheet(sheets.pop());
    if (!silent) document.body.style.overflow = '';
  }
  window.addEventListener('popstate', function () {
    var depth = (history.state && history.state.sheet) || 0;
    while (sheets.length > depth) removeSheet(sheets.pop());
  });
  function closeTop() { if (sheets.length) history.back(); }

  /* Ürün detayı */
  function productHtml(p) {
    var tx = L(p), g = groupOf(p), s = S[p.sub], fav = favs.indexOf(p.id) > -1;
    var kf = p.n[1] * 9, kc = p.n[2] * 4, kp = p.n[3] * 4, sum = kf + kc + kp || 1;
    var sim = M.products.filter(function (q) { return q.id !== p.id && S[q.sub].group === s.group; })
      .sort(function (a, b) { return (b.sub === p.sub) - (a.sub === p.sub); }).slice(0, 6);
    var tags = p.tags.filter(function (k) { return k !== 'sef'; }).map(function (k) { return '<span class="badge">' + esc(L(M.tags[k])) + '</span>'; });
    if (p.tags.indexOf('sef') > -1) tags.unshift('<span class="badge">★ ' + esc(L(M.tags.sef)) + '</span>');
    return '<div class="ps-sticky"><div class="bar"><b>' + esc(tx[0]) + '</b><button class="x" data-act="close" aria-label="Kapat">' + ic('close') + '</button></div></div>' +
      '<div class="ps-media"><span class="grab"></span><img src="' + img(p) + '" alt="' + esc(tx[0]) + '">' +
      '<div class="ps-acts"><button class="x" data-act="share" data-id="' + p.id + '" aria-label="Paylaş">' + ic('share') + '</button>' +
      '<button class="x' + (fav ? ' on' : '') + '" data-act="fav" data-id="' + p.id + '" aria-label="Favori">' + ic('heart') + '</button>' +
      '<button class="x" data-act="close" aria-label="Kapat">' + ic('close') + '</button></div></div>' +
      '<div class="ps-body"><div class="crumb">' + esc(L(g)) + ' &nbsp;/&nbsp; <b>' + esc(L(s)[0]) + '</b></div>' +
      '<div class="ps-title"><h2>' + esc(tx[0]) + '</h2>' + priceHtml(p, 'price-pill') + '</div>' +
      (tags.length ? '<div class="tagrow">' + tags.join('') + '</div>' : '') +
      '<p class="ps-desc">' + esc(tx[1]) + '</p><div class="hr"></div>' +
      '<div class="lbl">' + esc(t('nutrition')) + '<i>' + esc(t('perPortion')) + '</i></div>' +
      '<div class="nut"><div><b>' + p.n[0] + '</b><span>' + esc(t('kcal')) + '</span></div>' +
      '<div><b>' + p.n[1] + '<small>g</small></b><span><i class="c-fat"></i>' + esc(t('fat')) + '</span></div>' +
      '<div><b>' + p.n[2] + '<small>g</small></b><span><i class="c-carb"></i>' + esc(t('carb')) + '</span></div>' +
      '<div><b>' + p.n[3] + '<small>g</small></b><span><i class="c-pro"></i>' + esc(t('protein')) + '</span></div></div>' +
      '<div class="mbar"><i class="c-fat" style="flex-grow:' + (kf / sum).toFixed(3) + '"></i><i class="c-carb" style="flex-grow:' + (kc / sum).toFixed(3) + '"></i><i class="c-pro" style="flex-grow:' + (kp / sum).toFixed(3) + '"></i></div>' +
      '<div class="prep">' + ic('clock') + esc(t('prep')) + ': ' + p.prep + ' ' + esc(t('min')) + '</div><div class="hr"></div>' +
      '<div class="lbl">' + esc(t('allergens')) + '</div>' +
      (p.al.length ? '<div class="alg">' + p.al.map(function (a) { return '<span><i class="al" style="background:' + M.allergens[a].c + '">' + ic(a) + '</i>' + esc(L(M.allergens[a])) + '</span>'; }).join('') + '</div>'
        : '<p class="none">' + esc(t('noAllergen')) + '</p>') +
      (sim.length ? '<div class="sim-t">' + esc(t('similar')) + '</div><div class="sim">' + sim.map(function (q) {
        return '<button data-sim="' + q.id + '"><img loading="lazy" src="' + img(q) + '" alt=""><b>' + esc(L(q)[0]) + '</b>' + priceHtml(q) + '</button>';
      }).join('') + '</div>' : '') + '</div>';
  }
  function bindProduct(w) {
    var sh = $('.sheet', w), st = $('.ps-sticky', w);
    sh.addEventListener('scroll', function () { st.classList.toggle('show', sh.scrollTop > 250); }, { passive: true });
  }
  function openProduct(id) {
    var w = openSheet(productHtml(P[id]));
    bindProduct(w);
  }
  function swapProduct(w, id) {
    var sh = $('.sheet', w);
    sh.innerHTML = productHtml(P[id]);
    sh.scrollTo({ top: 0, behavior: 'smooth' });
    bindProduct(w);
  }

  /* Bilgi */
  function openInfo() {
    var st = openState(), br = branch ? BR[branch] : null;
    var adr = br ? br.address : B.address, tel = br ? br.phone : B.phone, map = br ? br.map : B.map;
    var week = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
      return '<div' + (d === st.day ? ' class="today"' : '') + '><span>' + esc(t('days')[d]) + '</span><span>' + B.hours[d][0] + ' – ' + B.hours[d][1] + '</span></div>';
    }).join('');
    var html = '<button class="x sheet-close" data-act="close" aria-label="Kapat">' + ic('close') + '</button>' +
      '<div class="info-brand">' + LOGO + '<b>' + esc(B.name.toUpperCase()) + '</b><small lang="en">' + esc(B.sub) + '</small>' +
      '<span class="pill"><i class="dot' + (st.open ? '' : ' off') + '"></i>' + esc(st.open ? t('open') : t('closed')) + '</span></div>' +
      '<div class="rows">' +
      '<button class="row" data-act="week"><span class="ri">' + ic('clock') + '</span><span class="rt"><small>' + esc(t('today')) + ' · ' + esc(t('days')[st.day]) + '</small><b>' + st.today[0] + ' – ' + st.today[1] + '</b></span><span class="go">' + esc(t('weekly')) + '</span></button>' +
      '<div class="week">' + week + '</div>' +
      (br ? '<button class="row" data-act="branch"><span class="ri">' + ic('spark') + '</span><span class="rt"><small>' + esc(t('branch')) + '</small><b>' + esc(L(br)) + '</b></span><span class="go">' + esc(t('change')) + '</span></button>' : '') +
      '<a class="row" href="' + map + '" target="_blank" rel="noopener"><span class="ri">' + ic('pin') + '</span><span class="rt"><small>' + esc(t('address')) + '</small><b>' + esc(adr) + '</b></span><span class="go">' + esc(t('openMap')) + '</span></a>' +
      '<a class="row" href="tel:' + tel.replace(/\s/g, '') + '"><span class="ri">' + ic('phone') + '</span><span class="rt"><small>' + esc(t('phone')) + '</small><b>' + esc(tel) + '</b></span><span class="go">' + esc(t('call')) + '</span></a>' +
      '<button class="row" data-act="wifi"><span class="ri">' + ic('wifi') + '</span><span class="rt"><small>' + esc(t('wifi')) + ' · ' + esc(B.wifi.name) + '</small><b>' + esc(B.wifi.pass) + '</b></span><span class="go">' + esc(t('copy')) + '</span></button>' +
      '</div><div class="socials">' + B.social.map(function (s) { return '<button data-act="social" aria-label="' + s + '">' + ic(s) + '</button>'; }).join('') + '</div>' +
      '<div class="made"><a href="https://www.hazirkur.com.tr/" target="_blank" rel="noopener">' + esc(t('made')) + '</a></div>';
    openSheet(html);
  }

  /* Dil */
  function openLang() {
    var html = '<span class="grab"></span><div class="sheet-pad"><h3>' + esc(t('lang')) + '</h3><div class="langs">' +
      [['tr', '🇹🇷', 'Türkçe'], ['en', '🇬🇧', 'English']].map(function (l) {
        return '<button data-lang="' + l[0] + '" class="' + (lang === l[0] ? 'on' : '') + '"><span class="flag">' + l[1] + '</span>' + l[2] + (lang === l[0] ? ic('check') : '') + '</button>';
      }).join('') + '</div></div>';
    openSheet(html);
  }

  /* Şube seçimi (Lux: tek mekân veya 2 şube) */
  function branchBody() {
    return '<span class="grab"></span><div class="sheet-pad"><h3>' + esc(t('pickBranch')) + '</h3><p class="lead">' + esc(t('pickBranchL')) + '</p><div class="brs">' +
      M.branches.map(function (b) {
        return '<button data-branch="' + b.id + '" class="' + (branch === b.id ? 'on' : '') + '"><span class="ri">' + ic('pin') + '</span><span class="rt"><b>' + esc(L(b)) + '</b><small>' + esc(b.address) + '</small></span>' +
          (branch === b.id ? ic('check') : ic('chev')) + '</button>';
      }).join('') + '</div></div>';
  }
  function openBranch() { openSheet(branchBody()); }

  /* Tema (5 arka plan teması) */
  function themeList() {
    return THEMES.map(function (x) {
      return '<button data-theme="' + x[0] + '" class="' + (theme === x[0] ? 'on' : '') + '"><span class="sw" style="background:linear-gradient(135deg,' + x[2] + ' 0 55%,' + x[3] + ' 55%)"></span>' +
        '<b>' + esc(L(x[1])) + '</b>' + (theme === x[0] ? ic('check') : '') + '</button>';
    }).join('');
  }
  function openTheme() {
    openSheet('<span class="grab"></span><div class="sheet-pad"><h3>' + esc(t('theme')) + '</h3><p class="lead">' + esc(t('themeL')) + '</p><div class="themes">' + themeList() + '</div></div>');
  }

  /* Lux paket özellikleri */
  function openPkg() {
    var F = lang === 'en' ? [
      ['spark', 'Lux design', 'Glass cards, cinematic home screen, nutrition facts and "Suggest something".', ''],
      ['pin', 'One venue or 2 branches', 'Choose a branch; the menu opens with that branch.', 'branch'],
      ['receipt', 'Separate prices per branch', 'Haliliye prices differ; some items are only sold in one branch.', 'branch'],
      ['palette', 'Menu background theme (5 themes)', 'Try the five themes from the Theme button.', 'theme'],
      ['book', 'Multi-language (Turkish + 1)', 'Switch between Turkish and English from Language.', 'lang'],
      ['star', 'Menu with product photos', 'Every dish with a large photo and detail page.', ''],
      ['search', 'Scan the QR code to view', 'Each table and branch gets its own QR code.', ''],
      ['hand', '1 user per branch', 'Each branch manager edits only their own branch prices.', 'panel']
    ] : [
      ['spark', 'Lux tasarım', 'Cam efektli kartlar, sinematik giriş ekranı, besin değerleri ve "Bana öner".', ''],
      ['pin', 'İster tek mekân ister 2 şube', 'Şube seçilir; menü o şubeyle açılır.', 'branch'],
      ['receipt', 'Her şube için ayrı fiyatlandırma', 'Haliliye şubesinde fiyatlar farklı; bazı ürünler yalnızca bir şubede satılır.', 'branch'],
      ['palette', 'Menü arka plan teması (5 tema)', 'Tema düğmesinden beş temayı deneyin.', 'theme'],
      ['book', 'Çoklu dil desteği (Türkçe + 1 dil)', 'Dil düğmesiyle Türkçe ve İngilizce arasında geçin.', 'lang'],
      ['star', 'Ürün görselleriyle menü sunumu', 'Her ürün büyük fotoğrafı ve detay sayfasıyla.', ''],
      ['search', 'QR kod ile okutma ve görüntüleme', 'Her masa ve şube için ayrı QR kod.', ''],
      ['hand', 'Her şubeye 1 kullanıcı atama', 'Her şube müdürü yalnızca kendi şubesinin fiyatlarını düzenler.', 'panel']
    ];
    var html = '<span class="grab"></span><div class="sheet-pad"><h3>✦ ' + esc(t('pkg')) + '</h3><p class="lead">' + esc(t('pkgL')) + '</p><div class="feats">' +
      F.map(function (f) {
        var go = f[3] === 'panel' ? '<a class="go" href="../qr-platinum/panel.html" target="_blank" rel="noopener">' + esc(t('tryIt')) + '</a>'
          : f[3] ? '<button class="go" data-act="' + f[3] + '">' + esc(t('tryIt')) + '</button>' : '';
        return '<div class="feat"><span class="ri">' + ic(f[0]) + '</span><span class="rt"><b>' + esc(f[1]) + '</b><small>' + esc(f[2]) + '</small></span>' + go + '</div>';
      }).join('') + '</div></div>';
    openSheet(html);
  }

  /* Garson */
  var waiterW;
  function waiterBody() {
    if (!table) {
      var nums = []; for (var i = 1; i <= 16; i++) nums.push('<button data-table="' + i + '">' + i + '</button>');
      return '<h3>' + esc(t('pickTable')) + '</h3><p class="lead">' + esc(t('pickTableL')) + '</p><div class="tables">' + nums.join('') + '</div>';
    }
    return '<h3>' + esc(t('waiterT')) + '</h3><p class="lead">' + esc(t('table')) + ' ' + esc(table) + ' · ' + esc(t('waiterL')) + '</p><div class="opts">' +
      '<button class="opt primary" data-req="waiter"><span class="ri">' + ic('hand') + '</span><span><b>' + esc(t('callW')) + '</b><small>' + esc(t('callWs')) + '</small></span></button>' +
      '<button class="opt" data-req="bill"><span class="ri">' + ic('receipt') + '</span><span><b>' + esc(t('bill')) + '</b><small>' + esc(t('bills')) + '</small></span></button>' +
      '<button class="opt" data-req="water"><span class="ri">' + ic('drop') + '</span><span><b>' + esc(t('water')) + '</b><small>' + esc(t('waters')) + '</small></span></button>' +
      '<button class="opt" data-req="napkin"><span class="ri">' + ic('napkin') + '</span><span><b>' + esc(t('napkin')) + '</b><small>' + esc(t('napkins')) + '</small></span></button>' +
      '<button class="opt" data-act="change-table"><span class="ri">' + ic('chev') + '</span><span><b>' + esc(t('changeTable')) + '</b><small>' + esc(t('table')) + ' ' + esc(table) + '</small></span></button>' +
      '</div>';
  }
  function setWaiter(html) { $('.sheet-pad', waiterW).innerHTML = html; }
  function openWaiter() {
    waiterW = openSheet('<span class="grab"></span><div class="sheet-pad">' + waiterBody() + '</div>');
  }
  function waiterSent() {
    setWaiter('<div class="done"><div class="ok">' + ic('check') + '</div><h3>' + esc(t('sent')) + '</h3><p class="lead">' + esc(t('sentL')) + '</p></div>' +
      '<div class="note">' + esc(t('demoNote')) + '</div><button class="btn" data-act="close">' + esc(t('ok')) + '</button>');
    var f = $('#fab'); f.classList.remove('ring'); void f.offsetWidth; f.classList.add('ring');
  }

  /* Arama */
  var activeTag = '';
  function openSearch() {
    var tagKeys = ['sef', 'vejetaryen', 'vegan', 'acili', 'glutensiz', 'yeni'];
    var html = '<div class="s-top"><label class="s-field">' + ic('search') + '<input type="search" enterkeyhint="search" autocomplete="off" placeholder="' + esc(t('searchPh')) + '"></label>' +
      '<button class="s-cancel" data-act="close">' + esc(t('cancel')) + '</button></div><div class="s-body">' +
      '<div class="s-label">' + esc(t('quick')) + '</div><div class="s-chips">' + tagKeys.map(function (k) {
        return '<button data-tag="' + k + '">' + esc(L(M.tags[k])) + '</button>';
      }).join('') + '</div><div class="s-res"></div></div>';
    var w = openSheet(html, { full: true });
    activeTag = '';
    var inp = $('input', w);
    inp.addEventListener('input', function () { searchRender(w); });
    setTimeout(function () { inp.focus(); }, 350);
    searchRender(w);
  }
  function hl(text, q) {
    if (!q) return esc(text);
    var low = trLower(text), i = low.indexOf(q);
    if (i < 0 || low.length !== text.length) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length));
  }
  function searchRender(w) {
    var q = trLower($('input', w).value.trim());
    $$('.s-chips button', w).forEach(function (b) { b.classList.toggle('on', b.dataset.tag === activeTag); });
    var res = $('.s-res', w);
    if (!q && !activeTag) {
      var my = favs.map(function (id) { return P[id]; }).filter(Boolean);
      res.innerHTML = '<div class="s-label">' + esc(t('myFavs')) + '</div>' +
        (my.length ? '<div class="s-list">' + my.map(itemRow).join('') + '</div>' : '<div class="s-empty">' + ic('heart') + esc(t('favEmpty')) + '</div>');
      return;
    }
    var list = M.products.filter(function (p) {
      if (activeTag && p.tags.indexOf(activeTag) < 0) return false;
      if (!q) return true;
      var hay = trLower(L(p)[0] + ' ' + L(p)[1] + ' ' + L(S[p.sub])[0]);
      return hay.indexOf(q) > -1;
    });
    if (!list.length) { res.innerHTML = '<div class="s-empty">' + ic('search') + esc(t('noRes')) + '</div>'; return; }
    res.innerHTML = '<div class="s-label">' + list.length + ' ' + esc(t('results')) + '</div><div class="s-list">' + list.map(function (p) {
      var row = itemRow(p);
      var name = esc(L(p)[0]);
      return row.replace('<h3>' + name + '</h3>', '<h3>' + hl(L(p)[0], q) + '</h3>');
    }).join('') + '</div>';
  }

  /* Bana öner */
  var MOODS = [
    ['light', '🥗', function (p) { return p.n[0] < 450 && ['yiyecekler'].indexOf(S[p.sub].group) > -1; }],
    ['hearty', '🍖', function (p) { return p.n[0] >= 650; }],
    ['sweet', '🍰', function (p) { return S[p.sub].group === 'tatlilar'; }],
    ['cool', '🧊', function (p) { return S[p.sub].group === 'soguk'; }],
    ['spicy', '🌶️', function (p) { return p.tags.indexOf('acili') > -1 || p.sub === 'izgara'; }],
    ['coffee', '☕', function (p) { return p.sub === 'kahve' || p.sub === 'soguk-kahve' || p.id === 'cheesecake' || p.id === 'brownie'; }]
  ];
  var mood = '';
  function openSuggest() {
    mood = '';
    var html = '<span class="grab"></span><div class="sheet-pad"><h3>✦ ' + esc(t('suggestT')) + '</h3><p class="lead">' + esc(t('suggestL')) + '</p>' +
      '<div class="moods">' + MOODS.map(function (m) { return '<button data-mood="' + m[0] + '"><span>' + m[1] + '</span>' + esc(t(m[0])) + '</button>'; }).join('') + '</div>' +
      '<div class="picks"></div></div>';
    openSheet(html);
  }
  function pickMood(w, key) {
    mood = key;
    $$('.moods button', w).forEach(function (b) { b.classList.toggle('on', b.dataset.mood === key); });
    var fn = MOODS.filter(function (m) { return m[0] === key; })[0][2];
    var pool = M.products.filter(function (p) { return here(p) && fn(p); }).sort(function () { return Math.random() - .5; }).slice(0, 3);
    $('.picks', w).innerHTML = pool.map(function (p) {
      return '<button class="pick" data-p="' + p.id + '"><img src="' + img(p) + '" alt=""><div><b>' + esc(L(p)[0]) + '</b><small>' + esc(L(S[p.sub])[0]) + ' · ' + p.n[0] + ' kcal</small></div>' + priceHtml(p) + '</button>';
    }).join('') + '<button class="btn ghost" data-act="again">↻ ' + esc(t('again')) + '</button>';
  }

  /* Kampanya penceresi */
  function promo() {
    if (qs.get('promo') === '0' || sessionStorage.getItem('lux_promo') || !M.campaign) return;
    sessionStorage.setItem('lux_promo', '1');
    var c = M.campaign, tx = L(c);
    var w = document.createElement('div');
    w.className = 'promo-wrap';
    w.innerHTML = '<div class="promo" role="dialog" aria-modal="true"><img src="' + c.img + '" alt=""><button class="x" aria-label="Kapat">' + ic('close') + '</button>' +
      '<div class="pb"><span class="tag">' + esc(t('promoTag')) + '</span><h4>' + esc(tx[0]) + '</h4><p>' + esc(tx[1]) + '</p><button class="btn">' + esc(t('promoBtn')) + '</button></div></div>';
    document.body.appendChild(w);
    requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('open'); }); });
    function close() { w.classList.remove('open'); setTimeout(function () { w.remove(); }, 380); }
    w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('.x') || e.target.closest('.btn')) close(); });
  }

  /* Bildirim */
  var toastT;
  function toast(msg) {
    var el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {} ta.remove(); return Promise.resolve();
  }

  /* ---------- olaylar ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act],[data-p],[data-sim],[data-sub],[data-lang],[data-table],[data-req],[data-pay],[data-tag],[data-mood],[data-branch],[data-theme]');
    if (!el) return;
    var w = el.closest('.sheet-wrap');

    if (el.dataset.sim) return swapProduct(w, el.dataset.sim);
    if (el.dataset.p) {
      e.preventDefault();
      if (w && $('.ps-body', w)) return swapProduct(w, el.dataset.p);
      return openProduct(el.dataset.p);
    }
    if (el.dataset.sub) {
      var sec = document.getElementById('s-' + el.dataset.sub);
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (el.dataset.lang) {
      lang = el.dataset.lang; store.set('lang', lang);
      history.back();
      setTimeout(function () { renderShell(); var y = window.scrollY; route(); window.scrollTo(0, y); }, 60);
      return;
    }
    if (el.dataset.branch) {
      branch = el.dataset.branch; store.set('branch', branch);
      history.back();
      setTimeout(function () {
        var y = window.scrollY; route(); window.scrollTo(0, y); toast(t('branchSet') + ': ' + L(BR[branch]));
        if (pendingPromo) { pendingPromo = false; setTimeout(promo, 600); }
      }, 60);
      return;
    }
    if (el.dataset.theme) {
      theme = el.dataset.theme; store.set('theme', theme); applyTheme();
      $('.themes', w).innerHTML = themeList();
      return;
    }
    if (el.dataset.table) {
      table = el.dataset.table; sessionStorage.setItem('lux_table', table);
      setWaiter(waiterBody());
      if (app.classList.contains('is-home')) home();
      return;
    }
    if (el.dataset.req) {
      if (el.dataset.req === 'bill') {
        return setWaiter('<h3>' + esc(t('payHow')) + '</h3><p class="lead">' + esc(t('table')) + ' ' + esc(table) + '</p><div class="opts">' +
          '<button class="opt" data-pay="cash"><span class="ri">' + ic('cash') + '</span><b>' + esc(t('cash')) + '</b></button>' +
          '<button class="opt" data-pay="card"><span class="ri">' + ic('card') + '</span><b>' + esc(t('card')) + '</b></button></div>');
      }
      return waiterSent();
    }
    if (el.dataset.pay) return waiterSent();
    if (el.dataset.tag) {
      activeTag = activeTag === el.dataset.tag ? '' : el.dataset.tag;
      return searchRender(w);
    }
    if (el.dataset.mood) return pickMood(w, el.dataset.mood);

    switch (el.dataset.act) {
      case 'close': return closeTop();
      case 'search': if (e.target.closest('.spark')) return openSuggest(); return openSearch();
      case 'suggest': e.stopPropagation(); return openSuggest();
      case 'info': return openInfo();
      case 'lang': return openLang();
      case 'branch': return openBranch();
      case 'theme': return openTheme();
      case 'pkg': return openPkg();
      case 'waiter': return openWaiter();
      case 'change-table': table = ''; sessionStorage.removeItem('lux_table'); return setWaiter(waiterBody());
      case 'again': return pickMood(w, mood);
      case 'week': return $('.week', w).classList.toggle('open');
      case 'wifi': return copy(B.wifi.pass).then(function () { toast(t('copied') + ' · ' + B.wifi.pass); });
      case 'social': return toast(t('socialDemo'));
      case 'fav': {
        var id = el.dataset.id, i = favs.indexOf(id);
        if (i > -1) favs.splice(i, 1); else favs.push(id);
        store.set('favs', favs);
        el.classList.toggle('on', i < 0);
        toast(i < 0 ? t('added') : t('removed'));
        refreshBehind();
        return;
      }
      case 'share': {
        var p = P[el.dataset.id], url = location.href.split('#')[0] + '#/p/' + p.id;
        if (navigator.share) navigator.share({ title: L(p)[0] + ' · ' + B.name, url: url }).catch(function () {});
        else copy(url).then(function () { toast(t('linkCopied')); });
        return;
      }
    }
  });
  $('#fab').addEventListener('click', openWaiter);

  // favori değişince arkadaki listeyi tazele (kaydırma konumu korunur)
  function refreshBehind() {
    var y = window.scrollY, h = location.hash.replace(/^#\/?/, '').split('/');
    if (h[0] === 'g' && G[h[1]]) { groupPage(h[1]); $$('.view-in').forEach(function (v) { v.classList.remove('view-in'); }); window.scrollTo(0, y); }
  }

  window.addEventListener('hashchange', route);
  var pendingPromo = false;
  applyTheme();
  renderShell();
  route();
  if (!branch && M.branches && M.branches.length > 1) { pendingPromo = true; setTimeout(openBranch, 700); }
  else setTimeout(promo, 900);
})();
