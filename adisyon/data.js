/* HAZIRKUR ADİSYON DEMOSU — örnek işletme verisi (hayali işletme "Defne Kafe & Restoran"; fotoğraflar Unsplash, QR demolarıyla ortak) */
window.AD = {
  business: { name: 'Defne Kafe & Restoran', short: 'Defne Kafe', city: 'Şanlıurfa', opens: 8 },
  img: '../qr-ortak/img/',
  trial: 'https://www.hazirkur.com.tr/iletisim/?urun=adisyon',
  home: 'https://www.hazirkur.com.tr/adisyon-sistemi/',

  // istasyon: hangi ekrana / yazıcıya düşer
  categories: [
    { id: 'kahvalti', name: 'Kahvaltı', st: 'mutfak', c: '#e8a13a' },
    { id: 'izgara', name: 'Izgaralar', st: 'mutfak', c: '#d4553b' },
    { id: 'firin', name: 'Fırından', st: 'mutfak', c: '#c27a3a' },
    { id: 'burger', name: 'Burger & Salata', st: 'mutfak', c: '#6f9a3c' },
    { id: 'tatli', name: 'Tatlılar', st: 'mutfak', c: '#b5577f' },
    { id: 'sicak', name: 'Sıcak İçecek', st: 'bar', c: '#8a5a3c' },
    { id: 'soguk', name: 'Soğuk İçecek', st: 'bar', c: '#3a8fb0' }
  ],

  // [id, kategori, ad, fiyat, görsel(varsa)]
  products: [
    ['serpme', 'kahvalti', 'Serpme Kahvaltı (2 kişilik)', 950, 'serpme-kahvalti.jpg'],
    ['menemen', 'kahvalti', 'Menemen', 220, 'menemen.jpg'],
    ['sucuklu', 'kahvalti', 'Sucuklu Yumurta', 230, ''],
    ['gozleme', 'kahvalti', 'Peynirli Gözleme', 180, ''],
    ['adana', 'izgara', 'Adana Kebap', 420, 'adana-kebap.jpg'],
    ['kofte', 'izgara', 'Şiş Köfte', 380, 'sis-kofte.jpg'],
    ['tavuk', 'izgara', 'Tavuk Şiş', 340, 'tavuk-sis.jpg'],
    ['karisik', 'izgara', 'Karışık Izgara', 620, ''],
    ['lahmacun', 'firin', 'Lahmacun', 120, 'lahmacun.jpg'],
    ['pide', 'firin', 'Kıymalı Pide', 290, 'kiymali-pide.jpg'],
    ['pizza', 'firin', 'Karışık Pizza', 330, 'pizza.jpg'],
    ['burger', 'burger', 'Defne Burger', 360, 'burger.jpg'],
    ['sezar', 'burger', 'Sezar Salata', 280, 'sezar-salata.jpg'],
    ['coban', 'burger', 'Çoban Salata', 140, 'coban-salata.jpg'],
    ['baklava', 'tatli', 'Fıstıklı Baklava', 260, 'baklava.jpg'],
    ['sarma', 'tatli', 'Fıstıklı Sarma', 240, 'fistikli-sarma.jpg'],
    ['sutlac', 'tatli', 'Fırın Sütlaç', 150, 'sutlac.jpg'],
    ['cheesecake', 'tatli', 'Cheesecake', 210, 'cheesecake.jpg'],
    ['brownie', 'tatli', 'Sıcak Brownie', 190, 'brownie.jpg'],
    ['tkahve', 'sicak', 'Türk Kahvesi', 110, 'turk-kahvesi.jpg'],
    ['cay', 'sicak', 'Çay', 35, 'cay.jpg'],
    ['latte', 'sicak', 'Latte', 150, 'latte.jpg'],
    ['cappuccino', 'sicak', 'Cappuccino', 150, 'cappuccino.jpg'],
    ['americano', 'sicak', 'Americano', 130, ''],
    ['limonata', 'soguk', 'Ev Yapımı Limonata', 120, 'limonata.jpg'],
    ['portakal', 'soguk', 'Taze Portakal Suyu', 140, 'portakal-suyu.jpg'],
    ['smoothie', 'soguk', 'Çilekli Smoothie', 170, 'cilekli-smoothie.jpg'],
    ['icedlatte', 'soguk', 'Iced Latte', 165, 'iced-latte.jpg'],
    ['ayran', 'soguk', 'Ayran', 50, ''],
    ['kola', 'soguk', 'Kola', 70, ''],
    ['soda', 'soguk', 'Soda', 45, ''],
    ['su', 'soguk', 'Su', 20, '']
  ],

  // hızlı not seçenekleri (kategoriye göre)
  notes: {
    izgara: ['Az pişmiş', 'İyi pişmiş', 'Acılı', 'Acısız', 'Soğansız'],
    firin: ['Acılı', 'Soğansız', 'Bol limon'],
    kahvalti: ['Az pişmiş', 'Tereyağsız', 'Acılı'],
    burger: ['Soğansız', 'Sossuz', 'Turşusuz', 'Az pişmiş'],
    tatli: ['Dondurmalı', 'Ayrı tabakta'],
    sicak: ['Şekersiz', 'Az şekerli', 'Orta', 'Laktozsuz süt'],
    soguk: ['Buzsuz', 'Az buzlu', 'Şekersiz']
  },

  areas: [
    { id: 'salon', name: 'Salon', tables: [[1, 2], [2, 4], [3, 4], [4, 2], [5, 4], [6, 6], [7, 4], [8, 2], [9, 4], [10, 4], [11, 6], [12, 2]] },
    { id: 'bahce', name: 'Bahçe', tables: [[1, 4], [2, 4], [3, 6], [4, 4], [5, 2], [6, 4], [7, 8], [8, 4]] },
    { id: 'teras', name: 'Teras', tables: [[1, 2], [2, 2], [3, 4], [4, 4], [5, 6], [6, 2]] }
  ],

  staff: [
    { id: 'ayse', name: 'Ayşe Kaya', role: 'kasa', pin: '1111' },
    { id: 'mert', name: 'Mert Demir', role: 'garson', pin: '2222' },
    { id: 'elif', name: 'Elif Şahin', role: 'garson', pin: '3333' },
    { id: 'emre', name: 'Emre Yıldız', role: 'garson', pin: '4444' },
    { id: 'hasan', name: 'Hasan Usta', role: 'mutfak', pin: '5555' },
    { id: 'zeynep', name: 'Zeynep Ak', role: 'bar', pin: '6666' },
    { id: 'defne', name: 'Defne Yılmaz', role: 'yonetici', pin: '9999' }
  ],
  roles: { kasa: 'Kasiyer', garson: 'Garson', mutfak: 'Mutfak', bar: 'Bar', yonetici: 'Yönetici' },

  pay: { nakit: 'Nakit', kart: 'Kredi kartı', yemek: 'Yemek kartı' },
  cancelReasons: ['Müşteri vazgeçti', 'Yanlış giriş', 'Ürün bitti', 'Gecikme']
};
