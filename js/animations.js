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
    [".step", "up", 120],
    [".plan", "up", 120],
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

  /* ---------- 3. Scroll-driven: header, hero, 99k, parallax ---------- */
  const header = document.querySelector(".site-header");
  const heroMedia = document.querySelector(".hero__media");
  const price = document.querySelector(".stats__price");
  const priceValue = document.querySelector(".stats__price-value");
  const steps = document.querySelectorAll(".step");
  const stepSpeeds = [0.06, -0.04, -0.1, 0.03];

  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;

    header?.classList.toggle("is-scrolled", window.scrollY > 10);

    if (reduceMotion || !isDesktop()) return;

    // Hero: 0 saat video baru terlihat, 1 setelah di-scroll ±60% tinggi layar
    if (heroMedia) {
      const p = clamp(window.scrollY / (vh * 0.5));
      heroMedia.style.setProperty("--p", p.toFixed(3));
    }

    // 99k membesar saat section masuk layar
    if (price && priceValue) {
      const r = price.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.7));
      priceValue.style.setProperty("--p", p.toFixed(3));
    }

    // Parallax ringan pada kartu step
    steps.forEach((step, i) => {
      const r = step.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - vh / 2) * (stepSpeeds[i] || 0);
      step.style.transform = step.classList.contains("is-visible")
        ? `translate3d(0, ${offset.toFixed(1)}px, 0)`
        : "";
    });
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
    document.fonts?.ready.then(moveIndicator);
    moveIndicator();
  }
})();
