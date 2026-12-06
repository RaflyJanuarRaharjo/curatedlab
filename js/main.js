/* CurateLab — interaksi halaman */
(() => {
  "use strict";

  /* ---------- Mobile nav ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (toggle && mobileNav) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobileNav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    mobileNav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  }

  /* ---------- Language switch (UI state saja) ---------- */
  document.querySelectorAll(".lang-switch__btn").forEach((btn, _, all) => {
    btn.addEventListener("click", () => {
      all.forEach((b) => b.classList.toggle("is-active", b === btn));
      document.documentElement.lang = btn.dataset.lang;
    });
  });

  /* ---------- Work filter tabs ---------- */
  const tabs = document.querySelectorAll(".tabs__item");
  const cards = document.querySelectorAll(".work-card");
  const empty = document.querySelector(".work__empty");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      let visible = 0;
      const matches = [...cards].map((card) => filter === "all" || card.dataset.category.split(" ").includes(filter));
      visible = matches.filter(Boolean).length;

      // Fade out dulu, lalu tukar kartu yang tampil
      cards.forEach((card) => card.classList.add("is-leaving"));
      setTimeout(() => {
        cards.forEach((card, i) => { card.hidden = !matches[i]; });
        requestAnimationFrame(() => cards.forEach((card) => card.classList.remove("is-leaving")));
      }, 250);
      if (empty) setTimeout(() => { empty.hidden = visible > 0; }, 250);
    });
  });

  /* ---------- FAQ: hanya satu item terbuka ---------- */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faqItems.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  /* ---------- Hero video: sembunyikan jika file belum ada ---------- */
  const video = document.querySelector(".hero__video");
  if (video) {
    const source = video.querySelector("source");
    (source || video).addEventListener("error", () => { video.style.visibility = "hidden"; });
  }
})();
