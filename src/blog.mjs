// Blog / rehber yazıları (2026-12-03). Üst menüde yok: alt bilgi + site haritası + yazı içi linklerle bulunur.
// İlke: gerçekten aranan konular, doğru ve genel geçer bilgi; fiyat, yıl, iş sayısı gibi doğrulanmamış iddia YOK.
// image: { photo: '<photos anahtarı>' } (Hasbey'in kendi işi) ya da { px: '<Pexels görsel adı>' } (örnek görsel)
// body: HTML (kök-göreli iç linkler; build alt klasör yayınında ön ek ekler)

export const posts = [
  {
    slug: 'kirikkale-mezar-fiyatlari-neye-gore-belirlenir',
    title: "Kırıkkale'de Mezar Fiyatları Neye Göre Belirlenir?",
    seoTitle: 'Kırıkkale Mezar Fiyatları Neye Göre Belirlenir? | Hasbey Mermer',
    description: "Mezar fiyatını taş türü, ölçü, işçilik ve ek parçalar belirler. Kırıkkale'de mezar yaptırmadan önce bilmeniz gerekenler ve doğru teklif için hazırlık.",
    category: 'Mezar',
    image: { photo: 'mezarBeyaz' },
    services: ['kirikkale-mezar-yapimi'],
    related: ['mezar-icin-mermer-mi-granit-mi', 'traverten-nedir-ozellikleri-ve-kullanim-alanlari', 'mermer-bakimi-ve-temizligi'],
    excerpt: 'Aynı ölçüdeki iki mezarın fiyatı neden farklı olur? Taş, işçilik, ek parçalar ve montajın fiyata etkisi.',
    body: `
<p>Mezar yaptırmaya karar veren herkesin ilk sorusu genellikle aynıdır: "Ne kadar tutar?" Tek bir rakam söylemek mümkün değildir, çünkü aynı ölçüdeki iki mezar bile kullanılan taş, işçilik ve eklenen parçalara göre birbirinden çok farklı fiyatlara çıkabilir. Bu yazıda Kırıkkale'de mezar fiyatını belirleyen başlıca etkenleri ve doğru bir teklif almak için hazırlamanız gereken bilgileri topladık.</p>

<h2>1. Taş türü ve kalitesi</h2>
<p>Fiyatı en çok etkileyen kalem kullanılan taştır. Beyaz ve gri mermer mezar yapımında en yaygın seçeneklerdir; işlenmeleri görece kolaydır ve sade, aydınlık bir görünüm verirler. Granit çok daha serttir, aşınmaya ve dona karşı daha dayanıklıdır; kesimi ve cilası daha fazla emek istediği için genellikle daha yüksek fiyatlıdır. Traverten ise sıcak, doğal tonlarıyla özellikle aile mezarlarında tercih edilir.</p>
<p>Aynı taşın kendi içinde de kalite farkı vardır: damar yapısının düzgünlüğü, renk tutarlılığı, plaka kalınlığı ve çatlak olup olmaması fiyatı değiştirir. Taşlar arasındaki farkları <a href="/blog/mezar-icin-mermer-mi-granit-mi/">Mezar için mermer mi granit mi?</a> yazımızda ayrıntılı anlattık.</p>

<h2>2. Mezar tipi ve ölçü</h2>
<p>Tek kişilik, çift kişilik ve aile mezarları arasında kullanılan taş miktarı ve işçilik doğal olarak farklıdır. Çerçevenin tek ya da çift katlı (basamaklı) olması, baş taşının yüksekliği ve genişliği, kapaklı ya da içi çakıl dolgulu yapılması metrajı doğrudan etkiler. Mezarlık yönetiminin izin verdiği ölçüler de belirleyicidir; bu yüzden ölçüyü yerinde almak en sağlıklı yoldur.</p>

<h2>3. İşçilik ve detaylar</h2>
<ul>
<li><strong>Kenar işleme:</strong> düz, pahlı ya da yuvarlatılmış kenarlar farklı işçilik ister.</li>
<li><strong>Motif ve oyma:</strong> baş taşındaki desenler, kabartmalar ve çerçeve süslemeleri işçiliği artırır.</li>
<li><strong>Yazı:</strong> harf sayısı, yazı tipi ve yazının kazıma ya da boyalı olması fiyata yansır.</li>
<li><strong>Yüzey:</strong> parlak cilalı yüzey ile mat (honlu) yüzey arasında hem görünüm hem işçilik farkı vardır.</li>
</ul>

<h2>4. Ek parçalar</h2>
<p>Oturak (bank), çiçeklik, saksılık ve mezar çeşmesi gibi parçalar mezarı tamamlar ama her biri ayrı bir kalemdir. Özellikle oymalı çeşmeler ve tek parça oturaklar ciddi işçilik gerektirir. Teklif alırken hangi parçaların fiyata dahil olduğunu mutlaka sorun.</p>

<h2>5. Zemin, temel ve montaj</h2>
<p>Kırıkkale'de kışlar soğuk geçer; su alan zemin donup çözüldükçe taşları oynatabilir. Bu yüzden mezarın sağlam bir beton taban üzerine oturtulması, derzlerin doğru doldurulması ve suyun mezarın üstünde birikmemesi uzun ömür için şarttır. Mezarlığın konumu, araçla ulaşım ve malzemenin elle taşınması gereken mesafe de montaj maliyetini etkiler. İlçe mezarlıklarında (Yahşihan, Keskin, Delice, Sulakyurt vb.) ulaşım mesafesi fiyata eklenebilir.</p>

<h2>6. Zamanlama</h2>
<p>Bayram ve özel gün öncesinde mezarlıklarda iş yoğunluğu artar. Beton ve yapıştırıcının donma riski nedeniyle kış ortasında montaj her zaman uygun olmayabilir. İşinizi önceden planlamak hem takvim hem kalite açısından avantaj sağlar.</p>

<h2>Doğru teklif almak için ne göndermelisiniz?</h2>
<ol>
<li>Mezarlığın adı ve bulunduğu ilçe</li>
<li>Mezar tipi (tek, çift, aile) ve biliyorsanız yaklaşık ölçü</li>
<li>Beğendiğiniz taş ve model; varsa örnek fotoğraf</li>
<li>Baş taşına yazılacak metin</li>
<li>Yerin şu anki durumunun fotoğrafı (toprak, eski mezar, çerçeve)</li>
</ol>
<p>Bu bilgileri WhatsApp'tan gönderirseniz ön bilgiyi hızlıca verebiliriz. Hasbey Karo Mermer olarak Kırıkkale merkez ve ilçelerinde ölçüyü yerinde alıyor, imalat ve montajı kendi ekibimizle yapıyoruz. Yaptığımız işlere <a href="/kirikkale-mezar-yapimi/">mezar yapımı</a> ve <a href="/projeler/">projeler</a> sayfalarından bakabilirsiniz.</p>

<h2>Sık sorulan sorular</h2>
<h3>Mezar yapımı ne kadar sürer?</h3>
<p>Süre; taş seçimine, yazı ve motif işçiliğine ve mezarlığın durumuna göre değişir. Net süreyi ölçü alındıktan ve model netleştikten sonra bildiririz.</p>
<h3>Eski mezar yenilenebilir mi?</h3>
<p>Evet. Mevcut mezar sökülüp yerine yenisi yapılabilir ya da yalnızca baş taşı, kapak veya çerçeve yenilenebilir. Hangisinin uygun olduğu eski mezarın durumuna bağlıdır.</p>
<h3>Mezar taşına ne yazılabilir?</h3>
<p>Genellikle ad soyad, doğum ve vefat tarihleri, baba adı ya da memleket bilgisi ve kısa bir dua yazılır. Yazının uzunluğu ve yazı tipi hem görünümü hem işçiliği etkiler.</p>`,
  },
  {
    slug: 'mezar-icin-mermer-mi-granit-mi',
    title: 'Mezar İçin Mermer mi Granit mi? Farkları ve Seçim Rehberi',
    seoTitle: 'Mezar İçin Mermer mi Granit mi? Farkları | Hasbey Mermer',
    description: 'Mezar yaptırırken mermer mi granit mi seçilmeli? Dayanıklılık, görünüm, bakım ve Kırıkkale ikliminde uzun ömür açısından iki taşın karşılaştırması.',
    category: 'Mezar',
    image: { photo: 'granit' },
    services: ['kirikkale-mezar-yapimi'],
    related: ['kirikkale-mezar-fiyatlari-neye-gore-belirlenir', 'mermer-bakimi-ve-temizligi', 'traverten-nedir-ozellikleri-ve-kullanim-alanlari'],
    excerpt: 'İki taşın oluşumu, dayanıklılığı, bakımı ve görünümü. Karasal iklimde hangisi daha uzun ömürlü?',
    body: `
<p>Mezar taşı seçerken en çok karşılaştırılan iki malzeme mermer ve granittir. İkisi de doğal taştır, ikisi de güzel görünür; ama oluşumları, dayanıklılıkları ve bakım ihtiyaçları farklıdır. Doğru seçim; bütçeye, istenen görünüme ve mezarın bulunduğu yerin koşullarına göre yapılmalıdır.</p>

<h2>Mermer nedir?</h2>
<p>Mermer, kireç taşının yerin derinliklerinde ısı ve basınçla dönüşmesiyle oluşan bir taştır; ana minerali kalsittir. Beyaz, gri, bej ve damarlı türleri vardır. Kolay işlendiği için oyma, profil ve yazı işçiliğine çok uygundur; bu yüzden geleneksel mezar modellerinde en sık kullanılan taştır.</p>
<p>Kalsit asitlerle tepkimeye girdiği için mermer; asit yağmuru, kuş pisliği ve bazı temizlik maddeleri karşısında zamanla matlaşabilir. Açık havada yıllar içinde cilasını kaybetmesi normaldir; düzenli bakım ve gerektiğinde yeniden silim ile ilk günkü görünümüne yaklaştırılabilir.</p>

<h2>Granit nedir?</h2>
<p>Granit, magmanın yerin derinliklerinde yavaşça soğumasıyla oluşan magmatik bir taştır; kuvars, feldspat ve mika gibi sert minerallerden oluşur. Bu yüzden mermerden çok daha serttir, çizilmeye, aşınmaya ve asitlere karşı dayanıklıdır. Cilası uzun yıllar korunur; siyah, gri ve kırmızı tonlarda bulunur.</p>
<p>Sertliği aynı zamanda işçiliği zorlaştırır: kesim, oyma ve yazı daha fazla emek ve uygun ekipman ister. Bu da granit mezarların genellikle daha yüksek fiyatlı olmasının ana nedenidir.</p>

<h2>Karşılaştırma</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th scope="col">Özellik</th><th scope="col">Mermer</th><th scope="col">Granit</th></tr></thead>
<tbody>
<tr><th scope="row">Görünüm</th><td>Yumuşak damarlar, aydınlık tonlar</td><td>Kristalli, benekli ya da düz koyu tonlar</td></tr>
<tr><th scope="row">Sertlik</th><td>Orta; çizilebilir</td><td>Çok yüksek</td></tr>
<tr><th scope="row">Dış ortamda dayanım</th><td>Zamanla matlaşabilir, bakım ister</td><td>Cilasını uzun süre korur</td></tr>
<tr><th scope="row">İşçilik</th><td>Oyma ve motife çok uygun</td><td>Daha zahmetli</td></tr>
<tr><th scope="row">Fiyat</th><td>Genellikle daha ekonomik</td><td>Genellikle daha yüksek</td></tr>
</tbody></table></div>

<h2>Kırıkkale iklimi ne anlama gelir?</h2>
<p>Kırıkkale karasal iklime sahiptir: kışlar soğuk ve donlu, yazlar sıcak ve kurudur. Taşın içine işleyen su donduğunda genleşir; bu döngü yıllar içinde yüzeyde aşınmaya ve küçük çatlaklara yol açabilir. Su emmesi düşük olan granit bu koşullarda avantajlıdır. Mermer tercih edilecekse kaliteli, çatlaksız plaka seçmek, yüzeyi su itici koruyucuyla (emprenye) korumak ve mezarın üstünde su birikmesini önleyecek eğimi vermek önemlidir.</p>

<h2>Hangisini seçmelisiniz?</h2>
<ul>
<li><strong>Bütçe öncelikliyse</strong> ve aydınlık, geleneksel bir görünüm isteniyorsa mermer iyi bir seçimdir.</li>
<li><strong>En az bakım ve en uzun ömür</strong> isteniyorsa granit öne çıkar.</li>
<li><strong>İkisini birleştirmek</strong> de mümkündür: örneğin çerçeve mermer, baş taşı ve kapak granit yapılabilir.</li>
<li>Sıcak tonlar ve doğal doku arayanlar için <a href="/blog/traverten-nedir-ozellikleri-ve-kullanim-alanlari/">traverten</a> de değerlendirilebilir.</li>
</ul>
<p>Taşları yakından görmek için koleksiyonumuzdaki <a href="/koleksiyon/beyaz-mermer/">beyaz mermer</a>, <a href="/koleksiyon/gri-mermer/">gri mermer</a> ve <a href="/koleksiyon/siyah-granit/">siyah granit</a> sayfalarına bakabilirsiniz. Kırıkkale'de mezar yapımı için <a href="/kirikkale-mezar-yapimi/">hizmet sayfamızdan</a> bilgi alabilir ya da bizi arayabilirsiniz.</p>

<h2>Sık sorulan sorular</h2>
<h3>Granit mezar hiç bakım istemez mi?</h3>
<p>Az bakım ister ama bakımsız da bırakılmamalıdır. Toz, yosun ve kuş pisliği yumuşak bir bez ve suyla temizlenmeli, derzler zaman zaman kontrol edilmelidir.</p>
<h3>Mermer mezar ne kadar dayanır?</h3>
<p>Doğru temel, kaliteli plaka ve düzenli bakımla uzun yıllar kullanılır. Yüzeyde zamanla oluşan matlık, silim ve cila ile giderilebilir.</p>`,
  },
  {
    slug: 'mutfak-tezgahi-icin-kuvars-mi-mermer-mi',
    title: 'Mutfak Tezgâhı İçin Kuvars mı Mermer mi?',
    seoTitle: 'Mutfak Tezgâhı İçin Kuvars mı Mermer mi? | Hasbey Mermer',
    description: "Mutfak tezgâhında kuvars, mermer ve granitin farkları: leke, çizilme, sıcağa dayanım, bakım ve görünüm. Kırıkkale'de tezgâh seçmeden önce okuyun.",
    category: 'Mutfak',
    image: { px: 'mutfak-tezgah' },
    imageAlt: 'Örnek uygulama: mermer mutfak tezgâhı ve tezgâh arası',
    services: ['kirikkale-mutfak-tezgahi'],
    related: ['mutfak-tezgahi-olcusu-nasil-alinir', 'mermer-bakimi-ve-temizligi', 'mezar-icin-mermer-mi-granit-mi'],
    excerpt: 'Leke, çizilme, sıcak tencere ve bakım açısından kuvars, mermer ve granit tezgâhların karşılaştırması.',
    body: `
<p>Mutfak tezgâhı her gün kesilen, dökülen, ısıtılan ve silinen bir yüzeydir. Bu yüzden seçimi yalnızca görünüme göre yapmak, birkaç yıl sonra pişmanlık yaratabilir. En çok tercih edilen üç malzeme kuvars, doğal mermer ve granittir. Aşağıda bu üçünü günlük kullanım açısından karşılaştırıyoruz.</p>

<h2>Doğal mermer tezgâh</h2>
<p>Mermerin damarları her plakada farklıdır; hiçbir tezgâh bir diğerinin aynısı olmaz. Bu doğallık mermeri özellikle ada tezgâhlarda ve şık mutfaklarda vazgeçilmez kılar. Ancak mermer gözenekli bir taştır: kahve, şarap ya da yağ gibi sıvılar uzun süre kalırsa iz bırakabilir. Ana minerali kalsit olduğu için limon suyu, sirke ve domates gibi asitli gıdalar yüzeyde mat lekeler oluşturabilir. Mermer tezgâh seçenler için düzenli emprenye ve dikkatli kullanım şarttır.</p>

<h2>Kuvars tezgâh</h2>
<p>Kuvars yüzeyler, ağırlıkça büyük kısmı doğal kuvars kırığından oluşan ve reçineyle preslenen levhalardır. Gözeneksiz oldukları için leke tutmazlar, bakteri barındırmazlar ve cila ya da emprenye gerektirmezler. Mermer görünümlü damarlı modellerden düz renklere kadar çok geniş seçenek vardır.</p>
<p>Kuvarsın dikkat edilmesi gereken tek konusu sıcaktır: içindeki reçine nedeniyle ocaktan yeni inmiş tencere doğrudan yüzeye konmamalı, nihale kullanılmalıdır. Güneş ışığına sürekli maruz kalan dış mekânlarda renk değişimi olabileceği için kuvars iç mekân malzemesi olarak düşünülmelidir.</p>

<h2>Granit tezgâh</h2>
<p>Granit sert, ısıya dayanıklı ve çizilmeye karşı güçlü bir doğal taştır. Yoğun kullanılan mutfaklarda uzun ömürlüdür. Desen seçenekleri kuvarsa göre daha sınırlıdır; kristalli, benekli bir görünümü vardır.</p>

<h2>Karşılaştırma</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th scope="col"></th><th scope="col">Kuvars</th><th scope="col">Mermer</th><th scope="col">Granit</th></tr></thead>
<tbody>
<tr><th scope="row">Leke</th><td>Tutmaz</td><td>Tutabilir</td><td>Az tutar</td></tr>
<tr><th scope="row">Asitli gıdalar</td><td>Etkilenmez</td><td>Matlaşabilir</td><td>Etkilenmez</td></tr>
<tr><th scope="row">Sıcak tencere</th><td>Nihale şart</td><td>Dayanıklı</td><td>Dayanıklı</td></tr>
<tr><th scope="row">Bakım</th><td>Su ve sabun</td><td>Emprenye ister</td><td>Az bakım</td></tr>
<tr><th scope="row">Görünüm</th><td>Tutarlı, çok seçenek</td><td>Eşsiz damarlar</td><td>Kristalli doku</td></tr>
</tbody></table></div>

<h2>Hangisi kime uygun?</h2>
<ul>
<li><strong>Kalabalık aile, yoğun yemek:</strong> kuvars ya da granit.</li>
<li><strong>Görsel etki öncelikli, dikkatli kullanım:</strong> doğal mermer, özellikle ada tezgâhta.</li>
<li><strong>Mermer görünümü ama az bakım:</strong> mermer desenli kuvars.</li>
</ul>
<p>Coante, Calisco, Çimstone ve Maestro kataloglarından renk seçmek için <a href="/kuvars/">kuvars markaları</a> sayfamıza, doğal taşlar için <a href="/koleksiyon/">koleksiyonumuza</a> bakabilirsiniz. Kırıkkale'de ölçü, kesim ve montaj için <a href="/kirikkale-mutfak-tezgahi/">mutfak tezgâhı</a> sayfamızdan bilgi alın. Ölçünün nasıl alındığını merak ediyorsanız <a href="/blog/mutfak-tezgahi-olcusu-nasil-alinir/">bu yazımıza</a> göz atın.</p>

<h2>Sık sorulan sorular</h2>
<h3>Kuvars tezgâhta bıçakla doğrudan kesim yapılır mı?</h3>
<p>Kuvars çok serttir ama kesme tahtası kullanmak hem tezgâhı hem bıçağı korur. Aynı öneri mermer ve granit için de geçerlidir.</p>
<h3>Mermer tezgâhtaki mat leke geçer mi?</h3>
<p>Asitin oluşturduğu matlık bir aşınmadır; temizlikle değil, yüzeyin yeniden silinip cilalanmasıyla giderilir.</p>`,
  },
  {
    slug: 'traverten-nedir-ozellikleri-ve-kullanim-alanlari',
    title: 'Traverten Nedir? Özellikleri ve Kullanım Alanları',
    seoTitle: 'Traverten Nedir? Özellikleri ve Kullanım Alanları | Hasbey',
    description: 'Traverten nasıl oluşur, dolgulu ve dolgusuz traverten farkı, yüzey seçenekleri ve mezar, zemin, cephe ve bahçede kullanımı. Bakım ve dış mekân önerileri.',
    category: 'Doğal taş',
    image: { photo: 'traverten' },
    services: ['kirikkale-mezar-yapimi', 'kirikkale-andezit-bazalt-tas-kaplama'],
    related: ['mezar-icin-mermer-mi-granit-mi', 'mermer-bakimi-ve-temizligi', 'andezit-ve-bazalt-dis-mekan-dogal-tas'],
    excerpt: 'Gözenekli yapısı, sıcak tonları ve yüzey seçenekleriyle travertenin nerede, nasıl kullanıldığı.',
    body: `
<p>Traverten, sıcak ve kireçli su kaynaklarından çökelen kalsiyum karbonatın zamanla taşlaşmasıyla oluşan doğal bir taştır. Bej, krem, kahve ve açık sarı tonları, yüzeyindeki küçük boşluklarla birlikte ona tanıdık, sıcak bir görünüm verir. Türkiye önemli traverten üreticilerinden biridir; Denizli bölgesi bu taşla özdeşleşmiştir.</p>

<h2>Travertenin özellikleri</h2>
<ul>
<li><strong>Gözenekli yapı:</strong> oluşum sırasında kalan gaz kabarcıkları taşın içinde küçük boşluklar bırakır. Bu boşluklar travertenin karakteridir.</li>
<li><strong>Sıcak tonlar:</strong> doğal toprak renkleri iç ve dış mekânda kolay uyum sağlar.</li>
<li><strong>Serin yüzey:</strong> açık renkli traverten güneşte koyu taşlar kadar ısınmaz; havuz kenarı ve teraslarda bu yüzden sevilir.</li>
<li><strong>İşlenebilirlik:</strong> kesmesi ve şekillendirmesi görece kolaydır.</li>
</ul>

<h2>Dolgulu ve dolgusuz traverten</h2>
<p>Yüzeydeki boşluklar fabrikada renkli bir dolgu malzemesiyle kapatılırsa <strong>dolgulu traverten</strong> elde edilir; daha düzgün, temizlenmesi kolay bir yüzeydir ve iç mekân zeminleri, tezgâhlar ve mezar kapakları için uygundur. Boşlukları açık bırakılan <strong>dolgusuz traverten</strong> ise daha doğal ve rustik görünür; dış mekânda kaymazlık sağlar ama boşluklarda kir ve su birikebileceği için düzenli temizlik ister.</p>

<h2>Yüzey seçenekleri</h2>
<ul>
<li><strong>Cilalı:</strong> parlak, damarları belirgin; iç mekân için.</li>
<li><strong>Honlu (mat):</strong> parlaklığı alınmış, ipeksi yüzey; zemin ve mezarda yaygın.</li>
<li><strong>Eskitme (tamburlu):</strong> kenarları yumuşatılmış, antik görünümlü; bahçe ve teraslarda.</li>
<li><strong>Fırçalı:</strong> hafif dokulu, kaymaz yüzey; dış mekânda.</li>
</ul>

<h2>Nerelerde kullanılır?</h2>
<p>Traverten; mezar ve aile mezarı çerçevelerinde, iç ve dış zemin kaplamalarında, merdiven basamaklarında, banyo duvar ve zeminlerinde, havuz kenarlarında ve bina cephelerinde kullanılır. Kırıkkale'de yaptığımız <a href="/kirikkale-mezar-yapimi/">traverten aile mezarı</a> örneğini <a href="/projeler/">projeler</a> sayfamızda görebilirsiniz.</p>

<h2>Dış mekânda dikkat edilmesi gerekenler</h2>
<p>Kırıkkale gibi kışı donlu geçen yerlerde travertenin içine su girmesi ve donması yüzeyde dökülmelere yol açabilir. Bu yüzden dış mekânda yeterli kalınlıkta plaka kullanmak, suyun birikmeyeceği eğimi vermek ve yüzeyi su itici bir koruyucuyla (emprenye) korumak önemlidir. Dolgulu traverten dışarıda kullanılacaksa dolgunun durumu yıllar içinde kontrol edilmelidir.</p>

<h2>Bakım</h2>
<p>Traverten de mermer gibi kalsiyum karbonattan oluştuğu için asitli temizlik maddelerine (sirke, limon, kireç sökücü) duyarlıdır. Ilık su ve pH nötr bir temizleyici yeterlidir. Ayrıntılı öneriler için <a href="/blog/mermer-bakimi-ve-temizligi/">mermer bakımı</a> yazımıza bakabilirsiniz. Traverten renk ve yüzey örnekleri için <a href="/koleksiyon/traverten/">traverten sayfamızı</a> ziyaret edin.</p>

<h2>Sık sorulan sorular</h2>
<h3>Traverten mezar yapımında kullanılır mı?</h3>
<p>Evet. Sıcak tonları ve kolay işlenmesi nedeniyle özellikle aile mezarlarında tercih edilir. Dış ortamda emprenye ve düzenli temizlik taşın ömrünü uzatır.</p>
<h3>Traverten mi mermer mi?</h3>
<p>İkisi de kalsiyum karbonattan oluşur ve benzer bakım ister. Mermer daha yoğundur ve cilaya daha uygundur; traverten gözenekli yapısı ve toprak tonlarıyla daha sıcak, doğal bir görünüm verir.</p>
<h3>Traverten donda çatlar mı?</h3>
<p>Su emen her doğal taş gibi donma ve çözülme döngüsünden etkilenebilir. Yeterli plaka kalınlığı, suyu uzaklaştıran eğim ve emprenye bu riski önemli ölçüde azaltır.</p>`,
  },
  {
    slug: 'karo-nedir-dis-mekan-karo-doseme-rehberi',
    title: 'Karo Nedir? Bahçe ve Dış Mekânda Karo Döşeme Rehberi',
    seoTitle: 'Karo Nedir? Dış Mekânda Karo Döşeme Rehberi | Hasbey Mermer',
    description: 'Beton karo, mozaik karo ve mermer karo farkları; bahçe, teras ve kaldırımda karo döşemenin adımları, eğim, derz ve bordür taşı. Kırıkkale için öneriler.',
    category: 'Karo',
    image: { photo: 'karo' },
    services: ['kirikkale-karo-bordur-tasi'],
    related: ['andezit-ve-bazalt-dis-mekan-dogal-tas', 'mermer-basamak-ve-merdiven-olculeri', 'traverten-nedir-ozellikleri-ve-kullanim-alanlari'],
    excerpt: 'Karo çeşitleri, dış mekânda döşeme adımları, eğim ve derz; karo ile kilit parke arasındaki fark.',
    body: `
<p>Karo, zemin ve duvar kaplamada kullanılan, genellikle kare ya da dikdörtgen biçimli döşeme plakasıdır. Günlük dilde en çok bahçe, avlu, teras ve kaldırımlarda kullanılan dış mekân karoları akla gelir. Doğru seçilip doğru döşendiğinde yıllarca sorunsuz kullanılan, temizlemesi kolay bir zemin sağlar.</p>

<h2>Karo çeşitleri</h2>
<ul>
<li><strong>Beton (presli) karo:</strong> çimento, kum ve agrega karışımının kalıpta preslenmesiyle üretilir. Renkli, desenli ve kabartmalı modelleri vardır; dış mekânın en yaygın karosudur.</li>
<li><strong>Mozaik karo:</strong> yüzeyinde mermer ya da granit kırıkları bulunan, taşlı bir görünüm veren karodur; silinerek ya da kumlanarak bitirilir.</li>
<li><strong>Mermer ve granit karo:</strong> doğal taşın belirli ölçülerde kesilmesiyle elde edilir; iç mekân zeminleri, girişler ve merdiven sahanlıklarında kullanılır.</li>
</ul>
<p>Dükkânımızın önündeki numunelerde olduğu gibi aynı karonun farklı renk ve yüzey desenleri bir arada kullanılarak zeminde şerit, çerçeve ya da satranç düzeni oluşturulabilir.</p>

<h2>Dış mekânda karo döşeme adımları</h2>
<ol>
<li><strong>Zemin hazırlığı:</strong> bitkisel toprak alınır, zemin kazılır ve sıkıştırılır. Zayıf zemin, ileride çökme ve kırılmanın en sık nedenidir.</li>
<li><strong>Alt yapı:</strong> kullanım yüküne göre sıkıştırılmış mıcır üzerine beton şap dökülür. Araç girecek alanlarda alt yapı daha güçlü yapılır.</li>
<li><strong>Eğim:</strong> yağmur suyunun birikmemesi için yüzeye genellikle yüzde 1–2 civarında eğim verilir ve su bir gidere ya da toprağa yönlendirilir.</li>
<li><strong>Döşeme:</strong> karolar harç yatağına aynı kotta yerleştirilir, lastik tokmakla oturtulur.</li>
<li><strong>Derz:</strong> karolar arası derz malzemesiyle doldurulur; derz, yüzeyin genleşip büzülmesine olanak tanır.</li>
<li><strong>Kenar:</strong> alan <a href="/kirikkale-karo-bordur-tasi/">bordür taşı</a> ile çevrilerek karoların yanlara kayması önlenir.</li>
</ol>

<h2>Kırıkkale'de neden eğim ve derz bu kadar önemli?</h2>
<p>Kışın donan su genleşir. Karonun altında ya da derzlerde biriken su, donma çözülme döngüsünde karoları kaldırabilir, çatlatabilir. Doğru eğim, sağlam alt yapı ve iyi doldurulmuş derz, karasal iklimde uzun ömürlü bir zeminin üç temel şartıdır. Yağışta kayma riskine karşı dış mekânda pürüzlü, kaymaz yüzeyli karo seçilmelidir.</p>

<h2>Karo mu, kilit parke mi?</h2>
<p>Kilit parke taşları birbirine geçecek biçimde kum yatağa döşenir ve araç trafiğine çok dayanıklıdır; otopark ve yollarda öne çıkar. Karo ise daha geniş renk ve desen seçeneği sunar, düz ve temiz bir yüzey verir; bahçe, teras, avlu ve yürüme yollarında daha estetik bir sonuç sağlar. Seçimi alanın kullanımına göre yapmak gerekir.</p>

<p>Kırıkkale merkez ve ilçelerinde karo imalatı, döşeme ve bordür işleri için <a href="/kirikkale-karo-bordur-tasi/">karo ve bordür taşı</a> sayfamıza bakabilir, alanın fotoğrafını ve yaklaşık ölçüsünü WhatsApp'tan gönderebilirsiniz. Doğal taş kaplama düşünüyorsanız <a href="/blog/andezit-ve-bazalt-dis-mekan-dogal-tas/">andezit ve bazalt</a> yazımız da işinize yarayabilir.</p>

<h2>Sık sorulan sorular</h2>
<h3>Karo döşendikten ne kadar sonra üzerine basılabilir?</h3>
<p>Harcın ve derzin prizini alması gerekir. Bekleme süresi kullanılan malzemeye ve havaya bağlıdır; soğuk ve nemli havada uzar. Döşemeyi yapan ekibin söylediği süreye uymak gerekir.</p>
<h3>Kışın dış mekâna karo döşenir mi?</h3>
<p>Harç ve betonun donmaması gerekir; don beklenen günlerde dış mekân döşemesi önerilmez. Kırıkkale'de bu yüzden dış mekân işleri çoğunlukla ilkbahar ile sonbahar arasında planlanır.</p>
<h3>Bordür taşı neden gerekli?</h3>
<p>Döşemenin kenarlarını sabitler, karoların yana kaymasını ve kenarların kırılmasını önler. Çim, toprak ve döşeme arasında temiz bir sınır da oluşturur.</p>`,
  },
  {
    slug: 'mermer-basamak-ve-merdiven-olculeri',
    title: 'Mermer Basamak ve Merdiven Ölçüleri: Rıht, Basamak ve Kalınlık',
    seoTitle: 'Mermer Basamak ve Merdiven Ölçüleri | Hasbey Karo Mermer',
    description: 'Rahat bir merdiven için rıht ve basamak ölçüleri, mermer kalınlığı, basamak burnu ve dış merdivende kaymazlık. Ölçü alırken dikkat edilmesi gerekenler.',
    category: 'Basamak',
    image: { photo: 'merdiven' },
    services: ['kirikkale-basamak-merdiven-mermer'],
    related: ['andezit-ve-bazalt-dis-mekan-dogal-tas', 'mermer-bakimi-ve-temizligi', 'karo-nedir-dis-mekan-karo-doseme-rehberi'],
    excerpt: 'Rıht yüksekliği, basamak derinliği, mermer kalınlığı ve kaymaz yüzey: rahat ve güvenli merdivenin ölçüleri.',
    body: `
<p>Merdiven, bir binada en çok kullanılan ve en çok yıpranan yerlerden biridir. Mermer kaplama hem şık hem dayanıklı bir çözümdür; ama rahat ve güvenli bir merdiven için malzeme kadar ölçüler de önemlidir. Bu yazıda merdiven terimlerini, yaygın ölçüleri ve mermer basamak yaptırırken dikkat edilmesi gerekenleri özetliyoruz.</p>

<h2>Temel terimler</h2>
<ul>
<li><strong>Basamak:</strong> ayağın bastığı yatay yüzey.</li>
<li><strong>Rıht:</strong> iki basamak arasındaki dikey yüzey.</li>
<li><strong>Basamak burnu:</strong> basamağın rıhtın önüne taşan kenarı.</li>
<li><strong>Sahanlık:</strong> merdiven kolları arasındaki düz dinlenme alanı.</li>
<li><strong>Süpürgelik ve küpeşte:</strong> duvar dibindeki şerit ve korkuluk üstü.</li>
</ul>

<h2>Rahat bir merdivenin ölçüleri</h2>
<p>Konutlarda rıht yüksekliği genellikle 15–18 cm, basamak derinliği ise 26–30 cm arasında tutulur. Yaygın bir pratik kural, iki rıht yüksekliği ile bir basamak derinliğinin toplamının 60–64 cm civarında olmasıdır. Örneğin 17 cm rıht ve 28 cm basamak bu aralığa denk gelir. Rıhtların hepsinin aynı yükseklikte olması da en az ölçü kadar önemlidir; tek bir farklı basamak bile takılıp düşme riskini artırır.</p>

<h2>Mermer kalınlığı ve basamak burnu</h2>
<p>Mermer basamaklarda yaygın uygulama, basamak için yaklaşık 3 cm, rıht için 2 cm kalınlıkta plaka kullanmaktır. Basamağın önü genellikle 2–3 cm kadar rıhtın önüne taşırılır; bu burun hem görünümü güzelleştirir hem ayağa daha geniş basma alanı verir. Kenar profili düz, pahlı ya da yarım yuvarlak yapılabilir; yuvarlatılmış kenarlar darbelere karşı daha dayanıklıdır.</p>

<h2>Dış merdivenlerde güvenlik</h2>
<p>Bina girişleri ve bahçe merdivenleri yağmur, kar ve buza maruz kalır. Bu yüzden dışarıda parlak cilalı yüzey yerine honlu, kumlanmış ya da fırçalanmış kaymaz yüzey tercih edilmeli; gerekirse basamak önüne kaydırmaz kanal açılmalıdır. Donlu kışlarda su emmesi düşük taşlar (granit, andezit, bazalt) dış merdivenlerde avantajlıdır. Basamaklara suyun önden akacağı hafif bir eğim verilmesi buzlanmayı azaltır.</p>

<h2>Ölçü alırken dikkat</h2>
<p>Beton merdivenlerde basamaklar çoğu zaman birbirinin tam aynısı değildir. Bu yüzden her basamak ve rıht ayrı ayrı ölçülmeli, plakalar buna göre kesilmelidir. Sıva, şap ve yapıştırıcı kalınlığı da hesaba katılmalıdır; aksi halde ilk ya da son basamak diğerlerinden farklı yükseklikte kalabilir.</p>

<p>Kırıkkale'de konut, site ve iş yeri merdivenleri için mermer, granit ve andezit basamak uygulamalarımızı <a href="/kirikkale-basamak-merdiven-mermer/">basamak ve merdiven</a> sayfamızda bulabilirsiniz. Yahşihan'da yaptığımız dış merdiven örneği <a href="/projeler/">projeler</a> sayfamızda.</p>

<h2>Sık sorulan sorular</h2>
<h3>Mermer merdiven kaygan olur mu?</h3>
<p>Cilalı mermer ıslakken kayganlaşabilir. İç merdivenlerde mat (honlu) yüzey, dış merdivenlerde kaymaz yüzey ve kaydırmaz kanal bu riski azaltır.</p>
<h3>Eski merdivenin üstüne mermer kaplanabilir mi?</h3>
<p>Zemin sağlamsa çoğu zaman evet; ancak eklenen kalınlık ilk ve son basamağın yüksekliğini değiştirir. Bu yüzden yerinde ölçü ve kot kontrolü şarttır.</p>`,
  },
  {
    slug: 'mermer-bakimi-ve-temizligi',
    title: 'Mermer Bakımı ve Temizliği: Leke, Cila ve Emprenye',
    seoTitle: 'Mermer Bakımı ve Temizliği: Leke, Cila, Emprenye | Hasbey',
    description: 'Mermer nasıl temizlenir, hangi maddeler zarar verir, leke nasıl çıkar, emprenye ne zaman yapılır? Tezgâh, zemin ve mezar taşı için bakım önerileri.',
    category: 'Bakım',
    image: { px: 'banyo-beyaz' },
    imageAlt: 'Örnek uygulama: beyaz mermer duvar ve siyah mermer lavabo tezgâhı',
    services: ['kirikkale-mutfak-tezgahi', 'kirikkale-mezar-yapimi'],
    related: ['mutfak-tezgahi-icin-kuvars-mi-mermer-mi', 'mezar-icin-mermer-mi-granit-mi', 'traverten-nedir-ozellikleri-ve-kullanim-alanlari'],
    excerpt: 'Günlük temizlik, zarar veren maddeler, leke çıkarma, emprenye ve cila: mermerin uzun ömrü için.',
    body: `
<p>Mermer doğru bakımla onlarca yıl güzelliğini korur. Bakımın temel kuralı basittir: mermer kalsitten oluştuğu için asitle ve aşındırıcılarla tanışmamalıdır. Aşağıdaki öneriler tezgâh, zemin, banyo ve mezar taşı için geçerlidir; traverten de aynı ailedendir ve aynı bakımı ister.</p>

<h2>Günlük temizlik</h2>
<ul>
<li>Ilık su ve pH nötr (asidik ya da bazik olmayan) bir temizleyici kullanın.</li>
<li>Yumuşak bir bez ya da mikrofiber tercih edin; tel ve sert sünger çizer.</li>
<li>Temizlikten sonra yüzeyi kurulayın; kuruyan su kireç izi bırakabilir.</li>
<li>Dökülen sıvıyı beklemeden silin; özellikle kahve, çay, şarap ve meyve suyu.</li>
</ul>

<h2>Mermere zarar veren maddeler</h2>
<p>Sirke, limon suyu, kireç sökücü ve asit içeren banyo temizleyicileri mermerin yüzeyinde kalıcı matlık oluşturur. Çamaşır suyu ve çözücüler de yüzeye ve emprenyeye zarar verebilir. Toz deterjan ve krem temizleyiciler aşındırıcıdır. "Doğal" temizlik önerilerindeki sirkeli karışımlar mermer için uygun değildir.</p>

<h2>Leke nasıl çıkar?</h2>
<p><strong>Yağ lekesi:</strong> yağ taşın gözeneklerine işler. Lekenin üstüne emici bir toz (örneğin talk pudrası) serilip bir süre bekletilerek yağın çekilmesi denenebilir. <strong>Kahve, çay ve meyve lekesi:</strong> çoğunlukla hemen silinirse iz kalmaz; kalan izler için taşa uygun leke çıkarıcılar kullanılmalıdır. <strong>Mat leke (asit izi):</strong> bu bir leke değil, yüzeyin aşınmasıdır; temizlikle geçmez, silim ve cila ile giderilir. Emin olmadığınız bir ürünü önce görünmeyen bir köşede deneyin.</p>

<h2>Emprenye (su itici koruma)</h2>
<p>Emprenye, taşın gözeneklerine nüfuz eden ve suyun ve lekenin içeri işlemesini yavaşlatan koruyucudur. Taşın görünümünü değiştirmez. Kullanıma göre, genellikle yılda bir ya da su damlası yüzeyde boncuklanmayıp emilmeye başladığında yenilenir. Mutfak tezgâhı gibi yoğun kullanılan yüzeylerde daha sık gerekebilir.</p>

<h2>Cila ve silim</h2>
<p>Zamanla matlaşan ya da çizilen mermer, uygun makinelerle silinip cilalanarak yenilenebilir. Bu işlem birkaç milimetrelik değil, çok ince bir yüzey tabakasını alır ve taşa ilk günkü parlaklığına yakın bir görünüm kazandırır.</p>

<h2>Mezar taşı bakımı</h2>
<p>Dış ortamdaki mermer; yağmur, toz, yosun ve kuş pisliğine maruz kalır. Yılda birkaç kez yumuşak fırça ve suyla temizlik, asitli ürünlerden kaçınmak ve kış öncesinde derzleri kontrol etmek yeterlidir. Granit mezarlar daha az bakım ister; farklar için <a href="/blog/mezar-icin-mermer-mi-granit-mi/">mermer mi granit mi</a> yazımıza bakabilirsiniz.</p>

<h2>Kuvars ve granit için kısa not</h2>
<p>Kuvars yüzeyler gözeneksizdir; emprenye istemez, su ve sabunla temizlenir, yalnızca sıcak tencereye karşı nihale kullanılmalıdır. Granit de az bakım ister. Mutfak için malzeme seçiyorsanız <a href="/blog/mutfak-tezgahi-icin-kuvars-mi-mermer-mi/">kuvars mı mermer mi</a> yazımız yardımcı olur. Taş seçenekleri için <a href="/koleksiyon/">koleksiyonumuza</a> ve <a href="/kuvars/">kuvars markalarına</a> göz atabilirsiniz.</p>

<h2>Sık sorulan sorular</h2>
<h3>Mermere sirkeyle temizlik yapılır mı?</h3>
<p>Hayır. Sirke asittir; mermer ve travertenin yüzeyini aşındırır ve kalıcı mat lekeler bırakır.</p>
<h3>Emprenyenin yenilenmesi gerektiğini nasıl anlarım?</h3>
<p>Yüzeye birkaç damla su damlatın. Su boncuk gibi durmuyor, birkaç dakika içinde emilip koyu bir iz bırakıyorsa koruyucunun yenilenme zamanı gelmiştir.</p>
<h3>Mermer zemin ne sıklıkla cilalanmalı?</h3>
<p>Kullanım yoğunluğuna bağlıdır. Günlük bakım doğru yapılırsa silim ve cila yıllar arayla gerekir; giriş ve koridor gibi yoğun geçilen yerlerde daha sık gerekebilir.</p>`,
  },
  {
    slug: 'andezit-ve-bazalt-dis-mekan-dogal-tas',
    title: 'Andezit ve Bazalt: Dış Mekânda Doğal Taş Seçimi',
    seoTitle: 'Andezit ve Bazalt: Dış Mekânda Doğal Taş Seçimi | Hasbey',
    description: 'Andezit ve bazalt nedir, farkları neler? Bahçe yolu, merdiven, havuz kenarı ve cephede dona dayanıklı, kaymaz doğal taş seçimi ve döşeme önerileri.',
    category: 'Doğal taş',
    image: { px: 'bazalt-uygulama' },
    imageAlt: 'Örnek uygulama: doğal taş bahçe merdiveni ve zemin',
    services: ['kirikkale-andezit-bazalt-tas-kaplama'],
    related: ['karo-nedir-dis-mekan-karo-doseme-rehberi', 'mermer-basamak-ve-merdiven-olculeri', 'traverten-nedir-ozellikleri-ve-kullanim-alanlari'],
    excerpt: 'Volkanik iki taşın özellikleri, yüzey seçenekleri ve bahçe, merdiven, havuz kenarında kullanımı.',
    body: `
<p>Bahçe yolu, teras, dış merdiven ya da havuz kenarı gibi dış mekânlarda kullanılacak taşın en önemli özellikleri dona dayanıklılık, kaymazlık ve aşınmaya karşı güçtür. Bu üç konuda öne çıkan iki volkanik taş andezit ve bazalttır. İkisi de lavın soğumasıyla oluşur ama görünüm ve kullanım açısından farklıdır.</p>

<h2>Andezit</h2>
<p>Andezit, gri, pembe, bej ve kahve tonlarında bulunan volkanik bir taştır. İç Anadolu'da yaygın olarak çıkarılır ve halk arasında "Ankara taşı" olarak da bilinir. Doğal yüzeyi hafif pürüzlü olduğu için yağmurda kaymaz; dona ve aşınmaya karşı dayanıklıdır. Bu yüzden kaldırımlar, meydanlar, bahçe yolları, dış merdivenler ve bina cepheleri için klasik bir seçimdir.</p>

<h2>Bazalt</h2>
<p>Bazalt koyu gri ile siyah arasında renkleri olan, çok yoğun ve sert bir volkanik taştır. Su emmesi düşüktür ve uzun ömürlüdür. Modern peyzajda koyu rengiyle bitkilerle ve açık renkli taşlarla güçlü bir kontrast oluşturur. Yüzeyine uygulanan patinato işlemi taşa eskitilmiş, hafif dokulu bir görünüm ve kaymazlık kazandırır; <a href="/koleksiyon/patinatolu-bazalt/">patinatolu bazalt</a> bu yüzden dış mekânda sevilir.</p>

<h2>Yüzey seçenekleri</h2>
<ul>
<li><strong>Doğal yarma:</strong> taşın kendi yüzeyi; en rustik ve en kaymaz.</li>
<li><strong>Kumlama ya da fırçalama:</strong> düzgün ama pürüzlü yüzey; yürüme yolları ve merdivenler için.</li>
<li><strong>Patinato (eskitme):</strong> yumuşatılmış, eskitilmiş görünüm.</li>
<li><strong>Honlu:</strong> mat ve pürüzsüz; dışarıda yalnızca kayma riski olmayan yüzeylerde.</li>
</ul>

<h2>Nerelerde kullanılır?</h2>
<p>Bahçe ve site içi yollar, teras ve avlular, dış merdiven basamakları, havuz kenarları, istinat ve bahçe duvarları, bina giriş ve cepheleri. Merdivenlerde kullanılacaksa ölçü ve kaymazlık konusunda <a href="/blog/mermer-basamak-ve-merdiven-olculeri/">basamak ölçüleri</a> yazımıza bakabilirsiniz.</p>

<h2>Döşemede dikkat edilmesi gerekenler</h2>
<p>Dış mekân taşları genellikle sıkıştırılmış zemin ve beton alt yapı üzerine harçla döşenir. Kırıkkale'nin donlu kışlarında en kritik nokta sudur: yüzeye verilen eğim, iyi doldurulmuş derzler ve alt yapının suyu tutmaması taşların yerinden oynamasını önler. Taş kalınlığı, alanın kullanımına (yaya ya da araç) göre seçilmelidir.</p>

<h2>Andezit mi bazalt mı?</h2>
<ul>
<li>Açık, sıcak tonlar ve geleneksel görünüm için <strong>andezit</strong>.</li>
<li>Koyu, modern ve kontrastlı bir peyzaj için <strong>bazalt</strong>.</li>
<li>İkisi birlikte de kullanılabilir: örneğin yolun ortası andezit, kenarları bazalt.</li>
</ul>
<p>Kırıkkale'de andezit, bazalt ve doğal taş kaplama uygulamaları için <a href="/kirikkale-andezit-bazalt-tas-kaplama/">andezit ve bazalt</a> sayfamıza, taş örnekleri için <a href="/koleksiyon/andezit/">andezit</a> sayfamıza bakabilirsiniz.</p>

<h2>Sık sorulan sorular</h2>
<h3>Andezit ıslakken kayar mı?</h3>
<p>Doğal yarma, kumlanmış ya da fırçalanmış andezit pürüzlü yüzeyi sayesinde ıslakken de iyi tutuş sağlar. Cilalı ya da çok düzgün yüzeyler dış mekânda önerilmez.</p>
<h3>Havuz kenarında andezit kullanılır mı?</h3>
<p>Evet, kaymaz yüzeyi nedeniyle havuz kenarı için uygun taşlardandır. Koyu renkli taşlar güneşte daha çok ısındığı için yalın ayak dolaşılan alanlarda açık tonlar daha konforludur.</p>
<h3>Bazalt neden koyu renklidir?</h3>
<p>Bazalt demir ve magnezyumca zengin minerallerden oluşur ve lavın hızlı soğumasıyla meydana geldiği için ince taneli, koyu gri ile siyah arasında bir renk alır.</p>`,
  },
  {
    slug: 'mutfak-tezgahi-olcusu-nasil-alinir',
    title: 'Mutfak Tezgâhı Ölçüsü Nasıl Alınır? Standart Ölçüler ve Dikkat Edilecekler',
    seoTitle: 'Mutfak Tezgâhı Ölçüsü Nasıl Alınır? | Hasbey Karo Mermer',
    description: 'Mutfak tezgâhının standart yüksekliği, derinliği ve kalınlığı; eviye ve ocak kesimleri, köşe birleşimi ve ölçü alırken yapılan yaygın hatalar.',
    category: 'Mutfak',
    image: { px: 'mutfak-masa' },
    imageAlt: 'Örnek uygulama: L mutfak tezgâhı ve mermer yemek masası',
    services: ['kirikkale-mutfak-tezgahi'],
    related: ['mutfak-tezgahi-icin-kuvars-mi-mermer-mi', 'mermer-bakimi-ve-temizligi', 'mermer-basamak-ve-merdiven-olculeri'],
    excerpt: 'Tezgâh yüksekliği, derinliği, kalınlığı ve kesimler: doğru ölçünün püf noktaları ve sık yapılan hatalar.',
    body: `
<p>Taş tezgâh, mutfağın en pahalı ve en uzun ömürlü parçalarından biridir. Yanlış alınan bir ölçü; tezgâhın duvara oturmaması, ankastre ocağın sığmaması ya da birleşim yerinde göze batan bir derz demektir. Bu yazıda yaygın ölçüleri ve ölçü alırken dikkat edilmesi gerekenleri anlatıyoruz.</p>

<h2>Standart ölçüler</h2>
<ul>
<li><strong>Tezgâh yüksekliği:</strong> yerden tezgâh üstüne genellikle 85–92 cm. Kullanıcının boyuna göre ayarlanabilir.</li>
<li><strong>Derinlik:</strong> alt dolapların derinliğine göre genellikle 60–65 cm; tezgâh, dolap kapaklarının önüne 2–3 cm taşacak biçimde kesilir.</li>
<li><strong>Kalınlık:</strong> doğal mermer ve granitte yaygın olarak 2 ya da 3 cm; kuvarsta en yaygın kalınlık 2 cm'dir. Ön kenar görünümü kalın istenirse alın parçası eklenerek kalınlaştırılabilir.</li>
<li><strong>Tezgâh arası:</strong> tezgâh ile üst dolap arası genellikle 50–60 cm bırakılır; bu alan taş, kuvars ya da seramikle kaplanabilir.</li>
</ul>

<h2>Ölçü ne zaman alınmalı?</h2>
<p>Doğru zaman, alt dolapların yerine monte edilip terazisinin ayarlandığı andır. Dolaplar olmadan alınan ölçü, duvarlardaki eğrilikleri ve dolapların gerçek konumunu göstermez. Ankastre ocak ve eviyenin modeli de bu aşamada belli olmalıdır; kesimler ürünün montaj ölçüsüne göre yapılır.</p>

<h2>Dikkat edilmesi gereken noktalar</h2>
<ol>
<li><strong>Duvarlar gönyede mi?</strong> Çoğu duvar tam dik değildir. Köşelerde açı kontrol edilmeli, gerekirse şablon çıkarılmalıdır.</li>
<li><strong>Köşe birleşimi:</strong> L ve U tezgâhlarda birleşim yeri, plaka boyu ve damar yönü düşünülerek belirlenir; damarlı taşlarda desenin devam etmesine dikkat edilir.</li>
<li><strong>Eviye:</strong> tezgâh altı (alttan montaj) ya da tezgâh üstü eviye için farklı kesim ve kenar işçiliği gerekir.</li>
<li><strong>Ocak ve davlumbaz:</strong> ocak çevresinde yeterli mesafe bırakılmalıdır; kuvars tezgâhta ocak ile tezgâh arasındaki ısı geçişine dikkat edilir.</li>
<li><strong>Prizler ve borular:</strong> tezgâh arası kaplamada priz, armatür ve su çıkışlarının yerleri önceden işaretlenir.</li>
</ol>

<h2>Ada tezgâh</h2>
<p>Ada tezgâhlarda oturma bölümü için tezgâhın 25–30 cm kadar dışarı taşırılması yaygındır; taşma arttıkça destek ayağı ya da konsol gerekir. Ada tezgâhın yan yüzeylerinin de taşla kaplanması (şelale tezgâh) şık ama daha fazla malzeme ve işçilik isteyen bir çözümdür.</p>

<h2>Sık yapılan hatalar</h2>
<ul>
<li>Dolaplar monte edilmeden ölçü almak</li>
<li>Duvar eğriliğini hesaba katmamak</li>
<li>Ocak ve eviye modeli belli olmadan kesim yaptırmak</li>
<li>Damar yönünü ve birleşim yerini önceden konuşmamak</li>
</ul>
<p>Kırıkkale'de tezgâh ölçüsünü yerinde alıyor, kesim ve montajı kendi ekibimizle yapıyoruz. Malzeme seçimi için <a href="/blog/mutfak-tezgahi-icin-kuvars-mi-mermer-mi/">kuvars mı mermer mi</a> yazımıza, renk seçenekleri için <a href="/kuvars/">kuvars markaları</a> ve <a href="/koleksiyon/">doğal taş koleksiyonu</a> sayfalarımıza, fiyat ve keşif için <a href="/kirikkale-mutfak-tezgahi/">mutfak tezgâhı</a> sayfamıza bakabilirsiniz.</p>

<h2>Sık sorulan sorular</h2>
<h3>Tezgâh ölçüsünü kendim alabilir miyim?</h3>
<p>Ön fiyat için yaklaşık ölçü yeterlidir. Kesim için ise ölçünün dolaplar monte edildikten sonra yerinde alınması gerekir.</p>
<h3>Taş tezgâh ne kadar ağırdır?</h3>
<p>2 cm kalınlığındaki mermer, granit ya da kuvars tezgâhın metrekaresi yaklaşık 50–55 kg gelir. Bu yüzden alt dolapların sağlam ve terazisinde olması önemlidir.</p>
<h3>Ocak ve eviye kesimi ne zaman yapılır?</h3>
<p>Kesimler tezgâhın imalatı sırasında yapılır. Bunun için ocak ve eviyenin modeli, montaj ölçüleriyle birlikte önceden belli olmalıdır.</p>`,
  },
];

export const blogUpdated = '2026-12-03';
