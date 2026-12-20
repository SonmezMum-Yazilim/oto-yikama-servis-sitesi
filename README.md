# KARBON — Oto Yıkama, Detailing & Servis Sitesi

Oto yıkama / detailing / oto servis için tek sayfalık, mobil uyumlu tanıtım sitesi. Koyu zemin, sert tipografi, turuncu-kırmızı vurgu.

**Canlı:** https://sonmezmum-yazilim.github.io/oto-yikama-servis-sitesi/

## Bölümler
- Tam ekran köpüklü yıkama fotoğraflı giriş
- Paketler: araç tipine göre (Sedan / SUV / Ticari) değişen fiyatlar, her paket için "Fiyat Sor"
- Sürüklemeli önce / sonra karşılaştırması (Pasta Cila, Seramik Kaplama, Far Temizliği)
- Oto servis hizmetleri (her biri hazır WhatsApp mesajıyla)
- 30 saniyelik fiyat formu → mesaj WhatsApp'ta hazır açılır
- Yorumlar, konum (koyu harita), saatler, yol tarifi
- Sabit "Fiyat Sor" WhatsApp butonu

## Müşteriye göre uyarlama
- `script.js` başındaki `WHATSAPP_NUMBER`, `PHONE_*`, `ADDRESS`, `HOURS`, önce/sonra görselleri (`BA`)
- `index.html` içindeki paket fiyatları (`data-sedan`, `data-suv`, `data-van`)

> Önce / sonra bölümündeki "önce" görünümü, temiz araç fotoğrafına uygulanan bir kir efektidir (temsili). Gerçek müşteride kendi önce/sonra fotoğrafları kullanılmalıdır.

Saf HTML/CSS/JS; derleme gerekmez. Görseller Unsplash'tan.
