# Kartvizit Sepeti Renk Aracı

Müşterilerin kartvizit ve baskı işleri için renk seçmesini kolaylaştıran, tek dosyalık, bağımlılıksız bir web aracı.

[Canlı kullanım: kartvizitsepeti.com.tr/renk-kartelasi-pantone](https://www.kartvizitsepeti.com.tr/renk-kartelasi-pantone)

## Neler yapar?

- **88 adlandırılmış renk**, renk ailesine göre filtreleme ve arama (ad ya da HEX)
- **24 hazır palet**, sektörlere göre (kuyumcu, kuaför, avukat, inşaat…)
- **Kendi rengini ekleme**: renk seçici ya da HEX kodu
- **Logodan renk alma**: görsel yükle, noktaya dokun (görsel cihazdan çıkmaz)
- **Birden fazla seçim** ve her seçimin altına **not**
- Her renk için **HEX, RGB ve yaklaşık CMYK**
- Seçimleri **WhatsApp'tan gönderme**, **metin olarak kopyalama** ve **PDF olarak kaydetme** (tarayıcının yazdırma penceresi)
- Seçimler **tarayıcıda saklanır** (localStorage); sunucuya hiçbir veri gitmez

## Kendi sitenize ekleme

```html
<div data-renk-araci></div>
<script>
  window.KSR_AYAR = {
    whatsapp: "905xxxxxxxxx",          // seçimlerin gönderileceği numara (ülke koduyla, + olmadan)
    firma: "Firma Adınız",             // mesaj ve PDF'te görünür
    altBilgi: "siteniz.com · 0 5xx xxx xx xx", // PDF alt bilgisi
    enFazla: 15                        // en fazla seçim sayısı
  };
</script>
<script src="https://cdn.jsdelivr.net/gh/msarikayapro/kartvizitsepeti-renk-araci@1.0.0/dist/ksr.min.js" defer></script>
```

Araç, sayfadaki `[data-renk-araci]` (ya da `.stil-ks-renk-yer`) öğesinin yerine yerleşir. Farklı bir öğe için `KSR_AYAR.secici` verin.

## Dosyalar

| Dosya | Açıklama |
|---|---|
| `src/app.js` | Uygulama kodu |
| `src/data.js` | Renk ve palet listesi (`window.KSR_D`) |
| `src/style.css` | Stil (tüm sınıflar `.ksr` ile başlar) |
| `dist/ksr.min.js` | Stil + veri + uygulama, tek dosya |
| `index.html` | Demo sayfası |

Renk ya da palet eklemek için `src/data.js` dosyasını düzenleyin. Biçim: `"Ad:HEX;Ad:HEX"` ve `"Palet adı|Açıklama|HEX,HEX,…"`.

## Notlar

- CMYK değerleri RGB'den basit formülle hesaplanır ve **yaklaşıktır**; baskı öncesi profesyonel kontrol gerekir.
- Pantone® Pantone LLC'nin tescilli markasıdır. Bu araç Pantone renk kodları içermez ve Pantone ile bağlantılı değildir.

## Lisans

MIT — ayrıntılar için [LICENSE](LICENSE).

---

*English:* A dependency-free, single-file color picker for print customers: pick named colors and palettes, add notes, share via WhatsApp or save as PDF. MIT licensed.
