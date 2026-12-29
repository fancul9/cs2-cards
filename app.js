const CARD_POSITIONS = {
  1: { ua: "КЕР", en: "POS 1", roleUa: "КЕРРІ" },
  2: { ua: "МІД", en: "POS 2", roleUa: "МІДЕР" },
  3: { ua: "ОФЛ", en: "POS 3", roleUa: "ОФЛЕЙН" },
  4: { ua: "САП", en: "POS 4", roleUa: "САП 4" },
  5: { ua: "САП", en: "POS 5", roleUa: "САП 5" }
};

const CARD_COLOR_SWATCHES = [
  { id: "amber", label: "Плей-оф Бурштин", hex: "#e88a2e" },
  { id: "batman", label: "Фіолетовий", hex: "#8a4fd6" },
  { id: "gold", label: "Золотий Аегіс", hex: "#e2b24a" },
  { id: "crimson", label: "Кримсон Dire", hex: "#e24b4b" },
  { id: "emerald", label: "Смарагд Radiant", hex: "#38d97c" },
  { id: "cyber", label: "Неон Блакитний", hex: "#2eb8ff" },
  { id: "obsidian", label: "Срібло / Тінь", hex: "#94a3c8" }
];

const CARD_FX_LIST = [
  { id: "sparks", label: "✨ Іскри" },
  { id: "galaxy", label: "🌌 Галактика" },
  { id: "carbon", label: "🛡️ Карбон" },
  { id: "comic", label: "💥 Комікс" },
  { id: "energy", label: "⚡ Енергія" },
  { id: "holo", label: "🌈 Голограма" },
  { id: "clean", label: "🧹 Чистий" }
];

const CARD_STAT_DEFS = [
  { key: "farm", ua: "ФРМ", uaFull: "Фарм", en: "LAN", enFull: "Laning" },
  { key: "gold", ua: "ЗЛТ", uaFull: "Золото", en: "FRM", enFull: "Farming" },
  { key: "dmg", ua: "ШКД", uaFull: "Шкода", en: "FGH", enFull: "Fighting" },
  { key: "kda", ua: "KDA", uaFull: "KDA", en: "PSH", enFull: "Pushing" },
  { key: "push", ua: "ТСК", uaFull: "Тиск", en: "VER", enFull: "Versatility" },
  { key: "fight", ua: "БІЙ", uaFull: "Бійки", en: "CLT", enFull: "Clutch" }
];

const CARD_TEAM_LOGOS = {
  teamspirit: "./assets/teams/teamspirit_icon.webp",
  navi: "./assets/teams/natusvincere_icon.png"
};

const CARD_PRO_PRESETS = [
  {
    id: "yatoro",
    name: "YATORO",
    team: "TS",
    teamLogo: "teamspirit",
    pos: 1,
    flag: "UA",
    badge: "AEGIS CHAMPION",
    footer: "TEAM SPIRIT",
    color: "#b85cff",
    fx: "galaxy",
    statLang: "en",
    avatar: "./assets/players/yatoro.png",
    ovr: 98,
    stats: { farm: 97, gold: 99, dmg: 98, kda: 96, push: 95, fight: 98 }
  },
  {
    id: "niku",
    name: "NIKU",
    team: "NAVI",
    teamLogo: "navi",
    pos: 2,
    flag: "UA",
    badge: "NAVI MIDLANER",
    footer: "NATUS VINCERE",
    color: "#f2c12e",
    fx: "energy",
    statLang: "en",
    avatar: "./assets/players/niku.webp",
    ovr: 93,
    stats: { farm: 92, gold: 91, dmg: 96, kda: 94, push: 89, fight: 95 }
  },
  {
    id: "pma",
    name: "PMA",
    team: "NAVI",
    teamLogo: "navi",
    pos: 3,
    flag: "UA",
    badge: "NAVI OFFLANE",
    footer: "NATUS VINCERE",
    color: "#e2b24a",
    fx: "carbon",
    statLang: "en",
    avatar: "./assets/players/pma.png",
    ovr: 91,
    stats: { farm: 86, gold: 88, dmg: 92, kda: 90, push: 93, fight: 96 }
  }
];

const cardState = {
  presetId: "yatoro",
  name: "YATORO",
  team: "TS",
  teamLogo: "teamspirit",
  pos: 1,
  flag: "UA",
  badge: "AEGIS CHAMPION",
  footer: "TEAM SPIRIT",
  color: "#b85cff",
  fx: "galaxy",
  statLang: "en",
  autoOvr: false,
  ovr: 98,
  avatarSrc: "./assets/players/yatoro.png",
  avatarZoom: 1,
  stats: { farm: 97, gold: 99, dmg: 98, kda: 96, push: 95, fight: 98 }
};

function hexToRgb(hex) {
  const clean = String(hex || "#8a4fd6").replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean.padEnd(6, "0");
  const num = parseInt(full.slice(0, 6), 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

function mixColor(rgb, targetRgb, ratio) {
  const r = Math.round(rgb.r + (targetRgb.r - rgb.r) * ratio);
  const g = Math.round(rgb.g + (targetRgb.g - rgb.g) * ratio);
  const b = Math.round(rgb.b + (targetRgb.b - rgb.b) * ratio);
  return `rgb(${r}, ${g}, ${b})`;
}

function getCardPalette(hex) {
  const rgb = hexToRgb(hex);
  return {
    hex,
    rgb,
    rgbStr: `${rgb.r}, ${rgb.g}, ${rgb.b}`,
    dark: mixColor(rgb, { r: 6, g: 5, b: 12 }, 0.87),
    mid: mixColor(rgb, { r: 10, g: 8, b: 18 }, 0.68),
    light: mixColor(rgb, { r: 255, g: 248, b: 224 }, 0.56)
  };
}

function getFlagSvg(code) {
  if (code === "UA") {
    return `<svg viewBox="0 0 36 24" aria-hidden="true"><rect width="36" height="12" fill="#0057b7"/><rect y="12" width="36" height="12" fill="#ffd700"/></svg>`;
  }
  if (code === "PL") {
    return `<svg viewBox="0 0 36 24" aria-hidden="true"><rect width="36" height="12" fill="#ffffff"/><rect y="12" width="36" height="12" fill="#dc143c"/></svg>`;
  }
  if (code === "EU") {
    return `<svg viewBox="0 0 36 24" aria-hidden="true"><rect width="36" height="24" fill="#003399"/><circle cx="18" cy="12" r="6.5" fill="none" stroke="#ffcc00" stroke-width="2" stroke-dasharray="1.5 2.4"/></svg>`;
  }
  if (code === "US") {
    return `<svg viewBox="0 0 36 24" aria-hidden="true"><rect width="36" height="24" fill="#fff"/><rect y="0" width="36" height="3.4" fill="#b22234"/><rect y="6.8" width="36" height="3.4" fill="#b22234"/><rect y="13.6" width="36" height="3.4" fill="#b22234"/><rect y="20.4" width="36" height="3.6" fill="#b22234"/><rect width="16" height="13.6" fill="#3c3b6e"/></svg>`;
  }
  return "";
}

function getLegendFrameSvg() {
  return `<svg viewBox="0 0 344 498" fill="none">
    <defs>
      <linearGradient id="legMetal" x1="0" y1="0" x2="344" y2="498" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-light)"/>
        <stop offset="45%" stop-color="var(--c-accent)"/>
        <stop offset="100%" stop-color="var(--c-light)"/>
      </linearGradient>
    </defs>
    <path d="M172,6 L212,19 L288,24 L338,48 L338,420 L266,458 L172,493 L78,458 L6,420 L6,48 L56,24 L132,19 Z" stroke="url(#legMetal)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M172,15 L209,27 L283,31 L330,53 L330,415 L262,450 L172,483 L82,450 L14,415 L14,53 L61,31 L135,27 Z" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="172,2 184,15 172,28 160,15" fill="var(--c-light)" stroke="#000" stroke-width="2"/>
    <polygon points="172,7 178,15 172,23 166,15" fill="var(--c-accent)"/>
  </svg>`;
}

function getLegendEmblemSvg() {
  return `<svg width="132" height="132" viewBox="0 0 120 120" fill="none">
    <circle cx="60" cy="60" r="52" stroke="var(--c-light)" stroke-width="5"/>
    <circle cx="60" cy="60" r="40" stroke="var(--c-accent)" stroke-width="3" stroke-dasharray="10 6"/>
    <path d="M38,40 L82,80 M76,34 L86,44 M34,76 L44,86" stroke="var(--c-light)" stroke-width="8" stroke-linecap="round"/>
  </svg>`;
}

function initCardBuilder() {
  const cardEl = document.querySelector("#dotaCard");
  if (!cardEl) return;

  const ui = {
    cardEl,
    tiltWrap: document.querySelector("#cardTiltWrap"),
    scaleBox: document.querySelector("#cardScaleBox"),
    mobileJumpBtn: document.querySelector("#mobilePreviewJumpBtn"),
    watermark: document.querySelector("#cardWatermark"),
    emblem: cardEl.querySelector(".dcard__emblem"),
    frameSvg: document.querySelector("#cardFrameSvg"),
    ovr: document.querySelector("#cardOvr"),
    pos: document.querySelector("#cardPos"),
    flag: document.querySelector("#cardFlag"),
    teamLogoWrap: document.querySelector("#cardTeamLogoWrap"),
    teamLogo: document.querySelector("#cardTeamLogo"),
    team: document.querySelector("#cardTeam"),
    avatarImg: document.querySelector("#cardAvatarImg"),
    avatarFallback: document.querySelector("#cardAvatarFallback"),
    avatarInitials: document.querySelector("#cardAvatarInitials"),
    badge: document.querySelector("#cardBadge"),
    name: document.querySelector("#cardName"),
    statsGrid: document.querySelector("#cardStatsGrid"),
    footerText: document.querySelector("#cardFooterText"),
    dotaIconImg: document.querySelector("#cardDotaIcon"),

    proPresets: document.querySelector("#cardProPresets"),
    inputName: document.querySelector("#cardInputName"),
    inputTeam: document.querySelector("#cardInputTeam"),
    inputBadge: document.querySelector("#cardInputBadge"),
    inputFooter: document.querySelector("#cardInputFooter"),
    inputFlag: document.querySelector("#cardInputFlag"),
    inputTeamLogo: document.querySelector("#cardInputTeamLogo"),
    posButtons: document.querySelector("#cardPosButtons"),
    avatarFile: document.querySelector("#cardAvatarFile"),
    avatarZoom: document.querySelector("#cardAvatarZoom"),
    avatarClearBtn: document.querySelector("#cardAvatarClearBtn"),
    colorSwatches: document.querySelector("#cardColorSwatches"),
    customColor: document.querySelector("#cardCustomColor"),
    fxButtons: document.querySelector("#cardFxButtons"),
    inputOvr: document.querySelector("#cardInputOvr"),
    ovrAutoBtn: document.querySelector("#cardOvrAutoBtn"),
    statLangBtn: document.querySelector("#cardStatLangBtn"),
    statsControls: document.querySelector("#cardStatsControls"),
    randomStatsBtn: document.querySelector("#cardRandomStatsBtn"),
    randomAllBtn: document.querySelector("#cardRandomAllBtn"),
    exportBtn: document.querySelector("#cardExportBtn")
  };

  let avatarLoadFailed = false;
  let teamLogoLoadFailed = false;

  ui.avatarImg.addEventListener("load", () => {
    avatarLoadFailed = false;
    ui.avatarImg.hidden = false;
    ui.avatarFallback.hidden = true;
  });

  ui.avatarImg.addEventListener("error", () => {
    avatarLoadFailed = true;
    ui.avatarImg.hidden = true;
    ui.avatarFallback.hidden = false;
  });

  if (ui.teamLogo) {
    ui.teamLogo.addEventListener("load", () => {
      teamLogoLoadFailed = false;
      if (CARD_TEAM_LOGOS[cardState.teamLogo]) {
        ui.teamLogoWrap.hidden = false;
        ui.team.hidden = true;
      }
    });

    ui.teamLogo.addEventListener("error", () => {
      teamLogoLoadFailed = true;
      ui.teamLogoWrap.hidden = true;
      ui.team.hidden = false;
    });
  }

  function computeAutoOvr() {
    const vals = CARD_STAT_DEFS.map((d) => Number(cardState.stats[d.key]) || 0);
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    return Math.max(1, Math.min(99, Math.round(avg + 2)));
  }

  function renderPresetButtons() {
    ui.proPresets.innerHTML = "";
    CARD_PRO_PRESETS.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cb-chip cb-chip--pro${cardState.presetId === p.id ? " cb-chip--active" : ""}`;
      btn.textContent = `${p.name} (${p.team})`;
      btn.addEventListener("click", () => applyPreset(p));
      ui.proPresets.appendChild(btn);
    });

    const customBtn = document.createElement("button");
    customBtn.type = "button";
    customBtn.className = `cb-chip${cardState.presetId === "custom" ? " cb-chip--active" : ""}`;
    customBtn.textContent = "✏️ Свій гравець";
    customBtn.addEventListener("click", () => {
      cardState.presetId = "custom";
      cardState.name = "NEW PLAYER";
      cardState.team = "PRO";
      cardState.teamLogo = "none";
      cardState.badge = "CUSTOM CARD";
      cardState.footer = "DOTA 2";
      cardState.avatarSrc = "";
      syncInputsFromState();
      renderCardPreview();
      renderPresetButtons();
      ui.inputName.focus();
      ui.inputName.select();
    });
    ui.proPresets.appendChild(customBtn);
  }

  function renderSwatches() {
    ui.colorSwatches.innerHTML = "";
    CARD_COLOR_SWATCHES.forEach((sw) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cb-swatch${cardState.color.toLowerCase() === sw.hex.toLowerCase() ? " cb-swatch--active" : ""}`;
      btn.style.background = sw.hex;
      btn.title = sw.label;
      btn.addEventListener("click", () => {
        cardState.color = sw.hex;
        ui.customColor.value = sw.hex;
        renderSwatches();
        renderCardPreview();
      });
      ui.colorSwatches.appendChild(btn);
    });
  }

  function renderFxButtons() {
    ui.fxButtons.innerHTML = "";
    CARD_FX_LIST.forEach((fx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cb-chip${cardState.fx === fx.id ? " cb-chip--active" : ""}`;
      btn.textContent = fx.label;
      btn.addEventListener("click", () => {
        cardState.fx = fx.id;
        renderFxButtons();
        renderCardPreview();
      });
      ui.fxButtons.appendChild(btn);
    });
  }

  function renderStatControls() {
    ui.statsControls.innerHTML = "";
    CARD_STAT_DEFS.forEach((def) => {
      const item = document.createElement("div");
      item.className = "cb-stat-item";

      const labelCode = cardState.statLang === "en" ? def.en : def.ua;
      const labelFull = cardState.statLang === "en" ? def.enFull : def.uaFull;
      const val = cardState.stats[def.key];

      item.innerHTML = `
        <div class="cb-stat-item__top">
          <span class="cb-stat-item__label">${labelCode}<small>${labelFull}</small></span>
          <input class="cb-stat-item__num" type="number" min="1" max="99" value="${val}" data-stat-num="${def.key}">
        </div>
        <input class="cb-stat-item__range" type="range" min="1" max="99" value="${val}" data-stat-range="${def.key}">
      `;

      const numInput = item.querySelector(`[data-stat-num="${def.key}"]`);
      const rangeInput = item.querySelector(`[data-stat-range="${def.key}"]`);

      const onStatChange = (raw) => {
        const clamped = Math.max(1, Math.min(99, parseInt(raw, 10) || 1));
        cardState.stats[def.key] = clamped;
        numInput.value = String(clamped);
        rangeInput.value = String(clamped);
        if (cardState.autoOvr) {
          cardState.ovr = computeAutoOvr();
          ui.inputOvr.value = String(cardState.ovr);
        }
        renderCardPreview();
      };

      numInput.addEventListener("input", () => onStatChange(numInput.value));
      rangeInput.addEventListener("input", () => onStatChange(rangeInput.value));
      ui.statsControls.appendChild(item);
    });
  }

  function syncInputsFromState() {
    ui.inputName.value = cardState.name;
    ui.inputTeam.value = cardState.team;
    ui.inputBadge.value = cardState.badge;
    ui.inputFooter.value = cardState.footer;
    ui.inputFlag.value = cardState.flag;
    if (ui.inputTeamLogo) {
      ui.inputTeamLogo.value = cardState.teamLogo || "none";
    }
    ui.customColor.value = cardState.color;
    ui.avatarZoom.value = String(cardState.avatarZoom);
    ui.inputOvr.value = String(cardState.ovr);
    ui.ovrAutoBtn.classList.toggle("cb-mini-btn--active", cardState.autoOvr);
    ui.statLangBtn.textContent = cardState.statLang === "ua" ? "UA / en" : "ua / EN";

    ui.posButtons.querySelectorAll("[data-pos]").forEach((btn) => {
      btn.classList.toggle("cb-pos-btn--active", Number(btn.dataset.pos) === Number(cardState.pos));
    });
    renderSwatches();
    renderFxButtons();
    renderStatControls();
  }

  function applyPreset(preset) {
    cardState.presetId = preset.id;
    cardState.name = preset.name;
    cardState.team = preset.team;
    cardState.teamLogo = preset.teamLogo || "none";
    cardState.pos = preset.pos;
    cardState.flag = preset.flag;
    cardState.badge = preset.badge;
    cardState.footer = preset.footer;
    cardState.color = preset.color;
    cardState.fx = preset.fx;
    cardState.statLang = preset.statLang;
    cardState.avatarSrc = preset.avatar;
    cardState.avatarZoom = 1;
    cardState.autoOvr = false;
    cardState.ovr = preset.ovr;
    cardState.stats = { ...preset.stats };
    syncInputsFromState();
    renderPresetButtons();
    renderCardPreview();
  }

  function renderCardPreview() {
    const pal = getCardPalette(cardState.color);
    ui.cardEl.style.setProperty("--c-accent", pal.hex);
    ui.cardEl.style.setProperty("--c-accent-rgb", pal.rgbStr);
    ui.cardEl.style.setProperty("--c-dark", pal.dark);
    ui.cardEl.style.setProperty("--c-mid", pal.mid);
    ui.cardEl.style.setProperty("--c-light", pal.light);
    ui.cardEl.style.setProperty("--avatar-zoom", String(cardState.avatarZoom));

    ui.cardEl.className = `dcard dcard--legend dcard--fx-${cardState.fx}`;
    ui.cardEl.dataset.fx = cardState.fx;

    ui.frameSvg.innerHTML = getLegendFrameSvg();
    ui.emblem.innerHTML = getLegendEmblemSvg();

    const wmToken = (cardState.team || "DOTA 2").toUpperCase();
    const wmRow = `${wmToken}  ${wmToken}  ${wmToken}  ${wmToken}`;
    ui.watermark.innerHTML = Array.from({ length: 8 }, (_, idx) =>
      `<span style="margin-left:${idx % 2 ? "-36px" : "0"}">${wmRow}</span>`
    ).join("");

    const posInfo = CARD_POSITIONS[cardState.pos] || CARD_POSITIONS[1];
    ui.ovr.textContent = String(cardState.ovr);
    ui.pos.textContent = cardState.statLang === "en" ? posInfo.en : posInfo.ua;
    ui.flag.innerHTML = getFlagSvg(cardState.flag);
    ui.team.textContent = cardState.team.trim().toUpperCase();

    const teamLogoSrc = CARD_TEAM_LOGOS[cardState.teamLogo] || "";
    if (ui.teamLogo && ui.teamLogoWrap) {
      if (teamLogoSrc) {
        if (ui.teamLogo.getAttribute("src") !== teamLogoSrc) {
          teamLogoLoadFailed = false;
          ui.teamLogoWrap.hidden = false;
          ui.team.hidden = true;
          ui.teamLogo.src = teamLogoSrc;
        } else if (!teamLogoLoadFailed) {
          ui.teamLogoWrap.hidden = false;
          ui.team.hidden = true;
        }
      } else {
        ui.teamLogo.removeAttribute("src");
        ui.teamLogoWrap.hidden = true;
        ui.team.hidden = false;
      }
    }

    ui.badge.textContent = cardState.badge.trim().toUpperCase();
    ui.name.textContent = (cardState.name.trim() || "PLAYER").toUpperCase();
    ui.footerText.textContent = cardState.footer.trim().toUpperCase();

    const initials = (cardState.name.trim() || "PL").replace(/[^a-zA-Zа-яА-ЯіІїЇєЄ0-9]/g, "").slice(0, 2).toUpperCase() || "PL";
    ui.avatarInitials.textContent = initials;

    if (cardState.avatarSrc) {
      if (ui.avatarImg.getAttribute("src") !== cardState.avatarSrc) {
        avatarLoadFailed = false;
        ui.avatarImg.hidden = false;
        ui.avatarFallback.hidden = true;
        ui.avatarImg.src = cardState.avatarSrc;
      } else if (!avatarLoadFailed) {
        ui.avatarImg.hidden = false;
        ui.avatarFallback.hidden = true;
      }
    } else {
      ui.avatarImg.removeAttribute("src");
      ui.avatarImg.hidden = true;
      ui.avatarFallback.hidden = false;
    }

    ui.statsGrid.innerHTML = CARD_STAT_DEFS.map((def) => {
      const code = cardState.statLang === "en" ? def.en : def.ua;
      const val = cardState.stats[def.key];
      return `<div class="dcard__stat"><span class="dcard__stat-val">${val}</span><span class="dcard__stat-lbl">${code}</span></div>`;
    }).join("");
  }

  function loadAvatarFile(file) {
    if (!file) return;
    if (file.type && !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      avatarLoadFailed = false;
      cardState.avatarSrc = String(reader.result || "");
      cardState.avatarZoom = 1;
      ui.avatarZoom.value = "1";
      renderCardPreview();
    };
    reader.readAsDataURL(file);
  }

  function randomizeStats() {
    CARD_STAT_DEFS.forEach((def) => {
      cardState.stats[def.key] = Math.floor(68 + Math.random() * 31);
    });
    cardState.autoOvr = true;
    cardState.ovr = computeAutoOvr();
    syncInputsFromState();
    renderCardPreview();
  }

  function randomizeAll() {
    const sw = CARD_COLOR_SWATCHES[Math.floor(Math.random() * CARD_COLOR_SWATCHES.length)];
    const fx = CARD_FX_LIST[Math.floor(Math.random() * (CARD_FX_LIST.length - 1))];
    const pos = Math.floor(1 + Math.random() * 5);
    cardState.color = sw.hex;
    cardState.fx = fx.id;
    cardState.pos = pos;
    cardState.badge = `№${Math.floor(1 + Math.random() * 10)} · ${CARD_POSITIONS[pos].roleUa}`;
    randomizeStats();
  }

  ui.posButtons.querySelectorAll("[data-pos]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cardState.pos = Number(btn.dataset.pos);
      syncInputsFromState();
      renderCardPreview();
    });
  });

  ui.inputName.addEventListener("input", () => {
    cardState.name = ui.inputName.value;
    renderCardPreview();
  });
  ui.inputTeam.addEventListener("input", () => {
    cardState.team = ui.inputTeam.value;
    renderCardPreview();
  });
  ui.inputBadge.addEventListener("input", () => {
    cardState.badge = ui.inputBadge.value;
    renderCardPreview();
  });
  ui.inputFooter.addEventListener("input", () => {
    cardState.footer = ui.inputFooter.value;
    renderCardPreview();
  });
  ui.inputFlag.addEventListener("change", () => {
    cardState.flag = ui.inputFlag.value;
    renderCardPreview();
  });
  if (ui.inputTeamLogo) {
    ui.inputTeamLogo.addEventListener("change", () => {
      cardState.teamLogo = ui.inputTeamLogo.value;
      renderCardPreview();
    });
  }

  ui.customColor.addEventListener("input", () => {
    cardState.color = ui.customColor.value;
    renderSwatches();
    renderCardPreview();
  });

  ui.avatarFile.addEventListener("change", () => {
    if (ui.avatarFile.files && ui.avatarFile.files[0]) {
      loadAvatarFile(ui.avatarFile.files[0]);
      ui.avatarFile.value = "";
    }
  });
  ui.avatarZoom.addEventListener("input", () => {
    cardState.avatarZoom = Number(ui.avatarZoom.value) || 1;
    renderCardPreview();
  });
  ui.avatarClearBtn.addEventListener("click", () => {
    cardState.avatarSrc = "";
    renderCardPreview();
  });

  ui.inputOvr.addEventListener("input", () => {
    const val = Math.max(1, Math.min(99, parseInt(ui.inputOvr.value, 10) || 1));
    cardState.autoOvr = false;
    cardState.ovr = val;
    ui.ovrAutoBtn.classList.remove("cb-mini-btn--active");
    renderCardPreview();
  });
  ui.ovrAutoBtn.addEventListener("click", () => {
    cardState.autoOvr = !cardState.autoOvr;
    if (cardState.autoOvr) {
      cardState.ovr = computeAutoOvr();
      ui.inputOvr.value = String(cardState.ovr);
    }
    ui.ovrAutoBtn.classList.toggle("cb-mini-btn--active", cardState.autoOvr);
    renderCardPreview();
  });
  ui.statLangBtn.addEventListener("click", () => {
    cardState.statLang = cardState.statLang === "ua" ? "en" : "ua";
    syncInputsFromState();
    renderCardPreview();
  });

  ui.randomStatsBtn.addEventListener("click", randomizeStats);
  ui.randomAllBtn.addEventListener("click", randomizeAll);
  ui.exportBtn.addEventListener("click", () =>
    exportCardToPng(
      ui.avatarImg,
      !avatarLoadFailed && Boolean(cardState.avatarSrc),
      ui.dotaIconImg,
      ui.teamLogo,
      !teamLogoLoadFailed && Boolean(CARD_TEAM_LOGOS[cardState.teamLogo])
    )
  );

  // Drag & Drop avatar onto card
  ui.tiltWrap.addEventListener("dragover", (event) => {
    event.preventDefault();
    ui.tiltWrap.classList.add("card-tilt-wrap--dragover");
  });
  ui.tiltWrap.addEventListener("dragleave", () => {
    ui.tiltWrap.classList.remove("card-tilt-wrap--dragover");
  });
  ui.tiltWrap.addEventListener("drop", (event) => {
    event.preventDefault();
    ui.tiltWrap.classList.remove("card-tilt-wrap--dragover");
    const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
    if (file) loadAvatarFile(file);
  });

  // Ctrl+V paste image directly onto card
  window.addEventListener("paste", (event) => {
    const items = event.clipboardData && event.clipboardData.items;
    if (!items) return;
    for (const item of items) {
      if (item.type && item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          event.preventDefault();
          loadAvatarFile(file);
          break;
        }
      }
    }
  });

  // Subtle 3D tilt + holographic glare (mouse/pen only so touch scroll stays smooth)
  ui.cardEl.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const rect = ui.cardEl.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * 16;
    const rotX = (0.5 - py) * 14;
    ui.cardEl.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    ui.cardEl.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    ui.cardEl.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
  });
  ui.cardEl.addEventListener("pointerleave", () => {
    ui.cardEl.style.transform = "rotateX(0deg) rotateY(0deg)";
  });

  // Dynamic responsive card scaling for narrow mobile viewports
  function updateCardScale() {
    if (!ui.tiltWrap || !ui.scaleBox) return;
    const wrapStyle = window.getComputedStyle(ui.tiltWrap);
    const padX = (parseFloat(wrapStyle.paddingLeft) || 0) + (parseFloat(wrapStyle.paddingRight) || 0);
    const availableW = Math.max(0, ui.tiltWrap.clientWidth - padX);
    if (!availableW) return;
    const scale = Math.min(1, Math.max(0.62, availableW / 344));
    ui.scaleBox.style.setProperty("--card-scale", scale.toFixed(4));
  }

  updateCardScale();
  if (typeof ResizeObserver !== "undefined" && ui.tiltWrap) {
    const ro = new ResizeObserver(updateCardScale);
    ro.observe(ui.tiltWrap);
  }
  window.addEventListener("resize", updateCardScale, { passive: true });

  // Floating "Back to card" button on mobile when preview scrolls out of view
  if (ui.mobileJumpBtn && ui.tiltWrap) {
    ui.mobileJumpBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const isMobileLayout = window.innerWidth <= 1040;
          ui.mobileJumpBtn.hidden = !isMobileLayout || entry.isIntersecting;
        },
        { threshold: 0.15 }
      );
      observer.observe(ui.tiltWrap);
    }
  }

  syncInputsFromState();
  renderPresetButtons();
  renderCardPreview();
}

function traceLegendShieldPath(ctx, W, H) {
  ctx.beginPath();
  ctx.moveTo(W * 0.5, H * 0.012);
  ctx.lineTo(W * 0.62, H * 0.038);
  ctx.lineTo(W * 0.84, H * 0.048);
  ctx.lineTo(W * 0.98, H * 0.095);
  ctx.lineTo(W * 0.98, H * 0.845);
  ctx.lineTo(W * 0.77, H * 0.92);
  ctx.lineTo(W * 0.5, H * 0.99);
  ctx.lineTo(W * 0.23, H * 0.92);
  ctx.lineTo(W * 0.02, H * 0.845);
  ctx.lineTo(W * 0.02, H * 0.095);
  ctx.lineTo(W * 0.16, H * 0.048);
  ctx.lineTo(W * 0.38, H * 0.038);
  ctx.closePath();
}

function drawCanvasFlag(ctx, code, x, y, w, h) {
  if (!code || code === "NONE") return;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.clip();
  if (code === "UA") {
    ctx.fillStyle = "#0057b7";
    ctx.fillRect(x, y, w, h / 2);
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(x, y + h / 2, w, h / 2);
  } else if (code === "PL") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, h / 2);
    ctx.fillStyle = "#dc143c";
    ctx.fillRect(x, y + h / 2, w, h / 2);
  } else if (code === "EU") {
    ctx.fillStyle = "#003399";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#ffcc00";
    ctx.lineWidth = 4;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, h * 0.28, 0, Math.PI * 2);
    ctx.stroke();
  } else if (code === "US") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#b22234";
    for (let i = 0; i < 4; i += 1) {
      ctx.fillRect(x, y + i * (h / 3.5), w, h / 7);
    }
    ctx.fillStyle = "#3c3b6e";
    ctx.fillRect(x, y, w * 0.45, h * 0.56);
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.stroke();
}

function exportCardToPng(avatarImgEl, hasAvatar, dotaIconEl, teamLogoEl, hasTeamLogo) {
  const W = 688;
  const H = 996;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const pal = getCardPalette(cardState.color);
  const fontFam = '"Tektur", "Roboto", "Segoe UI", sans-serif';

  ctx.save();
  traceLegendShieldPath(ctx, W, H);
  ctx.clip();

  // 1. Base card background (matching .dcard__bg)
  const bgGrad = ctx.createLinearGradient(W * 0.22, 0, W * 0.78, H);
  bgGrad.addColorStop(0, pal.mid);
  bgGrad.addColorStop(0.58, pal.dark);
  bgGrad.addColorStop(1, "#07050b");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  const glow1 = ctx.createRadialGradient(W * 0.66, H * 0.24, 10, W * 0.66, H * 0.24, W * 0.62);
  glow1.addColorStop(0, `rgba(${pal.rgbStr}, 0.42)`);
  glow1.addColorStop(1, "transparent");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(W * 0.22, H * 0.86, 10, W * 0.22, H * 0.86, W * 0.6);
  glow2.addColorStop(0, `rgba(${pal.rgbStr}, 0.28)`);
  glow2.addColorStop(1, "transparent");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // 2. Watermark
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate((-18 * Math.PI) / 180);
  ctx.font = `900 84px ${fontFam}`;
  ctx.fillStyle = pal.light;
  ctx.globalAlpha = 0.045;
  ctx.textAlign = "center";
  const wm = (cardState.team || "DOTA 2").toUpperCase();
  const wmLine = `${wm}   ${wm}   ${wm}   ${wm}`;
  for (let row = -5; row <= 5; row += 1) {
    ctx.fillText(wmLine, row % 2 ? -72 : 0, row * 108);
  }
  ctx.restore();

  // 3. Background FX (matching .dcard--fx-*)
  if (cardState.fx === "sparks") {
    const pts = [
      [0.14, 0.2, 5.2, "rgba(255,232,175,0.92)"],
      [0.84, 0.16, 4, `rgba(${pal.rgbStr},0.95)`],
      [0.28, 0.66, 6, "rgba(255,240,200,0.85)"],
      [0.78, 0.72, 4.4, `rgba(${pal.rgbStr},0.95)`],
      [0.52, 0.84, 4.8, "rgba(255,224,155,0.85)"],
      [0.9, 0.42, 3.6, "rgba(255,255,255,0.8)"],
      [0.12, 0.48, 5, `rgba(${pal.rgbStr},0.9)`],
      [0.64, 0.12, 3.6, "rgba(255,255,255,0.85)"],
      [0.42, 0.36, 5.6, `rgba(${pal.rgbStr},0.7)`],
      [0.88, 0.82, 4, "rgba(255,226,170,0.85)"],
      [0.2, 0.82, 4.4, `rgba(${pal.rgbStr},0.9)`],
      [0.72, 0.54, 6, "rgba(255,255,255,0.75)"]
    ];
    pts.forEach(([px, py, r, color]) => {
      const g = ctx.createRadialGradient(W * px, H * py, 0, W * px, H * py, r);
      g.addColorStop(0.45, color);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(W * px, H * py, r, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (cardState.fx === "galaxy") {
    const neb1 = ctx.createRadialGradient(W * 0.75, H * 0.22, 10, W * 0.75, H * 0.22, W * 0.75);
    neb1.addColorStop(0, `rgba(${pal.rgbStr}, 0.45)`);
    neb1.addColorStop(1, "transparent");
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, W, H);

    const neb2 = ctx.createRadialGradient(W * 0.2, H * 0.78, 10, W * 0.2, H * 0.78, W * 0.65);
    neb2.addColorStop(0, "rgba(168, 92, 255, 0.34)");
    neb2.addColorStop(1, "transparent");
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, W, H);

    const stars = [
      [0.18, 0.14, 3.6, "#fff"], [0.36, 0.26, 2.8, "#fff"], [0.82, 0.2, 4.4, "#fff"],
      [0.68, 0.36, 3, "#fff"], [0.24, 0.58, 4, "#fff"], [0.88, 0.66, 2.8, "#fff"],
      [0.48, 0.78, 3.6, "#fff"], [0.12, 0.84, 3.2, "#fff"], [0.76, 0.86, 4.8, pal.light]
    ];
    stars.forEach(([px, py, r, color]) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(W * px, H * py, r, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (cardState.fx === "carbon") {
    const cg = ctx.createRadialGradient(W * 0.7, H * 0.28, 10, W * 0.7, H * 0.28, W * 0.52);
    cg.addColorStop(0, `rgba(${pal.rgbStr}, 0.28)`);
    cg.addColorStop(1, "transparent");
    ctx.fillStyle = cg;
    ctx.fillRect(0, 0, W, H);

    const step = 20;
    ctx.lineWidth = 8;

    // -45deg dark diagonal weave
    ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
    for (let i = -H; i < W + H; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, H);
      ctx.lineTo(i + H, 0);
      ctx.stroke();
    }

    // +45deg subtle light diagonal weave
    ctx.strokeStyle = "rgba(255, 255, 255, 0.065)";
    for (let i = -H; i < W + H; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + H, H);
      ctx.stroke();
    }
  } else if (cardState.fx === "comic") {
    ctx.save();
    ctx.translate(W * 0.64, H * 0.3);
    ctx.fillStyle = `rgba(${pal.rgbStr}, 0.14)`;
    for (let deg = -10; deg < 350; deg += 18) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, H * 1.2, (deg * Math.PI) / 180, ((deg + 6) * Math.PI) / 180);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = `rgba(${pal.rgbStr}, 0.26)`;
    for (let y = 9; y < H; y += 18) {
      for (let x = 9; x < W; x += 18) {
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (cardState.fx === "energy") {
    const eg = ctx.createRadialGradient(W * 0.5, H * 0.42, 10, W * 0.5, H * 0.42, W * 0.65);
    eg.addColorStop(0, `rgba(${pal.rgbStr}, 0.25)`);
    eg.addColorStop(1, "transparent");
    ctx.fillStyle = eg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = `rgba(${pal.rgbStr}, 0.22)`;
    ctx.lineWidth = 6;
    for (let i = -H; i < W + H; i += 96) {
      ctx.beginPath();
      ctx.moveTo(i, H);
      ctx.lineTo(i + H * 0.62, 0);
      ctx.stroke();
    }

    const slash = ctx.createLinearGradient(0, 0, W, H * 0.7);
    slash.addColorStop(0.2, "transparent");
    slash.addColorStop(0.48, `rgba(${pal.rgbStr}, 0.32)`);
    slash.addColorStop(0.5, "rgba(255, 255, 255, 0.14)");
    slash.addColorStop(0.56, "transparent");
    ctx.fillStyle = slash;
    ctx.fillRect(0, 0, W, H);
  } else if (cardState.fx === "holo") {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    const holo = ctx.createLinearGradient(0, 0, W, H);
    holo.addColorStop(0, "rgba(255, 80, 180, 0.16)");
    holo.addColorStop(0.26, "rgba(80, 220, 255, 0.2)");
    holo.addColorStop(0.52, "rgba(255, 232, 100, 0.18)");
    holo.addColorStop(0.78, "rgba(150, 90, 255, 0.22)");
    holo.addColorStop(1, "rgba(90, 255, 175, 0.16)");
    ctx.fillStyle = holo;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 4;
    for (let i = -H; i < W + H; i += 18) {
      ctx.beginPath();
      ctx.moveTo(i, H);
      ctx.lineTo(i + H, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Emblem behind portrait (matching .dcard__emblem)
  ctx.save();
  ctx.globalAlpha = 0.16;
  const embX = W - 40 - 132;
  const embY = 116 + 132;
  const embScale = 264 / 120;
  ctx.translate(embX, embY);
  ctx.scale(embScale, embScale);
  ctx.strokeStyle = pal.light;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = pal.hex;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, 40, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = pal.light;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-22, -20);
  ctx.lineTo(22, 20);
  ctx.moveTo(16, -26);
  ctx.lineTo(26, -16);
  ctx.moveTo(-26, 16);
  ctx.lineTo(-16, 26);
  ctx.stroke();
  ctx.restore();

  // 5. Top-left metadata
  const posInfo = CARD_POSITIONS[cardState.pos] || CARD_POSITIONS[1];
  const posText = cardState.statLang === "en" ? posInfo.en : posInfo.ua;

  ctx.textAlign = "center";
  ctx.font = `900 112px ${fontFam}`;
  ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
  ctx.fillText(String(cardState.ovr), 132, 168 + 6);
  ctx.fillStyle = pal.light;
  ctx.fillText(String(cardState.ovr), 132, 168);

  ctx.font = `900 38px ${fontFam}`;
  ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
  ctx.fillText(posText, 132, 218 + 4);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(posText, 132, 218);

  let metaY = 238;
  if (cardState.flag !== "NONE") {
    drawCanvasFlag(ctx, cardState.flag, 88, metaY, 88, 56);
    metaY += 74;
  }

  if (hasTeamLogo && teamLogoEl && teamLogoEl.complete && teamLogoEl.naturalWidth > 0) {
    const boxSize = 86;
    const lw = teamLogoEl.naturalWidth;
    const lh = teamLogoEl.naturalHeight;
    const scale = Math.min(boxSize / lw, boxSize / lh);
    const dw = lw * scale;
    const dh = lh * scale;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.75)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.drawImage(teamLogoEl, 132 - dw / 2, metaY + (boxSize - dh) / 2, dw, dh);
    ctx.restore();
  } else if (cardState.team.trim()) {
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.strokeStyle = `rgba(${pal.rgbStr}, 0.85)`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(82, metaY, 100, 44, 8);
    ctx.fill();
    ctx.stroke();
    ctx.font = `900 26px ${fontFam}`;
    ctx.fillStyle = "#fff";
    ctx.fillText(cardState.team.trim().toUpperCase(), 132, metaY + 31);
  }

  // 6. Portrait (transparent background + soft bottom alpha fade, matching CSS mask-image)
  const px = 266;
  const py = 72;
  const pw = 364;
  const ph = 376;

  const portraitCanvas = document.createElement("canvas");
  portraitCanvas.width = pw;
  portraitCanvas.height = ph;
  const pCtx = portraitCanvas.getContext("2d");

  if (pCtx) {
    pCtx.save();
    pCtx.beginPath();
    pCtx.roundRect(0, 0, pw, ph, 20);
    pCtx.clip();

    if (hasAvatar && avatarImgEl && avatarImgEl.naturalWidth > 0) {
      const iw = avatarImgEl.naturalWidth;
      const ih = avatarImgEl.naturalHeight;
      const scale = Math.max(pw / iw, ph / ih) * cardState.avatarZoom;
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (pw - dw) / 2;
      const dy = (ph - dh) * 0.15;
      pCtx.drawImage(avatarImgEl, dx, dy, dw, dh);
    } else {
      const fbGrad = pCtx.createLinearGradient(0, 0, pw * 0.4, ph);
      fbGrad.addColorStop(0, "#1a2138");
      fbGrad.addColorStop(1, "#0b0e1a");
      pCtx.fillStyle = fbGrad;
      pCtx.fillRect(0, 0, pw, ph);

      const fbGlow = pCtx.createRadialGradient(pw * 0.5, ph * 0.35, 10, pw * 0.5, ph * 0.35, pw * 0.65);
      fbGlow.addColorStop(0, `rgba(${pal.rgbStr}, 0.42)`);
      fbGlow.addColorStop(1, "transparent");
      pCtx.fillStyle = fbGlow;
      pCtx.fillRect(0, 0, pw, ph);

      pCtx.font = `900 108px ${fontFam}`;
      pCtx.fillStyle = pal.light;
      pCtx.textAlign = "center";
      const init = (cardState.name.trim() || "PL").replace(/[^a-zA-Zа-яА-ЯіІїЇєЄ0-9]/g, "").slice(0, 2).toUpperCase() || "PL";
      pCtx.fillText(init, pw / 2, ph / 2 + 36);
    }
    pCtx.restore();

    // Soft alpha fade at bottom (74% -> 100%)
    pCtx.globalCompositeOperation = "destination-in";
    const maskGrad = pCtx.createLinearGradient(0, 0, 0, ph);
    maskGrad.addColorStop(0, "#000");
    maskGrad.addColorStop(0.74, "#000");
    maskGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    pCtx.fillStyle = maskGrad;
    pCtx.fillRect(0, 0, pw, ph);

    ctx.drawImage(portraitCanvas, px, py);
  }

  // 7. Badge ribbon
  if (cardState.badge.trim()) {
    const bText = cardState.badge.trim().toUpperCase();
    ctx.font = `900 20px ${fontFam}`;
    const bw = Math.min(370, Math.max(170, ctx.measureText(bText).width + 44));
    const bx = px + pw - bw + 6;
    const by = py + ph - 46;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.75)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;
    const badgeGrad = ctx.createLinearGradient(0, by, 0, by + 40);
    badgeGrad.addColorStop(0, "rgba(24, 18, 36, 0.94)");
    badgeGrad.addColorStop(1, "rgba(10, 8, 18, 0.96)");
    ctx.fillStyle = badgeGrad;
    ctx.strokeStyle = pal.light;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, 40, 8);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.fillText(bText, bx + bw / 2, by + 27);
  }

  // 8. Player Name
  const nameY = 515;
  ctx.strokeStyle = `rgba(${pal.rgbStr}, 0.6)`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(68, nameY - 62);
  ctx.lineTo(W - 68, nameY - 62);
  ctx.moveTo(68, nameY + 24);
  ctx.lineTo(W - 68, nameY + 24);
  ctx.stroke();

  ctx.font = `900 64px ${fontFam}`;
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
  ctx.fillText((cardState.name.trim() || "PLAYER").toUpperCase(), W / 2, nameY + 6);
  ctx.fillStyle = "#ffffff";
  ctx.fillText((cardState.name.trim() || "PLAYER").toUpperCase(), W / 2, nameY);

  // 9. Stats 2x3 with gradient center divider
  const divGrad = ctx.createLinearGradient(0, 572, 0, 800);
  divGrad.addColorStop(0, "transparent");
  divGrad.addColorStop(0.5, `rgba(${pal.rgbStr}, 0.85)`);
  divGrad.addColorStop(1, "transparent");
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2, 572);
  ctx.lineTo(W / 2, 800);
  ctx.stroke();

  CARD_STAT_DEFS.forEach((def, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = col === 0 ? W * 0.29 : W * 0.71;
    const cy = 626 + row * 72;
    const val = String(cardState.stats[def.key]);
    const lbl = cardState.statLang === "en" ? def.en : def.ua;

    ctx.textAlign = "right";
    ctx.font = `900 50px ${fontFam}`;
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillText(val, cx - 6, cy + 4);
    ctx.fillStyle = pal.light;
    ctx.fillText(val, cx - 6, cy);

    ctx.textAlign = "left";
    ctx.font = `700 28px ${fontFam}`;
    ctx.fillStyle = "rgba(242,236,255,0.78)";
    ctx.fillText(lbl, cx + 10, cy - 2);
  });

  // 10. Footer text + Dota 2 icon
  if (cardState.footer.trim()) {
    ctx.textAlign = "center";
    ctx.font = `800 22px ${fontFam}`;
    ctx.fillStyle = pal.light;
    ctx.fillText(cardState.footer.trim().toUpperCase(), W / 2, 858);
  }
  if (dotaIconEl && dotaIconEl.complete && dotaIconEl.naturalWidth > 0) {
    const iconSize = 60;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    ctx.drawImage(dotaIconEl, (W - iconSize) / 2, 878, iconSize, iconSize);
    ctx.restore();
  }

  ctx.restore();

  // 11. Metallic outer shield frame + inner thin white border + top diamond (matching getLegendFrameSvg)
  const metalGrad = ctx.createLinearGradient(0, 0, W, H);
  metalGrad.addColorStop(0, pal.light);
  metalGrad.addColorStop(0.45, pal.hex);
  metalGrad.addColorStop(1, pal.light);

  ctx.save();
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(344, 12);
  ctx.lineTo(424, 38);
  ctx.lineTo(576, 48);
  ctx.lineTo(676, 96);
  ctx.lineTo(676, 840);
  ctx.lineTo(532, 916);
  ctx.lineTo(344, 986);
  ctx.lineTo(156, 916);
  ctx.lineTo(12, 840);
  ctx.lineTo(12, 96);
  ctx.lineTo(112, 48);
  ctx.lineTo(264, 38);
  ctx.closePath();
  ctx.strokeStyle = metalGrad;
  ctx.lineWidth = 12;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(344, 30);
  ctx.lineTo(418, 54);
  ctx.lineTo(566, 62);
  ctx.lineTo(660, 106);
  ctx.lineTo(660, 830);
  ctx.lineTo(524, 900);
  ctx.lineTo(344, 966);
  ctx.lineTo(164, 900);
  ctx.lineTo(28, 830);
  ctx.lineTo(28, 106);
  ctx.lineTo(122, 62);
  ctx.lineTo(270, 54);
  ctx.closePath();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Top diamond gem
  ctx.beginPath();
  ctx.moveTo(344, 4);
  ctx.lineTo(368, 30);
  ctx.lineTo(344, 56);
  ctx.lineTo(320, 30);
  ctx.closePath();
  ctx.fillStyle = pal.light;
  ctx.fill();
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(344, 14);
  ctx.lineTo(356, 30);
  ctx.lineTo(344, 46);
  ctx.lineTo(332, 30);
  ctx.closePath();
  ctx.fillStyle = pal.hex;
  ctx.fill();
  ctx.restore();

  try {
    const safeName = (cardState.name.trim() || "player").toLowerCase().replace(/[^a-z0-9а-яіїє_-]+/gi, "_");
    const filename = `${safeName}_card.png`;
    const triggerDownload = (href, revokeAfter) => {
      const link = document.createElement("a");
      link.download = filename;
      link.href = href;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      if (revokeAfter) {
        setTimeout(() => URL.revokeObjectURL(href), 2000);
      }
    };

    if (typeof canvas.toBlob === "function") {
      canvas.toBlob((blob) => {
        if (blob) {
          triggerDownload(URL.createObjectURL(blob), true);
        } else {
          triggerDownload(canvas.toDataURL("image/png"), false);
        }
      }, "image/png");
    } else {
      triggerDownload(canvas.toDataURL("image/png"), false);
    }
  } catch {
    window.alert("Щоб завантажити PNG, відкрий сайт через localhost або GitHub Pages, або завантаж своє фото кнопкою «Завантажити аватарку».");
  }
}

initCardBuilder();
