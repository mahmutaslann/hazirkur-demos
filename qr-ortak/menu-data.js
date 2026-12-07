/* HAZIRKUR QR MENÜ DEMOSU — örnek işletme verisi (hayali işletme; fotoğraflar Unsplash) */
window.MENU = {
  business: {
    name: 'Defne Kafe & Restoran',
    slogan: { tr: 'Kahvaltıdan akşam yemeğine, taze ve ev yapımı', en: 'Fresh and homemade, from breakfast to dinner' },
    hours: '08:00 – 00:00',
    phone: '0555 000 00 00',
    wifi: 'Defne-Misafir'
  },

  // Platinum: iki şube, her şubenin kendi fiyatı
  branches: [
    { id: 'haliliye', name: 'Haliliye Şubesi', short: 'Haliliye', address: 'Demo Caddesi No: 10, Haliliye / Şanlıurfa', hours: '08:00 – 00:00', user: 'mudur.haliliye' },
    { id: 'karakopru', name: 'Karaköprü Şubesi', short: 'Karaköprü', address: 'Örnek Sokak No: 25, Karaköprü / Şanlıurfa', hours: '09:00 – 01:00', user: 'mudur.karakopru' }
  ],

  categories: [
    { id: 'kahvalti', tr: 'Kahvaltı', en: 'Breakfast' },
    { id: 'izgara', tr: 'Izgaralar', en: 'Grills' },
    { id: 'firin', tr: 'Fırından', en: 'From the Oven' },
    { id: 'burger', tr: 'Burger & Salatalar', en: 'Burgers & Salads' },
    { id: 'tatli', tr: 'Tatlılar', en: 'Desserts' },
    { id: 'sicak', tr: 'Sıcak İçecekler', en: 'Hot Drinks' },
    { id: 'soguk', tr: 'Soğuk İçecekler', en: 'Cold Drinks' }
  ],

  allergens: {
    gluten: { tr: 'Gluten', en: 'Gluten', i: 'G' },
    sut: { tr: 'Süt', en: 'Milk', i: 'S' },
    yumurta: { tr: 'Yumurta', en: 'Egg', i: 'Y' },
    kuruyemis: { tr: 'Kuruyemiş', en: 'Nuts', i: 'K' },
    susam: { tr: 'Susam', en: 'Sesame', i: 'Ss' },
    hardal: { tr: 'Hardal', en: 'Mustard', i: 'H' }
  },

  tags: {
    sef: { tr: 'Şefin önerisi', en: "Chef's pick", c: 'gold' },
    yeni: { tr: 'Yeni', en: 'New', c: 'blue' },
    populer: { tr: 'Çok satan', en: 'Bestseller', c: 'red' },
    vejetaryen: { tr: 'Vejetaryen', en: 'Vegetarian', c: 'green' },
    vegan: { tr: 'Vegan', en: 'Vegan', c: 'green' },
    glutensiz: { tr: 'Glutensiz', en: 'Gluten-free', c: 'teal' },
    acili: { tr: 'Acılı', en: 'Spicy', c: 'orange' }
  },

  // price: tek işletme fiyatı ve Haliliye fiyatı; h: Haliliye'ye özel fiyat (null = o şubede yok); k: Karaköprü fiyatı (null = o şubede yok)
  products: [
    { id: 'serpme-kahvalti', cat: 'kahvalti', price: 950, k: null, tags: ['sef', 'vejetaryen'], al: ['gluten', 'sut', 'yumurta', 'kuruyemis'],
      tr: ['Serpme Kahvaltı (2 kişilik)', 'Beyaz peynir, kaşar, zeytin çeşitleri, bal-kaymak, reçel, sucuklu yumurta, domates-salatalık ve sınırsız çay.'],
      en: ['Turkish Breakfast Spread (for 2)', 'Feta, kashar cheese, olives, honey and clotted cream, jam, eggs with sucuk, fresh vegetables and unlimited tea.'] },
    { id: 'menemen', cat: 'kahvalti', price: 220, k: 240, tags: ['vejetaryen', 'populer'], al: ['yumurta'],
      tr: ['Menemen', 'Köy yumurtası, domates, biber ve tereyağı ile bakır sahanda.'],
      en: ['Menemen', 'Free-range eggs with tomatoes, peppers and butter, served in a copper pan.'] },

    { id: 'adana-kebap', cat: 'izgara', price: 420, k: 450, tags: ['acili', 'populer'], al: ['gluten'],
      tr: ['Adana Kebap', 'Zırhla çekilmiş kuzu eti, közlenmiş domates-biber, lavaş ve sumaklı soğan ile.'],
      en: ['Adana Kebab', 'Hand-minced spicy lamb with roasted tomatoes and peppers, lavash and sumac onions.'] },
    { id: 'sis-kofte', cat: 'izgara', price: 380, k: 410, tags: ['sef'], al: ['gluten', 'yumurta'],
      tr: ['Şiş Köfte', 'Dana ve kuzu karışımı köfte, bulgur pilavı ve közlenmiş sebzelerle.'],
      en: ['Skewered Meatballs', 'Beef and lamb meatballs with bulgur pilaf and grilled vegetables.'] },
    { id: 'tavuk-sis', cat: 'izgara', price: 340, k: 365, tags: ['glutensiz'], al: ['sut'],
      tr: ['Tavuk Şiş', 'Yoğurtlu sosta marine edilmiş tavuk göğsü, pilav ve salata ile.'],
      en: ['Chicken Shish', 'Chicken breast marinated in yogurt, served with rice and salad.'] },

    { id: 'lahmacun', cat: 'firin', price: 120, k: 130, tags: ['populer', 'acili'], al: ['gluten'],
      tr: ['Lahmacun', 'İnce hamur, isotlu kıyma harcı; maydanoz ve limon ile.'],
      en: ['Lahmacun', 'Thin flatbread with spiced minced meat, served with parsley and lemon.'] },
    { id: 'kiymali-pide', cat: 'firin', price: 290, k: 310, tags: [], al: ['gluten', 'sut', 'yumurta'],
      tr: ['Kıymalı Pide', 'Taş fırında, kıymalı ve tereyağlı Karadeniz pidesi.'],
      en: ['Minced Meat Pide', 'Stone-oven baked pide with minced meat and butter.'] },
    { id: 'pizza', cat: 'firin', price: 330, k: 355, tags: ['vejetaryen', 'yeni'], al: ['gluten', 'sut'],
      tr: ['Margarita Pizza', 'Domates sosu, mozzarella ve taze fesleğen; ince hamur.'],
      en: ['Margherita Pizza', 'Tomato sauce, mozzarella and fresh basil on a thin crust.'] },

    { id: 'burger', cat: 'burger', price: 360, k: 385, tags: ['populer'], al: ['gluten', 'sut', 'yumurta', 'susam', 'hardal'],
      tr: ['Defne Burger', '180 g dana köfte, cheddar, karamelize soğan, ev yapımı sos ve patates kızartması.'],
      en: ['Defne Burger', '180 g beef patty, cheddar, caramelised onions, house sauce and fries.'] },
    { id: 'sezar-salata', cat: 'burger', price: 280, k: 300, tags: [], al: ['gluten', 'sut', 'yumurta', 'hardal'],
      tr: ['Sezar Salata', 'Izgara tavuk, marul, parmesan, kruton ve sezar sos.'],
      en: ['Caesar Salad', 'Grilled chicken, romaine, parmesan, croutons and Caesar dressing.'] },
    { id: 'coban-salata', cat: 'burger', price: 140, k: 150, tags: ['vegan', 'glutensiz'], al: [],
      tr: ['Çoban Salata', 'Domates, salatalık, biber, soğan; zeytinyağı ve nar ekşisi ile.'],
      en: ["Shepherd's Salad", 'Tomato, cucumber, pepper and onion with olive oil and pomegranate molasses.'] },

    { id: 'baklava', cat: 'tatli', price: 260, k: 280, tags: ['sef', 'populer'], al: ['gluten', 'sut', 'kuruyemis'],
      tr: ['Fıstıklı Baklava (4 dilim)', 'Antep fıstıklı, tereyağlı ev baklavası.'],
      en: ['Pistachio Baklava (4 pcs)', 'Homemade baklava with Antep pistachios and butter.'] },
    { id: 'fistikli-sarma', cat: 'tatli', price: 240, k: 260, tags: ['yeni'], al: ['gluten', 'sut', 'kuruyemis'],
      tr: ['Fıstıklı Sarma', 'Çıtır yufka içinde bol fıstık, hafif şerbet.'],
      en: ['Pistachio Roll', 'Crispy pastry rolled with pistachios and light syrup.'] },
    { id: 'sutlac', cat: 'tatli', price: 150, k: 160, tags: ['vejetaryen', 'glutensiz'], al: ['sut'],
      tr: ['Fırın Sütlaç', 'Ev usulü, üzeri fırında kızartılmış sütlaç.'],
      en: ['Baked Rice Pudding', 'Homemade rice pudding with a caramelised top.'] },
    { id: 'cheesecake', cat: 'tatli', price: 210, k: 225, tags: ['vejetaryen'], al: ['gluten', 'sut', 'yumurta'],
      tr: ['San Sebastian Cheesecake', 'Yanık yüzeyli, akışkan kıvamlı cheesecake.'],
      en: ['San Sebastian Cheesecake', 'Burnt Basque cheesecake with a creamy centre.'] },
    { id: 'brownie', cat: 'tatli', price: 190, k: 205, tags: ['vejetaryen'], al: ['gluten', 'sut', 'yumurta', 'kuruyemis'],
      tr: ['Sıcak Brownie', 'Bitter çikolatalı, cevizli; vanilyalı dondurma ile.'],
      en: ['Warm Brownie', 'Dark chocolate and walnut brownie with vanilla ice cream.'] },

    { id: 'turk-kahvesi', cat: 'sicak', price: 110, k: 120, tags: ['populer', 'vegan', 'glutensiz'], al: [],
      tr: ['Türk Kahvesi', 'Közde pişmiş, lokum ve su ile.'],
      en: ['Turkish Coffee', 'Slow-brewed, served with Turkish delight and water.'] },
    { id: 'cay', cat: 'sicak', price: 35, k: 40, tags: ['vegan', 'glutensiz'], al: [],
      tr: ['Çay', 'Demlik çay, ince belli bardakta.'],
      en: ['Turkish Tea', 'Freshly brewed black tea in a tulip glass.'] },
    { id: 'latte', cat: 'sicak', price: 150, k: 160, tags: ['vejetaryen'], al: ['sut'],
      tr: ['Latte', 'Çift shot espresso ve kadifemsi süt köpüğü.'],
      en: ['Latte', 'Double espresso with silky steamed milk.'] },
    { id: 'cappuccino', cat: 'sicak', price: 150, k: 160, tags: ['vejetaryen'], al: ['sut'],
      tr: ['Cappuccino', 'Espresso, sıcak süt ve yoğun süt köpüğü.'],
      en: ['Cappuccino', 'Espresso, hot milk and rich foam.'] },

    { id: 'limonata', cat: 'soguk', price: 120, k: 130, tags: ['vegan', 'glutensiz'], al: [],
      tr: ['Ev Yapımı Limonata', 'Taze sıkılmış limon ve nane ile.'],
      en: ['Homemade Lemonade', 'Freshly squeezed lemons with mint.'] },
    { id: 'portakal-suyu', cat: 'soguk', price: 140, k: 150, tags: ['vegan', 'glutensiz'], al: [],
      tr: ['Taze Portakal Suyu', 'Günlük sıkım, 330 ml.'],
      en: ['Fresh Orange Juice', 'Squeezed daily, 330 ml.'] },
    { id: 'cilekli-smoothie', cat: 'soguk', price: 170, k: 185, tags: ['yeni', 'vejetaryen'], al: ['sut'],
      tr: ['Çilekli Smoothie', 'Çilek, muz ve yoğurt.'],
      en: ['Strawberry Smoothie', 'Strawberry, banana and yogurt.'] },
    { id: 'iced-latte', cat: 'soguk', price: 165, h: null, k: 175, tags: ['yeni'], al: ['sut'],
      tr: ['Iced Latte', 'Buzlu espresso ve soğuk süt.'],
      en: ['Iced Latte', 'Espresso over ice with cold milk.'] }
  ]
};
