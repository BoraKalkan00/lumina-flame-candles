# Lumina Flame Candles

Premium Soy Wax | Hand-Poured in Small Batches — otel, spa ve VIP müşteriler için B2B web sitesi.

**Canlı site:** https://borakalkan00.github.io/lumina-flame-candles/

## Yapı
```
index.html            Tek sayfa site
css/style.css         Tasarım (obsidyen, gece laciverti, zümrüt, şampanya altını, fildişi)
js/main.js            Koleksiyon verisi, teklif çekmecesi, Web Audio şömine sesi, 3D kartvizit
assets/images/        8 orijinal görsel + products/ altında tek tek ürün kesimleri
assets/favicon.svg    Lumina amblemi
```

## Düzenleme
- Koku piramitleri, ürün metinleri ve ses profilleri: `js/main.js` içindeki `PRODUCTS` listesi.
- Teklif talepleri WhatsApp ile 0552 453 0668 numarasına gider (`CEO_PHONE`).

## Yerelde çalıştırma ve yayınlama
```bash
python3 -m http.server 8000          # http://localhost:8000
git add -A && git commit -m "Güncelleme" && git push   # GitHub Pages otomatik yayınlar
```
