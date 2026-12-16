# ELITX — Software & Technology

Türkçe kurumsal site. Düz HTML, CSS ve JavaScript’tir; derleme adımı yoktur. `index.html` dosyasını açmak veya klasörü herhangi bir statik barındırıcıya yüklemek yeterlidir.

## Sayfalar

- `index.html` — Ana sayfa
- `hizmetler.html` — Hizmetler
- `projeler.html` — Projeler (filtreler çalışır)
- `iletisim.html` — İletişim ve teklif formu
- `gizlilik.html`, `kvkk.html`, `cerez.html` — Taslak yasal metinler
- `404.html` — Bulunamadı sayfası

## Yayından önce değiştirin

Tüm iletişim bilgileri **`js/config.js`** içindedir. Sayfadaki telefon, e-posta, konum, saat, WhatsApp ve sosyal ikonlar bu dosyadan güncellenir.

| Ayar | Şu anki değer | Ne yapmalısınız |
| --- | --- | --- |
| `phoneDisplay` | `+90 532 201 22 27` | Ekranda görünecek telefon |
| `phoneTel` | boş | Aranabilir numara, örnek `+905551112233` |
| `whatsapp` | boş | Ülke kodlu rakam, örnek `905551112233` |
| `email` | `batirel16@gmail.com` | Gerçek posta kutusu |
| `location` | `İstanbul, Türkiye` | Adres satırı |
| `social.*` | boş | Instagram, LinkedIn, X ve GitHub adresleri |
| `siteUrl` | `https://elitvizyonmedya.github.io/elitx` | Yayın alan adı |
| `formEndpoint` | `null` | Form servisi adresi (aşağıya bakın) |

`siteUrl` değişince şunları da aynı alan adıyla güncelleyin: `sitemap.xml`, `robots.txt` ve sayfalardaki `canonical` / Open Graph adresleri. İletişim metinleri için sayfaları tek tek değiştirmeniz gerekmez.

Projeler ve müşteri yorumları **örnek içeriktir**. Gerçek çalışmalar `index.html` ve `projeler.html` içindeki ilgili kartlarda durur. Yasal sayfalardaki metinler taslaktır; yayın öncesi hukuk danışmanıyla netleştirin.

## Teklif formu

Sunucu yoktur. Ziyaretçi formu gönderince site bilgileri kontrol eder, ardından:

1. `formEndpoint` doluysa bu adrese JSON `POST` eder. `2xx` yanıt başarı sayılır.
2. Adres boşsa veya servis yanıt vermezse, aynı içerikle bir e-posta (`mailto`) ve bir WhatsApp bağlantısı açılır.

Formspree örneği:

```js
formEndpoint: "https://formspree.io/f/xxxxxx"
```

Gönderilen JSON alanları: `name`, `company`, `email`, `phone`, `services`, `projectType`, `budget`, `timeline`, `message`, `consent`, `source`.

## Barındırma

Klasörün tamamını yükleyin. Ana sayfa `index.html` olmalıdır. GitHub Pages, Netlify, Cloudflare Pages veya herhangi bir statik sunucu uygundur.
