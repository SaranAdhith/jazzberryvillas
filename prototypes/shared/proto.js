/* Shared prototype script. Plain JavaScript, no libraries: the prototypes only need scroll progress,
   reveals and a header. The real build (Phase 3) uses GSAP + ScrollTrigger + Lenis, as the Cholan site does.
   Every word below is from the brochure (site/content/*.json). */
(function () {
  const root = document.documentElement;
  const forced = new URLSearchParams(location.search).has("reduced");
  const reduced = forced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");
  if (reduced) root.classList.add("reduced");
  const JV = (window.JV = { reduced });

  /* ---- Shared sections, injected after each direction's own hero ---- */
  const tag = (t) => `<span class="tag">${t}</span>`;
  const SHARED = `
  <section class="section" id="home" aria-labelledby="home-t">
    <div class="wrap manifesto">
      <div style="display:grid;gap:var(--space-m)">
        <p class="eyebrow" data-reveal>More than a home</p>
        <h2 id="home-t" class="display lines" data-lines>What makes a house|<em>a home?</em></h2>
        <p class="body" data-reveal style="--d:200ms">Is it the beauty of its architecture? The comfort of its interiors? The greenery surrounding it?</p>
      </div>
      <p class="warm" data-warm data-keys="laughter,wisdom,warmth,generations,closer.">Or the laughter of children, the wisdom of grandparents and the warmth of a family coming together? At Jazzberry Villas, we believe a truly beautiful home is one that brings generations closer.</p>
    </div>
  </section>

  <section class="section alt" id="generations" aria-labelledby="gen-t">
    <div class="wrap">
      <div class="gens-head">
        <p class="eyebrow" data-reveal>One address. Four generations.</p>
        <h2 id="gen-t" class="display lines" data-lines>A community that|brings generations|<em>together</em></h2>
      </div>
      <ol class="gens">
        ${[
          ["Grandparents", "Peace, dignity, wellness, companionship and a relaxed lifestyle."],
          ["Parents", "Security, convenience, quality living and a valuable asset for the future."],
          ["Young adults", "Independence, connectivity, recreation and a vibrant social environment."],
          ["Children", "Open spaces, nature, friendship, outdoor activities and a happy childhood."],
        ].map(([h, p], i) => `<li class="gen" data-reveal style="--d:${i * 90}ms"><span class="no">0${i + 1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join("")}
      </ol>
      <p class="statement gens-foot" data-reveal>The greatest luxury is not simply owning a beautiful home. It is having a beautiful community around you.</p>
    </div>
  </section>

  <section class="section" id="plan" aria-labelledby="plan-t">
    <div class="wrap">
      <div class="pair-head">
        <div style="display:grid;gap:var(--space-m)">
          <p class="eyebrow" data-reveal>The master plan</p>
          <h2 id="plan-t" class="display lines" data-lines>A thoughtfully|<em>planned</em> community</h2>
        </div>
        <p class="body" data-reveal>Thirty-six residential plots arranged along a 36 ft internal road and 30 ft cross roads, with an entrance from the main road and a dedicated amenity zone.</p>
      </div>
      <dl class="facts">
        <div class="fact" data-reveal><dt>36</dt><dd>Residential plots</dd></div>
        <div class="fact" data-reveal style="--d:90ms"><dt>36<small>ft</small></dt><dd>Internal road</dd></div>
        <div class="fact" data-reveal style="--d:180ms"><dt>30<small>ft</small></dt><dd>Cross roads</dd></div>
        <div class="fact" data-reveal style="--d:270ms"><dt>8</dt><dd>Managed services, run by the Villa Welfare Association</dd></div>
      </dl>
      <p class="caveat" data-reveal>Illustrative layout. Not to scale. Subject to the final approved master plan.</p>
    </div>
  </section>

  <section class="section alt" id="villas" aria-labelledby="villas-t">
    <div class="wrap">
      <div class="pair-head">
        <div style="display:grid;gap:var(--space-m)">
          <p class="eyebrow" data-reveal>Your villa. Your garden. Your legacy.</p>
          <h2 id="villas-t" class="display lines" data-lines>Independent|<em>villas</em></h2>
        </div>
        <p class="body" data-reveal>Stone, timber and textured finishes, deep sunshades, covered car porches and landscaped frontage give each villa a distinctive identity.</p>
      </div>
      <div class="pair">
        <figure><div class="media" data-reveal="clip"><img src="../assets/villa-stone-timber-single-storey.jpg" alt="Artist's impression of a low stone-and-timber villa with a covered car porch" loading="lazy" width="1600" height="939">${tag("Artist's impression")}</div>
          <div class="card-meta"><h3>Villa designs</h3><a class="link" href="#villas">View floor plans <span aria-hidden="true">→</span></a></div></figure>
        <figure><div class="media" data-reveal="clip" style="--d:150ms"><img src="../assets/villa-two-storey-day.jpg" alt="Artist's impression of a two-storey villa with wide overhanging roofs" loading="lazy" width="1600" height="900">${tag("Artist's impression")}</div>
          <div class="card-meta"><h3>East-facing villa</h3><span class="label">Four bedrooms</span></div></figure>
      </div>
    </div>
  </section>

  <section class="section wash" id="enquire" aria-labelledby="close-t">
    <div class="wrap closing">
      <p class="eyebrow" data-reveal>Avinashi · Coimbatore to Salem NH</p>
      <h2 id="close-t" class="display lines" data-lines>Your next chapter|<em>begins here</em></h2>
      <p class="body" data-reveal style="text-align:center">Come with your dreams. Choose your home. Become part of a community.</p>
      <div class="actions" data-reveal style="--d:150ms">
        <a class="btn" href="#enquire">Book a private site visit <span class="arrow" aria-hidden="true">→</span></a>
        <a class="btn btn-ghost" href="#enquire">Request the brochure</a>
      </div>
    </div>
  </section>

  <footer class="footer"><div class="wrap">
    <p>Images and illustrations are conceptual and for representation only. Amenities and facilities described as envisioned or proposed are subject to the final approved master plan, statutory approvals and applicable regulations.</p>
    <p>Prototype for design review. Phone, WhatsApp and RERA details are left out until the client supplies them.</p>
  </div></footer>`;

  const HEADER = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header on-media"><div class="wrap">
    <a class="wordmark" href="#top" aria-label="Jazzberry Villas, home"><b>JAZZBERRY</b><i>VILLAS</i></a>
    <nav class="nav" aria-label="Main"><a href="#generations">The community</a><a href="#villas">Villas</a><a href="#plan">Master plan</a><a href="#home">Wellness</a></nav>
    <div class="header-right"><a class="btn" href="#enquire">Enquire</a><button class="menu-btn" aria-label="Menu (not wired in the prototype)"><span></span><span></span></button></div>
  </div></header>`;

  const here = (document.body.dataset.proto || "").toLowerCase();
  const CHIP = `<nav class="proto-chip" aria-label="Prototype navigation">
    <a href="../index.html">Overview</a>
    <a href="../a-evening-estate/" ${here === "a" ? 'aria-current="page"' : ""}>A</a>
    <a href="../b-daybreak/" ${here === "b" ? 'aria-current="page"' : ""}>B</a>
    <a href="../c-heirloom/" ${here === "c" ? 'aria-current="page"' : ""}>C</a>
    <a href="../system.html">System</a>
    <button type="button" aria-label="Hide prototype navigation" onclick="this.parentNode.remove()">×</button></nav>`;

  JV.mount = function () {
    const main = document.getElementById("main");
    document.body.insertAdjacentHTML("afterbegin", HEADER);
    if (main && !main.hasAttribute("data-no-shared")) main.insertAdjacentHTML("beforeend", SHARED);
    document.body.insertAdjacentHTML("beforeend", CHIP);
    lines(); warm(); reveals(); header(); scenes();
  };

  /* "a|b" -> masked lines that rise one by one. Screen readers get the plain sentence. */
  function lines() {
    document.querySelectorAll("[data-lines]").forEach((el) => {
      const parts = el.innerHTML.split("|");
      const plain = el.textContent.replace(/\|/g, " ");
      el.innerHTML = `<span class="sr-only">${plain}</span>` + parts.map((p, i) => `<span class="line-mask" aria-hidden="true"><span style="--i:${i}">${p}</span></span>`).join("");
    });
  }

  /* Manifesto: each word lights up as the paragraph crosses the middle of the screen. */
  function warm() {
    document.querySelectorAll("[data-warm]").forEach((el) => {
      const keys = (el.dataset.keys || "").split(",");
      el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w${keys.includes(w.replace(/[?,]/g, "")) || keys.includes(w) ? " key" : ""}">${w}</span>`).join(" ");
      if (reduced) return;
      const ws = [...el.querySelectorAll(".w")];
      const tick = () => {
        const r = el.getBoundingClientRect(), vh = innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.45)));
        const n = Math.round(p * ws.length);
        ws.forEach((w, i) => w.classList.toggle("on", i < n));
      };
      addEventListener("scroll", tick, { passive: true }); tick();
    });
  }

  function reveals() {
    const els = document.querySelectorAll("[data-reveal], .lines");
    if (reduced || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    // A clipped element has no visible area, so the observer watches its parent and reveals the child.
    const map = new Map();
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { map.get(e.target).forEach((t) => t.classList.add("in")); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    els.forEach((e) => {
      if (e.closest("[data-hero]")) return;
      const watch = e.dataset.reveal === "clip" ? e.parentElement : e;
      if (!map.has(watch)) { map.set(watch, []); io.observe(watch); }
      map.get(watch).push(e);
    });
  }

  function header() {
    const h = document.querySelector(".site-header"), hero = document.querySelector("[data-hero]");
    let last = 0;
    const lightHero = document.body.dataset.proto === "b";
    if (lightHero) h.classList.remove("on-media");
    const on = () => {
      const y = scrollY, past = hero ? y > hero.offsetHeight - innerHeight * 0.5 : y > 40;
      h.classList.toggle("is-solid", y > 40 && (past || lightHero));
      if (!lightHero) h.classList.toggle("on-media", !past);
      h.classList.toggle("is-hidden", past && y > last + 4);
      if (y < last - 4) h.classList.remove("is-hidden");
      last = y;
    };
    addEventListener("scroll", on, { passive: true }); on();
  }

  /* Scroll scenes: any [data-scene] gets --p (0 to 1) as it scrolls through. CSS does the rest,
     so motion is always tied to the scrollbar and never fights the reader. */
  function scenes() {
    const els = [...document.querySelectorAll("[data-scene]")];
    if (!els.length) return;
    if (reduced) { els.forEach((e) => e.style.setProperty("--p", e.dataset.rest || "0")); return; }
    let raf = 0;
    const tick = () => {
      raf = 0;
      els.forEach((e) => {
        const r = e.getBoundingClientRect();
        const total = e.dataset.scene === "enter" ? r.height + innerHeight : r.height - innerHeight;
        const done = e.dataset.scene === "enter" ? innerHeight - r.top : -r.top;
        e.style.setProperty("--p", Math.min(1, Math.max(0, total > 0 ? done / total : 0)).toFixed(4));
      });
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener("scroll", req, { passive: true }); addEventListener("resize", req); tick();
  }

  /* Hero intro: adds .ready after the optional preloader, which starts the CSS entrances. */
  JV.intro = function (ms) {
    const go = () => { root.classList.add("ready"); document.querySelectorAll("[data-hero] .lines, [data-hero] [data-reveal]").forEach((e) => e.classList.add("in")); };
    if (reduced) return go();
    setTimeout(go, ms || 60);
  };
})();
