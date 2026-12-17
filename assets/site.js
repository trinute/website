(() => {
  const MEALS = window.TRINUTE_MEALS || [];
  const ROT = window.TRINUTE_ROTATION || [];
  const kcal = window.TRINUTE_KCAL;
  const byId = Object.fromEntries(MEALS.map(m => [m.id, m]));
  const TYPES = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snacks" };
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---- mobile nav ----
  const toggle = $(".menu-toggle");
  if (toggle) toggle.addEventListener("click", () => $(".nav").classList.toggle("open"));

  // ---- macro donut: share of calories from carbs / protein / fat ----
  function donut(m) {
    const c = m.c * 4, p = m.p * 4, f = m.f * 9, t = c + p + f;
    const a = (c / t) * 360, b = a + (p / t) * 360;
    return `background: conic-gradient(var(--carbs) 0 ${a}deg, var(--protein) ${a}deg ${b}deg, var(--fats) ${b}deg 360deg)`;
  }

  function card(m, scale = 1) {
    const g = v => Math.round(v * scale);
    return `<button class="meal" data-id="${m.id}" aria-label="${esc(m.name)}">
      <div class="meal-visual" style="background:${m.bg}">
        <span class="badge">${m.signature ? "★ Signature" : esc(m.tags[0] || TYPES[m.type])}</span>
        <div class="donut" style="${donut(m)}"><span>${g(m.p)}g</span></div>
        <span class="kcal">${kcal(m, scale)} kcal</span>
      </div>
      <div class="meal-body">
        <h3>${esc(m.name)}</h3>
        <p>${esc(m.desc)}</p>
        <div class="macros">
          <span class="m-c"><b>${g(m.c)}g</b>Carbs</span>
          <span class="m-p"><b>${g(m.p)}g</b>Protein</span>
          <span class="m-f"><b>${g(m.f)}g</b>Fats</span>
        </div>
      </div>
    </button>`;
  }

  // ---- meal detail dialog ----
  const dlg = $("#meal-dialog");
  let currentScale = 1;
  function openMeal(id) {
    const m = byId[id];
    if (!m || !dlg) return;
    const g = v => Math.round(v * currentScale);
    dlg.innerHTML = `
      <div class="dlg-visual" style="background:${m.bg}">
        <div class="donut" style="${donut(m)}"><span>${kcal(m, currentScale)}</span></div>
        <button class="dlg-close" aria-label="Close">×</button>
      </div>
      <div class="dlg-body">
        <div class="tags">${m.tags.map(t => `<span>${esc(t)}</span>`).join("")}<span>Vegetarian</span></div>
        <h3>${esc(m.name)}</h3>
        <p>${esc(m.desc)}</p>
        <div class="macros">
          <span class="m-c"><b>${g(m.c)}g</b>Carbs</span>
          <span class="m-p"><b>${g(m.p)}g</b>Protein</span>
          <span class="m-f"><b>${g(m.f)}g</b>Fats</span>
          <span style="background:var(--cream)"><b>${kcal(m, currentScale)}</b>kcal</span>
        </div>
        <div class="ing">${m.ing.map(i => `<span>${esc(i)}</span>`).join("")}</div>
        <a class="btn btn-dark" href="index.html#plans" style="width:100%">Get this in your plan</a>
      </div>`;
    $(".dlg-close", dlg).addEventListener("click", () => dlg.close());
    dlg.showModal();
  }
  if (dlg) dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener("click", e => {
    const b = e.target.closest(".meal");
    if (b) openMeal(b.dataset.id);
  });

  // ---- home page: menu preview ----
  const preview = $("#menu-preview");
  if (preview) preview.innerHTML = ["l1", "b1", "d7", "l6"].map(id => card(byId[id])).join("");

  // ---- home page: plan calorie picker ----
  document.querySelectorAll(".plan").forEach(plan => {
    const base = Number(plan.dataset.base);
    const priceEl = $(".price b", plan);
    plan.querySelectorAll(".kcal-picker button").forEach(btn => btn.addEventListener("click", () => {
      plan.querySelectorAll(".kcal-picker button").forEach(x => x.classList.remove("on"));
      btn.classList.add("on");
      const add = Number(btn.dataset.add || 0);
      priceEl.textContent = "₹" + (base + add).toLocaleString("en-IN");
    }));
  });

  // ---- home page: consult form (front-end only until a backend is wired) ----
  const form = $("#consult-form");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    $(".form-done", form).style.display = "block";
    form.querySelector("button[type=submit]").disabled = true;
  });

  // ---- menu page ----
  const menuRoot = $("#menu-root");
  if (!menuRoot) return;

  const state = { day: (new Date().getDay() + 6) % 7, type: "all", diet: "all", scale: 1 };
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const monday = new Date(); monday.setDate(monday.getDate() - state.day);

  const daysEl = $("#days");
  daysEl.innerHTML = dayNames.map((d, i) => {
    const dt = new Date(monday); dt.setDate(monday.getDate() + i);
    return `<button data-day="${i}">${d}<b>${dt.getDate()}</b></button>`;
  }).join("");
  daysEl.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    state.day = Number(b.dataset.day); render();
  });
  $("#types").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    state.type = b.dataset.type; render();
  });
  $("#diet").addEventListener("change", e => { state.diet = e.target.value; render(); });
  $("#portion").addEventListener("change", e => { state.scale = Number(e.target.value); render(); });

  function render() {
    currentScale = state.scale;
    daysEl.querySelectorAll("button").forEach(b => b.classList.toggle("on", Number(b.dataset.day) === state.day));
    $("#types").querySelectorAll(".chip").forEach(b => b.classList.toggle("on", b.dataset.type === state.type));

    const all = ROT[state.day].map(id => byId[id]);
    const meals = all.filter(m =>
      (state.type === "all" || m.type === state.type) &&
      (state.diet === "all" || m.tags.includes(state.diet)));

    // A sample day: one breakfast, lunch, dinner and snack from today's rotation.
    const sample = ["breakfast", "lunch", "dinner", "snack"].map(t => all.find(m => m.type === t));
    const tot = sample.reduce((a, m) => ({ c: a.c + m.c, p: a.p + m.p, f: a.f + m.f }), { c: 0, p: 0, f: 0 });
    const s = state.scale, kc = tot.c * 4 + tot.p * 4 + tot.f * 9;
    const pct = v => (v / kc * 100).toFixed(1);

    let html = `<div class="day-total">
      <div><strong>Sample ${dayNames[state.day]}</strong><br><small style="color:var(--muted)">first breakfast, lunch, dinner &amp; snack</small></div>
      <div class="bar" title="Share of calories">
        <i style="width:${pct(tot.c * 4)}%;background:var(--carbs)"></i>
        <i style="width:${pct(tot.p * 4)}%;background:var(--protein)"></i>
        <i style="width:${pct(tot.f * 9)}%;background:var(--fats)"></i>
      </div>
      <dl>
        <div><dt>kcal</dt><dd>${Math.round(kc * s)}</dd></div>
        <div><dt>Carbs</dt><dd>${Math.round(tot.c * s)}g</dd></div>
        <div><dt>Protein</dt><dd>${Math.round(tot.p * s)}g</dd></div>
        <div><dt>Fats</dt><dd>${Math.round(tot.f * s)}g</dd></div>
      </dl>
    </div>`;

    for (const [t, label] of Object.entries(TYPES)) {
      const list = meals.filter(m => m.type === t);
      if (!list.length) continue;
      html += `<div class="meal-section"><h2>${label} <small>${list.length} option${list.length > 1 ? "s" : ""}</small></h2>
        <div class="meal-grid">${list.map(m => card(m, s)).join("")}</div></div>`;
    }
    if (!meals.length) html += `<p class="empty">No meals match these filters on ${dayNames[state.day]}. Try another day or filter.</p>`;
    menuRoot.innerHTML = html;
  }
  render();
})();
