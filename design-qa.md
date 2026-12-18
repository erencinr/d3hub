# d3hub tasarım kontrolü

final result: passed

## Bulgular ve düzeltmeler

Son karşılaştırmada sayfanın kullanımını veya istenen yerleşimi bozan bir sorun kalmadı.

| Öncelik | İlk gözlem | Değişiklik ve sonuç |
| --- | --- | --- |
| P1 | Kareler ve renkli ikonlar başlıktan fazla dikkat çekiyordu. | 1280 × 720 görünümde ızgara 538 pikselden 397 piksele, tek kare 171 pikselden 125 piksele indi. 390 piksel genişlikte ızgara 332 pikselden 261 piksele indi. Renkli dolgular kalktı, dokuz kare korundu. |
| P2 | Dönüşler arasındaki 3,6 saniye uzun bulundu. | İlk dönüşü 750 ms, sonrakileri 1500 ms arayla başlattım. Tarayıcıda art arda yakalanan görüntülerde ilk üç hareket 780, 2298 ve 3781 ms civarında başladı. |
| P2 | İlk başlıkta harfler çok sıkışıktı. “öğren” ve “sınıfta” satırlarının arasındaki boşluk da dar kalmıştı. | Başlık ağırlığını 755’ten 705’e düşürdüm. Harf aralığını −0,075 em’den −0,05 em’e, satır yüksekliğini 0,94’ten 0,99’a aldım. Son masaüstü ve telefon görüntülerinde üç satır korunuyor. |
| P2 | İlk karelerde simgelerin siyah çizgileri, özellikle küçük ekranlarda referansa göre fazla kalındı. | Phosphor’un ince çizgilerini kullandım. Son sürümde simgeler tek renk. Robotun yerini devre simgesi aldı. |
| P2 | 834 × 1080 dikey tablette iki sütun ortada sıkışıyor, üstte ve altta çok boşluk kalıyordu. | Ekran eninin boya oranı 0,9 ve altındayken içeriği tek sütuna aldım. Yeniden açtığım tablet görünümünde başlık ve düğme üstte, dokuz kare altta. |
| P2 | Etkinlik penceresi kapatıldığında klavye odağı sayfa gövdesine geçiyordu. | Pencereyi React sayfadan kaldırmadan önce kapattım. Sınıf yönetimi etkinliğini kapattığımda tarayıcı odağı aynı düğmeye geri verdi. |

## Görsel kanıt

- Kullanıcının [kaynak görseli](.qa/reference.png) 2636 × 1218 piksel. Görsel, yerleşim ve oranlar için referans alındı.
- [Tam karşılaştırma](http://127.0.0.1:5173/.qa/compare.html) kaynak görseli yarı ölçekte ve uygulamayı 1318 × 609 CSS pikselde aynı ekranda gösterir. İki görünüm, karşılaştırma ekranına sığmak için birlikte ölçeklenir. Durum, açılışta henüz dönmemiş kareler ve kapalı eğitim penceresidir.
- [Karelerin yakın karşılaştırması](http://127.0.0.1:5173/.qa/compare.html?grid) iki görünümde aynı 580 × 559 CSS piksellik bölgeyi gösterir. Kaynakta yaklaşık 490 piksel olan ızgaranın genişliği yeni boyut isteğine göre 365 piksele indi. Dört beyaz köşe ve ortadaki marka aynı düzende kaldı.
- [Uygulama görüntüsü](http://127.0.0.1:5173/.qa/compare.html?1318x609) ve [telefon önizlemeleri](http://127.0.0.1:5173/.qa/compare.html?mobile) yerel sunucuda yeniden açılabilir. Tarayıcı oturumundaki `desktopCapture` görüntüsü 1280 × 720 piksel JPEG, CSS görünümü 1280 × 720, bildirilen cihaz piksel oranı 2. Tarayıcı yakalamayı CSS piksel boyutunda döndürdü. İncelemeyi yakalanan görüntülerle yaptım. Tarayıcı ayrı JPEG aktarımına izin vermediği için bağlantılar canlı karşılaştırma sayfalarını açar.
- Ekran genişlikleri 320, 390, 430, 834, 1024, 1280, 1318 ve 1440 CSS pikselde incelendi. Telefon denemeleri tarayıcı içinde yapıldı.

## Görsel kararlar

- **Yazı** — Yerel Figtree Variable dosyaları Türkçe karakterleri içerir. Yedek yazı tipi Arial. Siyah, üç satırlı başlık ana odağı koruyor. Küçük metinler ve düğme 700 ağırlığında. Harf kenarları ve Türkçe işaretler net.
- **Yerleşim** — Beyaz sayfa, ortalanmış marka, solda açıklama ve çerçeveli düğme, sağda gölgesiz 3 × 3 düzen. Türkçe düğme metni ve yön oku için ilk görsele göre daha geniş bir düğme kullanıldı.
- **Renk** — Koyu çizgili simgeler beyaz, kırık beyaz ve mavi gri zeminlerde duruyor. Başlığın tamamı siyah. Eğitim menüsünde ince ayırıcılar var. Dönen yüzlerde derinlik için parlaklık değişiyor.
- **Görseller** — Üstte [d3hub logosu](public/brand/d3hub.svg), orta karede [d3 küpü](public/brand/d3-cube.svg) yer alıyor. [Sekme simgesi](public/brand/favicon.svg) aynı mavi küpü kare alanda ortalıyor. Sekiz konunun her birinde iki farklı Phosphor simgesi var. Çeyrek tur sırasında kareler komşu hücrelere taşmıyor.
- **İçerik** — “Bugün öğren, yarın sınıfta uygula.” başlığı ve sekiz sınıf etkinliği ilk sürüm için yazıldı. Bunlar örnek içerikler. Her konu, öğretmenin deneyebileceği üç adımlı bir etkinliğe açılıyor.

## İşlev kontrolü

- [x] “Eğitimleri keşfet” düğmesini, sekiz küpü, etkinlik görünümünü, listeye dönüşü, kapatma düğmesini ve Esc tuşunu denedim.
- [x] Ortadaki marka işaretiyle hareketi durdurdum ve yeniden başlattım. Fareyle üzerine gelince çalışan dönüşü ara karede kontrol ettim.
- [x] Telefon görünümünde konu listesini ve ölçme etkinliğini açtım.
- [x] Ana sayfanın tarayıcı konsolunda hata veya uyarı yoktu. Yalnızca karşılaştırma sayfasının iç çerçevelerini yüklerken MutationObserver uyarısı kaydedildi. Karşılaştırma aracı dağıtım paketine dahil değil.
- [x] Üretim derlemesi ve dört sunum testi geçti.
- [ ] Gerçek cihazda hareket azaltma ayarı ve panoya kopyalama izni ayrıca sınanmadı.

## Logo üretim kaydı

[H · Lacivert](brand/d3hub-koyu-mavi.zip) paketi ile [diğer sürümler ve tasarım notları](brand/tasarim.md) proje klasöründe yer alıyor. Yerel sunucuda [sayfadaki görünümleri](http://127.0.0.1:5173/.qa/kup.html?form#h) ve [farklı boyutları](http://127.0.0.1:5173/.qa/brand.html) karşılaştırabilirsin.

### İlk taslak (arşiv)

Yerleşik ImageGen ile üretilen ilk taslak `public/d3hub.png` dosyasında saklanıyor.

> Use case: logo-brand. Design ONE original graphic mark for d3hub, an educational platform for teachers. Square 1:1 image of a bold Swiss modernist flat vector-style monogram. A folded open book in isometric view is also a chunky geometric lowercase d on its left face and numeral 3 on its right face. The two ink-black forms join at a strongly defined central vertical fold, like pages of a book, making a crisp, clever compact cube-like silhouette. Reduce it to its essentials, a visually balanced geometric stamp using confident, extraordinarily bold solid-black shapes and deliberate thick white negative space. Distinct and legible at tiny favicon sizes. No layers or extraneous page lines. Single flat ink, jet black #000000 on immaculate pure white #FFFFFF background. Centered optically, mark almost fills the canvas edge to edge with very tight white margins, no cropping. No text outside the symbol itself, no wordmark, no shadows, gradients, bevels, rendering, textures, thin details, mockup or decoration. One logo only.
