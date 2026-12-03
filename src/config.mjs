// Tek yerden değişen işletme bilgileri. Alan adı değişirse sadece `url` güncellenir, sonra `node src/build.mjs`.
export const site = {
  url: 'https://www.hasbeykaromermer.com', // 2026-12-03: Hostinger (eski: https://ugokmen750-png.github.io/umutgokmn → gh-redirect/ yönlendirir)
  name: 'Hasbey Karo Mermer',
  short: 'Hasbey Mermer',
  city: 'Kırıkkale',
  region: 'Kırıkkale',
  regionCode: 'TR-71',
  // 2026-12-03: kullanıcının verdiği konum 39°50'07.0"N 33°28'37.3"E. Mahalle/posta kodu OSM'den, artı kod ve
  // çevre yollar Google Haritalar'dan. Kapı numarası bilinmiyor → konum tarifi (yol + iki sokak arası) yazıldı.
  address: {
    street: 'Yenimahalle Mah., Kırıkkale–Kırşehir Yolu (D765) kenarı, 116. ve 118. Sk. arası',
    district: 'Merkez',
    postalCode: '71100',
    plusCode: 'RFPG+4R2',
  },
  geo: { lat: 39.835274, lng: 33.477013 },
  instagram: 'https://www.instagram.com/hasbeymermer71/',
  instagramHandle: '@hasbeymermer71',
  whatsapp: '905468019565',
  phones: [
    { name: 'Uğur Timur', tel: '+905468019565', display: '0546 801 95 65' },
    { name: 'Hacı İsa Timur', tel: '+905436700017', display: '0543 670 00 17' },
    { name: 'Umut Timur', tel: '+905373121872', display: '0537 312 18 72' },
  ],
  lastmod: '2026-12-03',
  // IndexNow (Bing/Yandex hızlı dizinleme). Anahtar gizli değildir: kökte <anahtar>.txt olarak yayınlanır.
  indexNowKey: '35e508745969a525621c30a72a0a3151',
};

// Site bir alt klasörde yayınlanıyorsa (ör. GitHub Pages: kullanici.github.io/depo) iç linkler bu ön eki alır.
// Kendi alan adına geçince `url` alan adı olur, `base` kendiliğinden boşalır.
export const base = new URL(site.url).pathname.replace(/\/$/, '');

export const districts = ['Merkez', 'Yahşihan', 'Keskin', 'Delice', 'Sulakyurt', 'Balışeyh', 'Karakeçili', 'Bahşılı', 'Çelebi'];

export const primaryPhone = site.phones[0];
export const waLink = (text = 'Merhaba, fiyat bilgisi almak istiyorum.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// Adres yardımcıları (alt bilgi, iletişim sayfası, yapısal veri aynı metni kullanır → NAP tutarlılığı)
export const geoStr = `${site.geo.lat},${site.geo.lng}`;
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${geoStr}`;
export const dirUrl = `https://www.google.com/maps/dir/?api=1&destination=${geoStr}`;
export const addressLine2 = `${site.address.postalCode} ${site.address.district} / ${site.city}`;
