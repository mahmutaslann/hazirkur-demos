/* HAZIRKUR QR MENÜ — "Lux" tasarım demosu. Hayali işletme; fotoğraflar Unsplash.
   Ürün alanları: sub = alt kategori, price = TL, n = [kalori, yağ g, karbonhidrat g, protein g], prep = hazırlık dk,
   tags = etiketler, al = alerjenler, tr/en = [ad, açıklama] */
window.MENU = {
  business: {
    name: 'Lora',
    sub: 'Kitchen & Lounge',
    phone: '0555 000 00 00',
    whatsapp: '905550000000',
    address: 'Demo Caddesi No: 12, Karaköprü / Şanlıurfa',
    map: 'https://maps.google.com/?q=Karakopru+Sanliurfa',
    wifi: { name: 'Lora-Misafir', pass: 'lora2026' },
    // 0 = Pazar … 6 = Cumartesi
    hours: [['09:00', '01:00'], ['08:00', '00:00'], ['08:00', '00:00'], ['08:00', '00:00'], ['08:00', '00:00'], ['08:00', '01:00'], ['09:00', '01:00']],
    social: ['instagram', 'facebook', 'tiktok', 'google']
  },

  // Lux paket: 2 şube. Haliliye fiyatları farklı (priceFactor); bazı ürünler yalnızca bir şubede
  branches: [
    { id: 'karakopru', tr: 'Karaköprü', en: 'Karaköprü', address: 'Demo Caddesi No: 12, Karaköprü / Şanlıurfa', phone: '0555 000 00 00',
      map: 'https://maps.google.com/?q=Karakopru+Sanliurfa', priceFactor: 1 },
    { id: 'haliliye', tr: 'Haliliye', en: 'Haliliye', address: 'Demo Bulvarı No: 48, Haliliye / Şanlıurfa', phone: '0555 000 00 01',
      map: 'https://maps.google.com/?q=Haliliye+Sanliurfa', priceFactor: 1.1 }
  ],
  branchOnly: { pizza: 'karakopru', burger: 'karakopru', 'fistikli-sarma': 'haliliye', 'cilekli-smoothie': 'haliliye' },

  campaign: {
    img: 'img/serpme-kahvalti.jpg',
    tr: ['Hafta içi kahvaltı keyfi', '08:00 – 11:00 arası serpme kahvaltıda %15 indirim. Çay bizden!'],
    en: ['Weekday breakfast treat', '15% off the breakfast spread between 08:00 and 11:00. Tea is on us!']
  },

  // Ana ekrandaki kartlar
  groups: [
    { id: 'yiyecekler', icon: 'cloche', tr: 'Yiyecekler', en: 'Food' },
    { id: 'tatlilar', icon: 'cake', tr: 'Tatlılar', en: 'Desserts' },
    { id: 'sicak', icon: 'cup', tr: 'Sıcak İçecekler', en: 'Hot Drinks' },
    { id: 'soguk', icon: 'glass', tr: 'Soğuk İçecekler', en: 'Cold Drinks' },
    { id: 'one-cikanlar', icon: 'star', tr: 'Öne Çıkanlar', en: 'Highlights', featured: true }
  ],

  // Alt kategoriler (bölümler)
  subs: [
    { id: 'kahvalti', group: 'yiyecekler', icon: 'egg', img: 'img/serpme-kahvalti.jpg',
      tr: ['Kahvaltı', 'Güne taze, ev yapımı lezzetlerle başlayın.'], en: ['Breakfast', 'Start the day with fresh, homemade flavours.'] },
    { id: 'salata', group: 'yiyecekler', icon: 'leaf', img: 'img/sezar-salata.jpg',
      tr: ['Salatalar', 'Bahçeden sofraya, hafif ve ferah.'], en: ['Salads', 'Light and fresh, from garden to table.'] },
    { id: 'izgara', group: 'yiyecekler', icon: 'flame', img: 'img/adana-kebap.jpg',
      tr: ['Izgaralar', 'Meşe kömüründe, usta ellerden.'], en: ['Grills', 'Cooked over oak charcoal by our masters.'] },
    { id: 'firin', group: 'yiyecekler', icon: 'oven', img: 'img/lahmacun.jpg',
      tr: ['Taş Fırından', 'İnce hamur, sıcak fırın, bol harç.'], en: ['Stone Oven', 'Thin dough, hot oven, generous toppings.'] },
    { id: 'burger', group: 'yiyecekler', icon: 'burger', img: 'img/burger.jpg',
      tr: ['Burgerler', 'Günlük çekilen dana eti, ev yapımı ekmek.'], en: ['Burgers', 'Beef minced daily, homemade buns.'] },

    { id: 'serbetli', group: 'tatlilar', icon: 'diamond', img: 'img/baklava.jpg',
      tr: ['Şerbetli Tatlılar', 'Antep fıstığı ve tereyağının buluşması.'], en: ['Syrup Desserts', 'Where pistachio meets butter.'] },
    { id: 'sutlu', group: 'tatlilar', icon: 'cake', img: 'img/cheesecake.jpg',
      tr: ['Sütlü & Fırın', 'Hafif, kremamsı ve sıcak tatlılar.'], en: ['Milk & Baked', 'Light, creamy and warm desserts.'] },

    { id: 'kahve', group: 'sicak', icon: 'bean', img: 'img/latte.jpg',
      tr: ['Kahveler', 'Taze kavrulmuş çekirdeklerden.'], en: ['Coffee', 'From freshly roasted beans.'] },
    { id: 'cay', group: 'sicak', icon: 'tea', img: 'img/cay.jpg',
      tr: ['Çaylar', 'Demlikte, tavşan kanı.'], en: ['Tea', 'Brewed in the pot, deep and clear.'] },

    { id: 'ferah', group: 'soguk', icon: 'lemon', img: 'img/limonata.jpg',
      tr: ['Ferahlatıcılar', 'Günlük sıkım, buz gibi.'], en: ['Refreshers', 'Squeezed daily, ice cold.'] },
    { id: 'soguk-kahve', group: 'soguk', icon: 'glass', img: 'img/iced-latte.jpg',
      tr: ['Soğuk Kahve & Smoothie', 'Yaz serinliği her mevsim.'], en: ['Iced Coffee & Smoothies', 'Summer cool, all year round.'] }
  ],

  allergens: {
    gluten: { tr: 'Gluten', en: 'Gluten', c: '#e8833a' },
    sut: { tr: 'Süt Ürünleri', en: 'Dairy', c: '#7a8fd6' },
    yumurta: { tr: 'Yumurta', en: 'Egg', c: '#e2b33c' },
    kuruyemis: { tr: 'Kuruyemiş', en: 'Nuts', c: '#9a6b47' },
    susam: { tr: 'Susam', en: 'Sesame', c: '#a58c5c' },
    hardal: { tr: 'Hardal', en: 'Mustard', c: '#c9a227' }
  },

  tags: {
    sef: { tr: 'Şefin Önerisi', en: "Chef's Pick" },
    populer: { tr: 'Çok Sevilen', en: 'Favourite' },
    yeni: { tr: 'Yeni', en: 'New' },
    vejetaryen: { tr: 'Vejetaryen', en: 'Vegetarian' },
    vegan: { tr: 'Vegan', en: 'Vegan' },
    acili: { tr: 'Acılı', en: 'Spicy' },
    glutensiz: { tr: 'Glutensiz', en: 'Gluten-free' }
  },

  products: [
    { id: 'serpme-kahvalti', sub: 'kahvalti', price: 975, n: [1450, 82, 96, 64], prep: 15, tags: ['sef', 'vejetaryen'], al: ['gluten', 'sut', 'yumurta', 'kuruyemis'],
      tr: ['Serpme Kahvaltı (2 kişilik)', 'Peynir çeşitleri, zeytinler, bal-kaymak, ev reçelleri, sahanda yumurta, taze sebzeler ve sınırsız demlik çay.'],
      en: ['Breakfast Spread (for 2)', 'Cheeses, olives, honey and clotted cream, homemade jams, fried eggs, fresh vegetables and unlimited tea.'] },
    { id: 'menemen', sub: 'kahvalti', price: 240, n: [420, 28, 14, 22], prep: 10, tags: ['vejetaryen', 'populer'], al: ['yumurta'],
      tr: ['Bakır Sahanda Menemen', 'Köy yumurtası, közlenmiş biber, domates ve tereyağı; yanında köy ekmeği.'],
      en: ['Menemen in a Copper Pan', 'Free-range eggs, roasted peppers, tomatoes and butter with village bread.'] },

    { id: 'sezar-salata', sub: 'salata', price: 295, n: [520, 30, 24, 38], prep: 8, tags: [], al: ['gluten', 'sut', 'yumurta', 'hardal'],
      tr: ['Sezar Salata', 'Kuzey göbek marul, ızgara tavuk, parmesan, çıtır kruton ve ev yapımı sezar sos.'],
      en: ['Caesar Salad', 'Romaine, grilled chicken, parmesan, crispy croutons and homemade Caesar dressing.'] },
    { id: 'coban-salata', sub: 'salata', price: 150, n: [180, 12, 14, 3], prep: 5, tags: ['vegan', 'glutensiz'], al: [],
      tr: ['Çoban Salata', 'Domates, salatalık, biber ve kırmızı soğan; sızma zeytinyağı ve nar ekşisi ile.'],
      en: ["Shepherd's Salad", 'Tomato, cucumber, pepper and red onion with olive oil and pomegranate molasses.'] },

    { id: 'adana-kebap', sub: 'izgara', price: 460, n: [780, 48, 40, 46], prep: 18, tags: ['acili', 'populer'], al: ['gluten'],
      tr: ['Adana Kebap', 'Zırhla çekilmiş kuzu eti, isot; közlenmiş domates-biber, lavaş ve sumaklı soğan.'],
      en: ['Adana Kebab', 'Hand-minced lamb with isot pepper, roasted tomato and pepper, lavash and sumac onions.'] },
    { id: 'sis-kofte', sub: 'izgara', price: 410, n: [690, 40, 38, 44], prep: 16, tags: ['sef'], al: ['gluten', 'yumurta'],
      tr: ['Şiş Köfte', 'Dana ve kuzu harmanı köfte, tereyağlı bulgur pilavı ve közlenmiş sebzeler.'],
      en: ['Skewered Köfte', 'Beef and lamb köfte with buttery bulgur pilaf and grilled vegetables.'] },
    { id: 'tavuk-sis', sub: 'izgara', price: 360, n: [560, 18, 42, 52], prep: 15, tags: ['glutensiz'], al: ['sut'],
      tr: ['Tavuk Şiş', 'Yoğurt ve baharatla marine edilmiş tavuk göğsü, pilav ve mevsim salatası.'],
      en: ['Chicken Shish', 'Chicken breast marinated in yogurt and spices, with rice and seasonal salad.'] },

    { id: 'lahmacun', sub: 'firin', price: 130, n: [340, 12, 42, 16], prep: 8, tags: ['populer', 'acili'], al: ['gluten'],
      tr: ['Urfa Lahmacun', 'İncecik hamur, isotlu kıyma harcı; maydanoz, limon ve roka ile.'],
      en: ['Urfa Lahmacun', 'Paper-thin dough with spiced minced meat; parsley, lemon and rocket.'] },
    { id: 'kiymali-pide', sub: 'firin', price: 310, n: [720, 30, 78, 34], prep: 14, tags: [], al: ['gluten', 'sut', 'yumurta'],
      tr: ['Kıymalı Pide', 'Taş fırında, bol kıymalı ve tereyağlı; yanında közlenmiş biber.'],
      en: ['Minced Meat Pide', 'Stone-baked with generous minced meat and butter, served with roasted pepper.'] },
    { id: 'pizza', sub: 'firin', price: 355, n: [860, 32, 104, 36], prep: 14, tags: ['vejetaryen', 'yeni'], al: ['gluten', 'sut'],
      tr: ['Margarita Pizza', 'San Marzano domates sosu, fior di latte mozzarella ve taze fesleğen.'],
      en: ['Margherita Pizza', 'San Marzano tomato sauce, fior di latte mozzarella and fresh basil.'] },

    { id: 'burger', sub: 'burger', price: 385, n: [940, 52, 68, 48], prep: 15, tags: ['populer', 'sef'], al: ['gluten', 'sut', 'yumurta', 'susam', 'hardal'],
      tr: ['Lora Burger', '180 g dana köfte, cheddar, karamelize soğan, turşu, ev yapımı sos ve çıtır patates.'],
      en: ['Lora Burger', '180 g beef patty, cheddar, caramelised onion, pickles, house sauce and crispy fries.'] },

    { id: 'baklava', sub: 'serbetli', price: 280, n: [540, 30, 58, 9], prep: 3, tags: ['sef', 'populer'], al: ['gluten', 'sut', 'kuruyemis'],
      tr: ['Fıstıklı Baklava (4 dilim)', 'Kırk kat yufka, bol Antep fıstığı ve sade tereyağı.'],
      en: ['Pistachio Baklava (4 pcs)', 'Forty layers of filo, plenty of Antep pistachio and clarified butter.'] },
    { id: 'fistikli-sarma', sub: 'serbetli', price: 260, n: [480, 26, 52, 8], prep: 3, tags: ['yeni'], al: ['gluten', 'sut', 'kuruyemis'],
      tr: ['Fıstıklı Sarma', 'Çıtır yufka içinde bol fıstık, hafif şerbet; dondurma ile servis edilebilir.'],
      en: ['Pistachio Roll', 'Crispy filo rolled with pistachio and light syrup; can be served with ice cream.'] },

    { id: 'cheesecake', sub: 'sutlu', price: 225, n: [460, 32, 34, 8], prep: 3, tags: ['vejetaryen', 'populer'], al: ['gluten', 'sut', 'yumurta'],
      tr: ['San Sebastian Cheesecake', 'Yanık yüzeyli, akışkan kıvamlı; Belçika çikolata sosu ile.'],
      en: ['San Sebastian Cheesecake', 'Burnt top, creamy centre; served with Belgian chocolate sauce.'] },
    { id: 'sutlac', sub: 'sutlu', price: 160, n: [290, 8, 46, 8], prep: 2, tags: ['vejetaryen', 'glutensiz'], al: ['sut'],
      tr: ['Fırın Sütlaç', 'Ev usulü, güveçte fırınlanmış; üzeri tarçın ve fındık.'],
      en: ['Baked Rice Pudding', 'Homemade, baked in a clay pot; topped with cinnamon and hazelnut.'] },
    { id: 'brownie', sub: 'sutlu', price: 205, n: [520, 30, 56, 7], prep: 6, tags: ['vejetaryen'], al: ['gluten', 'sut', 'yumurta', 'kuruyemis'],
      tr: ['Sıcak Brownie', 'Bitter çikolatalı ve cevizli; vanilyalı dondurma ile.'],
      en: ['Warm Brownie', 'Dark chocolate and walnut brownie with vanilla ice cream.'] },

    { id: 'turk-kahvesi', sub: 'kahve', price: 120, n: [12, 0, 2, 0], prep: 6, tags: ['populer', 'vegan', 'glutensiz'], al: [],
      tr: ['Türk Kahvesi', 'Bakır cezvede, közde pişirilir; lokum ve su ile.'],
      en: ['Turkish Coffee', 'Slow-brewed in a copper pot over embers; with Turkish delight and water.'] },
    { id: 'latte', sub: 'kahve', price: 160, n: [190, 8, 16, 10], prep: 4, tags: ['vejetaryen'], al: ['sut'],
      tr: ['Latte', 'Çift shot espresso ve kadifemsi süt köpüğü.'],
      en: ['Latte', 'Double espresso with silky steamed milk.'] },
    { id: 'cappuccino', sub: 'kahve', price: 160, n: [140, 6, 12, 8], prep: 4, tags: ['vejetaryen'], al: ['sut'],
      tr: ['Cappuccino', 'Espresso, sıcak süt ve yoğun süt köpüğü; üzeri kakao.'],
      en: ['Cappuccino', 'Espresso, hot milk and dense foam, dusted with cocoa.'] },

    { id: 'cay', sub: 'cay', price: 40, n: [2, 0, 0, 0], prep: 1, tags: ['vegan', 'glutensiz'], al: [],
      tr: ['Demlik Çay', 'Rize çayı, ince belli bardakta.'],
      en: ['Turkish Tea', 'Black tea from Rize, served in a tulip glass.'] },

    { id: 'limonata', sub: 'ferah', price: 130, n: [150, 0, 38, 0], prep: 3, tags: ['vegan', 'glutensiz'], al: [],
      tr: ['Ev Yapımı Limonata', 'Taze sıkılmış limon, nane ve bir tutam bal.'],
      en: ['Homemade Lemonade', 'Freshly squeezed lemons, mint and a touch of honey.'] },
    { id: 'portakal-suyu', sub: 'ferah', price: 150, n: [160, 0, 36, 2], prep: 3, tags: ['vegan', 'glutensiz'], al: [],
      tr: ['Taze Portakal Suyu', 'Günlük sıkım, 330 ml.'],
      en: ['Fresh Orange Juice', 'Squeezed daily, 330 ml.'] },

    { id: 'iced-latte', sub: 'soguk-kahve', price: 175, n: [170, 7, 15, 9], prep: 4, tags: ['yeni'], al: ['sut'],
      tr: ['Iced Latte', 'Buz üzerine espresso ve soğuk süt; dilerseniz karamel ya da vanilya şurubu.'],
      en: ['Iced Latte', 'Espresso over ice with cold milk; caramel or vanilla syrup on request.'] },
    { id: 'cilekli-smoothie', sub: 'soguk-kahve', price: 185, n: [240, 4, 44, 8], prep: 4, tags: ['yeni', 'vejetaryen'], al: ['sut'],
      tr: ['Çilekli Smoothie', 'Çilek, muz, yoğurt ve bal.'],
      en: ['Strawberry Smoothie', 'Strawberry, banana, yogurt and honey.'] }
  ]
};
