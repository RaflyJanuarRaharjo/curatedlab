# CurateLab — Website (EN)

Landing page CurateLab, dibangun dari desain Figma *CurateLab — Website (EN)* (frame "Desktop - 1").
HTML + CSS + JavaScript murni, tanpa build step.

## Struktur

```
curatelab/
├── index.html              # Markup semua section
├── css/
│   ├── main.css            # Entry point (import semua file di bawah)
│   ├── tokens.css          # Warna, font, ukuran, spacing (design tokens)
│   ├── base.css            # Reset + container + layout dasar
│   ├── components.css      # Button, pill, placeholder, section header
│   ├── animations.css      # Semua animasi (auto off jika reduced motion)
│   └── sections/           # Satu file per section
│       ├── header.css  hero.css  stats.css  work.css
│       ├── how.css  pricing.css  faq.css  footer.css
├── js/main.js              # Mobile nav, filter Work, FAQ accordion, lang switch
├── js/animations.js        # Scroll reveal, hero expand, counter, parallax, tab indicator
└── assets/
    ├── video/hero.mp4      # (isi sendiri) video hero, muted/autoplay/loop
    └── images/work|steps/  # (isi sendiri) gambar karya & langkah
```

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```
npx serve .
```

## Yang perlu diisi

- `assets/video/hero.mp4` — video hero.
- Gambar karya: ganti `<div class="work-card__media placeholder">` isinya dengan `<img>`.
- Gambar langkah "How it works": sama, di `.step__media`.
- Link WhatsApp: ganti semua `https://wa.me/` jadi `https://wa.me/62xxxxxxxxxx`.
- Email & Instagram di footer.
