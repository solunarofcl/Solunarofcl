(() => {
  const CDN_BASE = "https://cdn.jsdelivr.net/gh/solunarofcl/Solunar@main/vencord_themes/";

  const THEMES = [
    {
      id: "WingsofSilence",
      name: "Wings of Silence",
      file: "WingsofSilence.css",
      image: "images/WingsofSilence.png",
      accent: "#8f96a3",
      accentHover: "#6e7582",
      swatch: "#53565A",
      desc: "Minimalist dark-slate glass with crisp monochrome silhouette contrast."
    },
    {
      id: "StarlitBonsai",
      name: "Starlit Bonsai",
      file: "StarlitBonsai.css",
      image: "images/StarlitBonsai.jpg",
      accent: "#6b8ec4",
      accentHover: "#4f70a6",
      swatch: "#6b8ec4",
      desc: "Deep indigo Milky Way sky over a calm bonsai rock reflection."
    },
    {
      id: "ObsidianPeak",
      name: "Obsidian Peak",
      file: "ObsidianPeak.css",
      image: "images/ObsidianPeak.jpg",
      accent: "#9aa1ad",
      accentHover: "#757c87",
      swatch: "#7d838e",
      desc: "Stark monochrome mountain peak rising over dark sand dunes."
    },
    {
      id: "GoldenMirage",
      name: "Golden Mirage",
      file: "GoldenMirage.css",
      image: "images/GoldenMirage.jpg",
      accent: "#c99b52",
      accentHover: "#a87e3b",
      swatch: "#c99b52",
      desc: "Warm desert sand dunes reflected in a golden oasis lake."
    },
    {
      id: "EmeraldBloom",
      name: "Emerald Bloom",
      file: "EmeraldBloom.css",
      image: "images/EmeraldBloom.jpg",
      accent: "#4ca366",
      accentHover: "#367d4c",
      swatch: "#4ca366",
      desc: "Luminous jade-emerald flower emerging from deep botanical shadow."
    },
    {
      id: "VioletTempest",
      name: "Violet Tempest",
      file: "VioletTempest.css",
      image: "images/VioletTempest.jpg",
      accent: "#a668a3",
      accentHover: "#844d81",
      swatch: "#a668a3",
      desc: "Violet-orchid lightning arcing across towering midnight storm clouds."
    },
    {
      id: "NocturneLily",
      name: "Nocturne Lily",
      file: "NocturneLily.css",
      image: "images/NocturneLily.jpg",
      accent: "#d9467f",
      accentHover: "#b03063",
      swatch: "#d9467f",
      desc: "Dew-kissed magenta-orchid lily glowing against obsidian black."
    },
    {
      id: "CrimsonRose",
      name: "Crimson Rose",
      file: "CrimsonRose.css",
      image: "images/CrimsonRose.jpg",
      accent: "#d43345",
      accentHover: "#a8202f",
      swatch: "#b51d2e",
      desc: "Selective-color blood-crimson rose against matte noir monochrome."
    },
    {
      id: "LunarDunes",
      name: "Lunar Dunes",
      file: "LunarDunes.css",
      image: "images/LunarDunes.jpg",
      accent: "#b59b9e",
      accentHover: "#8f777a",
      swatch: "#9e8688",
      desc: "Pale full moon suspended over charcoal and blush-taupe dunes."
    },
    {
      id: "CobaltStorm",
      name: "Cobalt Storm",
      file: "CobaltStorm.css",
      image: "images/CobaltStorm.jpg",
      accent: "#1f87d6",
      accentHover: "#1667a8",
      swatch: "#1f87d6",
      desc: "Electric cobalt storm clouds colliding with violet-white lightning."
    }
  ];

  const CYCLE_MS = 8500;
  let activeIndex = 1; // Start on Starlit Bonsai for immediate color atmosphere
  let autoCycle = true;
  let cycleTimer = null;
  let activeLayer = "a";
  let toastTimer = null;

  const bgA = document.getElementById("bg-a");
  const bgB = document.getElementById("bg-b");
  const scroller = document.getElementById("main-scroller");
  const pages = Array.from(document.querySelectorAll("[data-page]"));
  const navRefs = Array.from(document.querySelectorAll("[data-page-ref]"));
  const swatchRow = document.getElementById("swatch-row");
  const themeGrid = document.getElementById("theme-grid");
  const cycleToggleBtn = document.getElementById("cycle-toggle");
  const themesCycleBtn = document.getElementById("themes-cycle-btn");
  const currentDot = document.getElementById("current-theme-dot");
  const currentName = document.getElementById("current-theme-name");
  const homeThemeLabel = document.getElementById("home-active-theme");
  const footerThemeLink = document.getElementById("footer-theme-link");
  const toastEl = document.getElementById("toast");

  function hexToGlow(hex) {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, 0.42)`;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(label || "Copied to clipboard");
    } catch {
      showToast("Copy failed — copy manually from code block");
    }
  }

  function applyTheme(index, immediate = false) {
    activeIndex = (index + THEMES.length) % THEMES.length;
    const t = THEMES[activeIndex];

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--accent", t.accent);
    rootStyle.setProperty("--accent-hover", t.accentHover);
    rootStyle.setProperty("--accent-glow", hexToGlow(t.accent));

    const nextBg = activeLayer === "a" ? bgB : bgA;
    const prevBg = activeLayer === "a" ? bgA : bgB;

    if (immediate) {
      bgA.style.backgroundImage = `url("${t.image}")`;
      bgA.classList.add("is-active");
      bgB.classList.remove("is-active");
      activeLayer = "a";
    } else {
      nextBg.style.backgroundImage = `url("${t.image}")`;
      nextBg.classList.add("is-active");
      prevBg.classList.remove("is-active");
      activeLayer = activeLayer === "a" ? "b" : "a";
    }

    currentDot.style.background = t.swatch;
    currentName.textContent = t.name;
    if (homeThemeLabel) homeThemeLabel.textContent = t.name;
    if (footerThemeLink) footerThemeLink.textContent = `Theme: ${t.name}`;

    document.querySelectorAll(".swatch").forEach((el, idx) => {
      el.classList.toggle("is-active", idx === activeIndex);
    });

    document.querySelectorAll(".theme-card").forEach((card, idx) => {
      const active = idx === activeIndex;
      card.classList.toggle("is-active", active);
      const tag = card.querySelector(".theme-active-tag");
      if (tag) tag.hidden = !active;
    });

    const installSample = document.getElementById("install-cdn-sample");
    if (installSample) {
      installSample.textContent = `${CDN_BASE}${t.file}`;
    }
  }

  function updateCycleUI() {
    cycleToggleBtn.setAttribute("aria-pressed", String(autoCycle));
    cycleToggleBtn.textContent = autoCycle ? "Auto" : "Paused";
    if (themesCycleBtn) {
      themesCycleBtn.textContent = `Auto-Cycle: ${autoCycle ? "On" : "Off"}`;
    }
  }

  function startCycle() {
    clearInterval(cycleTimer);
    if (!autoCycle) return;
    cycleTimer = setInterval(() => {
      applyTheme(activeIndex + 1);
    }, CYCLE_MS);
  }

  function setAutoCycle(enabled) {
    autoCycle = enabled;
    updateCycleUI();
    if (autoCycle) {
      startCycle();
    } else {
      clearInterval(cycleTimer);
    }
  }

  function renderSwatches() {
    swatchRow.innerHTML = "";
    THEMES.forEach((t, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch";
      btn.style.backgroundColor = t.swatch;
      btn.title = t.name;
      btn.setAttribute("aria-label", `Preview ${t.name}`);
      btn.addEventListener("click", () => {
        setAutoCycle(false);
        applyTheme(idx);
      });
      swatchRow.appendChild(btn);
    });
  }

  function renderThemeCards() {
    themeGrid.innerHTML = "";
    THEMES.forEach((t, idx) => {
      const cdnUrl = `${CDN_BASE}${t.file}`;
      const card = document.createElement("article");
      card.className = "theme-card";
      card.style.setProperty("--card-accent", t.accent);
      card.style.setProperty("--card-swatch", t.swatch);

      card.innerHTML = `
        <div class="theme-thumb" role="button" tabindex="0" aria-label="Preview ${t.name} live">
          <img src="${t.image}" alt="${t.name} wallpaper" loading="lazy" />
          <span class="theme-badge"><span class="theme-badge-dot"></span>${t.swatch}</span>
        </div>
        <div class="theme-body">
          <div class="theme-name-row">
            <h2 class="theme-title">${t.name}</h2>
            <span class="theme-active-tag" hidden>Active</span>
          </div>
          <p class="theme-desc">${t.desc}</p>
          <div class="theme-actions">
            <button type="button" class="btn btn-sm btn-preview">Preview Live</button>
            <button type="button" class="btn btn-sm btn-secondary btn-copy-cdn">Copy CDN</button>
            <a class="btn btn-sm btn-ghost" href="themes/${t.file}" download="${t.file}">Download</a>
          </div>
        </div>
      `;

      const selectTheme = () => {
        setAutoCycle(false);
        applyTheme(idx);
        showToast(`Previewing ${t.name}`);
      };

      const thumb = card.querySelector(".theme-thumb");
      thumb.addEventListener("click", selectTheme);
      thumb.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectTheme();
        }
      });

      card.querySelector(".btn-preview").addEventListener("click", selectTheme);
      card.querySelector(".btn-copy-cdn").addEventListener("click", () => {
        copyText(cdnUrl, `Copied ${t.name} CDN URL`);
      });

      themeGrid.appendChild(card);
    });
  }

  function showPage(pageId, pushHash = true) {
    const valid = pages.some((p) => p.dataset.page === pageId);
    const target = valid ? pageId : "home";

    pages.forEach((p) => {
      p.classList.toggle("is-active", p.dataset.page === target);
    });

    navRefs.forEach((ref) => {
      ref.setAttribute("data-selected", String(ref.dataset.pageRef === target));
    });

    if (pushHash && window.location.hash !== `#${target}`) {
      window.location.hash = `#${target}`;
    }

    scroller.scrollTop = 0;
  }

  function handleHashChange() {
    const h = window.location.hash.replace(/^#/, "").trim();
    showPage(h || "home", false);
  }

  document.querySelectorAll("[data-page-ref], [data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const target = el.dataset.pageRef || el.dataset.nav;
      if (target) {
        e.preventDefault();
        showPage(target, true);
      }
    });
  });

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetEl = document.getElementById(btn.dataset.copyTarget);
      if (targetEl) {
        copyText(targetEl.textContent.trim(), "Copied to clipboard");
      }
    });
  });

  cycleToggleBtn.addEventListener("click", () => setAutoCycle(!autoCycle));
  if (themesCycleBtn) {
    themesCycleBtn.addEventListener("click", () => setAutoCycle(!autoCycle));
  }

  document.getElementById("prev-theme").addEventListener("click", () => {
    setAutoCycle(false);
    applyTheme(activeIndex - 1);
  });

  document.getElementById("next-theme").addEventListener("click", () => {
    setAutoCycle(false);
    applyTheme(activeIndex + 1);
  });

  window.addEventListener("hashchange", handleHashChange);

  // Initialize
  renderSwatches();
  renderThemeCards();
  applyTheme(activeIndex, true);
  updateCycleUI();
  startCycle();

  const initialHash = window.location.hash.replace(/^#/, "").trim();
  showPage(initialHash || "home", !initialHash);
})();
