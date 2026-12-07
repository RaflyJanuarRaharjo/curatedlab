/* CurateLab — ganti bahasa EN / ID
   Teks Inggris diambil langsung dari HTML (bahasa default).
   Teks Indonesia ada di kamus ID di bawah: key = nilai atribut data-i18n / data-i18n-html.
   Pilihan bahasa disimpan di browser, dan bisa dipaksa lewat URL: ?lang=id atau ?lang=en */
(() => {
  "use strict";

  const ID = {
    "nav.work": "Karya",
    "nav.services": "Layanan",
    "nav.how": "Cara kerja",
    "nav.pricing": "Harga",
    "nav.connect": "Hubungi Kami",
    "hero.lead": "Kami mendesain feed, menu, highlight, bio, dan situsmu agar pengunjung cepat menemukan produk, harga, dan cara memesan.",
    "hero.label": "Contoh desain · bisnis fiktif",
    "stats.today": "Hari ini",
    "stats.headline": "Kami bikin profil usaha kecil mudah untuk dipesan",
    "stats.subline": "Feed, menu, website, dan lainnya",
    "stats.tagline": "Sekali lihat profilmu, pembeli harus langsung tahu apa yang kamu jual, berapa harganya, dan cara memesannya.",
    "stats.label": "Layanan, pesan satu atau semuanya",
    "stats.cta": "Lihat karya kami",
    "services.title": "Yang bisa kami kerjakan",
    "svc.feed": "Desain feed",
    "svc.menu": "Menu digital",
    "svc.highlight": "Cover highlight",
    "svc.web": "Website satu halaman",
    "svc.photo": "Foto & video",
    "svc.print": "Desain cetak",
    "tag.grid": "Perencanaan grid",
    "tag.carousel": "Carousel",
    "tag.posttpl": "Template post",
    "tag.pricelist": "Daftar harga",
    "tag.digiprint": "Digital & cetak",
    "tag.hlversion": "Versi highlight",
    "tag.icons": "Ikon",
    "tag.story": "Cover story",
    "tag.brand": "Warna brand",
    "tag.captions": "Caption",
    "tag.chattpl": "Template balas chat",
    "tag.menuprice": "Menu & harga",
    "tag.orderbtn": "Tombol order",
    "tag.location": "Lokasi & jam buka",
    "tag.prodphoto": "Foto produk",
    "tag.videoedit": "Edit video",
    "tag.malang": "Sesi foto di Malang",
    "tag.stickers": "Stiker & label",
    "tag.banners": "Banner",
    "tag.printmenu": "Menu cetak",
    "stats.priceLabel": "Paket mulai dari",
    "work.title": "Karya Kami",
    "work.desc": "Lihat bagaimana kami menata feed, menu, highlight, bio, dan situsmu agar produk, harga, dan info pemesanan tampil jelas dan menarik.",
    "tab.all": "Semua karya",
    "tab.menu": "Menu & daftar harga",
    "card.1": "Feed, story, highlight & menu · Contoh desain",
    "card.2": "Feed, story & highlight · Contoh desain",
    "card.3": "Grid feed 9 post · Contoh desain",
    "card.4": "Stiker & kartu harga · Contoh desain",
    "work.empty": "Belum ada contoh di kategori ini.",
    "how.desc": "Dari chat pertama sampai file final. Empat langkah sederhana, dikerjakan bersama kamu.",
    "step.1": "Sapa kami di WhatsApp, lalu ceritakan bisnismu dan apa yang perlu dibenahi.",
    "step.2": "Kirim brief: foto, nama produk, harga, dan tempat pembeli memesan.",
    "step.3": "Bayar DP 50% dan kami mulai bekerja. Sebagian besar pesanan selesai dalam 7 hari kerja.",
    "step.4": "Cek hasilnya dengan dua kali revisi kecil. File final dikirim setelah lunas.",
    "pricing.desc": "Bayar sekali, bukan bulanan. Pesan satuan atau pilih paket.",
    "plan.from": "mulai ",
    "plan.oneTime": "/ sekali bayar",
    "plan.1.desc": "Pilih yang kamu butuhkan saja.",
    "plan.1.f1": "Post feed mulai Rp35k",
    "plan.1.f2": "Menu digital mulai Rp75k",
    "plan.1.f3": "Desain cetak mulai Rp15k",
    "plan.1.f4": "Website satu halaman Rp150k",
    "plan.1.f5": "Caption & template chat mulai Rp10k",
    "plan.order": "Pesan via WhatsApp",
    "plan.badge": "Cocok untuk mulai",
    "plan.2.desc": "Rapikan menu, highlight, dan bio kamu.",
    "plan.2.f2": "5 cover highlight",
    "plan.2.f3": "Bio Instagram",
    "plan.2.f4": "Template balas chat (bonus)",
    "plan.2.f5": "2 kali revisi kecil",
    "plan.3.desc": "Seluruh profilmu, beres sekaligus.",
    "plan.3.f1": "Grid feed 9 post",
    "plan.3.f2": "Menu digital + 5 cover highlight",
    "plan.3.f3": "Bio Instagram + 5 caption",
    "plan.3.f5": "2 template post + template balas chat (bonus)",
    "faq.title": "Pertanyaan yang sering diajukan",
    "faq.desc": "Tidak menemukan pertanyaanmu? Kirim pesan ke kami di WhatsApp.",
    "faq.q1": "Apa sebenarnya yang dikerjakan CurateLab?",
    "faq.a1": "Kami mendesain bagian profil yang pertama dilihat pembeli: feed, menu, highlight, bio, caption, dan website satu halaman. Kami juga mendesain materi cetak seperti stiker, banner, dan menu yang bisa kamu cetak di mana saja. Foto produk dan video pendek juga bisa, khusus di Malang.",
    "faq.q2": "Berapa lama sampai profilku siap?",
    "faq.a2": "Biasanya 7 hari kerja setelah brief lengkap dan DP 50% kami terima. Butuh kurang dari 3 hari kerja? Ada biaya kilat 30–50%, selama jadwal kami masih memungkinkan.",
    "faq.q3": "Apakah aku harus menyiapkan foto sendiri?",
    "faq.a3": "Untuk pekerjaan desain, ya. Belum punya foto? Pesan layanan foto produk kami (khusus Malang, mulai Rp25k per foto).",
    "faq.q4": "Bagaimana cara bayarnya?",
    "faq.a4": "50% di awal, sisanya sebelum file final kami kirim. DP tidak bisa dikembalikan setelah pengerjaan dimulai.",
    "faq.q5": "Berapa kali revisi yang aku dapat?",
    "faq.a5": "Dua kali revisi kecil, seperti warna, teks, dan tata letak. Revisi kecil tambahan Rp20k per revisi. Konsep yang benar-benar baru dihitung sebagai pesanan baru.",
    "faq.q6": "Apakah kalian menerima bisnis di luar Malang?",
    "faq.a6": "Ya, pekerjaan desain dilakukan secara online. Sesi foto dan video hanya di Malang.",
    "footer.check": "Cek profil gratis",
    "footer.checkText": "Cek profilmu dalam semenit",
    "footer.home": "Beranda",
    "footer.contact": "Kontak",
    "footer.copy": "Hak cipta © 2026 CurateLab. Dikurasi agar diklik. Seluruh hak dilindungi.",
    "footer.course": "Proyek mata kuliah kewirausahaan, FIB Universitas Brawijaya",
    "hero.title": "Profil bisnismu,<br /><span class=\"hero__title-muted\">dikurasi agar diklik</span>",
    "meta.title": "CurateLab — Profil bisnismu, dikurasi agar diklik",
    "meta.description": "Kami mendesain feed, menu, highlight, bio, dan situsmu agar pengunjung cepat menemukan produk, harga, dan cara memesan.",
    "loader.tagline": "Dikurasi agar diklik",
    "ill.online": "online",
    "ill.chat1": "Halo! Aku punya toko roti kecil.",
    "ill.chat2": "Menu dan feed-ku perlu diperbarui.",
    "ill.chat3": "Siap bantu. Kirim brief-mu ya!",
    "ill.brief": "Brief kamu",
    "ill.photos": "Foto",
    "ill.names": "Nama produk",
    "ill.prices": "Harga",
    "ill.where": "Tempat order",
    "ill.deposit": "DP",
    "ill.paid": "Lunas DP ✓",
    "ill.days": "7 hari kerja",
    "ill.wip": "Dikerjakan",
    "ill.ready": "Selesai",
    "ill.final": "File final",
    "ill.fullyPaid": "Sudah lunas · siap dipakai",
    "check.eyebrow": "Konsultasi gratis",
    "check.title": "Tanya CurateLab soal profil usahamu",
    "check.desc": "Pilih pertanyaan, jawabannya langsung muncul. Atau cek profil usahamu dalam 1 menit.",
    "check.note": "Jawaban berasal dari template yang kami siapkan, bukan AI sungguhan. Simulasi untuk tugas mata kuliah Kewirausahaan FIB Universitas Brawijaya. Pilihanmu tidak disimpan.",
    "check.formLink": "Lebih suka Google Form? Isi di sana →",
    "check.status": "Jawaban template · langsung muncul",
    "check.reset": "Mulai ulang"
  };

  const SUPPORTED = ["en", "id"];
  const STORAGE_KEY = "curatelab-lang";

  const textEls = document.querySelectorAll("[data-i18n]");
  const htmlEls = document.querySelectorAll("[data-i18n-html]");
  const metaDesc = document.querySelector('meta[name="description"]');

  // Simpan versi Inggris (asli dari HTML) sekali di awal
  const EN = {};
  textEls.forEach((el) => { EN[el.dataset.i18n] ??= el.textContent; });
  htmlEls.forEach((el) => { EN[el.dataset.i18nHtml] ??= el.innerHTML; });
  EN["meta.title"] = document.title;
  EN["meta.description"] = metaDesc?.content || "";

  const dict = { en: EN, id: { ...EN, ...ID } };

  const readSaved = () => { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } };
  const save = (lang) => { try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* storage tidak tersedia */ } };

  const setLang = (lang, { persist = true } = {}) => {
    if (!SUPPORTED.includes(lang)) lang = "en";
    const t = dict[lang];

    textEls.forEach((el) => { el.textContent = t[el.dataset.i18n]; });
    htmlEls.forEach((el) => { el.innerHTML = t[el.dataset.i18nHtml]; });
    document.title = t["meta.title"];
    if (metaDesc) metaDesc.content = t["meta.description"];
    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) save(lang);
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  };

  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });

  // Urutan prioritas: ?lang= di URL → pilihan tersimpan → bahasa browser → EN
  const fromUrl = new URLSearchParams(location.search).get("lang");
  const fromBrowser = (navigator.language || "").toLowerCase().startsWith("id") ? "id" : "en";
  const initial = SUPPORTED.includes(fromUrl) ? fromUrl : readSaved() || fromBrowser;
  if (initial !== "en") setLang(initial, { persist: !!fromUrl });

  window.CurateLabI18n = { setLang };
})();
