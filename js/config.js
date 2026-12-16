/* =========================================================
   ELITX — site ayarları
   Telefon, e-posta, konum, WhatsApp ve sosyal hesapları
   yalnızca bu dosyadan değiştirin. PLACEHOLDER yazan
   değerler yayından önce gerçek bilgiyle güncellenmelidir.
   ========================================================= */
window.ELITX = {
  /* Yayın alan adı. sitemap.xml, robots.txt ve sayfa içindeki
     canonical / Open Graph adresleriyle aynı olmalıdır. */
  siteUrl: "https://elitvizyonmedya.github.io/elitx",

  email: "batirel16@gmail.com",

  /* Ekranda görünen telefon. */
  phoneDisplay: "+90 532 201 22 27",

  /* Aranabilir numara. Yalnızca + ve rakam, örnek: "+905551112233".
     Boş bırakılırsa telefon bağlantısı iletişim sayfasına gider. */
  phoneTel: "+905322012227",

  /* WhatsApp numarası, ülke koduyla, yalnızca rakam.
     Örnek: "905551112233". Boşsa düğme genel WhatsApp paylaşımını açar. */
  whatsapp: "905322012227",

  whatsappGreeting: "Merhaba ELITX, bir proje hakkında bilgi almak istiyorum.",

  location: "İstanbul, Türkiye",
  hours: "Pazartesi – Cuma, 09:00 – 18:00",

  /* Tam profil adresleri. Boş bırakılan ikon tıklanınca bir yere gitmez. */
  social: {
    instagram: "",
    linkedin: "",
    x: "",
    github: ""
  },

  /* Form servisi. null iken gönderim, hazırlanmış bir e-posta (mailto)
     ve WhatsApp bağlantısı açar.
     Formspree örneği: "https://formspree.io/f/xxxxxx"
     Beklenen davranış: POST application/json, 2xx = başarılı. */
  formEndpoint: null
};
