/* CurateLab — loader intro
   Menunggu font siap (maks. MAX_WAIT), menampilkan minimal MIN_TIME,
   lalu menggeser panel ke atas dan melepas kelas .is-loading di <html>. */
(() => {
  "use strict";

  const MIN_TIME = 1600; // ms, durasi minimal loader tampil
  const MAX_WAIT = 4000; // ms, jangan menunggu aset lebih lama dari ini
  const EXIT_TIME = 1000; // ms, sama dengan transition di loader.css

  const root = document.documentElement;
  const loader = document.querySelector(".loader");
  if (!loader) { root.classList.remove("is-loading"); return; }

  const num = loader.querySelector(".loader__num");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = performance.now();

  // Aset yang ditunggu: font + <img> non-lazy (video & gambar lazy tidak ditunggu)
  const imgs = [...document.images].filter((img) => !img.complete && img.loading !== "lazy");
  const tasks = [document.fonts ? document.fonts.ready : Promise.resolve(), ...imgs.map((img) =>
    new Promise((res) => { img.addEventListener("load", res, { once: true }); img.addEventListener("error", res, { once: true }); })
  )];
  let loaded = 0;
  tasks.forEach((t) => t.then(() => { loaded++; }));

  const assetsReady = Promise.race([
    Promise.all(tasks),
    new Promise((res) => setTimeout(res, MAX_WAIT)),
  ]);
  let ready = false;
  assetsReady.then(() => { ready = true; });

  // Angka berjalan: dibatasi oleh waktu minimal & progres aset
  let shown = 0;
  const tick = (now) => {
    const timeP = Math.min(1, (now - start) / MIN_TIME);
    const assetP = ready ? 1 : (loaded / tasks.length) * 0.9;
    const target = Math.min(timeP, Math.max(assetP, timeP * 0.9)) * 100;
    shown += (target - shown) * 0.12;
    if (ready && timeP >= 1 && target - shown < 0.5) shown = 100;

    num.textContent = Math.floor(shown);
    loader.style.setProperty("--load", (shown / 100).toFixed(3));

    if (shown >= 100) return finish();
    requestAnimationFrame(tick);
  };

  const finish = () => {
    loader.classList.add("is-done");
    loader.setAttribute("aria-busy", "false");
    // Hero mulai masuk sedikit sebelum panel selesai naik
    setTimeout(() => root.classList.remove("is-loading"), EXIT_TIME * 0.45);
    setTimeout(() => loader.classList.add("is-hidden"), EXIT_TIME + 50);
  };

  loader.setAttribute("aria-busy", "true");
  if (reduceMotion) {
    assetsReady.then(() => { num.textContent = "100"; finish(); });
  } else {
    requestAnimationFrame(tick);
  }
})();
