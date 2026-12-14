# FitAsistan – modüler kod düzeni (2. aşama)

## Yapı
- `index.html`: yalnızca sayfa iskeleti ve içerik
- `css/styles.css`: tüm görünüm kuralları
- `js/app.js`: uygulama başlangıcı ve gezinme
- `js/storage.js`: yerel veri okuma/yazma (`fitasistan_v1` korunur)
- `js/workouts.js`: program ekranı, antrenman kaydı ve dinlenme sayacı
- `js/library.js`: hareket arama, filtreleme ve detay ekranı
- `js/progress.js`: ölçümler, grafikler, antrenman geçmişi ve JSON yedekleme
- `js/coach.js`: kural tabanlı antrenman önerileri
- `js/data/`: antrenman ve hareket verileri
- `egzersizler/`: depodaki görseller; mevcut dosyalar korunmalıdır

## Notlar
Mevcut `fitasistan_v1` anahtarı, `logs`, `completed` ve `sessions` veri alanları korunur. Mevcut JSON yedekleri içe aktarılabilir. HTML'deki eski olay niteliklerinin çalışması için `app.js` içinde tek bir uyumluluk katmanı bulunur; yeni kodlarda modül fonksiyonları tercih edilmelidir.

GitHub Pages dağıtımında `index.html` kökte kalmalıdır. Servis çalışanı yeni modül dosyalarını önbelleğe alır ve sürüm adı değiştirilmiştir.
