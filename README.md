# Mood & Wander — Rota Rehberi

İstanbul Yeni Yüzyıl Üniversitesi, Meslek Yüksekokulu, Bilgisayar Programcılığı Programı **MBIL107 Web Tasarımının Temelleri** (2026–2027 Güz Dönemi) bireysel dönem projesidir.

- **Öğrenci:** Bilal Erdoğdu
- **Öğrenci No:** 25151513020
- **Öğretim Elemanı:** Öğr. Gör. Melek İlhan
- **Canlı Yayın (GitHub Pages):** _Yayınlandıktan sonra buraya GitHub Pages bağlantısı eklenecektir._

## Proje Konusu ve Amacı
**Mood & Wander**, kullanıcıların hava durumu moduna (gri/yağmurlu, güneşli), bütçesine (ekonomik, orta, lüks), vize durumuna ve ilgi alanına (deniz, kültür & tarih) göre seyahat edebilecekleri şehirleri filtrelemesini sağlayan responsive bir web sitesidir.

## Sayfalar ve Özellikler
1. **`index.html` (Ana Sayfa):** Karşılama alanı, hızlı mod seçimi kısayolları ve öne çıkan rotalar.
2. **`diger_sayfalar/kesfet.html` (Rota Bul):** 8 şehir arasında kategori filtreleme, canlı metin arama, vize filtresi, fiyat/isim sıralama, `localStorage` destekli favori kaydı ve 2 günlük gezi planı modalı.
3. **`diger_sayfalar/rehber.html` (Seyahat Rehberi):** Rota karşılaştırma tablosu ve ilerleme göstergeli interaktif valiz hazırlık kontrol listesi.
4. **`diger_sayfalar/hakkimizda.html` (Hakkımızda):** Projenin amacı, hedef kitlesi ve kullanılan teknolojiler.
5. **`diger_sayfalar/iletisim.html` (Şehir Öner & İletişim):** HTML5 giriş türleri ve JavaScript doğrulamalı yeni rota öneri formu.

## Kullanılan Teknolojiler
- **HTML5:** Semantik etiketler (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), erişilebilir formlar, `alt` metinleri ve temel SEO etiketleri.
- **CSS3:** Harici stil dosyası (`css/style.css`), CSS değişkenleri, Flexbox, CSS Grid, açık/koyu tema ve mobil/tablet/masaüstü `@media` sorguları.
- **JavaScript (ES6):** Filtreleme, arama, sıralama, modal pencere, mobil menü, tema değiştirme, favori kaydı ve form doğrulama (`js/script.js`).
- **Görseller:** `images/` klasöründeki tüm şehir illüstrasyonları özgün, telifsiz ve çevrimdışı çalışan SVG dosyaları olarak üretilmiştir.

## Klasör Yapısı
```text
25151513020_Bilal_Erdogdu_WEB_PROJE/
├── Proje_Raporu.pdf
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── belgrad.svg
│   ├── saraybosna.svg
│   ├── atina.svg
│   ├── dubai.svg
│   ├── paris.svg
│   ├── maldivler.svg
│   ├── prag.svg
│   └── kapadokya.svg
└── diger_sayfalar/
    ├── kesfet.html
    ├── rehber.html
    ├── hakkimizda.html
    └── iletisim.html
```

## Çalıştırma ve GitHub Pages ile Yayınlama
1. Herhangi bir kurulum gerekmeden `index.html` dosyasını modern bir tarayıcıda açabilirsiniz.
2. GitHub Pages'te yayınlamak için bu klasörün **içindeki** dosyaları yeni bir GitHub deposuna yükleyip **Settings → Pages → Branch: main / root** seçeneğini kaydetmeniz yeterlidir.
