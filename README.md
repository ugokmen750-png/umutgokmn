# Hasbey Karo Mermer — Kırıkkale

Kırıkkale'de mezar, mermer, karo, mutfak tezgahı, bordür taşı, andezit ve basamak işleri yapan
**Hasbey Karo Mermer** firmasının web sitesi. Instagram: [@hasbeymermer71](https://www.instagram.com/hasbeymermer71/)

## Yapı

- `src/config.mjs` — alan adı, telefonlar, ilçeler (tek yer)
- `src/content.mjs` — sayfa metinleri
- `src/blog.mjs` — blog / rehber yazıları (`/blog/`)
- `src/build.mjs` — statik site üretici → `public/`
- `src/textures.mjs` — taş dokusu görselleri (Perlin gürültüsü + ffmpeg ile WebP)
- `public/` — yayınlanan site (GitHub Pages bu klasörü yayınlar)

## Komutlar

```bash
npm install          # yazı tipleri (fontsource, SIL OFL)
npm run build        # public/ klasörünü üretir
npm run serve        # http://localhost:5181
```

## Yayın

Site **Hostinger**'da yayında: <https://www.hasbeykaromermer.com> (`src/config.mjs` → `url`).
`npm run build` kök alan adı için `.htaccess` üretir: http→https ve www'siz→www yönlendirmesi,
güvenlik başlıkları (HSTS, CSP…), önbellek süreleri.

Güncelleme: `npm run build` → `public/` içeriğini hPanel › Dosya Yöneticisi › `public_html` klasörüne
yükle (tarayıcıdan yüklemede parça başına 10 MB sınırı olabilir; zip'i "Burada, mevcut dosyaların
değiştirilmesi…" seçeneğiyle aç, sonra zip'i sil).

### Blog ve dizinleme

`/blog/` üst menüde yer almaz; alt bilgideki "Blog" bağlantısı, site haritası ve yazı içi linklerle
bulunur, arama motorlarına tamamen açıktır (BlogPosting + BreadcrumbList yapısal verisi). Yeni yazı:
`src/blog.mjs` içindeki `posts` dizisine ekle → `npm run build` → `public/blog/` ve `sitemap.xml` yüklenir.
Fiyat, yıl, iş sayısı gibi doğrulanmamış iddia yazılmaz.

Google Search Console: alan adı mülkü (`hasbeykaromermer.com`), DNS TXT kaydıyla doğrulandı;
site haritası gönderildi. DNS'teki `google-site-verification` TXT kaydı silinmemeli.

Bing/Yandex için IndexNow anahtarı `src/config.mjs` → `indexNowKey` (kökte `<anahtar>.txt`). Yeni
sayfalardan sonra URL listesi `https://api.indexnow.org/indexnow` adresine POST edilir.

Eski GitHub Pages adresi (`ugokmen750-png.github.io/umutgokmn/…`) `gh-redirect/` sayfasıyla
yeni alan adındaki aynı sayfaya yönlenir; Pages iş akışı yalnız bu klasörü yayınlar.

Site, yapay zekâ desteğiyle (Claude) hazırlanmıştır.

## Görseller

- **Projeler** bölümündeki fotoğraflar Hasbey Karo Mermer'in kendi işleridir.
- Giriş slaytları, koleksiyon ve hizmet görsellerindeki iç/dış mekân ve taş fotoğrafları [Pexels](https://www.pexels.com/license/) lisanslı stok fotoğraflardır (ticari kullanım serbest). Sitede "örnek uygulama / yüzey örneği" olarak geçer.

| Dosya (public/assets/img/px) | Pexels foto no |
|---|---|
| hero-mutfak | [6980655](https://www.pexels.com/photo/6980655/) |
| hero-banyo | [8146152](https://www.pexels.com/photo/8146152/) |
| hero-merdiven | [13821521](https://www.pexels.com/photo/13821521/) |
| beyaz-levha | [3847492](https://www.pexels.com/photo/3847492/) |
| beyaz-uygulama | [7671236](https://www.pexels.com/photo/7671236/) |
| traverten-levha | [12106848](https://www.pexels.com/photo/12106848/) |
| traverten-uygulama | [38689796](https://www.pexels.com/photo/38689796/) |
| gri-levha | [6788339](https://www.pexels.com/photo/6788339/) |
| gri-uygulama | [2102546](https://www.pexels.com/photo/2102546/) |
| granit-uygulama | [8186511](https://www.pexels.com/photo/8186511/) |
| andezit-levha | [36783573](https://www.pexels.com/photo/36783573/) |
| andezit-uygulama | [36779943](https://www.pexels.com/photo/36779943/) |
| bazalt-levha | [35332560](https://www.pexels.com/photo/35332560/) |
| bazalt-uygulama | [38220910](https://www.pexels.com/photo/38220910/) |
| mutfak-tezgah | [36740615](https://www.pexels.com/photo/36740615/) |
| mutfak-masa | [7031879](https://www.pexels.com/photo/7031879/) |
| basamak-spiral | [40211701](https://www.pexels.com/photo/40211701/) |
| banyo-beyaz | [6920610](https://www.pexels.com/photo/6920610/) |
| banyo-siyah | [6903151](https://www.pexels.com/photo/6903151/) |
| peyzaj-yol | [39457331](https://www.pexels.com/photo/39457331/) |
| siyah-mermer | [6788338](https://www.pexels.com/photo/6788338/) |
| zemin/mermer-beyaz, mermer-krem (açık bölüm zemini) | [3847487](https://www.pexels.com/photo/3847487/) |

### Kuvars markaları (`/kuvars/`)

Hasbey'de numune kataloğu bulunan dört kuvars markasının renkleri. Renk adları, kodlar, levha ve uygulama
görselleri markaların resmi sitelerinden alınmıştır; görsellerin hakları markalara aittir ve her marka
sayfasında kaynak belirtilir. Veriler `src/content.mjs` → `quartz`, görseller `public/assets/img/kuvars/<marka>/`.
Bir renge basınca açılan panelde: tam levha, yakın plan, yüzey detayı ve markanın uygulama görseli
(`<renk>-{tam,yakin,detay,uygulama}.webp`; üretim `kaynak/kuvars/_betikler/ornek-uret.sh`). Panel bağlantıyla
doğrudan açılır: `/kuvars/coante/#storia`.

| Marka | Koleksiyon | Kaynak |
|---|---|---|
| Coante | Essence | [coante.com](https://www.coante.com/tr/essence) |
| Calisco | Kuvars yüzeyler | [calisco.com.tr](https://www.calisco.com.tr/urunler) |
| Çimstone | EPIQ | [cimstone.com.tr](https://cimstone.com.tr/koleksiyonlar/) |
| Maestro (Granitaş) | Maestro Quartz Design | [maestroquartzdesign.com](https://maestroquartzdesign.com/urunler/maestro-quartz) |

### Giriş videosu

`public/assets/video/hasbey-giris-1080.mp4` (masaüstü, 1920×1080) ve `hasbey-giris-dikey.mp4` (telefon, 540×960)
aşağıdaki [Pexels](https://www.pexels.com/license/) videolarından kesilip geçişlerle birleştirilmiş ~22 sn'lik döngüdür (ses yok).
Sayfa yüklendikten sonra başlar; hareket azaltma veya veri tasarrufu açıksa indirilmez, fotoğraflı slayt kalır.

| Sıra | Pexels video no |
|---|---|
| Siyah mermer mutfak (yavaşlatılmış) | [38231065](https://www.pexels.com/video/38231065/) |
| Beyaz damarlı mermer yüzey | [6961607](https://www.pexels.com/video/6961607/) |
| Güneşli mermer merdiven | [40807471](https://www.pexels.com/video/40807471/) |
| Mermer banyo | [6694034](https://www.pexels.com/video/6694034/) |
| Siyah mermer tezgâh | [6694041](https://www.pexels.com/video/6694041/) |
