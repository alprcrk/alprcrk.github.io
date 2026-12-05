# Alper Çırak — Kişisel Portfolyo

Canlı site: **https://alprcrk.github.io/**

Tek sayfalık kişisel portfolyo (HTML, CSS, vanilla JavaScript; Bootstrap, Isotope ve GLightbox). GitHub Pages üzerinden yayınlanır, derleme adımı yoktur.

## Projeler

| Proje | Canlı demo |
| --- | --- |
| NeosHouse (Neos grup projesi) | https://alprcrk.github.io/proje/Neos-Group-Project-main/ |
| PCCO-9 | https://alprcrk.github.io/proje/Pcco-9/ |
| Netflix Klon (arayüz) | https://alprcrk.github.io/proje/clone-proje/ |
| Trendyol Klon (arayüz) | https://alprcrk.github.io/proje/trendyol-clone/ |
| Tobeto Platformu (demo modu, örnek verilerle) | https://alprcrk.github.io/proje/tobeto/ |
| Moviex (Django, Render üzerinde; demo@moviex.com / Demo1234) | https://moviex-nfo5.onrender.com |

| Proje | Kaynak kod |
| --- | --- |
| Tobeto Platformu (bootcamp final projesi) | [Backend](https://github.com/alprcrk/TobetoPlatformFinalProject_Pair_4) · [Frontend](https://github.com/alprcrk/TobetoPlatformFinalProject_Pair_4_FrontEnd) |
| Moviex (Neos ekip projesi, Django) | https://github.com/alprcrk/Neos-Lessons/tree/main/videoproject |
| E-Ticaret Web API | https://github.com/alprcrk/MyFinalProject-2B2 |
| Araç Kiralama (ReCap) | https://github.com/alprcrk/ReCapProject |
| Course Academy API | https://github.com/alprcrk/2B2-CourseAcademy |

## Klasör yapısı

```
index.html            Ana sayfa
styles.css            Site stilleri
assets/js/main.js     Menü, bölüm geçişleri, proje filtresi, iletişim formu
assets/img/           Profil, arka plan ve proje görselleri (WebP)
assets/vendor/        Bootstrap, ikonlar, Isotope, GLightbox
proje/                Canlı demo projeleri
```

## Yerelde çalıştırma

```bash
python3 -m http.server 8000
# http://localhost:8000 adresini açın
```

## Notlar

- GitHub Pages sunucu tarafı kod (PHP) çalıştırmaz; iletişim formu mesajları [FormSubmit](https://formsubmit.co) üzerinden e-postaya iletir. Alıcı, `assets/js/main.js` içindeki `FORM_ENDPOINT` takma kimliğiyle (FormSubmit onay e-postasındaki kod) belirlenir. İlk gönderimde bu adrese gelen onay e-postasındaki "Activate Form" bağlantısına bir kez tıklanmalıdır. Servise ulaşılamazsa form, mesajı e-posta uygulamasıyla göndermeyi önerir.
- Yeni proje eklerken görseli `assets/img/portfolio/` altına 960×600 WebP olarak koyun ve `index.html` içindeki bir proje kartını kopyalayın. Filtre sınıfları: `filter-frontend`, `filter-backend`, `filter-fullstack`.
