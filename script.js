document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;

/* ---------- Ikon ---------- */
const ICONS = {
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  x: '<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.link}</svg>`;

/* ---------- Isi dari config.js ---------- */
const C = CONFIG;
document.title = `${C.name} – Portofolio`;
$$("[data-name]").forEach((e) => (e.textContent = C.name));
$("[data-intro]").textContent = C.intro;
$("[data-about]").innerHTML = C.about.map((p) => `<p>${p}</p>`).join("");
$(".logo").innerHTML = "<b>&lt;&gt;</b>catharina<b>&lt;/&gt;</b>";
$("#year").textContent = new Date().getFullYear();

if (C.cv) { const b = $("#cv-btn"); b.href = C.cv; b.hidden = false; }
if (C.photo) $("#photo").innerHTML = `<img src="${C.photo}" alt="Foto ${C.name}">`;

const links = [...C.socials.filter((s) => s.url), ...(C.email ? [{ label: "Email", icon: "mail", url: "mailto:" + C.email }] : [])];
$("[data-socials]").innerHTML = links.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}" title="${s.label}">${icon(s.icon)}</a></li>`).join("");
$("[data-socials-contact]").innerHTML = links.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${icon(s.icon)}${s.label}</a></li>`).join("");

const stackCount = C.skillGroups.reduce((n, g) => n + g.items.length, 0);
const stats = [
  { value: C.projects.length, label: "Projects" },
  { value: C.certificates.length, label: "Certifications" },
  { value: C.organizations.length, label: "Organizational experience" },
  { value: stackCount, label: "Skills" }
];
$(".stats").innerHTML = stats.map((s) => `<div><b data-count="${s.value}">0</b><span>${s.label}</span></div>`).join("");
$(".grid").innerHTML = C.projects.map((p, i) => `
  <button class="card" data-cat="${p.category}" data-i="${i}">
    <div class="thumb g${i % 3}">${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.remove()">` : ""}</div>
    <h3>${p.title}</h3><p>${p.desc}</p><small>${p.tags.join(" · ")}</small>
  </button>`).join("");

/* ---------- Pengalaman, keahlian, sertifikat ---------- */
const dot = (i) => {
  const ch = ((i.place || i.title || "").trim().charAt(0).toUpperCase().replace(/[^A-Z0-9]/g, "•")) || "•";
  return `<span class="tl-dot">${i.logo ? `<img src="${i.logo}" alt="" onerror="this.outerHTML='<span>${ch}</span>'">` : `<span>${ch}</span>`}</span>`;
};
const timeline = (items) => `<div class="timeline">${items.map((i) => `
  <div class="tl">${dot(i)}<h4>${i.title}</h4><p class="meta">${i.place} · ${i.period}</p>
  ${(i.points || []).filter((p) => p && p.trim()).length ? `<ul>${i.points.filter((p) => p && p.trim()).map((p) => `<li>${p}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div>`;
$("#akademik-list").innerHTML = timeline(C.academic);
$("#organisasi-list").innerHTML = timeline(C.organizations);
$(".skill-grid").innerHTML = C.skillGroups.map((g) => `
  <article class="sk-card">
    <div class="sk-head"><span class="sk-ico">${icon(g.icon)}</span><h3>${g.title}</h3></div>
    <ul class="chips">${g.items.map((i) => `<li${/\(belajar\)/i.test(i) ? ' class="learn"' : ""}>${i.replace(/\s*\(belajar\)/i, "")}</li>`).join("")}</ul>
    <div class="bar" title="Tingkat penguasaan ${g.level}%"><i data-w="${g.level}"></i></div>
  </article>`).join("");
$("#soft").innerHTML = C.softSkills.map((i) => `<li>${i}</li>`).join("");
$(".certs").innerHTML = C.certificates.map((c) => `
  <div class="cert">
    <h4>${c.title}</h4>
    <p>${c.issuer}</p>
    <small>${c.year}${c.id ? " · ID: " + c.id : ""}</small>
    ${c.url ? `<a class="cert-link" href="${c.url}" target="_blank" rel="noopener">Lihat sertifikat ↗</a>` : ""}
  </div>`).join("");

/* ---------- Efek ketik ---------- */
(function typing() {
  const el = $(".typed");
  if (reduce) { el.textContent = C.roles[0]; return; }
  let r = 0, c = 0, del = false;
  const step = () => {
    const word = C.roles[r];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(step, 1400); }
    if (del && c === 0) { del = false; r = (r + 1) % C.roles.length; }
    c += del ? -1 : 1;
    setTimeout(step, del ? 40 : 85);
  };
  step();
})();

/* ---------- Menu, progress bar, scroll-spy ---------- */
const btn = $(".menu-btn"), menu = $(".menu");
btn.addEventListener("click", () => btn.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) { menu.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });

const bar = $(".progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
}, { passive: true });

const spy = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) $$(".menu a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + (e.target.id === "organisasi" ? "akademik" : e.target.id)));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("section[id]").forEach((s) => spy.observe(s));

/* ---------- Muncul saat scroll, counter, skill bar ---------- */
const once = (sel, fn, opt) => {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), opt);
  $$(sel).forEach((el) => io.observe(el));
};
once(".reveal", (el) => el.classList.add("in"), { threshold: .12 });
/* ---------- Experience: item muncul satu per satu sesuai urutan ---------- */
(function () {
  const items = $$(".tl");
  if (reduce || !("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("in")); return; }
  const queue = [];
  let timer = null;
  const next = () => {
    const el = queue.shift();
    if (!el) { timer = null; return; }
    el.classList.add("in");
    timer = setTimeout(next, 260);
  };
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting)
      .sort((a, b) => items.indexOf(a.target) - items.indexOf(b.target))
      .forEach((e) => { queue.push(e.target); io.unobserve(e.target); });
    if (!timer) next();
  }, { threshold: 0.3 });
  items.forEach((el) => io.observe(el));
})();
once("[data-w]", (el) => (el.style.width = el.dataset.w + "%"), { threshold: .5 });
once("[data-count]", (el) => {
  const goal = +el.dataset.count;
  if (reduce) return (el.textContent = goal);
  const t0 = performance.now();
  const tick = (now) => {
    const p = Math.min((now - t0) / 1200, 1);
    el.textContent = Math.round(goal * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}, { threshold: .6 });

/* ---------- Interaksi mouse (hanya perangkat dengan mouse) ---------- */
if (fine && !reduce) {
  const hero = $(".hero"), glow = $(".glow");
  addEventListener("mousemove", (e) => {
    glow.classList.add("on");
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5).toFixed(3));
    hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5).toFixed(3));
  });
  // Kartu miring mengikuti kursor
  $(".grid").addEventListener("mousemove", (e) => {
    const card = e.target.closest(".card"); if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
  });
  $(".grid").addEventListener("mouseout", (e) => { const c = e.target.closest(".card"); if (c) c.style.transform = ""; });
  // Tombol "tertarik" ke kursor
  $$(".magnet").forEach((m) => {
    m.addEventListener("mousemove", (e) => {
      const r = m.getBoundingClientRect();
      m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    m.addEventListener("mouseleave", () => (m.style.transform = ""));
  });
}

/* ---------- Tombol filter dibuat otomatis dari kategori proyek ---------- */
const cats = [...new Set(C.projects.map((p) => p.category))];
$(".filters").innerHTML = ["all", ...cats].map((c, i) =>
  `<button class="chip${i ? "" : " on"}" data-filter="${c}">${c === "all" ? "Semua" : c.charAt(0).toUpperCase() + c.slice(1)}</button>`).join("");

/* ---------- Filter proyek ---------- */
$(".filters").addEventListener("click", (e) => {
  const b = e.target.closest(".chip"); if (!b) return;
  $$(".chip").forEach((c) => c.classList.toggle("on", c === b));
  $$(".card").forEach((c) => c.classList.toggle("hide", b.dataset.filter !== "all" && c.dataset.cat !== b.dataset.filter));
});

/* ---------- Detail proyek (modal) ---------- */
const modal = $("#modal");
$(".grid").addEventListener("click", (e) => {
  const card = e.target.closest(".card"); if (!card) return;
  const i = +card.dataset.i, p = C.projects[i];
  $("#m-body").innerHTML = `
    ${p.image ? `<img class="m-img" src="${p.image}" alt="${p.title}" onerror="this.remove()">` : ""}
    <h3 id="m-title">${p.title}</h3>
    <p><small>${p.year} · ${p.tags.join(" · ")}</small></p>
    ${(p.points || []).filter((t) => t && t.trim()).length ? `<ul class="m-points">${p.points.filter((t) => t && t.trim()).map((t) => `<li>${t}</li>`).join("")}</ul>` : (p.detail ? `<p>${p.detail}</p>` : "")}
    <div class="links">
      ${p.link ? `<a class="btn btn-fill" href="${p.link}" target="_blank" rel="noopener">Lihat demo</a>` : ""}
      ${p.repo ? `<a class="btn btn-line" href="${p.repo}" target="_blank" rel="noopener">Kode di GitHub</a>` : ""}
    </div>
    ${p.image ? "" : `<div class="thumb g${i % 3}"></div>`}`;
  modal.showModal();
});
$(".close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ---------- Form kontak: buka aplikasi email ---------- */
const formEl = $("#form");
if (formEl) formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("pesan")}\n\n— ${f.get("nama")} (${f.get("email")})`;
  location.href = `mailto:${C.email}?subject=${encodeURIComponent("Pesan dari portofolio: " + f.get("nama"))}&body=${encodeURIComponent(body)}`;
});
