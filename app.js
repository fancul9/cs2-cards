const CARD_ROLES = {
  RIF: { en: "RIF", ua: "РІФ", title: "RIFLER" },
  AWP: { en: "AWP", ua: "AWP", title: "AWPER" },
  IGL: { en: "IGL", ua: "IGL", title: "CAPTAIN · IGL" },
  ENT: { en: "ENT", ua: "ЕНТ", title: "ENTRY FRAGGER" },
  LRK: { en: "LRK", ua: "ЛРК", title: "LURKER" }
};

const CARD_COLOR_SWATCHES = [
  { id: "orange", label: "CS2 Помаранчевий", hex: "#ff8c1a" },
  { id: "gold", label: "Неон Золото", hex: "#ffd000" },
  { id: "crimson", label: "Вогняний Червоний", hex: "#ff3344" },
  { id: "hotpink", label: "Неон Малиновий", hex: "#ff2e88" },
  { id: "magenta", label: "Кібер Маджента", hex: "#e63dff" },
  { id: "violet", label: "Електрик Фіолетовий", hex: "#9b4dff" },
  { id: "cobalt", label: "Кобальт Синій", hex: "#3d6bff" },
  { id: "cyan", label: "Неон Блакитний", hex: "#00ccff" },
  { id: "aqua", label: "Аква Бірюза", hex: "#00f5c8" },
  { id: "emerald", label: "Неон Смарагд", hex: "#1eff7a" },
  { id: "lime", label: "Кислотний Лайм", hex: "#a8ff1a" },
  { id: "coral", label: "Кораловий Неон", hex: "#ff5e3a" },
  { id: "rose", label: "Рожевий Кварц", hex: "#ff6ec7" },
  { id: "platinum", label: "Платина / Срібло", hex: "#d8e2ff" }
];

const CARD_FRAME_LIST = [
  { id: "champion", label: "🏆 Чемпіон" },
  { id: "legend", label: "🛡️ Легенда" },
  { id: "double", label: "⚡ Подвійний неон" },
  { id: "crown", label: "👑 Корона MVP" },
  { id: "cyber", label: "🔷 Кібер-тех" },
  { id: "gold", label: "💛 Золото" },
  { id: "minimal", label: "✨ Тонкий неон" }
];

const CARD_FX_LIST = [
  { id: "tactical", label: "🎯 Тактичний HUD" },
  { id: "carbon", label: "🛡️ Карбон" },
  { id: "sparks", label: "✨ Іскри" },
  { id: "galaxy", label: "🌌 Галактика" },
  { id: "comic", label: "💥 Комікс" },
  { id: "energy", label: "⚡ Енергія" },
  { id: "holo", label: "🌈 Голограма" },
  { id: "clean", label: "🧹 Чистий" }
];

const CARD_TEXT_COLOR_SWATCHES = [
  { id: "auto", label: "Авто (під картку)", hex: "" },
  { id: "white", label: "Чистий білий", hex: "#ffffff" },
  { id: "champgold", label: "Золотий Чемпіон", hex: "#ffe57f" },
  { id: "orange", label: "CS2 Помаранчевий", hex: "#ff9e2c" },
  { id: "cyan", label: "Неон Блакитний", hex: "#5ce1ff" },
  { id: "green", label: "Неон Зелений", hex: "#6dff8e" },
  { id: "red", label: "Неон Червоний", hex: "#ff5c7a" },
  { id: "violet", label: "Неон Фіолетовий", hex: "#d69eff" }
];

const CARD_FONT_LIST = [
  { id: "tektur", label: "⚔️ Кібер (Tektur)", stack: '"Tektur", "Roboto", sans-serif' },
  { id: "chakra", label: "🔷 Гострі кути (Chakra)", stack: '"Chakra Petch", "Tektur", sans-serif' },
  { id: "russo", label: "🛡️ Строгий (Russo One)", stack: '"Russo One", "Roboto", sans-serif' },
  { id: "oswald", label: "🏆 FIFA / Спортивний (Oswald)", stack: '"Oswald", "Roboto", sans-serif' },
  { id: "barlow", label: "🎯 Тактичний (Barlow)", stack: '"Barlow Condensed", "Roboto", sans-serif' },
  { id: "orbitron", label: "🚀 Неон HUD (Orbitron)", stack: '"Orbitron", "Tektur", sans-serif' },
  { id: "rubik", label: "⚡ Чіткий (Rubik)", stack: '"Rubik", "Roboto", sans-serif' }
];

const CARD_STAT_DEFS = [
  { key: "fir", en: "FIR", enFull: "Firepower", ua: "ВОГ", uaFull: "Вогнева" },
  { key: "ent", en: "ENT", enFull: "Entrying", ua: "ЕНТ", uaFull: "Ентрі" },
  { key: "trd", en: "TRD", enFull: "Trading", ua: "ТРД", uaFull: "Трейд" },
  { key: "opn", en: "OPN", enFull: "Opening", ua: "ОПН", uaFull: "Опенінг" },
  { key: "cls", en: "CLS", enFull: "Closing", ua: "КЛТ", uaFull: "Клатч" },
  { key: "utl", en: "UTL", enFull: "Utility", ua: "УТЛ", uaFull: "Утилка" }
];

const DEFAULT_TEAMS_DATA = {
  teams: [
    {
      id: "furia",
      name: "FURIA",
      tag: "FURIA",
      logo: "",
      color: "#e88a2e",
      fx: "carbon",
      players: [
        {
          id: "fallen",
          name: "FALLEN",
          team: "FURIA",
          teamLogo: "",
          role: "AWP",
          flag: "BR",
          badge: "PROFESSOR · IGL",
          footer: "FURIA ESPORTS",
          color: "#e88a2e",
          fx: "carbon",
          statLang: "en",
          avatar: "./assets/players/fallen.png",
          rating: 1.09,
          ovr: 85,
          stats: { fir: 77, ent: 71, trd: 49, opn: 93, cls: 51, utl: 77 }
        },
        {
          id: "kscerato",
          name: "KSCERATO",
          team: "FURIA",
          teamLogo: "",
          role: "LRK",
          flag: "BR",
          badge: "CLUTCH KING",
          footer: "FURIA ESPORTS",
          color: "#2eb8ff",
          fx: "carbon",
          statLang: "en",
          avatar: "",
          rating: 1.23,
          ovr: 92,
          stats: { fir: 85, ent: 55, trd: 72, opn: 61, cls: 91, utl: 85 }
        }
      ]
    }
  ]
};

// Convert HLTV Rating 3.0 (e.g. 1.09, 1.23) -> FIFA OVR (45-99)
function hltvRatingToFifaOvr(rating) {
  const r = Number(rating);
  if (!Number.isFinite(r)) return 80;
  return Math.max(45, Math.min(99, Math.round(80 + (r - 1.0) * 52)));
}

// Convert raw HLTV 0-100 role bar -> FIFA 40-99 scale
function hltvStatToFifa(raw) {
  const v = Math.max(0, Math.min(100, Number(raw) || 0));
  return Math.max(40, Math.min(99, Math.round(40 + v * 0.59)));
}

let teamsRegistry = DEFAULT_TEAMS_DATA.teams;
let activeTeamFilter = "all";
let teamSearchQuery = "";

const cardState = {
  presetId: "fallen",
  name: "FALLEN",
  team: "FURIA",
  teamLogoSrc: "",
  role: "AWP",
  flag: "BR",
  badge: "PROFESSOR · IGL",
  footer: "FURIA ESPORTS",
  color: "#ff8c1a",
  textColor: "",
  font: "tektur",
  frame: "champion",
  fx: "tactical",
  statLang: "en",
  autoOvr: false,
  rating: 1.09,
  ovr: 85,
  avatarSrc: "./assets/players/fallen.png",
  avatarZoom: 1,
  stats: { fir: 77, ent: 71, trd: 49, opn: 93, cls: 51, utl: 77 }
};

function hexToRgb(hex) {
  const clean = String(hex || "#e88a2e").replace("#", "").trim();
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
    dark: mixColor(rgb, { r: 6, g: 5, b: 14 }, 0.8),
    mid: mixColor(rgb, { r: 10, g: 8, b: 20 }, 0.54),
    light: mixColor(rgb, { r: 255, g: 252, b: 235 }, 0.52)
  };
}

function getFlagSvg(code) {
  const svg = (inner) => `<svg viewBox="0 0 36 24" aria-hidden="true">${inner}</svg>`;
  switch (code) {
    case "UA": return svg(`<rect width="36" height="12" fill="#0057b7"/><rect y="12" width="36" height="12" fill="#ffd700"/>`);
    case "BR": return svg(`<rect width="36" height="24" fill="#009c3b"/><polygon points="18,3 33,12 18,21 3,12" fill="#ffdf00"/><circle cx="18" cy="12" r="5" fill="#002776"/><path d="M13.5,11.2 Q18,9.8 22.8,12.8" fill="none" stroke="#fff" stroke-width="1.2"/>`);
    case "PL": return svg(`<rect width="36" height="12" fill="#ffffff"/><rect y="12" width="36" height="12" fill="#dc143c"/>`);
    case "FR": return svg(`<rect width="12" height="24" fill="#0055a4"/><rect x="12" width="12" height="24" fill="#ffffff"/><rect x="24" width="12" height="24" fill="#ef4135"/>`);
    case "DK": return svg(`<rect width="36" height="24" fill="#c60c30"/><rect x="11" width="4" height="24" fill="#ffffff"/><rect y="10" width="36" height="4" fill="#ffffff"/>`);
    case "DE": return svg(`<rect width="36" height="8" fill="#111111"/><rect y="8" width="36" height="8" fill="#dd0000"/><rect y="16" width="36" height="8" fill="#ffce00"/>`);
    case "SE": return svg(`<rect width="36" height="24" fill="#006aa7"/><rect x="11" width="4" height="24" fill="#fecc00"/><rect y="10" width="36" height="4" fill="#fecc00"/>`);
    case "NO": return svg(`<rect width="36" height="24" fill="#ba0c2f"/><rect x="10" width="6" height="24" fill="#ffffff"/><rect y="9" width="36" height="6" fill="#ffffff"/><rect x="11.5" width="3" height="24" fill="#00205b"/><rect y="10.5" width="36" height="3" fill="#00205b"/>`);
    case "FI": return svg(`<rect width="36" height="24" fill="#ffffff"/><rect x="10" width="5" height="24" fill="#003580"/><rect y="9.5" width="36" height="5" fill="#003580"/>`);
    case "KZ": return svg(`<rect width="36" height="24" fill="#00afca"/><circle cx="19" cy="11" r="4.2" fill="#fec50c"/><path d="M12,16 Q19,19 26,16" fill="none" stroke="#fec50c" stroke-width="1.8" stroke-linecap="round"/>`);
    case "LV": return svg(`<rect width="36" height="24" fill="#9e3039"/><rect y="9.6" width="36" height="4.8" fill="#ffffff"/>`);
    case "LT": return svg(`<rect width="36" height="8" fill="#fdb913"/><rect y="8" width="36" height="8" fill="#006a44"/><rect y="16" width="36" height="8" fill="#c1272d"/>`);
    case "EE": return svg(`<rect width="36" height="8" fill="#0072ce"/><rect y="8" width="36" height="8" fill="#111111"/><rect y="16" width="36" height="8" fill="#ffffff"/>`);
    case "GB": return svg(`<rect width="36" height="24" fill="#012169"/><path d="M0,0 L36,24 M36,0 L0,24" stroke="#fff" stroke-width="5"/><path d="M0,0 L36,24 M36,0 L0,24" stroke="#c8102e" stroke-width="2.4"/><rect x="14.5" width="7" height="24" fill="#fff"/><rect y="8.5" width="36" height="7" fill="#fff"/><rect x="16" width="4" height="24" fill="#c8102e"/><rect y="10" width="36" height="4" fill="#c8102e"/>`);
    case "NL": return svg(`<rect width="36" height="8" fill="#ae1c28"/><rect y="8" width="36" height="8" fill="#ffffff"/><rect y="16" width="36" height="8" fill="#21468b"/>`);
    case "BE": return svg(`<rect width="12" height="24" fill="#111111"/><rect x="12" width="12" height="24" fill="#fdda24"/><rect x="24" width="12" height="24" fill="#ef3340"/>`);
    case "ES": return svg(`<rect width="36" height="6" fill="#aa151b"/><rect y="6" width="36" height="12" fill="#f1bf00"/><rect y="18" width="36" height="6" fill="#aa151b"/><rect x="8" y="9" width="4" height="6" rx="1" fill="#aa151b"/>`);
    case "PT": return svg(`<rect width="14" height="24" fill="#006600"/><rect x="14" width="22" height="24" fill="#ff0000"/><circle cx="14" cy="12" r="4.5" fill="#ffcc00"/>`);
    case "CZ": return svg(`<rect width="36" height="12" fill="#ffffff"/><rect y="12" width="36" height="12" fill="#d7141a"/><polygon points="0,0 18,12 0,24" fill="#11457e"/>`);
    case "SK": return svg(`<rect width="36" height="8" fill="#ffffff"/><rect y="8" width="36" height="8" fill="#0b4ea2"/><rect y="16" width="36" height="8" fill="#ee1c25"/><rect x="8" y="7.5" width="6" height="8" rx="1.5" fill="#ee1c25" stroke="#fff" stroke-width="1"/>`);
    case "HU": return svg(`<rect width="36" height="8" fill="#cd2a3e"/><rect y="8" width="36" height="8" fill="#ffffff"/><rect y="16" width="36" height="8" fill="#436f4d"/>`);
    case "RO": return svg(`<rect width="12" height="24" fill="#002b7f"/><rect x="12" width="12" height="24" fill="#fcd116"/><rect x="24" width="12" height="24" fill="#ce1126"/>`);
    case "BG": return svg(`<rect width="36" height="8" fill="#ffffff"/><rect y="8" width="36" height="8" fill="#00966e"/><rect y="16" width="36" height="8" fill="#d62612"/>`);
    case "RS": return svg(`<rect width="36" height="8" fill="#c6363c"/><rect y="8" width="36" height="8" fill="#0c4076"/><rect y="16" width="36" height="8" fill="#ffffff"/><rect x="9" y="7" width="5" height="8" rx="1" fill="#f1c40f"/>`);
    case "BA": return svg(`<rect width="36" height="24" fill="#002395"/><polygon points="10,0 28,0 28,24" fill="#fecb00"/><circle cx="12" cy="5" r="1.4" fill="#fff"/><circle cx="16" cy="10" r="1.4" fill="#fff"/><circle cx="20" cy="15" r="1.4" fill="#fff"/><circle cx="24" cy="20" r="1.4" fill="#fff"/>`);
    case "TR": return svg(`<rect width="36" height="24" fill="#e30a17"/><circle cx="15" cy="12" r="5.5" fill="#ffffff"/><circle cx="16.8" cy="12" r="4.3" fill="#e30a17"/><polygon points="22.5,12 24.5,10.5 23.8,12.8 25.5,14.2 23.2,14.2" fill="#ffffff"/>`);
    case "IL": return svg(`<rect width="36" height="24" fill="#ffffff"/><rect y="3" width="36" height="3" fill="#0038b8"/><rect y="18" width="36" height="3" fill="#0038b8"/><polygon points="18,7.5 22,14.5 14,14.5" fill="none" stroke="#0038b8" stroke-width="1.3"/><polygon points="18,16.5 22,9.5 14,9.5" fill="none" stroke="#0038b8" stroke-width="1.3"/>`);
    case "CA": return svg(`<rect width="9" height="24" fill="#ff0000"/><rect x="9" width="18" height="24" fill="#ffffff"/><rect x="27" width="9" height="24" fill="#ff0000"/><polygon points="18,6 20,11 23,10 21,14 23,15 19,15.5 18.7,18.5 17.3,18.5 17,15.5 13,15 15,14 13,10 16,11" fill="#ff0000"/>`);
    case "AR": return svg(`<rect width="36" height="8" fill="#74acdf"/><rect y="8" width="36" height="8" fill="#ffffff"/><rect y="16" width="36" height="8" fill="#74acdf"/><circle cx="18" cy="12" r="2.6" fill="#f6b40e"/>`);
    case "AU": return svg(`<rect width="36" height="24" fill="#00008b"/><rect width="16" height="11" fill="#012169"/><path d="M0,0 L16,11 M16,0 L0,11" stroke="#fff" stroke-width="2"/><rect x="7" width="2" height="11" fill="#c8102e"/><rect y="4.5" width="16" height="2" fill="#c8102e"/><circle cx="26" cy="7" r="1.4" fill="#fff"/><circle cx="30" cy="11" r="1.2" fill="#fff"/><circle cx="26" cy="16" r="1.5" fill="#fff"/><circle cx="8" cy="17" r="2" fill="#fff"/>`);
    case "MN": return svg(`<rect width="12" height="24" fill="#da2032"/><rect x="12" width="12" height="24" fill="#0066b3"/><rect x="24" width="12" height="24" fill="#da2032"/><circle cx="6" cy="10" r="2.5" fill="#ffd900"/><rect x="4.5" y="13" width="3" height="6" fill="#ffd900"/>`);
    case "CN": return svg(`<rect width="36" height="24" fill="#de2910"/><circle cx="8" cy="8" r="3" fill="#ffde00"/><circle cx="13.5" cy="4.5" r="1" fill="#ffde00"/><circle cx="15" cy="7.5" r="1" fill="#ffde00"/><circle cx="14.5" cy="10.8" r="1" fill="#ffde00"/><circle cx="12" cy="13" r="1" fill="#ffde00"/>`);
    case "EU": return svg(`<rect width="36" height="24" fill="#003399"/><circle cx="18" cy="12" r="6.5" fill="none" stroke="#ffcc00" stroke-width="2" stroke-dasharray="1.5 2.4"/>`);
    case "US": return svg(`<rect width="36" height="24" fill="#fff"/><rect y="0" width="36" height="3.4" fill="#b22234"/><rect y="6.8" width="36" height="3.4" fill="#b22234"/><rect y="13.6" width="36" height="3.4" fill="#b22234"/><rect y="20.4" width="36" height="3.6" fill="#b22234"/><rect width="16" height="13.6" fill="#3c3b6e"/>`);
    default: return "";
  }
}

function getCardFrameSvg(frameId) {
  const outer = "M156,6 L193,18 L262,23 L306,45 L306,401 L242,438 L156,471 L70,438 L6,401 L6,45 L50,23 L119,18 Z";
  const inner = "M156,15 L190,26 L257,30 L298,50 L298,396 L238,430 L156,461 L74,430 L14,396 L14,50 L55,30 L122,26 Z";

  if (frameId === "champion") {
    const ticksLeft = Array.from({ length: 14 }, (_, i) => {
      const y = 74 + i * 7;
      const len = i % 3 === 0 ? 7 : 4;
      return `<line x1="21" y1="${y}" x2="${21 + len}" y2="${y}" stroke="rgba(130,190,255,0.45)" stroke-width="1.2"/>`;
    }).join("");
    const ticksRight = Array.from({ length: 14 }, (_, i) => {
      const y = 266 + i * 7;
      const len = i % 3 === 0 ? 7 : 4;
      return `<line x1="${291 - len}" y1="${y}" x2="291" y2="${y}" stroke="rgba(255,212,130,0.52)" stroke-width="1.2"/>`;
    }).join("");

    return `<svg viewBox="0 0 312 476" fill="none">
      <defs>
        <linearGradient id="champGoldOut" x1="0" y1="0" x2="312" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fff4c4"/>
          <stop offset="22%" stop-color="#e3b657"/>
          <stop offset="48%" stop-color="#8b6220"/>
          <stop offset="74%" stop-color="#f2cf7e"/>
          <stop offset="100%" stop-color="#b58330"/>
        </linearGradient>
        <linearGradient id="champGoldIn" x1="312" y1="0" x2="0" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffeaa0"/>
          <stop offset="50%" stop-color="#c49138"/>
          <stop offset="100%" stop-color="#fff1b8"/>
        </linearGradient>
      </defs>
      <!-- Outer beveled gold shield -->
      <path d="${outer}" stroke="#2b1b06" stroke-width="11" stroke-linejoin="round"/>
      <path d="${outer}" stroke="url(#champGoldOut)" stroke-width="7.5" stroke-linejoin="round"/>
      <path d="${inner}" stroke="url(#champGoldIn)" stroke-width="2" stroke-linejoin="round"/>
      <!-- Ornate curved top crown accent -->
      <path d="M116,19 Q136,24 156,5 Q176,24 196,19" stroke="#fff3be" stroke-width="3" fill="none" stroke-linecap="round"/>
      <!-- Upper shoulder metallic wings -->
      <path d="M52,25 L94,15 L84,23 L56,31 Z" fill="url(#champGoldOut)" stroke="#2b1b06" stroke-width="1"/>
      <path d="M260,25 L218,15 L228,23 L256,31 Z" fill="url(#champGoldOut)" stroke="#2b1b06" stroke-width="1"/>
      <!-- Lower side armor flanges -->
      <path d="M4,296 L14,306 L14,370 L4,380 Z" fill="url(#champGoldOut)" stroke="#2b1b06" stroke-width="1.2"/>
      <path d="M308,296 L298,306 L298,370 L308,380 Z" fill="url(#champGoldOut)" stroke="#2b1b06" stroke-width="1.2"/>
      <!-- Top glowing tactical crosshair under peak -->
      <g stroke="#ffb357" stroke-width="1.5">
        <circle cx="156" cy="40" r="9.5"/>
        <line x1="156" y1="26" x2="156" y2="54"/>
        <line x1="142" y1="40" x2="170" y2="40"/>
      </g>
      <!-- Tactical HUD ruler ticks -->
      ${ticksLeft}
      ${ticksRight}
    </svg>`;
  }

  if (frameId === "double") {
    return `<svg viewBox="0 0 312 476" fill="none">
      <defs>
        <linearGradient id="legMetal" x1="0" y1="0" x2="312" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="35%" stop-color="var(--c-accent)"/>
          <stop offset="70%" stop-color="var(--c-light)"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
      </defs>
      <path d="${outer}" stroke="url(#legMetal)" stroke-width="7" stroke-linejoin="round"/>
      <path d="${inner}" stroke="var(--c-accent)" stroke-width="3" stroke-linejoin="round"/>
      <path d="M12,112 L12,53 L53,33 M300,112 L300,53 L259,33" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M12,338 L12,395 L74,429 M300,338 L300,395 L238,429" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M135,24 L156,11 L177,24" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  if (frameId === "crown") {
    return `<svg viewBox="0 0 312 476" fill="none">
      <defs>
        <linearGradient id="legMetal" x1="0" y1="0" x2="312" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fff4b8"/>
          <stop offset="45%" stop-color="var(--c-accent)"/>
          <stop offset="100%" stop-color="#fff4b8"/>
        </linearGradient>
      </defs>
      <path d="${outer}" stroke="url(#legMetal)" stroke-width="6.5" stroke-linejoin="round"/>
      <path d="${inner}" stroke="rgba(255,244,184,0.55)" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M133,26 L139,10 L148,19 L156,4 L164,19 L173,10 L179,26 Z" fill="var(--c-light)" stroke="#000" stroke-width="2" stroke-linejoin="round"/>
      <path d="M6,130 L17,142 L17,220 L6,232 M306,130 L295,142 L295,220 L306,232" stroke="var(--c-light)" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="156,451 165,461 156,471 147,461" fill="var(--c-light)" stroke="#000" stroke-width="1.8"/>
    </svg>`;
  }

  if (frameId === "cyber") {
    return `<svg viewBox="0 0 312 476" fill="none">
      <defs>
        <linearGradient id="legMetal" x1="0" y1="0" x2="312" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-light)"/>
          <stop offset="50%" stop-color="var(--c-accent)"/>
          <stop offset="100%" stop-color="var(--c-light)"/>
        </linearGradient>
      </defs>
      <path d="${outer}" stroke="url(#legMetal)" stroke-width="5" stroke-linejoin="miter"/>
      <path d="${inner}" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" stroke-dasharray="14 6"/>
      <path d="M120,20 L156,8 L192,20" stroke="#ffffff" stroke-width="4" stroke-linecap="square"/>
      <path d="M8,160 L17,160 M8,172 L17,172 M8,184 L17,184 M304,160 L295,160 M304,172 L295,172 M304,184 L295,184" stroke="var(--c-light)" stroke-width="3"/>
      <path d="M126,456 L156,468 L186,456" stroke="#ffffff" stroke-width="3.5"/>
    </svg>`;
  }

  if (frameId === "gold") {
    return `<svg viewBox="0 0 312 476" fill="none">
      <defs>
        <linearGradient id="legMetal" x1="0" y1="0" x2="312" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fff6c2"/>
          <stop offset="30%" stop-color="#ffd000"/>
          <stop offset="65%" stop-color="#d48806"/>
          <stop offset="100%" stop-color="#fff6c2"/>
        </linearGradient>
      </defs>
      <path d="${outer}" stroke="url(#legMetal)" stroke-width="8" stroke-linejoin="round"/>
      <path d="${inner}" stroke="#fff6c2" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="156" cy="14" r="7" fill="#ffd000" stroke="#000" stroke-width="2"/>
      <circle cx="156" cy="14" r="3" fill="#ffffff"/>
      <circle cx="14" cy="51" r="4" fill="#fff6c2"/>
      <circle cx="298" cy="51" r="4" fill="#fff6c2"/>
      <circle cx="14" cy="395" r="4" fill="#fff6c2"/>
      <circle cx="298" cy="395" r="4" fill="#fff6c2"/>
    </svg>`;
  }

  if (frameId === "minimal") {
    return `<svg viewBox="0 0 312 476" fill="none">
      <path d="${outer}" stroke="var(--c-light)" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="156" cy="11" r="4" fill="#ffffff"/>
      <circle cx="156" cy="467" r="3.5" fill="#ffffff"/>
    </svg>`;
  }

  // Default: legend
  return `<svg viewBox="0 0 312 476" fill="none">
    <defs>
      <linearGradient id="legMetal" x1="0" y1="0" x2="312" y2="476" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-light)"/>
        <stop offset="45%" stop-color="var(--c-accent)"/>
        <stop offset="100%" stop-color="var(--c-light)"/>
      </linearGradient>
    </defs>
    <path d="${outer}" stroke="url(#legMetal)" stroke-width="6" stroke-linejoin="round"/>
    <path d="${inner}" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="156,2 168,15 156,28 144,15" fill="var(--c-light)" stroke="#000" stroke-width="2"/>
    <polygon points="156,7 162,15 156,23 150,15" fill="var(--c-accent)"/>
  </svg>`;
}

function getCs2EmblemSvg() {
  return `<svg width="132" height="132" viewBox="0 0 120 120" fill="none">
    <circle cx="60" cy="60" r="50" stroke="var(--c-light)" stroke-width="4.5"/>
    <circle cx="60" cy="60" r="34" stroke="var(--c-accent)" stroke-width="3" stroke-dasharray="10 6"/>
    <line x1="60" y1="6" x2="60" y2="28" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round"/>
    <line x1="60" y1="92" x2="60" y2="114" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round"/>
    <line x1="6" y1="60" x2="28" y2="60" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round"/>
    <line x1="92" y1="60" x2="114" y2="60" stroke="var(--c-light)" stroke-width="5" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="6" fill="var(--c-light)"/>
  </svg>`;
}

function getAllPlayers() {
  const list = [];
  teamsRegistry.forEach((team) => {
    (team.players || []).forEach((p) => {
      list.push({
        ...p,
        teamId: team.id,
        teamName: team.name,
        team: p.team || team.tag || team.name,
        teamLogo: p.teamLogo !== undefined ? p.teamLogo : (team.logo || "")
      });
    });
  });
  return list;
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
    cs2IconImg: document.querySelector("#cardCs2Icon"),

    teamsHint: document.querySelector("#cardTeamsHint"),
    teamSearch: document.querySelector("#cardTeamSearch"),
    teamTabs: document.querySelector("#cardTeamTabs"),
    proPresets: document.querySelector("#cardProPresets"),
    inputName: document.querySelector("#cardInputName"),
    inputTeam: document.querySelector("#cardInputTeam"),
    inputBadge: document.querySelector("#cardInputBadge"),
    inputFooter: document.querySelector("#cardInputFooter"),
    inputFlag: document.querySelector("#cardInputFlag"),
    inputTeamLogo: document.querySelector("#cardInputTeamLogo"),
    posButtons: document.querySelector("#cardPosButtons"),
    avatarFile: document.querySelector("#cardAvatarFile"),
    teamLogoFile: document.querySelector("#cardTeamLogoFile"),
    avatarZoom: document.querySelector("#cardAvatarZoom"),
    avatarClearBtn: document.querySelector("#cardAvatarClearBtn"),
    colorSwatches: document.querySelector("#cardColorSwatches"),
    customColor: document.querySelector("#cardCustomColor"),
    frameButtons: document.querySelector("#cardFrameButtons"),
    fxButtons: document.querySelector("#cardFxButtons"),
    textColorSwatches: document.querySelector("#cardTextColorSwatches"),
    customTextColor: document.querySelector("#cardCustomTextColor"),
    fontButtons: document.querySelector("#cardFontButtons"),
    inputHltvRating: document.querySelector("#cardInputHltvRating"),
    inputOvr: document.querySelector("#cardInputOvr"),
    ovrAutoBtn: document.querySelector("#cardOvrAutoBtn"),
    statLangBtn: document.querySelector("#cardStatLangBtn"),
    statsControls: document.querySelector("#cardStatsControls"),
    hltvRawFir: document.querySelector("#hltvRawFir"),
    hltvRawEnt: document.querySelector("#hltvRawEnt"),
    hltvRawTrd: document.querySelector("#hltvRawTrd"),
    hltvRawOpn: document.querySelector("#hltvRawOpn"),
    hltvRawCls: document.querySelector("#hltvRawCls"),
    hltvRawUtl: document.querySelector("#hltvRawUtl"),
    hltvConvertBtn: document.querySelector("#hltvConvertBtn"),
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
      if (cardState.teamLogoSrc) {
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
    return Math.max(40, Math.min(99, Math.round(avg + 4)));
  }

  function renderTeamLogoOptions() {
    if (!ui.inputTeamLogo) return;
    const prev = cardState.teamLogoSrc || "";
    ui.inputTeamLogo.innerHTML = `<option value="">Без лого (тег)</option>`;
    const seen = new Set();
    teamsRegistry.forEach((t) => {
      if (t.logo && !seen.has(t.logo)) {
        seen.add(t.logo);
        const opt = document.createElement("option");
        opt.value = t.logo;
        opt.textContent = t.name;
        ui.inputTeamLogo.appendChild(opt);
      }
    });
    if (prev && !seen.has(prev)) {
      const opt = document.createElement("option");
      opt.value = prev;
      opt.textContent = "Своє лого";
      ui.inputTeamLogo.appendChild(opt);
    }
    ui.inputTeamLogo.value = prev;
  }

  function renderTeamTabs() {
    if (!ui.teamTabs) return;
    ui.teamTabs.innerHTML = "";
    const q = teamSearchQuery.trim().toLowerCase();

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `cb-team-logo-btn${activeTeamFilter === "all" ? " cb-team-logo-btn--active" : ""}`;
    allBtn.textContent = "УСІ";
    allBtn.title = "Показати всі команди";
    allBtn.addEventListener("click", () => {
      activeTeamFilter = "all";
      renderTeamTabs();
      renderPresetButtons();
    });
    ui.teamTabs.appendChild(allBtn);

    const matchingTeams = teamsRegistry.filter((team) => {
      if (!q) return true;
      const inTeam = (team.name || "").toLowerCase().includes(q) || (team.tag || "").toLowerCase().includes(q);
      const inPlayers = (team.players || []).some((p) => (p.name || "").toLowerCase().includes(q));
      return inTeam || inPlayers;
    });

    matchingTeams.forEach((team) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cb-team-logo-btn${activeTeamFilter === team.id ? " cb-team-logo-btn--active" : ""}`;
      btn.title = `${team.name} (${(team.players || []).length})`;
      btn.setAttribute("aria-label", team.name);

      if (team.logo) {
        const img = document.createElement("img");
        img.src = team.logo;
        img.alt = team.name;
        img.addEventListener("error", () => {
          btn.textContent = (team.tag || team.name).slice(0, 5);
        });
        btn.appendChild(img);
      } else {
        btn.textContent = (team.tag || team.name).slice(0, 5);
      }

      btn.addEventListener("click", () => {
        activeTeamFilter = activeTeamFilter === team.id ? "all" : team.id;
        renderTeamTabs();
        renderPresetButtons();
      });
      ui.teamTabs.appendChild(btn);
    });
  }

  function renderPresetButtons() {
    ui.proPresets.innerHTML = "";
    const q = teamSearchQuery.trim().toLowerCase();
    const players = getAllPlayers().filter((p) => {
      const teamOk = activeTeamFilter === "all" || p.teamId === activeTeamFilter;
      if (!teamOk) return false;
      if (!q) return true;
      return (
        (p.name || "").toLowerCase().includes(q) ||
        (p.team || "").toLowerCase().includes(q) ||
        (p.teamName || "").toLowerCase().includes(q)
      );
    });

    players.forEach((p) => {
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
      cardState.team = "CS2";
      cardState.teamLogoSrc = "";
      cardState.badge = "PRO CARD";
      cardState.footer = "COUNTER-STRIKE 2";
      cardState.avatarSrc = "";
      syncInputsFromState();
      renderCardPreview();
      renderPresetButtons();
      ui.inputName.focus();
      ui.inputName.select();
    });
    ui.proPresets.appendChild(customBtn);
  }

  function renderFrameButtons() {
    if (!ui.frameButtons) return;
    ui.frameButtons.innerHTML = "";
    CARD_FRAME_LIST.forEach((fr) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cb-chip${cardState.frame === fr.id ? " cb-chip--active" : ""}`;
      btn.textContent = fr.label;
      btn.addEventListener("click", () => {
        cardState.frame = fr.id;
        renderFrameButtons();
        renderCardPreview();
      });
      ui.frameButtons.appendChild(btn);
    });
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

  function renderTextColorSwatches() {
    if (!ui.textColorSwatches) return;
    ui.textColorSwatches.innerHTML = "";
    CARD_TEXT_COLOR_SWATCHES.forEach((sw) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = (cardState.textColor || "").toLowerCase() === sw.hex.toLowerCase();
      if (!sw.hex) {
        btn.className = `cb-swatch cb-swatch--auto${isActive ? " cb-swatch--active" : ""}`;
        btn.textContent = "АВТО";
      } else {
        btn.className = `cb-swatch${isActive ? " cb-swatch--active" : ""}`;
        btn.style.background = sw.hex;
      }
      btn.title = sw.label;
      btn.addEventListener("click", () => {
        cardState.textColor = sw.hex;
        if (sw.hex && ui.customTextColor) ui.customTextColor.value = sw.hex;
        renderTextColorSwatches();
        renderCardPreview();
      });
      ui.textColorSwatches.appendChild(btn);
    });
  }

  function renderFontButtons() {
    if (!ui.fontButtons) return;
    ui.fontButtons.innerHTML = "";
    CARD_FONT_LIST.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cb-chip${cardState.font === f.id ? " cb-chip--active" : ""}`;
      btn.style.fontFamily = f.stack;
      btn.textContent = f.label;
      btn.addEventListener("click", () => {
        cardState.font = f.id;
        renderFontButtons();
        renderCardPreview();
      });
      ui.fontButtons.appendChild(btn);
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
    renderTeamLogoOptions();
    ui.customColor.value = cardState.color;
    ui.avatarZoom.value = String(cardState.avatarZoom);
    if (ui.inputHltvRating) {
      ui.inputHltvRating.value = Number(cardState.rating || 1.05).toFixed(2);
    }
    ui.inputOvr.value = String(cardState.ovr);
    ui.ovrAutoBtn.classList.toggle("cb-mini-btn--active", cardState.autoOvr);
    ui.statLangBtn.textContent = cardState.statLang === "ua" ? "UA / en" : "ua / EN";

    ui.posButtons.querySelectorAll("[data-role]").forEach((btn) => {
      btn.classList.toggle("cb-pos-btn--active", btn.dataset.role === cardState.role);
    });
    renderSwatches();
    renderFrameButtons();
    renderFxButtons();
    renderTextColorSwatches();
    renderFontButtons();
    renderStatControls();
  }

  function applyPreset(preset) {
    cardState.presetId = preset.id;
    cardState.name = preset.name || "PLAYER";
    cardState.team = preset.team || "CS2";
    cardState.teamLogoSrc = preset.teamLogo || "";
    cardState.role = CARD_ROLES[preset.role] ? preset.role : "RIF";
    cardState.flag = preset.flag || "EU";
    cardState.badge = preset.badge || "CS2 PRO";
    cardState.footer = preset.footer || preset.teamName || "COUNTER-STRIKE 2";
    cardState.color = preset.color || "#ff8c1a";
    cardState.statLang = preset.statLang || "en";
    cardState.avatarSrc = preset.avatar || "";
    cardState.avatarZoom = 1;
    cardState.autoOvr = false;
    cardState.rating = Number(preset.rating) || 1.05;
    cardState.ovr = Number(preset.ovr) || hltvRatingToFifaOvr(cardState.rating);
    cardState.stats = {
      fir: preset.stats?.fir ?? 80,
      ent: preset.stats?.ent ?? 72,
      trd: preset.stats?.trd ?? 75,
      opn: preset.stats?.opn ?? 78,
      cls: preset.stats?.cls ?? 76,
      utl: preset.stats?.utl ?? 74
    };
    syncInputsFromState();
    renderPresetButtons();
    renderCardPreview();
  }

  function renderCardPreview() {
    const pal = getCardPalette(cardState.color);
    const activeFont = CARD_FONT_LIST.find((f) => f.id === cardState.font) || CARD_FONT_LIST[0];
    ui.cardEl.style.setProperty("--c-accent", pal.hex);
    ui.cardEl.style.setProperty("--c-accent-rgb", pal.rgbStr);
    ui.cardEl.style.setProperty("--c-dark", pal.dark);
    ui.cardEl.style.setProperty("--c-mid", pal.mid);
    ui.cardEl.style.setProperty("--c-light", pal.light);
    ui.cardEl.style.setProperty("--c-stat-color", cardState.textColor || pal.light);
    ui.cardEl.style.setProperty("--c-font", activeFont.stack);
    ui.cardEl.style.setProperty("--avatar-zoom", String(cardState.avatarZoom));

    ui.cardEl.className = `dcard dcard--legend dcard--fx-${cardState.fx}`;
    ui.cardEl.dataset.fx = cardState.fx;

    ui.frameSvg.innerHTML = getCardFrameSvg(cardState.frame);
    ui.emblem.innerHTML = getCs2EmblemSvg();

    const wmToken = (cardState.team || "CS2").toUpperCase();
    const wmRow = `${wmToken}  ${wmToken}  ${wmToken}  ${wmToken}`;
    ui.watermark.innerHTML = Array.from({ length: 8 }, (_, idx) =>
      `<span style="margin-left:${idx % 2 ? "-36px" : "0"}">${wmRow}</span>`
    ).join("");

    const roleInfo = CARD_ROLES[cardState.role] || CARD_ROLES.RIF;
    ui.ovr.textContent = String(cardState.ovr);
    ui.pos.textContent = cardState.statLang === "en" ? roleInfo.en : roleInfo.ua;
    ui.flag.innerHTML = getFlagSvg(cardState.flag);
    ui.team.textContent = cardState.team.trim().toUpperCase();

    const teamLogoSrc = cardState.teamLogoSrc || "";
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

    const initials = (cardState.name.trim() || "CS").replace(/[^a-zA-Zа-яА-ЯіІїЇєЄ0-9]/g, "").slice(0, 2).toUpperCase() || "CS";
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

  function loadTeamLogoFile(file) {
    if (!file) return;
    if (file.type && !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      teamLogoLoadFailed = false;
      cardState.teamLogoSrc = String(reader.result || "");
      renderTeamLogoOptions();
      renderCardPreview();
    };
    reader.readAsDataURL(file);
  }

  function randomizeStats() {
    CARD_STAT_DEFS.forEach((def) => {
      cardState.stats[def.key] = Math.floor(62 + Math.random() * 36);
    });
    cardState.autoOvr = true;
    cardState.ovr = computeAutoOvr();
    cardState.rating = Number((1.0 + (cardState.ovr - 80) / 52).toFixed(2));
    syncInputsFromState();
    renderCardPreview();
  }

  function randomizeAll() {
    const sw = CARD_COLOR_SWATCHES[Math.floor(Math.random() * CARD_COLOR_SWATCHES.length)];
    const fr = CARD_FRAME_LIST[Math.floor(Math.random() * CARD_FRAME_LIST.length)];
    const fx = CARD_FX_LIST[Math.floor(Math.random() * (CARD_FX_LIST.length - 1))];
    const roleKeys = Object.keys(CARD_ROLES);
    const role = roleKeys[Math.floor(Math.random() * roleKeys.length)];
    cardState.color = sw.hex;
    cardState.frame = fr.id;
    cardState.fx = fx.id;
    cardState.role = role;
    cardState.badge = CARD_ROLES[role].title;
    randomizeStats();
  }

  if (ui.teamSearch) {
    ui.teamSearch.addEventListener("input", () => {
      teamSearchQuery = ui.teamSearch.value || "";
      renderTeamTabs();
      renderPresetButtons();
    });
  }

  ui.posButtons.querySelectorAll("[data-role]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cardState.role = btn.dataset.role;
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
      cardState.teamLogoSrc = ui.inputTeamLogo.value;
      renderCardPreview();
    });
  }

  ui.customColor.addEventListener("input", () => {
    cardState.color = ui.customColor.value;
    renderSwatches();
    renderCardPreview();
  });

  if (ui.customTextColor) {
    ui.customTextColor.addEventListener("input", () => {
      cardState.textColor = ui.customTextColor.value;
      renderTextColorSwatches();
      renderCardPreview();
    });
  }

  ui.avatarFile.addEventListener("change", () => {
    if (ui.avatarFile.files && ui.avatarFile.files[0]) {
      loadAvatarFile(ui.avatarFile.files[0]);
      ui.avatarFile.value = "";
    }
  });
  if (ui.teamLogoFile) {
    ui.teamLogoFile.addEventListener("change", () => {
      if (ui.teamLogoFile.files && ui.teamLogoFile.files[0]) {
        loadTeamLogoFile(ui.teamLogoFile.files[0]);
        ui.teamLogoFile.value = "";
      }
    });
  }
  ui.avatarZoom.addEventListener("input", () => {
    cardState.avatarZoom = Number(ui.avatarZoom.value) || 1;
    renderCardPreview();
  });
  ui.avatarClearBtn.addEventListener("click", () => {
    cardState.avatarSrc = "";
    renderCardPreview();
  });

  if (ui.inputHltvRating) {
    ui.inputHltvRating.addEventListener("input", () => {
      const r = parseFloat(ui.inputHltvRating.value);
      if (!Number.isFinite(r)) return;
      cardState.rating = r;
      cardState.autoOvr = false;
      cardState.ovr = hltvRatingToFifaOvr(r);
      ui.inputOvr.value = String(cardState.ovr);
      ui.ovrAutoBtn.classList.remove("cb-mini-btn--active");
      renderCardPreview();
    });
  }

  if (ui.hltvConvertBtn) {
    ui.hltvConvertBtn.addEventListener("click", () => {
      cardState.stats.fir = hltvStatToFifa(ui.hltvRawFir.value);
      cardState.stats.ent = hltvStatToFifa(ui.hltvRawEnt.value);
      cardState.stats.trd = hltvStatToFifa(ui.hltvRawTrd.value);
      cardState.stats.opn = hltvStatToFifa(ui.hltvRawOpn.value);
      cardState.stats.cls = hltvStatToFifa(ui.hltvRawCls.value);
      cardState.stats.utl = hltvStatToFifa(ui.hltvRawUtl.value);
      if (cardState.autoOvr) {
        cardState.ovr = computeAutoOvr();
      }
      syncInputsFromState();
      renderCardPreview();
    });
  }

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
      ui.teamLogo,
      !teamLogoLoadFailed && Boolean(cardState.teamLogoSrc),
      ui.cs2IconImg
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

  // Subtle 3D tilt + holographic glare (mouse/pen only)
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
    const scale = Math.min(1, Math.max(0.62, availableW / 312));
    ui.scaleBox.style.setProperty("--card-scale", scale.toFixed(4));
  }

  updateCardScale();
  if (typeof ResizeObserver !== "undefined" && ui.tiltWrap) {
    const ro = new ResizeObserver(updateCardScale);
    ro.observe(ui.tiltWrap);
  }
  window.addEventListener("resize", updateCardScale, { passive: true });

  // Floating "Back to card" button on mobile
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

  function pickRandomPlayer() {
    const all = getAllPlayers();
    if (!all.length) return null;
    const withAvatar = all.filter((p) => Boolean(p.avatar));
    const pool = withAvatar.length ? withAvatar : all;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  // Load external data/teams.json if served over HTTP
  fetch("./data/teams.json", { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && Array.isArray(data.teams) && data.teams.length > 0) {
        teamsRegistry = data.teams;
        if (ui.teamsHint) {
          const totalPlayers = getAllPlayers().length;
          ui.teamsHint.textContent = `${teamsRegistry.length} команд · ${totalPlayers} гравців`;
        }
        renderTeamTabs();
        renderTeamLogoOptions();
        const randomPlayer = pickRandomPlayer();
        if (randomPlayer) {
          applyPreset(randomPlayer);
        } else {
          renderPresetButtons();
        }
      }
    })
    .catch(() => {
      // Fallback to built-in DEFAULT_TEAMS_DATA when opened via file://
    });

  const initialPlayer = pickRandomPlayer();
  if (initialPlayer) {
    applyPreset(initialPlayer);
  } else {
    syncInputsFromState();
    renderPresetButtons();
    renderCardPreview();
  }
  renderTeamTabs();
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

  const hTri = (c1, c2, c3) => {
    ctx.fillStyle = c1; ctx.fillRect(x, y, w, h / 3);
    ctx.fillStyle = c2; ctx.fillRect(x, y + h / 3, w, h / 3);
    ctx.fillStyle = c3; ctx.fillRect(x, y + (h * 2) / 3, w, h / 3);
  };
  const vTri = (c1, c2, c3) => {
    ctx.fillStyle = c1; ctx.fillRect(x, y, w / 3, h);
    ctx.fillStyle = c2; ctx.fillRect(x + w / 3, y, w / 3, h);
    ctx.fillStyle = c3; ctx.fillRect(x + (w * 2) / 3, y, w / 3, h);
  };
  const hBi = (c1, c2) => {
    ctx.fillStyle = c1; ctx.fillRect(x, y, w, h / 2);
    ctx.fillStyle = c2; ctx.fillRect(x, y + h / 2, w, h / 2);
  };

  if (code === "UA") hBi("#0057b7", "#ffd700");
  else if (code === "PL") hBi("#ffffff", "#dc143c");
  else if (code === "DE") hTri("#111111", "#dd0000", "#ffce00");
  else if (code === "LT") hTri("#fdb913", "#006a44", "#c1272d");
  else if (code === "EE") hTri("#0072ce", "#111111", "#ffffff");
  else if (code === "NL") hTri("#ae1c28", "#ffffff", "#21468b");
  else if (code === "HU") hTri("#cd2a3e", "#ffffff", "#436f4d");
  else if (code === "BG") hTri("#ffffff", "#00966e", "#d62612");
  else if (code === "FR") vTri("#0055a4", "#ffffff", "#ef4135");
  else if (code === "BE") vTri("#111111", "#fdda24", "#ef3340");
  else if (code === "RO") vTri("#002b7f", "#fcd116", "#ce1126");
  else if (code === "BR") {
    ctx.fillStyle = "#009c3b"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ffdf00";
    ctx.beginPath();
    ctx.moveTo(x + w * 0.5, y + h * 0.12); ctx.lineTo(x + w * 0.92, y + h * 0.5);
    ctx.lineTo(x + w * 0.5, y + h * 0.88); ctx.lineTo(x + w * 0.08, y + h * 0.5);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#002776"; ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.21, 0, Math.PI * 2); ctx.fill();
  } else if (code === "DK" || code === "SE" || code === "FI") {
    const bg = code === "DK" ? "#c60c30" : code === "SE" ? "#006aa7" : "#ffffff";
    const fg = code === "DK" ? "#ffffff" : code === "SE" ? "#fecc00" : "#003580";
    ctx.fillStyle = bg; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fg;
    ctx.fillRect(x + w * 0.3, y, w * 0.12, h);
    ctx.fillRect(x, y + h * 0.42, w, h * 0.16);
  } else if (code === "NO") {
    ctx.fillStyle = "#ba0c2f"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x + w * 0.27, y, w * 0.17, h); ctx.fillRect(x, y + h * 0.37, w, h * 0.26);
    ctx.fillStyle = "#00205b"; ctx.fillRect(x + w * 0.31, y, w * 0.09, h); ctx.fillRect(x, y + h * 0.43, w, h * 0.14);
  } else if (code === "KZ") {
    ctx.fillStyle = "#00afca"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#fec50c"; ctx.beginPath(); ctx.arc(x + w * 0.52, y + h * 0.46, h * 0.18, 0, Math.PI * 2); ctx.fill();
  } else if (code === "LV") {
    ctx.fillStyle = "#9e3039"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x, y + h * 0.4, w, h * 0.2);
  } else if (code === "GB") {
    ctx.fillStyle = "#012169"; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = h * 0.2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); ctx.moveTo(x + w, y); ctx.lineTo(x, y + h); ctx.stroke();
    ctx.strokeStyle = "#c8102e"; ctx.lineWidth = h * 0.1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); ctx.moveTo(x + w, y); ctx.lineTo(x, y + h); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x + w * 0.4, y, w * 0.2, h); ctx.fillRect(x, y + h * 0.35, w, h * 0.3);
    ctx.fillStyle = "#c8102e"; ctx.fillRect(x + w * 0.44, y, w * 0.12, h); ctx.fillRect(x, y + h * 0.41, w, h * 0.18);
  } else if (code === "ES") {
    ctx.fillStyle = "#aa151b"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#f1bf00"; ctx.fillRect(x, y + h * 0.25, w, h * 0.5);
    ctx.fillStyle = "#aa151b"; ctx.fillRect(x + w * 0.22, y + h * 0.37, w * 0.11, h * 0.26);
  } else if (code === "PT") {
    ctx.fillStyle = "#006600"; ctx.fillRect(x, y, w * 0.4, h);
    ctx.fillStyle = "#ff0000"; ctx.fillRect(x + w * 0.4, y, w * 0.6, h);
    ctx.fillStyle = "#ffcc00"; ctx.beginPath(); ctx.arc(x + w * 0.4, y + h * 0.5, h * 0.19, 0, Math.PI * 2); ctx.fill();
  } else if (code === "CZ") {
    hBi("#ffffff", "#d7141a");
    ctx.fillStyle = "#11457e"; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * 0.5, y + h * 0.5); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  } else if (code === "SK") {
    hTri("#ffffff", "#0b4ea2", "#ee1c25");
    ctx.fillStyle = "#ee1c25"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x + w * 0.22, y + h * 0.3, w * 0.16, h * 0.36, 3); ctx.fill(); ctx.stroke();
  } else if (code === "RS") {
    hTri("#c6363c", "#0c4076", "#ffffff");
    ctx.fillStyle = "#f1c40f"; ctx.fillRect(x + w * 0.25, y + h * 0.3, w * 0.14, h * 0.34);
  } else if (code === "BA") {
    ctx.fillStyle = "#002395"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#fecb00"; ctx.beginPath(); ctx.moveTo(x + w * 0.28, y); ctx.lineTo(x + w * 0.78, y); ctx.lineTo(x + w * 0.78, y + h); ctx.closePath(); ctx.fill();
  } else if (code === "TR") {
    ctx.fillStyle = "#e30a17"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x + w * 0.42, y + h * 0.5, h * 0.23, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e30a17"; ctx.beginPath(); ctx.arc(x + w * 0.47, y + h * 0.5, h * 0.18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x + w * 0.65, y + h * 0.5, h * 0.08, 0, Math.PI * 2); ctx.fill();
  } else if (code === "IL") {
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#0038b8"; ctx.fillRect(x, y + h * 0.12, w, h * 0.13); ctx.fillRect(x, y + h * 0.75, w, h * 0.13);
    ctx.strokeStyle = "#0038b8"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.16, 0, Math.PI * 2); ctx.stroke();
  } else if (code === "CA") {
    ctx.fillStyle = "#ff0000"; ctx.fillRect(x, y, w * 0.25, h); ctx.fillRect(x + w * 0.75, y, w * 0.25, h);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x + w * 0.25, y, w * 0.5, h);
    ctx.fillStyle = "#ff0000"; ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.2, 0, Math.PI * 2); ctx.fill();
  } else if (code === "AR") {
    hTri("#74acdf", "#ffffff", "#74acdf");
    ctx.fillStyle = "#f6b40e"; ctx.beginPath(); ctx.arc(x + w * 0.5, y + h * 0.5, h * 0.11, 0, Math.PI * 2); ctx.fill();
  } else if (code === "AU") {
    ctx.fillStyle = "#00008b"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#012169"; ctx.fillRect(x, y, w * 0.45, h * 0.46);
    ctx.fillStyle = "#c8102e"; ctx.fillRect(x + w * 0.19, y, w * 0.06, h * 0.46); ctx.fillRect(x, y + h * 0.19, w * 0.45, h * 0.08);
    ctx.fillStyle = "#ffffff";
    [[0.72, 0.3], [0.83, 0.48], [0.72, 0.68], [0.22, 0.72]].forEach(([sx, sy]) => {
      ctx.beginPath(); ctx.arc(x + w * sx, y + h * sy, h * 0.06, 0, Math.PI * 2); ctx.fill();
    });
  } else if (code === "MN") {
    vTri("#da2032", "#0066b3", "#da2032");
    ctx.fillStyle = "#ffd900"; ctx.beginPath(); ctx.arc(x + w * 0.16, y + h * 0.42, h * 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x + w * 0.12, y + h * 0.54, w * 0.08, h * 0.24);
  } else if (code === "CN") {
    ctx.fillStyle = "#de2910"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ffde00"; ctx.beginPath(); ctx.arc(x + w * 0.22, y + h * 0.34, h * 0.13, 0, Math.PI * 2); ctx.fill();
  } else if (code === "EU") {
    ctx.fillStyle = "#003399"; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#ffcc00"; ctx.lineWidth = 4; ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, h * 0.28, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  } else if (code === "US") {
    ctx.fillStyle = "#ffffff"; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#b22234";
    for (let i = 0; i < 4; i += 1) ctx.fillRect(x, y + i * (h / 3.5), w, h / 7);
    ctx.fillStyle = "#3c3b6e"; ctx.fillRect(x, y, w * 0.45, h * 0.56);
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.stroke();
}

function exportCardToPng(avatarImgEl, hasAvatar, teamLogoEl, hasTeamLogo, cs2IconEl) {
  const W = 624;
  const H = 952;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const pal = getCardPalette(cardState.color);
  const activeFont = CARD_FONT_LIST.find((f) => f.id === cardState.font) || CARD_FONT_LIST[0];
  const fontFam = activeFont.stack;
  const statColor = cardState.textColor || pal.light;

  ctx.save();
  traceLegendShieldPath(ctx, W, H);
  ctx.clip();

  // 1. Base card background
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
  const wm = (cardState.team || "CS2").toUpperCase();
  const wmLine = `${wm}   ${wm}   ${wm}   ${wm}`;
  for (let row = -5; row <= 5; row += 1) {
    ctx.fillText(wmLine, row % 2 ? -72 : 0, row * 108);
  }
  ctx.restore();

  // 3. Background FX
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

    ctx.strokeStyle = "rgba(0, 0, 0, 0.35)";
    for (let i = -H; i < W + H; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, H);
      ctx.lineTo(i + H, 0);
      ctx.stroke();
    }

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
  } else if (cardState.fx === "tactical") {
    // Dark tactical slate base overlay
    const tacBg = ctx.createLinearGradient(0, 0, 0, H);
    tacBg.addColorStop(0, "rgba(13, 21, 34, 0.72)");
    tacBg.addColorStop(0.55, "rgba(16, 26, 42, 0.58)");
    tacBg.addColorStop(1, "rgba(9, 15, 26, 0.85)");
    ctx.fillStyle = tacBg;
    ctx.fillRect(0, 0, W, H);

    // Carbon-fiber weave in upper half
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H * 0.54);
    ctx.clip();
    const step = 16;
    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(0, 0, 0, 0.42)";
    for (let i = -H; i < W + H; i += step) {
      ctx.beginPath(); ctx.moveTo(i, H); ctx.lineTo(i + H, 0); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
    for (let i = -H; i < W + H; i += step) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + H, H); ctx.stroke();
    }
    ctx.restore();

    // Warm orange glow behind player + cool cyan glow top-right
    const og = ctx.createRadialGradient(W * 0.58, H * 0.31, 10, W * 0.58, H * 0.31, W * 0.58);
    og.addColorStop(0, "rgba(255, 148, 54, 0.36)");
    og.addColorStop(0.55, "rgba(255, 123, 28, 0.12)");
    og.addColorStop(1, "transparent");
    ctx.fillStyle = og;
    ctx.fillRect(0, 0, W, H);

    const cg = ctx.createRadialGradient(W * 0.86, H * 0.14, 10, W * 0.86, H * 0.14, W * 0.45);
    cg.addColorStop(0, "rgba(77, 195, 255, 0.22)");
    cg.addColorStop(1, "transparent");
    ctx.fillStyle = cg;
    ctx.fillRect(0, 0, W, H);

    // Main sniper scope reticle behind player
    ctx.save();
    ctx.shadowColor = "rgba(255, 145, 45, 0.85)";
    ctx.shadowBlur = 16;
    ctx.strokeStyle = "rgba(255, 158, 66, 0.68)";
    ctx.lineWidth = 4.4;
    ctx.beginPath(); ctx.arc(364, 300, 128, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.2;
    ctx.setLineDash([12, 10]);
    ctx.beginPath(); ctx.arc(364, 300, 88, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(364, 140); ctx.lineTo(364, 460);
    ctx.moveTo(204, 300); ctx.lineTo(524, 300);
    ctx.stroke();

    // Secondary top-right precision reticle
    ctx.strokeStyle = "rgba(255, 210, 125, 0.8)";
    ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(472, 212, 48, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.arc(472, 212, 28, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(472, 148); ctx.lineTo(472, 276);
    ctx.moveTo(408, 212); ctx.lineTo(536, 212);
    ctx.stroke();

    // Diagonal orange & cyan laser slashes
    ctx.strokeStyle = "rgba(255, 140, 43, 0.78)";
    ctx.lineWidth = 4.8;
    ctx.beginPath(); ctx.moveTo(20, 640); ctx.lineTo(220, 440); ctx.stroke();
    ctx.strokeStyle = "rgba(255, 214, 153, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(48, 656); ctx.lineTo(192, 512); ctx.stroke();
    ctx.strokeStyle = "rgba(255, 140, 43, 0.55)";
    ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.moveTo(208, 910); ctx.lineTo(296, 816); ctx.stroke();

    ctx.shadowColor = "rgba(77, 195, 255, 0.8)";
    ctx.strokeStyle = "rgba(77, 195, 255, 0.58)";
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(390, 192); ctx.lineTo(548, 44); ctx.stroke();
    ctx.restore();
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

  // 4. CS2 crosshair emblem behind portrait
  ctx.save();
  ctx.globalAlpha = 0.16;
  const embX = W - 40 - 132;
  const embY = 116 + 132;
  const embScale = 264 / 120;
  ctx.translate(embX, embY);
  ctx.scale(embScale, embScale);
  ctx.strokeStyle = pal.light;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(0, 0, 50, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = pal.hex;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = pal.light;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -54); ctx.lineTo(0, -32);
  ctx.moveTo(0, 32); ctx.lineTo(0, 54);
  ctx.moveTo(-54, 0); ctx.lineTo(-32, 0);
  ctx.moveTo(32, 0); ctx.lineTo(54, 0);
  ctx.stroke();
  ctx.fillStyle = pal.light;
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 5. Top-left metadata
  const roleInfo = CARD_ROLES[cardState.role] || CARD_ROLES.RIF;
  const roleText = cardState.statLang === "en" ? roleInfo.en : roleInfo.ua;
  const metaX = 112;

  ctx.textAlign = "center";
  ctx.font = `900 104px ${fontFam}`;
  ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
  ctx.fillText(String(cardState.ovr), metaX, 162 + 6);
  ctx.fillStyle = statColor;
  ctx.fillText(String(cardState.ovr), metaX, 162);

  ctx.font = `900 34px ${fontFam}`;
  ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
  ctx.fillText(roleText, metaX, 208 + 4);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(roleText, metaX, 208);

  let metaY = 228;
  if (cardState.flag !== "NONE") {
    drawCanvasFlag(ctx, cardState.flag, metaX - 40, metaY, 80, 52);
    metaY += 68;
  }

  if (hasTeamLogo && teamLogoEl && teamLogoEl.complete && teamLogoEl.naturalWidth > 0) {
    const boxSize = 80;
    const lw = teamLogoEl.naturalWidth;
    const lh = teamLogoEl.naturalHeight;
    const scale = Math.min(boxSize / lw, boxSize / lh);
    const dw = lw * scale;
    const dh = lh * scale;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.75)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.drawImage(teamLogoEl, metaX - dw / 2, metaY + (boxSize - dh) / 2, dw, dh);
    ctx.restore();
  } else if (cardState.team.trim()) {
    const tagTxt = cardState.team.trim().toUpperCase();
    ctx.font = `900 22px ${fontFam}`;
    const tagW = Math.min(118, Math.max(84, ctx.measureText(tagTxt).width + 24));
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.strokeStyle = `rgba(${pal.rgbStr}, 0.85)`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(metaX - tagW / 2, metaY, tagW, 42, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.fillText(tagTxt, metaX, metaY + 29);
  }

  // 6. Portrait (transparent background + soft bottom alpha fade)
  const px = 224;
  const py = 70;
  const pw = 348;
  const ph = 372;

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
      const init = (cardState.name.trim() || "CS").replace(/[^a-zA-Zа-яА-ЯіІїЇєЄ0-9]/g, "").slice(0, 2).toUpperCase() || "CS";
      pCtx.fillText(init, pw / 2, ph / 2 + 36);
    }
    pCtx.restore();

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
  const nameY = 514;
  ctx.strokeStyle = `rgba(${pal.rgbStr}, 0.6)`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(52, nameY - 56);
  ctx.lineTo(W - 52, nameY - 56);
  ctx.moveTo(52, nameY + 22);
  ctx.lineTo(W - 52, nameY + 22);
  ctx.stroke();

  ctx.font = `900 60px ${fontFam}`;
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
  ctx.fillText((cardState.name.trim() || "PLAYER").toUpperCase(), W / 2, nameY + 6);
  ctx.fillStyle = "#ffffff";
  ctx.fillText((cardState.name.trim() || "PLAYER").toUpperCase(), W / 2, nameY);

  // 9. Stats 2x3
  const divGrad = ctx.createLinearGradient(0, 560, 0, 766);
  divGrad.addColorStop(0, "transparent");
  divGrad.addColorStop(0.5, `rgba(${pal.rgbStr}, 0.85)`);
  divGrad.addColorStop(1, "transparent");
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2, 560);
  ctx.lineTo(W / 2, 766);
  ctx.stroke();

  CARD_STAT_DEFS.forEach((def, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = col === 0 ? W * 0.28 : W * 0.72;
    const cy = 612 + row * 68;
    const val = String(cardState.stats[def.key]);
    const lbl = cardState.statLang === "en" ? def.en : def.ua;

    ctx.textAlign = "right";
    ctx.font = `900 50px ${fontFam}`;
    ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
    ctx.fillText(val, cx - 6, cy + 4);
    ctx.fillStyle = statColor;
    ctx.fillText(val, cx - 6, cy);

    ctx.textAlign = "left";
    ctx.font = `700 26px ${fontFam}`;
    ctx.fillStyle = "rgba(242,236,255,0.78)";
    ctx.fillText(lbl, cx + 10, cy - 2);
  });

  // 10. Footer text + CS2 icon
  if (cardState.footer.trim()) {
    ctx.textAlign = "center";
    ctx.font = `800 22px ${fontFam}`;
    ctx.fillStyle = pal.light;
    ctx.fillText(cardState.footer.trim().toUpperCase(), W / 2, 810);
  }
  if (cs2IconEl && cs2IconEl.complete && cs2IconEl.naturalWidth > 0) {
    const iconSize = 58;
    const ix = (W - iconSize) / 2;
    const iy = 824;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.roundRect(ix, iy, iconSize, iconSize, 10);
    ctx.clip();
    ctx.drawImage(cs2IconEl, ix, iy, iconSize, iconSize);
    ctx.restore();
  }

  ctx.restore();

  // 11. Selected card frame (matching getCardFrameSvg)
  drawCanvasCardFrame(ctx, W, H, pal, cardState.frame);

  try {
    const safeName = (cardState.name.trim() || "player").toLowerCase().replace(/[^a-z0-9а-яіїє_-]+/gi, "_");
    const filename = `${safeName}_cs2_card.png`;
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
    window.alert("Щоб завантажити PNG, відкрий сайт через localhost або GitHub Pages, або завантаж своє фото кнопкою «Фото гравця».");
  }
}

function traceOuterFrame2x(ctx) {
  ctx.beginPath();
  ctx.moveTo(312, 12); ctx.lineTo(386, 36); ctx.lineTo(524, 46); ctx.lineTo(612, 90);
  ctx.lineTo(612, 802); ctx.lineTo(484, 876); ctx.lineTo(312, 942); ctx.lineTo(140, 876);
  ctx.lineTo(12, 802); ctx.lineTo(12, 90); ctx.lineTo(100, 46); ctx.lineTo(238, 36);
  ctx.closePath();
}

function traceInnerFrame2x(ctx) {
  ctx.beginPath();
  ctx.moveTo(312, 30); ctx.lineTo(380, 52); ctx.lineTo(514, 60); ctx.lineTo(596, 100);
  ctx.lineTo(596, 792); ctx.lineTo(476, 860); ctx.lineTo(312, 922); ctx.lineTo(148, 860);
  ctx.lineTo(28, 792); ctx.lineTo(28, 100); ctx.lineTo(110, 60); ctx.lineTo(244, 52);
  ctx.closePath();
}

function drawCanvasCardFrame(ctx, W, H, pal, frameId) {
  ctx.save();
  ctx.lineJoin = "round";

  if (frameId === "champion") {
    const gOut = ctx.createLinearGradient(0, 0, W, H);
    gOut.addColorStop(0, "#fff4c4");
    gOut.addColorStop(0.22, "#e3b657");
    gOut.addColorStop(0.48, "#8b6220");
    gOut.addColorStop(0.74, "#f2cf7e");
    gOut.addColorStop(1, "#b58330");

    const gIn = ctx.createLinearGradient(W, 0, 0, H);
    gIn.addColorStop(0, "#ffeaa0");
    gIn.addColorStop(0.5, "#c49138");
    gIn.addColorStop(1, "#fff1b8");

    traceOuterFrame2x(ctx); ctx.strokeStyle = "#2b1b06"; ctx.lineWidth = 22; ctx.stroke();
    traceOuterFrame2x(ctx); ctx.strokeStyle = gOut; ctx.lineWidth = 15; ctx.stroke();
    traceInnerFrame2x(ctx); ctx.strokeStyle = gIn; ctx.lineWidth = 4; ctx.stroke();

    // Ornate curved top crown accent
    ctx.strokeStyle = "#fff3be";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(232, 38);
    ctx.quadraticCurveTo(272, 48, 312, 10);
    ctx.quadraticCurveTo(352, 48, 392, 38);
    ctx.stroke();

    // Upper shoulder metallic wings
    ctx.fillStyle = gOut;
    ctx.strokeStyle = "#2b1b06";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(104, 50); ctx.lineTo(188, 30); ctx.lineTo(168, 46); ctx.lineTo(112, 62); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(520, 50); ctx.lineTo(436, 30); ctx.lineTo(456, 46); ctx.lineTo(512, 62); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Lower side armor flanges
    ctx.beginPath(); ctx.moveTo(8, 592); ctx.lineTo(28, 612); ctx.lineTo(28, 740); ctx.lineTo(8, 760); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(616, 592); ctx.lineTo(596, 612); ctx.lineTo(596, 740); ctx.lineTo(616, 760); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Top tactical crosshair under peak
    ctx.strokeStyle = "#ffb357";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(312, 80, 19, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(312, 52); ctx.lineTo(312, 108);
    ctx.moveTo(284, 80); ctx.lineTo(340, 80);
    ctx.stroke();

    // Tactical HUD ruler ticks
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "rgba(130, 190, 255, 0.45)";
    for (let i = 0; i < 14; i += 1) {
      const yy = 148 + i * 14;
      const len = i % 3 === 0 ? 14 : 8;
      ctx.beginPath(); ctx.moveTo(42, yy); ctx.lineTo(42 + len, yy); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255, 212, 130, 0.52)";
    for (let i = 0; i < 14; i += 1) {
      const yy = 532 + i * 14;
      const len = i % 3 === 0 ? 14 : 8;
      ctx.beginPath(); ctx.moveTo(582 - len, yy); ctx.lineTo(582, yy); ctx.stroke();
    }
  } else if (frameId === "double") {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.35, pal.hex); g.addColorStop(0.7, pal.light); g.addColorStop(1, "#ffffff");
    traceOuterFrame2x(ctx); ctx.strokeStyle = g; ctx.lineWidth = 14; ctx.stroke();
    traceInnerFrame2x(ctx); ctx.strokeStyle = pal.hex; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(24, 224); ctx.lineTo(24, 106); ctx.lineTo(106, 66);
    ctx.moveTo(600, 224); ctx.lineTo(600, 106); ctx.lineTo(518, 66);
    ctx.moveTo(24, 676); ctx.lineTo(24, 790); ctx.lineTo(148, 858);
    ctx.moveTo(600, 676); ctx.lineTo(600, 790); ctx.lineTo(476, 858);
    ctx.moveTo(270, 48); ctx.lineTo(312, 22); ctx.lineTo(354, 48);
    ctx.stroke();
  } else if (frameId === "crown") {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#fff4b8"); g.addColorStop(0.45, pal.hex); g.addColorStop(1, "#fff4b8");
    traceOuterFrame2x(ctx); ctx.strokeStyle = g; ctx.lineWidth = 13; ctx.stroke();
    traceInnerFrame2x(ctx); ctx.strokeStyle = "rgba(255,244,184,0.55)"; ctx.lineWidth = 3.6; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(266, 52); ctx.lineTo(278, 20); ctx.lineTo(296, 38); ctx.lineTo(312, 8);
    ctx.lineTo(328, 38); ctx.lineTo(346, 20); ctx.lineTo(358, 52); ctx.closePath();
    ctx.fillStyle = pal.light; ctx.fill(); ctx.strokeStyle = "#000"; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = pal.light; ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(12, 260); ctx.lineTo(34, 284); ctx.lineTo(34, 440); ctx.lineTo(12, 464);
    ctx.moveTo(612, 260); ctx.lineTo(590, 284); ctx.lineTo(590, 440); ctx.lineTo(612, 464);
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(312, 902); ctx.lineTo(330, 922); ctx.lineTo(312, 942); ctx.lineTo(294, 922); ctx.closePath();
    ctx.fillStyle = pal.light; ctx.fill(); ctx.strokeStyle = "#000"; ctx.lineWidth = 3.6; ctx.stroke();
  } else if (frameId === "cyber") {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.light); g.addColorStop(0.5, pal.hex); g.addColorStop(1, pal.light);
    ctx.lineJoin = "miter";
    traceOuterFrame2x(ctx); ctx.strokeStyle = g; ctx.lineWidth = 10; ctx.stroke();
    ctx.setLineDash([28, 12]);
    traceInnerFrame2x(ctx); ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 3; ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(240, 40); ctx.lineTo(312, 16); ctx.lineTo(384, 40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(252, 912); ctx.lineTo(312, 936); ctx.lineTo(372, 912); ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = pal.light; ctx.lineWidth = 6;
    ctx.beginPath();
    [320, 344, 368].forEach((yy) => {
      ctx.moveTo(16, yy); ctx.lineTo(34, yy);
      ctx.moveTo(608, yy); ctx.lineTo(590, yy);
    });
    ctx.stroke();
  } else if (frameId === "gold") {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#fff6c2"); g.addColorStop(0.3, "#ffd000"); g.addColorStop(0.65, "#d48806"); g.addColorStop(1, "#fff6c2");
    traceOuterFrame2x(ctx); ctx.strokeStyle = g; ctx.lineWidth = 16; ctx.stroke();
    traceInnerFrame2x(ctx); ctx.strokeStyle = "#fff6c2"; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(312, 28, 14, 0, Math.PI * 2); ctx.fillStyle = "#ffd000"; ctx.fill(); ctx.strokeStyle = "#000"; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(312, 28, 6, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.fillStyle = "#fff6c2";
    [[28, 102], [596, 102], [28, 790], [596, 790]].forEach(([cx, cy]) => {
      ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
    });
  } else if (frameId === "minimal") {
    traceOuterFrame2x(ctx); ctx.strokeStyle = pal.light; ctx.lineWidth = 7; ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(312, 22, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(312, 934, 7, 0, Math.PI * 2); ctx.fill();
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.light); g.addColorStop(0.45, pal.hex); g.addColorStop(1, pal.light);
    traceOuterFrame2x(ctx); ctx.strokeStyle = g; ctx.lineWidth = 12; ctx.stroke();
    traceInnerFrame2x(ctx); ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(312, 4); ctx.lineTo(336, 30); ctx.lineTo(312, 56); ctx.lineTo(288, 30); ctx.closePath();
    ctx.fillStyle = pal.light; ctx.fill(); ctx.strokeStyle = "#000"; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(312, 14); ctx.lineTo(324, 30); ctx.lineTo(312, 46); ctx.lineTo(300, 30); ctx.closePath();
    ctx.fillStyle = pal.hex; ctx.fill();
  }

  ctx.restore();
}

initCardBuilder();
