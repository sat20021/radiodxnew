/* all-cases.js — all-cases.html: modality filter + sabhi cases answer ke saath.
   Link se bhi filter lagta hai: all-cases.html?m=CT */
(function () {
  const root = document.getElementById("all-cases");
  const bar = document.getElementById("modality-bar");
  if (!root || typeof CASES === "undefined") return;

  const MODS = (typeof MODALITIES !== "undefined") ? MODALITIES : ["CT", "MRI", "X-Ray", "PET-CT", "IR"];
  const norm = s => String(s).toLowerCase().replace(/[^a-z]/g, "");

  // har case ki modality: c.modality likha ho to wahi, warna tags me se dhundh lo
  function modalityOf(c) {
    if (c.modality) return c.modality;
    return (c.tags || []).find(t => MODS.some(m => norm(m) === norm(t))) || "";
  }

  // URL se ?m=CT padho
  const param = new URLSearchParams(location.search).get("m");
  let active = MODS.find(m => norm(m) === norm(param || "")) || "All";
  if (location.hash.startsWith("#case-")) active = "All";   // Reveal Answer se aaye ho to sab dikhao

  function drawBar() {
    const count = m => CASES.filter(c => m === "All" || norm(modalityOf(c)) === norm(m)).length;
    bar.innerHTML = ["All", ...MODS].map(m =>
      `<button class="cod-mod ${m === active ? "active" : ""}" data-m="${m}">${m}<span class="cod-count">${count(m)}</span></button>`
    ).join("");
    bar.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      active = b.dataset.m;
      history.replaceState(null, "", active === "All" ? "all-cases.html" : "all-cases.html?m=" + encodeURIComponent(active));
      draw();
    }));
  }

  function draw() {
    drawBar();
    const list = CASES.map((c, i) => ({ c, i })).filter(x => active === "All" || norm(modalityOf(x.c)) === norm(active));
    if (!list.length) {
      root.innerHTML = `<div class="ac-empty"><strong>${active} cases jaldi aa rahe hain.</strong><br>Abhi is modality ka koi case upload nahi hua hai.</div>`;
      return;
    }
    root.innerHTML = list.map(({ c, i }) => `
      <section class="cod-card ac-case" id="case-${i + 1}">
        <div class="cod-image"><img src="${c.image}" alt="${c.imageAlt}"></div>
        <div class="cod-body">
          <div class="cod-tags">
            <span class="cod-chip">${c.number || "Case " + (i + 1)}</span>
            ${c.tags.map(t => `<span class="cod-chip">${t}</span>`).join("")}
          </div>
          <h4 class="cod-question">${c.question}</h4>
          <ol class="cod-options" type="A">
            ${c.options.map((o, k) => `<li class="${k === c.correct ? "correct" : ""}">${o}</li>`).join("")}
          </ol>
          <div class="cod-answer ac-answer">
            <strong>Answer: ${"ABCD"[c.correct]} — ${c.answer}</strong>
            <ul>${c.explanation.map(e => `<li>${e}</li>`).join("")}</ul>
          </div>
        </div>
      </section>`).join("");
    const hit = location.hash && document.querySelector(location.hash);
    if (hit) { hit.classList.add("ac-focus"); hit.scrollIntoView(); }
  }
  draw();
})();
