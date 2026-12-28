(function starfield() {
  const c = document.getElementById("starfield");
  const ctx = c.getContext("2d");
  let stars = [], w, h;

  function resize() {
    w = c.width = window.innerWidth;
    h = c.height = window.innerHeight;
  }
  function init() {
    resize();
    const n = Math.min(180, Math.floor(w * h / 9000));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.6 + 0.3,
      s: Math.random() * 0.4 + 0.1,
      o: Math.random(),
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const st of stars) {
      st.y -= st.s;
      if (st.y < -5) { st.y = h + 5; st.x = Math.random() * w; }
      st.o += 0.02;
      const a = 0.4 + Math.sin(st.o) * 0.35;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(190,205,255,${a})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  window.addEventListener("resize", init);
  init(); tick();
})();

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
};

const favs = new Set(ls.get("favs") || []);
let allSites = 0;

function renderAll() {
  const grid = $("#catGrid");
  grid.innerHTML = "";
  allSites = 0;
  CATEGORIES.forEach((cat, i) => {
    const block = document.createElement("div");
    block.className = "cat-block";
    block.setAttribute("data-cat", cat.id);
    block.innerHTML = `
      <div class="cat-head">
        <span class="cat-emoji">${cat.emoji}</span>
        <span class="cat-name">${cat.name}</span>
        <span class="cat-count">${cat.sites.length} 个站点</span>
      </div>
      <div class="sites-grid"></div>`;
    const sg = block.querySelector(".sites-grid");
    cat.sites.forEach((site, j) => {
      sg.appendChild(makeCard(site, i, j));
      allSites++;
    });
    grid.appendChild(block);
  });
  $("#statSites").textContent = allSites;
  $("#statCats").textContent = CATEGORIES.length;
  updateFavStat();
}

function makeCard(site, ci, si) {
  const el = document.createElement("a");
  el.className = "site-card";
  el.href = site.url;
  el.style.animationDelay = `${(ci * 0.05 + si * 0.03)}s`;
  const fid = site.url + "|" + site.name;
  const isFav = favs.has(fid);
  el.innerHTML = `
    <div class="site-top">
      <span class="site-icon">${site.icon}</span>
      <span class="fav-btn ${isFav ? "active" : ""}" data-fav="${fid}">${isFav ? "★" : "☆"}</span>
    </div>
    <span class="site-name">${site.name}</span>
    <span class="site-desc">${site.desc}</span>`;
  el.querySelector(".fav-btn").addEventListener("click", e => {
    e.preventDefault(); e.stopPropagation();
    toggleFav(fid, el.querySelector(".fav-btn"));
  });
  return el;
}

function toggleFav(fid, btn) {
  if (favs.has(fid)) { favs.delete(fid); btn.textContent = "☆"; btn.classList.remove("active"); }
  else { favs.add(fid); btn.textContent = "★"; btn.classList.add("active"); }
  ls.set("favs", [...favs]);
  updateFavStat();
}
function updateFavStat() { $("#statFavs").textContent = favs.size; }

$("#search").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  const blocks = $$(".cat-block");
  let visible = 0;
  blocks.forEach(block => {
    let catVisible = false;
    const cards = block.querySelectorAll(".site-card");
    cards.forEach(card => {
      const show = !q || card.textContent.toLowerCase().includes(q);
      card.style.display = show ? "" : "none";
      if (show) { catVisible = true; visible++; }
    });
    block.style.display = catVisible ? "" : "none";
  });
  $("#emptyState").classList.toggle("hidden", visible !== 0);
});

document.addEventListener("keydown", e => {
  if (e.key === "/" && document.activeElement !== $("#search")) {
    e.preventDefault(); $("#search").focus();
  }
});

const themeBtn = $("#themeToggle");
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  themeBtn.textContent = t === "light" ? "🌙" : "☀️";
}
themeBtn.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
  applyTheme(cur);
  ls.set("theme", cur);
});
applyTheme(ls.get("theme") || "dark");

const backTop = $("#backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("hidden", window.scrollY < 400);
});
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

renderAll();
