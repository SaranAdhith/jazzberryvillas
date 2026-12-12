/* A · Evening Estate. The preloader plays on every load here so it can be reviewed;
   in the real site it plays once per session, on the home page only, and never with reduced motion. */
JV.mount();
(function () {
  const pl = document.querySelector(".preloader");
  if (JV.reduced || !pl) return JV.intro();
  const img = document.querySelector(".hero-media img");
  const loaded = img.complete ? Promise.resolve() : new Promise((r) => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // Minimum 1.9 s so the hairline can finish; maximum 4 s if the photo is slow.
  Promise.all([wait(1900), Promise.race([loaded, wait(4000)])]).then(() => { pl.classList.add("done"); JV.intro(450); });
})();
