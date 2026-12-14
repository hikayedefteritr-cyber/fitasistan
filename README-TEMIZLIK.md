# FitAsistan – ilk kod düzenleme paketi

Bu paket, mevcut uygulamanın görünümünü ve işlevlerini koruyarak HTML içindeki CSS ve JavaScript'i ayrı dosyalara taşır.

## Dosya yapısı
- `index.html`: sayfa yapısı
- `css/styles.css`: tüm stiller
- `js/app.js`: mevcut uygulama mantığı
- `manifest.webmanifest`: PWA tanımı
- `sw.js`: yeni dosya yollarını önbelleğe alan servis çalışanı

## Önemli
Bu ilk geçiştir; mevcut JavaScript davranışını korumak için henüz modüllere bölünmemiştir. Bir sonraki refaktör aşamasında yinelenen fonksiyon tanımları tekilleştirilecek ve mantık `storage`, `workouts`, `library`, `progress`, `coach` gibi sorumluluklara ayrılacaktır. `fitasistan_v1` yerel kayıt anahtarı korunmuştur.

`egzersizler/` klasöründeki mevcut görseller bu pakete dahil edilmemiştir; GitHub'daki klasör olduğu gibi korunmalıdır. `icon.svg` dosyası da mevcut depodaki dosyayla aynı kalmalıdır.
