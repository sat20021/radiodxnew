/* case-of-the-day.js — HOMEPAGE
   - upar modality chips (CT, MRI, X-Ray, PET-CT, IR): click karne par all-cases.html naye tab me us modality ke cases ke saath khulta hai
   - neeche sirf Case 1 (image + question + options)
   - "Reveal Answer" -> all-cases.html naye tab me */
(function () {
  const root = document.getElementById("case-of-the-day");
  if (!root || typeof CASES === "undefined") return;

  // Modality list: cases-data.js me MODALITIES likha ho to wahi, warna ye default
  const MODS = (typeof MODALITIES !== "undefined") ? MODALITIES : ["CT", "MRI", "X-Ray", "PET-CT", "IR"];
  const c = CASES[0];   // 0 = pehla case. Doosra case front par chahiye to 1 likh do.

  root.innerHTML = `
    <div class="cod-filter">
      <span class="cod-filter-label">Browse by modality:</span>
      ${MODS.map(m => `<a class="cod-mod" href="all-cases.html?m=${encodeURIComponent(m)}" target="_blank" rel="noopener">${m}</a>`).join("")}
    </div>
    <div class="cod-card">
      <div class="cod-image"><img src="${c.image}" alt="${c.imageAlt}"></div>
      <div class="cod-body">
        <div class="cod-tags">
          <span class="cod-chip">${c.number}</span>
          ${c.tags.map(t => `<span class="cod-chip">${t}</span>`).join("")}
        </div>
        <h4 class="cod-question">${c.question}</h4>
        <ol class="cod-options" type="A">
          ${c.options.map(o => `<li>${o}</li>`).join("")}
        </ol>
        <a class="cod-reveal" href="all-cases.html#case-1" target="_blank" rel="noopener">Reveal Answer →</a>
      </div>
    </div>`;

  const opts = root.querySelectorAll(".cod-options li");
  opts.forEach(li => li.addEventListener("click", () => {
    opts.forEach(o => o.classList.remove("picked"));
    li.classList.add("picked");
  }));
})();
