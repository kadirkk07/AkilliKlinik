# Nora Klinik

[Canlı site](https://kadirkk07.github.io/AkilliKlinik/) · [English](https://kadirkk07.github.io/AkilliKlinik/en/)

Nora Klinik, Antalya’da hizmet verdiği varsayılan bir klinik için hazırladığım iki dilli bir arayüz çalışması. Bir ziyaretçi, randevu ekranına geçmeden önce hekimlerin hangi bölümde çalıştığını ve hangi dillerde görüşme yapabildiğini görebiliyor.

Randevu seçimi ve iletişim formu tarayıcı içinde çalışıyor. Seçimler ve mesajlar sunucuya gönderilmiyor. Klinik, hekimler ve saatler kurgusal.

## Bilgisayarda çalıştırma

Node.js 20 veya daha yeni bir sürüm yeterli. Ek paket gerekmiyor.

```sh
git clone https://github.com/kadirkk07/AkilliKlinik.git
cd AkilliKlinik
npm start
```

Ardından [yerel siteyi](http://127.0.0.1:4173/) açın. ZIP dosyasından çalıştırıyorsanız paketi çıkartıp `package.json` bulunan klasörde `node server.js` komutunu kullanabilirsiniz. Durdurmak için Ctrl+C yeterli.

## Projeyi nasıl düzenledim?

HTML sayfalarını küçük bir Node.js betiğiyle üretiyorum. Böylece aynı menüyü on ayrı dosyada elle güncellemem gerekmiyor. Tarayıcı tarafında JavaScript, CSS Grid ve Flexbox kullandım.

- `src/content.js` iki dildeki sayfa metinlerini, hekimleri ve bölüm bilgilerini içeriyor.
- `src/routes.js` her sayfanın Türkçe ve İngilizce adresini aynı anahtarla eşleştiriyor.
- `src/ui.js` menüyü, alt bilgiyi, ikonları ve randevu penceresini üretiyor.
- `src/screens.js` beş sayfanın içeriklerini bir araya getiriyor.
- `public/style.css` içindeki `:root` renkleri, tipografiyi ve boşlukları tanımlıyor. `public/pages.css` iç sayfaların ve formların yerleşimini düzenliyor.
- `public/app.js` mobil menüyü, hekim geçişlerini ve örnek randevu saatlerini yönetiyor.
- `src/contact.js`, `src/contact-client.js` ve `src/validation.js` formu oluşturup doğruluyor.

## Kontrol ve yayın

```sh
npm test
npm run build
```

İlk komut testleri çalıştırır. İkincisi GitHub Pages için `docs` klasörünü oluşturur. Kaynaklarda değişiklik yaptıktan sonra yeniden derleyip güncellenen kaynak ve çıktı dosyalarını birlikte kaydedin. GitHub Pages, `main` dalındaki `/docs` klasöründen yayın yapıyor. Başka bir sunucuda yayınlamak için derleme öncesinde `SITE_URL` ortam değişkenine sitenin tam adresini verin.

Denemek için ana sayfada hekimi değiştirin ve randevu penceresini açın. Seçilen hekimle devam edebilirsiniz. Cumartesi yalnızca sabah saatleri listelenir. İç sayfalarda dil düğmesi aynı bölümü korur. [404 ekranını](https://kadirkk07.github.io/AkilliKlinik/404.html) doğrudan da görebilirsiniz.

## Kaynaklar

Üç hekim portresi OpenAI görsel üretim aracıyla bu proje için oluşturuldu. Logo ve çizgi ikonlar SVG olarak çizildi. Yazı tipleri cihazdaki Segoe UI ve Georgia ailelerinden, bulunmadıklarında Arial ve Times New Roman’dan yükleniyor. Geliştirmede ChatGPT ve Codex desteği kullanıldı.

## Erişilebilirliği kontrol etme

Mobilde 390 px, tablette 768 px, masaüstünde 1440 px genişlik kullanarak aynı sayfayı deneyebilirsiniz.

1. Tab ile “İçeriğe geç” bağlantısına ulaşın. Enter ile ana içeriğe geçin.
2. Telefonda menüyü klavyeyle açıp Esc ile kapatın. Odak menü düğmesine geri döner.
3. Ana sayfadaki oklarla hekimi değiştirin. Randevu penceresinde aynı hekim seçili gelir. Saat seçilene kadar özet düğmesi pasiftir.
4. [İç hastalıkları profilinde](https://kadirkk07.github.io/AkilliKlinik/hekimler/#mert) dili değiştirin. İngilizce adreste de `#mert` korunur.
5. İletişimde eksik e-posta ile gönderimi deneyin. İlk geçersiz alana odaklanılır. Hata düzeltildiğinde diğer girişler korunur.

`test/accessibility.test.js` temadaki renk çiftlerini, düğme adlarını, form etiketlerini ve görsel açıklamalarını denetler. Portrelerdeki açık renkli önlükler için, fotoğrafın altından yukarı doğru koyu lacivert bir geçiş kullandım. Görsel değişirse hekim adının kontrastını ayrıca kontrol etmek gerekir.
