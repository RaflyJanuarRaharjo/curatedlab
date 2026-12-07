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
│       ├── how.css  how-illus.css (ilustrasi animasi How it works)
│       ├── pricing.css  faq.css  footer.css
├── js/loader.js            # Loading screen intro (atur durasi di MIN_TIME)
├── js/i18n.js              # Ganti bahasa EN/ID (kamus Bahasa Indonesia ada di sini)
├── js/consult.js           # Chat konsultasi (jawaban template) + cek profil 7 soal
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

## Bahasa (EN / ID)

- Teks Inggris ditulis langsung di `index.html`; teks Indonesia ada di kamus `ID` dalam `js/i18n.js`.
- Elemen yang bisa diterjemahkan punya atribut `data-i18n="key"` (atau `data-i18n-html` jika berisi tag HTML).
- Menambah teks baru: beri atribut `data-i18n="key-baru"` di HTML, lalu tambahkan `"key-baru": "teks Indonesia"` di kamus `ID`.
- Pilihan bahasa tersimpan di browser. Bisa juga dibuka langsung lewat `index.html?lang=id`.

## Konsultasi (chat template) & Cek Profil Usahamu

- Section ada di `index.html` (`#profile-check`), gaya di `css/sections/consult.css`, logika & semua teks EN/ID di `js/consult.js`.
- Pengunjung memilih pertanyaan dari tombol; jawaban muncul setelah indikator "mengetik". Jawaban dari template, bukan AI.
- Menambah pertanyaan: tambahkan objek baru di array `TOPICS` (`key`, `label` id/en, `answer` id/en).
- "Cek profil usahaku" menjalankan 7 soal (soal 7 terbalik, soal 4 hanya "Ya" yang benar), masukan muncul per jawaban, skor di akhir.
- Tidak ada data yang dikirim atau disimpan.
- Atur di bagian atas `js/consult.js`:
  - `FORM_URL` → link Google Form. Jika diisi, muncul tombol "Lebih suka Google Form?".
  - `WA_NUMBER` → nomor WA CurateLab (format `62xxxxxxxxxx`).
