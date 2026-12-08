/* CurateLab — konsultasi gaya chat (statis)
   Pengunjung memilih pertanyaan template → muncul indikator mengetik → jawaban tampil.
   Termasuk "Cek profil usahaku": 7 soal (1 poin per soal) dengan masukan per jawaban dan skor di akhir.
   Semua berjalan di browser; tidak ada data yang dikirim atau disimpan.
   Teks EN & ID ada di sini; bahasa mengikuti tombol EN / ID (event "langchange"). */
(() => {
  "use strict";

  /* ---------- Pengaturan ---------- */
  const CHECK_FORM_URL = "";                                   // Google Form "Cek Profil Usahamu" (kosong = tombol disembunyikan)
  const ORDER_FORM_URL = "https://forms.gle/1Xi9BzDHVH5vr7sv7"; // form pemesanan
  const IG_URL = "https://www.instagram.com/curatelab_/";       // Instagram CurateLab (untuk DM)

  /* ---------- Topik template: label tombol & jawaban ---------- */
  const TOPICS = [
    { key: "check", label: { id: "Cek profil usahaku (7 pertanyaan)", en: "Check my business profile (7 questions)" } },
    {
      key: "services",
      label: { id: "Layanannya apa saja?", en: "What services do you offer?" },
      answer: {
        id: "Ada 7 layanan, bisa pesan satu atau semuanya:\n• Desain feed\n• Menu digital\n• Cover highlight\n• Copywriting (bio, caption, template balas chat)\n• Website satu halaman\n• Foto & video produk (khusus Malang)\n• Desain cetak (stiker, banner, menu)",
        en: "We have 7 services, order one or all:\n• Feed design\n• Digital menu\n• Highlight covers\n• Copywriting (bio, captions, chat reply templates)\n• One-page website\n• Product photo & video (Malang only)\n• Print design (stickers, banners, menus)",
      },
    },
    {
      key: "price",
      label: { id: "Harganya berapa?", en: "How much does it cost?" },
      answer: {
        id: "Bayar sekali, bukan bulanan.\n• Per item: mulai Rp10k (post feed mulai Rp35k, menu digital mulai Rp75k, website satu halaman Rp150k)\n• Mini Curate Rp99k: menu digital, 5 cover highlight, bio IG, template balas chat, 2 kali revisi kecil\n• Full Curate Rp500k: grid feed 9 post, menu digital + 5 cover highlight, bio + 5 caption, website satu halaman, plus bonus template",
        en: "Pay once, not monthly.\n• Per item: from Rp10k (feed post from Rp35k, digital menu from Rp75k, one-page website Rp150k)\n• Mini Curate Rp99k: digital menu, 5 highlight covers, IG bio, chat reply template, 2 rounds of small revisions\n• Full Curate Rp500k: 9-post feed grid, digital menu + 5 highlight covers, bio + 5 captions, one-page website, plus bonus templates",
      },
    },
    {
      key: "time",
      label: { id: "Berapa lama pengerjaannya?", en: "How long does it take?" },
      answer: {
        id: "Biasanya 7 hari kerja setelah brief lengkap dan DP 50% kami terima. Butuh kurang dari 3 hari kerja? Ada biaya kilat 30–50%, selama jadwal kami masih memungkinkan",
        en: "Usually 7 working days after we have your full brief and the 50% deposit. Need it in under 3 working days? There's a 30–50% rush fee, if we have room",
      },
    },
    {
      key: "start",
      label: { id: "Gimana cara mulainya?", en: "How do I get started?" },
      answer: {
        id: "Cuma 4 langkah:\n1. Kirim DM ke Instagram kami, ceritakan bisnismu dan apa yang perlu dibenahi.\n2. Kirim brief: foto, nama produk, harga, dan tempat pembeli memesan.\n3. Bayar DP 50%, kami mulai kerja.\n4. Cek hasilnya dengan dua kali revisi kecil. File final dikirim setelah lunas",
        en: "Just 4 steps:\n1. Send us a DM on Instagram and tell us about your business and what needs fixing.\n2. Send your brief: photos, product names, prices, and where people order.\n3. Pay a 50% deposit and we get to work.\n4. Review it with two rounds of small revisions. Final files come once it's fully paid",
      },
    },
    {
      key: "pay",
      label: { id: "Cara bayarnya?", en: "How do I pay?" },
      answer: {
        id: "50% di awal, sisanya sebelum file final kami kirim. DP tidak bisa dikembalikan setelah pengerjaan dimulai",
        en: "50% up front, the rest before we send the final files. The deposit can't be refunded once work has started",
      },
    },
    {
      key: "revisions",
      label: { id: "Revisinya berapa kali?", en: "How many revisions?" },
      answer: {
        id: "Dua kali revisi kecil, seperti warna, teks, dan tata letak. Revisi kecil tambahan Rp20k per revisi. Konsep yang benar-benar baru dihitung sebagai pesanan baru",
        en: "Two rounds of small changes, like colors, text, and layout. Extra small revisions are Rp20k each. A whole new concept counts as a new order",
      },
    },
    {
      key: "photos",
      label: { id: "Aku belum punya foto produk", en: "I don't have product photos yet" },
      answer: {
        id: "Untuk pekerjaan desain, foto produk disiapkan sendiri. Belum punya? Pesan layanan foto produk kami (khusus Malang, mulai Rp25k per foto)",
        en: "For design work, you provide the product photos. Don't have any yet? Book our product photo service (Malang only, from Rp25k per photo)",
      },
    },
    {
      key: "outside",
      label: { id: "Bisa di luar Malang?", en: "Do you work outside Malang?" },
      answer: {
        id: "Bisa, pekerjaan desain dilakukan secara online. Sesi foto dan video hanya di Malang",
        en: "Yes, design work happens online. Photo and video shoots are Malang only",
      },
    },
    {
      key: "human",
      label: { id: "Mau ngobrol dengan tim", en: "I'd like to talk to the team" },
      answer: {
        id: "Boleh banget, ada dua cara:\n• DM Instagram @curatelab_, ngobrol langsung dengan tim kami\n• Isi form pemesanan, nanti tim kami yang menghubungi kamu dalam 1×24 jam",
        en: "Of course, there are two ways:\n• DM us on Instagram @curatelab_ to chat with our team directly\n• Fill in the order form and our team will contact you within 24 hours",
      },
      contact: true,
    },
  ];

  /* ---------- 7 soal cek profil ---------- */
  const YES = "yes", NO = "no", NOLINK = "nolink";
  const QUESTIONS = [
    { correct: YES,
      q: { id: "Apakah harga produkmu bisa dilihat di akun IG (postingan, highlight, atau link bio)?", en: "Can people see your prices on your Instagram (posts, highlights, or bio link)?" },
      ok: { id: "Mantap! Pembeli tidak perlu DM cuma untuk tanya harga", en: "Nice! Buyers don't have to DM you just to ask the price" },
      tip: { id: "Pembeli sering malas DM hanya untuk tanya harga. Coba taruh pricelist di highlight atau link bio", en: "Buyers often won't DM just to ask a price. Try putting a price list in a highlight or your bio link" } },
    { correct: YES,
      q: { id: "Apakah daftar produk/menu bisa dilihat di akun IG?", en: "Can people see your product list or menu on your Instagram?" },
      ok: { id: "Bagus, pembeli langsung tahu kamu jual apa saja", en: "Great, buyers instantly know what you sell" },
      tip: { id: "Pembeli perlu tahu pilihan produkmu sebelum pesan. Buat daftar menu di highlight atau postingan khusus", en: "Buyers need to see your options before ordering. Make a menu in a highlight or a dedicated post" } },
    { correct: YES,
      q: { id: "Apakah cara pesan tertulis jelas di profil (nomor WA, link order, atau “DM untuk order”)?", en: "Is it clear on your profile how to order (WhatsApp number, order link, or “DM to order”)?" },
      ok: { id: "Pembeli tahu harus ke mana untuk pesan", en: "Buyers know where to go to order" },
      tip: { id: "Tulis cara pesan di bio, misalnya “Order via WA 08xx” atau “Pesan lewat link di bawah”", en: "Write how to order in your bio, e.g. “Order via WA 08xx” or “Order through the link below”" } },
    { correct: YES, options: [YES, NO, NOLINK],
      q: { id: "Apakah link di bio bisa dibuka dan mengarah ke tempat yang benar?", en: "Does the link in your bio open and go to the right place?" },
      ok: { id: "Link bio aktif, pembeli tinggal klik", en: "Your bio link works, buyers just tap it" },
      tip: { id: "Link di bio adalah cara paling mudah mengarahkan pembeli ke WA, menu, atau aplikasi ojol. Pastikan ada dan bisa dibuka", en: "A bio link is the easiest way to send buyers to WhatsApp, your menu, or a delivery app. Make sure it's there and it opens" } },
    { correct: YES,
      q: { id: "Kalau feed-mu dilihat sekilas, apakah warna dan gayanya senada?", en: "At a glance, do your feed's colors and style match?" },
      ok: { id: "Feed senada membuat usahamu terlihat lebih rapi dan profesional", en: "A consistent feed makes your business look neater and more professional" },
      tip: { id: "Coba pakai 2–3 warna dan gaya foto yang sama supaya feed terlihat lebih rapi", en: "Try sticking to 2–3 colors and one photo style so your feed looks neater" } },
    { correct: YES,
      q: { id: "Apakah foto produkmu terang dan tidak buram?", en: "Are your product photos bright and sharp?" },
      ok: { id: "Foto jelas membantu pembeli membayangkan produknya", en: "Clear photos help buyers picture the product" },
      tip: { id: "Foto di dekat jendela (cahaya alami) sudah bisa membuat produk jauh lebih jelas", en: "Shooting near a window (natural light) can already make your product look much clearer" } },
    { correct: NO, // soal terbalik: jawaban benar = Tidak
      q: { id: "Apakah ada foto/poster produk hasil AI yang bentuknya tidak sama dengan produk asli?", en: "Do you have AI-generated product photos/posters where the product looks different from the real one?" },
      ok: { id: "Bagus, pembeli melihat produk aslimu", en: "Great, buyers see your real product" },
      tip: { id: "Pembeli bisa kecewa kalau produk yang datang berbeda dari foto. Pakai foto asli produkmu", en: "Buyers can be disappointed if what arrives looks different from the photo. Use real photos of your product" } },
  ];

  /* ---------- Teks antarmuka ---------- */
  const UI = {
    id: {
      hello: "Halo! 👋 Ini asisten CurateLab. Pilih pertanyaan di bawah, atau cek profil usahamu dalam 1 menit",
      more: "Ada lagi yang mau ditanyakan?",
      yes: "Ya", no: "Tidak", nolink: "Belum ada link", stop: "Berhenti dulu",
      quizIntro: "Oke! Jawab 7 pertanyaan tentang akun Instagram usahamu, sesuai kondisi sekarang",
      qLabel: (i, n) => `Pertanyaan ${i}/${n}`,
      stopped: "Siap, cek profilnya dihentikan. Kamu bisa mulai lagi kapan saja",
      scoreLabel: "Skor profilmu",
      tiers: [[7, "Profilmu sudah siap order 🎉"], [5, "Tinggal sedikit lagi"], [0, "Ada beberapa hal penting yang bisa dirapikan"]],
      howTo: "Mau tahu caranya? Tanya kami di stan CurateLab atau lewat DM Instagram",
      askDm: "Minta saran lewat DM Instagram", dmHint: (s, n) => `(opsional, sebutkan skor ${s}/${n} di DM)`,
      igDm: "DM Instagram", orderForm: "Isi form pemesanan", retry: "Ulangi cek profil",
    },
    en: {
      hello: "Hi! 👋 This is the CurateLab assistant. Pick a question below, or check your business profile in 1 minute",
      more: "Anything else you'd like to ask?",
      yes: "Yes", no: "No", nolink: "No link yet", stop: "Stop for now",
      quizIntro: "Okay! Answer 7 questions about your business Instagram, as it is today",
      qLabel: (i, n) => `Question ${i}/${n}`,
      stopped: "Got it, the check is stopped. You can start again anytime",
      scoreLabel: "Your profile score",
      tiers: [[7, "Your profile is ready for orders 🎉"], [5, "Almost there"], [0, "A few important things could be tidied up"]],
      howTo: "Want to know how? Ask us at the CurateLab booth or via Instagram DM",
      askDm: "Ask for tips via Instagram DM", dmHint: (s, n) => `(optional, mention your ${s}/${n} score in the DM)`,
      igDm: "DM on Instagram", orderForm: "Fill in the order form", retry: "Check my profile again",
    },
  };

  /* ---------- Elemen ---------- */
  const box = document.querySelector(".chat-box");
  if (!box) return;
  const log = box.querySelector(".chat-box__log");
  const chips = box.querySelector(".chat-box__chips");

  const formLink = document.querySelector(".consult__form-link");
  if (formLink && CHECK_FORM_URL) { formLink.href = CHECK_FORM_URL; formLink.hidden = false; }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = () => (document.documentElement.lang === "id" ? "id" : "en");
  const t = () => UI[lang()];
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (s) => esc(s).replace(/\n/g, "<br>");

  let run = 0;            // naik setiap reset → animasi lama yang tertunda dibatalkan
  let quiz = null;        // { step, answers } saat cek profil berjalan
  const asked = new Set(); // topik yang sudah ditanyakan (untuk urutan tombol)

  /* ---------- Gelembung chat ---------- */
  const scrollDown = () => { log.scrollTo({ top: log.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" }); };

  const addBubble = (html, who = "bot", extra = "") => {
    const el = document.createElement("div");
    el.className = `msg msg--${who} ${extra}`.trim();
    el.innerHTML = html;
    log.appendChild(el);
    scrollDown();
    return el;
  };

  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

  /** Bot "mengetik" dulu, lalu pesan muncul. Durasi menyesuaikan panjang teks. */
  const botSay = async (html, plainLength = 60) => {
    const my = run;
    const typing = addBubble('<span class="typing-dots"><i></i><i></i><i></i></span>', "bot", "msg--typing");
    await wait(Math.min(1400, 450 + plainLength * 6));
    typing.remove();
    if (my !== run) return false;
    addBubble(html, "bot");
    return true;
  };

  const userSay = (text) => addBubble(esc(text), "user");

  /* ---------- Tombol pilihan ---------- */
  const setChips = (items) => {
    chips.innerHTML = items.map((c, i) =>
      c.href
        ? `<a class="chip chip--link" href="${c.href}" target="_blank" rel="noopener">${esc(c.label)} ↗</a>`
        : `<button type="button" class="chip${c.primary ? " chip--primary" : ""}" data-i="${i}">${esc(c.label)}</button>`
    ).join("");
    chips._items = items;
    requestAnimationFrame(scrollDown); // area tombol berubah tinggi → pastikan pesan terakhir tetap terlihat
  };
  const clearChips = () => { chips.innerHTML = ""; chips._items = []; };

  const menuChips = () => {
    const l = lang();
    // topik yang belum ditanya tampil duluan
    const order = [...TOPICS].sort((a, b) => asked.has(a.key) - asked.has(b.key));
    return order.map((tp) => ({ label: tp.label[l], primary: tp.key === "check", run: () => ask(tp) }));
  };

  chips.addEventListener("click", (e) => {
    const btn = e.target.closest("button.chip");
    if (!btn) return;
    const item = chips._items[+btn.dataset.i];
    if (item) item.run();
  });

  /* ---------- Alur ---------- */
  const ask = async (topic) => {
    const l = lang();
    asked.add(topic.key);
    userSay(topic.label[l]);
    clearChips();
    if (topic.key === "check") return startQuiz();
    const ok = await botSay(fmt(topic.answer[l]), topic.answer[l].length);
    if (!ok) return;
    if (topic.contact) {
      setChips([
        { label: t().igDm, href: IG_URL },
        { label: t().orderForm, href: ORDER_FORM_URL },
        ...menuChips().filter((c) => c.label !== topic.label[l]),
      ]);
      return;
    }
    await afterAnswer();
  };

  const afterAnswer = async () => {
    const ok = await botSay(esc(t().more), 20);
    if (ok) setChips(menuChips());
  };

  const startQuiz = async () => {
    quiz = { step: 0, answers: [] };
    if (!(await botSay(esc(t().quizIntro), 70))) return;
    askQuestion();
  };

  const askQuestion = async () => {
    const l = lang(), u = t(), i = quiz.step, item = QUESTIONS[i];
    const html = `<span class="msg__meta">${esc(u.qLabel(i + 1, QUESTIONS.length))}</span>${esc(item.q[l])}`;
    if (!(await botSay(html, item.q[l].length))) return;
    const opts = item.options || [YES, NO];
    setChips([
      ...opts.map((o) => ({ label: u[o], primary: true, run: () => answer(o) })),
      { label: u.stop, run: stopQuiz },
    ]);
  };

  const answer = async (opt) => {
    const l = lang(), u = t(), item = QUESTIONS[quiz.step];
    quiz.answers[quiz.step] = opt;
    userSay(u[opt]);
    clearChips();
    const good = opt === item.correct;
    const fb = good ? item.ok[l] : item.tip[l];
    const html = `<span class="msg__tag ${good ? "is-ok" : "is-tip"}">${good ? "✓" : "!"}</span>${esc(fb)}`;
    if (!(await botSay(html, fb.length))) return;
    quiz.step += 1;
    if (quiz.step < QUESTIONS.length) askQuestion(); else finishQuiz();
  };

  const stopQuiz = async () => {
    userSay(t().stop);
    quiz = null;
    clearChips();
    if (await botSay(esc(t().stopped), 50)) setChips(menuChips());
  };

  const finishQuiz = async () => {
    const u = t(), n = QUESTIONS.length;
    const score = QUESTIONS.reduce((s, q, i) => s + (quiz.answers[i] === q.correct ? 1 : 0), 0);
    const tier = u.tiers.find(([min]) => score >= min)[1];
    const html = `
      <span class="msg__meta">${esc(u.scoreLabel)}</span>
      <span class="score"><b>${score}</b>/${n}</span>
      <strong class="score__tier">${esc(tier)}</strong>
      <span class="score__how">${esc(u.howTo)}</span>`;
    quiz = null;
    if (!(await botSay(html, 80))) return;
    setChips([
      { label: `${u.askDm} ${u.dmHint(score, n)}`, href: IG_URL },
      { label: u.retry, primary: true, run: () => ask(TOPICS[0]) },
      ...menuChips().filter((c) => !c.primary),
    ]);
  };

  /* ---------- Mulai / reset ---------- */
  const reset = async () => {
    run += 1; quiz = null; asked.clear();
    log.innerHTML = ""; clearChips();
    if (await botSay(esc(t().hello), 40)) setChips(menuChips());
  };

  box.querySelector('[data-action="reset"]')?.addEventListener("click", reset);
  document.addEventListener("langchange", reset);

  // Mulai percakapan saat chat pertama kali terlihat (supaya animasi mengetiknya terlihat)
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); if (!log.children.length) reset(); }
    }, { threshold: 0.3 });
    io.observe(box);
  } else {
    reset();
  }
})();
