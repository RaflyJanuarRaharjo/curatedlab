/* CurateLab — animasi scroll (reveal, progress, parallax, counter) */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktop = () => window.matchMedia("(min-width: 961px)").matches;
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

  /* ---------- 1. Reveal on scroll ----------
     Target diatur di sini supaya HTML tetap bersih.
     [selector, tipe, stagger(ms)] — stagger dihitung per parent. */
  const revealTargets = [
    [".stats__bar", "fade", 0],
    [".stats__headline, .stats__subline, .stats__tagline", "up", 100],
    [".stats__count", "up", 0],
    [".service-row", "up", 60],
    [".stats__price", "fade", 0],
    [".section-head__title, .section-head__desc", "up", 120],
    [".tabs", "fade", 0],
    [".work-card", "up", 120],
    [".plan", "up", 120],
    [".consult__intro, .chat-box", "up", 120],
    [".faq__intro", "up", 0],
    [".faq-item", "up", 70],
    [".site-footer__check, .footer-col", "up", 80],
  ];

  revealTargets.forEach(([selector, type, stagger]) => {
    const counters = new Map();
    document.querySelectorAll(selector).forEach((el) => {
      const i = counters.get(el.parentElement) || 0;
      counters.set(el.parentElement, i + 1);
      el.dataset.reveal = type;
      el.style.setProperty("--reveal-delay", `${i * stagger}ms`);
    });
  });

  const revealEls = document.querySelectorAll("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach((el) => {
      io.observe(el);
      // Setelah reveal selesai, hapus delay supaya parallax/hover langsung responsif
      el.addEventListener("transitionend", (e) => {
        if (e.propertyName === "opacity" && el.classList.contains("is-visible")) el.classList.add("is-settled");
      });
    });
  }

  /* ---------- 2. Counter (7, 99k) ---------- */
  const countUp = (el, to, suffix = "", duration = 1400) => {
    if (reduceMotion) return;
    const start = performance.now();
    const tick = (now) => {
      const t = clamp((now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(to * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = "0" + suffix;
    requestAnimationFrame(tick);
  };

  const counterTargets = [
    [document.querySelector(".stats__number"), 7, ""],
    [document.querySelector(".stats__amount"), 99, "k"],
  ];
  if ("IntersectionObserver" in window) {
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const [, to, suffix] = counterTargets.find(([el]) => el === entry.target);
        countUp(entry.target, to, suffix);
        counterIO.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counterTargets.forEach(([el]) => el && counterIO.observe(el));
  }

  /* ---------- 3. Scroll-driven: header, showcase, 99k, How it works ---------- */
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const header = document.querySelector(".site-header");
  const price = document.querySelector(".stats__price");
  const priceValue = document.querySelector(".stats__price-value");

  /* 3a. Showcase video (ala Lowkey Studio):
     muncul terpotong di bawah teks hero → membesar sampai full layar
     sambil ditahan (sticky) → ditahan sebentar → halaman lanjut. */
  const showcase = document.querySelector(".hero__showcase");
  const frame = document.querySelector(".hero__frame");
  const SHOWCASE = {
    insetX: 0,        // % kiri & kanan yang dipotong di awal
    insetTop: 4,      // % atas yang dipotong di awal
    insetBottom: 40,  // % bawah yang dipotong di awal
    radius: 0,        // px sudut di awal
    zoom: 1.25,       // zoom isi video di awal
    growUntil: 0.8,   // selesai membesar setelah di-scroll 80% tinggi layar sejak menempel
  };
  const applyShowcase = (p) => {
    const inv = 1 - p;
    frame.style.setProperty("--inset-x", `${SHOWCASE.insetX * inv}%`);
    frame.style.setProperty("--inset-top", `${SHOWCASE.insetTop * inv}%`);
    frame.style.setProperty("--inset-bottom", `${SHOWCASE.insetBottom * inv}%`);
    frame.style.setProperty("--radius", `${SHOWCASE.radius * inv}px`);
    frame.style.setProperty("--zoom", String(1 + (SHOWCASE.zoom - 1) * inv));
  };
  if (frame && reduceMotion) applyShowcase(1);

  /* 3b. How it works: section ditahan, step muncul satu per satu */
  const how = document.querySelector(".how");
  const howSteps = how ? [...how.querySelectorAll(".step")] : [];
  const canPin = () =>
    !reduceMotion && window.matchMedia("(min-width: 961px) and (min-height: 760px)").matches;

  const updateHow = (vh) => {
    if (!how) return;
    const pinned = canPin();
    how.classList.toggle("how--pinned", pinned);
    if (!pinned) {
      howSteps.forEach((s) => s.classList.add("is-active"));
      return;
    }
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h-scrolled")) || 0;
    const r = how.getBoundingClientRect();
    const scrollable = r.height - (vh - headerH);      // jarak scroll selama ditahan
    const p = clamp(-(r.top - headerH) / scrollable);  // 0 → 1
    how.style.setProperty("--how-p", p.toFixed(3));
    // step ke-i aktif setelah progress melewati i/(n+0.5) → step terakhir tetap sempat "ditahan"
    howSteps.forEach((step, i) => {
      step.classList.toggle("is-active", p >= i / (howSteps.length + 0.5) && r.top < vh * 0.5);
    });
  };

  /* 3c. Ilustrasi step: animasi diputar saat step terlihat di layar */
  if ("IntersectionObserver" in window) {
    const stepIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle("in-view", e.isIntersecting));
    }, { threshold: 0.35 });
    howSteps.forEach((step) => stepIO.observe(step));
  } else {
    howSteps.forEach((step) => step.classList.add("in-view"));
  }

  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;

    header?.classList.toggle("is-scrolled", window.scrollY > 10);
    updateHow(vh);

    if (reduceMotion) return;

    if (showcase && frame && !isDesktop()) {
      applyShowcase(1);                              // mobile: video langsung utuh
    } else if (showcase && frame) {
      const top = showcase.getBoundingClientRect().top;
      applyShowcase(easeInOut(clamp((vh - top) / (vh + vh * SHOWCASE.growUntil))));
    }

    if (price && priceValue && isDesktop()) {
      const r = price.getBoundingClientRect();
      priceValue.style.setProperty("--p", clamp((vh - r.top) / (vh * 0.7)).toFixed(3));
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();

  /* ---------- 4. Indikator tab yang bergeser ---------- */
  const tabs = document.querySelector(".tabs");
  if (tabs) {
    const indicator = document.createElement("span");
    indicator.className = "tabs__indicator";
    indicator.setAttribute("aria-hidden", "true");
    tabs.appendChild(indicator);

    const moveIndicator = () => {
      const active = tabs.querySelector(".tabs__item.is-active");
      if (!active) return;
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.transform = `translateX(${active.offsetLeft}px)`;
    };

    tabs.addEventListener("click", (e) => {
      if (e.target.closest(".tabs__item")) requestAnimationFrame(moveIndicator);
    });
    window.addEventListener("resize", moveIndicator);
    document.addEventListener("langchange", () => requestAnimationFrame(moveIndicator));
    document.fonts?.ready.then(moveIndicator);
    moveIndicator();
  }
})();
