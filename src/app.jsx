
/* ═══════════════════════════════════════
   DATA
   js/data.js
═══════════════════════════════════════ */

// ── Constantes de React Hooks (disponibles globalmente desde React CDN) ──
const { useState, useEffect, useMemo, useRef, useCallback } = React;

// ---------- Data ----------
// 4 grupos de costo → mapeados a las categorías de venta
const MATERIAL_COSTS = [
  { key:'cadena',   name:'Cadena 🔗',        cost:450,  costKilero:410,  cats:['collar_pulsera_mujer_925','collar_pulsera_hombre_925'] },
  { key:'micro',    name:'Microzircón 💎',   cost:650,  costKilero:560,  cats:['aros_colgantes_925','anillos_925','collar_pulsera_micro'] },
  { key:'italiana', name:'Italiana 925 🇮🇹', cost:3000, costKilero:3000, cats:['italiana_925'] },
  { key:'gf18k',   name:'Oro GF 18K ⚜️',    cost:1600, costKilero:1500, cats:['gf_18k'] },
];
const CAT_MATERIAL = {};
MATERIAL_COSTS.forEach(m => m.cats.forEach(c => CAT_MATERIAL[c] = m.key));

const DEFAULT_PRICES = {
  "collar_pulsera_mujer_925":  { "name": "Collar y Pul Mujer 💁🏼‍♀️",  "cost": 450,  "costKilero": 410  },
  "collar_pulsera_hombre_925": { "name": "Collar y Pul Hombre 🙋🏻‍♂️", "cost": 450,  "costKilero": 410  },
  "aros_colgantes_925":        { "name": "Aros y Colgantes ✨",        "cost": 650,  "costKilero": 560  },
  "anillos_925":               { "name": "Anillos 💍",                 "cost": 650,  "costKilero": 560  },
  "collar_pulsera_micro":      { "name": "Collar y Pul Micro 💎",      "cost": 650,  "costKilero": 560  },
  "italiana_925":              { "name": "Italiana 🇮🇹",               "cost": 3000, "costKilero": 3000 },
  "gf_18k":                    { "name": "GF 18 K ⚜️",                 "cost": 1600, "costKilero": 1500 }
};

const CATEGORY_ORDER = Object.keys(DEFAULT_PRICES);
const INSUMO_KEY = "__insumos__";
const LOTE_KEY   = "__lotes__";
const LOTE_TYPES = [
  { key: "cadena",   label: "Cadena",   emoji: "🔗" },
  { key: "micro",    label: "Micro",    emoji: "💎" },
  { key: "italiana", label: "Italy",    emoji: "🇮🇹" },
  { key: "gf18k",    label: "GF 18K",  emoji: "☀️" },
];

const LOTE_CAT_MAP = {
  cadena:   'collar_pulsera_mujer_925',
  micro:    'collar_pulsera_micro',
  italiana: 'italiana_925',
  gf18k:    'gf_18k',
};


const LS_HISTORY   = "joya.history.v1";
const LS_PRICES    = "joya.prices.v1";
const LS_TAB       = "joya.tab.v1";
const LS_PAGO      = "joya.pago.v1";
const LS_AUTH      = "joya.auth.v1";
const LS_HIST_MIG  = "joya.history.migrated.v2";
const LS_THEME     = "joya.theme.v1";
const LS_CUSTOM_THEME = "joya.theme.custom.v1";
const LS_DRAFT     = "joya.draft.v1";

const APP_PASSWORD = ".";
const TEAM = ["Diego","Martin","Jordan","Cris","Vale","Amanda","Benja"];
const NAME_MAP = {"Cristopher":"Cris","Cristópher":"Cris","Benjamín":"Benja","Benjamin":"Benja","Valentina":"Vale","Martín":"Martin"};
const normName = (n) => NAME_MAP[n] || n;
const initials = (n) => n.split(/\s+/).map(w=>w[0]||'').join('').toUpperCase().slice(0,2)||'?';
const CAT_CHIP_STYLE = {
  collar_pulsera_mujer_925:  {background:'rgba(160,160,160,.1)', borderColor:'rgba(160,160,160,.28)'},
  collar_pulsera_hombre_925: {background:'rgba(160,160,160,.1)', borderColor:'rgba(160,160,160,.28)'},
  collar_pulsera_micro:      {background:'rgba(56,189,248,.1)',  borderColor:'rgba(56,189,248,.3)'},
  aros_colgantes_925:        {background:'rgba(56,189,248,.1)',  borderColor:'rgba(56,189,248,.3)'},
  anillos_925:               {background:'rgba(56,189,248,.1)',  borderColor:'rgba(56,189,248,.3)'},
  italiana_925:              {background:'rgba(74,222,128,.1)',  borderColor:'rgba(74,222,128,.3)'},
  gf_18k:                    {background:'rgba(201,168,76,.13)', borderColor:'rgba(201,168,76,.32)'},
};
const EMPRESA = "Empresa";
const PCT_SCHEDULER = 0.35;
const _PPAL=['#c9a84c','#4ade80','#38bdf8','#f472b6','#a78bfa','#fb923c','#6ee7b7','#f87171','#34d399','#60a5fa','#fbbf24','#e879f9'];
const personColor=(name)=>{let h=0;for(let i=0;i<name.length;i++)h=(Math.imul(31,h)+name.charCodeAt(i))|0;return _PPAL[Math.abs(h)%_PPAL.length];};
const PCT_ATTENDANT = 0.35;
const PCT_EMPRESA   = 0.30;

const DEFAULT_CUSTOM = { bg: "#0e0e12", panel: "#1a1a22", ink: "#eeeeee", accent: "#9b6bff" };


/* ═══════════════════════════════════════
   THEMES
   js/themes.js
═══════════════════════════════════════ */

// ---------- Themes ----------
const hexToRgb = (hex) => {
  const m = /^#?([a-f0-9]{6}|[a-f0-9]{3})$/i.exec((hex||"").trim());
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split('').map(c=>c+c).join('');
  return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
};
const rgbStr = (rgb) => rgb ? `${rgb[0]}, ${rgb[1]}, ${rgb[2]}` : "0, 0, 0";
const mix = (a, b, t) => [Math.round(a[0]+(b[0]-a[0])*t), Math.round(a[1]+(b[1]-a[1])*t), Math.round(a[2]+(b[2]-a[2])*t)];
const toHex = (rgb) => '#' + rgb.map(n => Math.max(0,Math.min(255,n)).toString(16).padStart(2,'0')).join('');
const lighten = (hex, t) => { const c = hexToRgb(hex); return c ? toHex(mix(c, [255,255,255], t)) : hex; };
const darken = (hex, t) => { const c = hexToRgb(hex); return c ? toHex(mix(c, [0,0,0], t)) : hex; };
const luminance = (hex) => { const c = hexToRgb(hex); if (!c) return 0; return (0.299*c[0]+0.587*c[1]+0.114*c[2])/255; };

const THEMES = {
  dark: {
    label: "Dark", icon: "🌙",
    vars: {
      "--bg": "#05060a", "--bg-2": "#0a0d14",
      "--panel": "#0f131c", "--panel-2": "#141924",
      "--line": "#1e2636", "--line-2": "#2a3448",
      "--ink": "#eaf1fb", "--ink-dim": "#a8b6cc", "--ink-mute": "#6b7a93",
      "--gold": "#5b9fd6", "--gold-2": "#8ec5ec", "--gold-deep": "#0a2540",
      "--accent-rgb": "91, 159, 214",
      "--accent-bright-rgb": "142, 197, 236",
      "--accent-deep-rgb": "10, 37, 64",
      "--surface-overlay-rgb": "10, 9, 7",
      "--shadow-color-rgb": "0, 0, 0",
      "--highlight-rgb": "255, 255, 255",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#05060a",
  },
  light: {
    label: "Light", icon: "☀️",
    vars: {
      "--bg": "#f7f4ee", "--bg-2": "#ffffff",
      "--panel": "#ffffff", "--panel-2": "#fbf8f1",
      "--line": "#e6dfd0", "--line-2": "#cfc4ad",
      "--ink": "#1a1a1a", "--ink-dim": "#4a4a4a", "--ink-mute": "#888888",
      "--gold": "#b8860b", "--gold-2": "#d4a017", "--gold-deep": "#6b4e00",
      "--accent-rgb": "184, 134, 11",
      "--accent-bright-rgb": "212, 160, 23",
      "--accent-deep-rgb": "107, 78, 0",
      "--surface-overlay-rgb": "245, 240, 230",
      "--shadow-color-rgb": "60, 50, 30",
      "--highlight-rgb": "255, 255, 255",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#f7f4ee",
  },
  glass: {
    label: "Liquid Glass", icon: "💧",
    vars: {
      "--bg": "#eef1f5", "--bg-2": "rgba(255,255,255,.75)",
      "--panel": "rgba(255,255,255,.78)", "--panel-2": "rgba(255,255,255,.6)",
      "--line": "rgba(15,23,42,.08)", "--line-2": "rgba(15,23,42,.15)",
      "--ink": "#0f172a", "--ink-dim": "#334155", "--ink-mute": "#64748b",
      "--gold": "#1f4f60", "--gold-2": "#2b7d8f", "--gold-deep": "#123341",
      "--accent-rgb": "43, 125, 143",
      "--accent-bright-rgb": "92, 170, 186",
      "--accent-deep-rgb": "18, 51, 65",
      "--surface-overlay-rgb": "255, 255, 255",
      "--shadow-color-rgb": "15, 23, 42",
      "--highlight-rgb": "255, 255, 255",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#eef1f5",
  },
  claude: {
    label: "Claude", icon: "✦",
    vars: {
      "--bg": "#1a1714", "--bg-2": "#221d18",
      "--panel": "#2a231d", "--panel-2": "#322a23",
      "--line": "#3d342b", "--line-2": "#4d4138",
      "--ink": "#f4ede4", "--ink-dim": "#c4b8a8", "--ink-mute": "#8a7e6f",
      "--gold": "#d97757", "--gold-2": "#f4a380", "--gold-deep": "#5c2e1d",
      "--accent-rgb": "217, 119, 87",
      "--accent-bright-rgb": "244, 163, 128",
      "--accent-deep-rgb": "92, 46, 29",
      "--surface-overlay-rgb": "10, 7, 5",
      "--shadow-color-rgb": "0, 0, 0",
      "--highlight-rgb": "255, 240, 230",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#1a1714",
  },
  emerald: {
    label: "Esmeralda", icon: "🌿",
    vars: {
      "--bg": "#0a1410", "--bg-2": "#0f1c17",
      "--panel": "#142822", "--panel-2": "#1b352c",
      "--line": "#26473b", "--line-2": "#365e4f",
      "--ink": "#e8f5ee", "--ink-dim": "#a8c4b6", "--ink-mute": "#6f8a7d",
      "--gold": "#34d399", "--gold-2": "#6ee7b7", "--gold-deep": "#064e3b",
      "--accent-rgb": "52, 211, 153",
      "--accent-bright-rgb": "110, 231, 183",
      "--accent-deep-rgb": "6, 78, 59",
      "--surface-overlay-rgb": "5, 15, 11",
      "--shadow-color-rgb": "0, 0, 0",
      "--highlight-rgb": "230, 255, 240",
      "--btn-fg": "#0a1410",
    },
    metaColor: "#0a1410",
  },
  sunset: {
    label: "Sunset", icon: "🌅",
    vars: {
      "--bg": "#1d0f1a", "--bg-2": "#291422",
      "--panel": "#341a2b", "--panel-2": "#412237",
      "--line": "#5a2e48", "--line-2": "#75405d",
      "--ink": "#fbeae6", "--ink-dim": "#d8b4ac", "--ink-mute": "#9c7a78",
      "--gold": "#f97316", "--gold-2": "#fb923c", "--gold-deep": "#7c2d12",
      "--accent-rgb": "249, 115, 22",
      "--accent-bright-rgb": "251, 146, 60",
      "--accent-deep-rgb": "124, 45, 18",
      "--surface-overlay-rgb": "20, 8, 14",
      "--shadow-color-rgb": "0, 0, 0",
      "--highlight-rgb": "255, 230, 220",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#1d0f1a",
  },
  ocean: {
    label: "Océano", icon: "🌊",
    vars: {
      "--bg": "#06141f", "--bg-2": "#0a1f2e",
      "--panel": "#0f2a3d", "--panel-2": "#15384f",
      "--line": "#1f4d6b", "--line-2": "#2d6890",
      "--ink": "#e6f4fb", "--ink-dim": "#a3c5d8", "--ink-mute": "#6e8fa3",
      "--gold": "#06b6d4", "--gold-2": "#22d3ee", "--gold-deep": "#0c4a6e",
      "--accent-rgb": "6, 182, 212",
      "--accent-bright-rgb": "34, 211, 238",
      "--accent-deep-rgb": "12, 74, 110",
      "--surface-overlay-rgb": "3, 12, 20",
      "--shadow-color-rgb": "0, 0, 0",
      "--highlight-rgb": "220, 240, 255",
      "--btn-fg": "#04141d",
    },
    metaColor: "#06141f",
  },
  rose: {
    label: "Rosa", icon: "🌹",
    vars: {
      "--bg": "#1a0c12", "--bg-2": "#26121b",
      "--panel": "#321722", "--panel-2": "#3f1d2c",
      "--line": "#54293e", "--line-2": "#6e3a54",
      "--ink": "#fbe9ee", "--ink-dim": "#d6acba", "--ink-mute": "#9a7986",
      "--gold": "#ec4899", "--gold-2": "#f472b6", "--gold-deep": "#831843",
      "--accent-rgb": "236, 72, 153",
      "--accent-bright-rgb": "244, 114, 182",
      "--accent-deep-rgb": "131, 24, 67",
      "--surface-overlay-rgb": "20, 8, 12",
      "--shadow-color-rgb": "0, 0, 0",
      "--highlight-rgb": "255, 230, 240",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#1a0c12",
  },
  midnight: {
    label: "Medianoche", icon: "🌌",
    vars: {
      "--bg": "#0b0a1f", "--bg-2": "#11102b",
      "--panel": "#1a1838", "--panel-2": "#221f47",
      "--line": "#2e2a5f", "--line-2": "#3f3a82",
      "--ink": "#ecebff", "--ink-dim": "#b3b1d9", "--ink-mute": "#76749e",
      "--gold": "#a78bfa", "--gold-2": "#c4b5fd", "--gold-deep": "#4c1d95",
      "--accent-rgb": "167, 139, 250",
      "--accent-bright-rgb": "196, 181, 253",
      "--accent-deep-rgb": "76, 29, 149",
      "--surface-overlay-rgb": "8, 7, 22",
      "--shadow-color-rgb": "0, 0, 0",
      "--highlight-rgb": "240, 235, 255",
      "--btn-fg": "#0b0a1f",
    },
    metaColor: "#0b0a1f",
  },
  cyberpunk: {
    label: "Cyberpunk", icon: "⚡",
    vars: {
      "--bg": "#06060c", "--bg-2": "#0c0a18",
      "--panel": "#120f24", "--panel-2": "#1a1632",
      "--line": "#2a1f55", "--line-2": "#3d2d80",
      "--ink": "#f0f6ff", "--ink-dim": "#a6b1d6", "--ink-mute": "#6a7299",
      "--gold": "#ff2bd6", "--gold-2": "#22d3ee", "--gold-deep": "#5b1773",
      "--accent-rgb": "255, 43, 214",
      "--accent-bright-rgb": "34, 211, 238",
      "--accent-deep-rgb": "91, 23, 115",
      "--surface-overlay-rgb": "5, 5, 12",
      "--shadow-color-rgb": "0, 0, 0",
      "--highlight-rgb": "255, 230, 250",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#06060c",
  },
  sakura: {
    label: "Sakura", icon: "🌸",
    vars: {
      "--bg": "#fdf2f5", "--bg-2": "#ffffff",
      "--panel": "#ffffff", "--panel-2": "#fce8ee",
      "--line": "#f3cfd9", "--line-2": "#e0a7b8",
      "--ink": "#3a1f29", "--ink-dim": "#6b4955", "--ink-mute": "#9a7c86",
      "--gold": "#db2777", "--gold-2": "#ec4899", "--gold-deep": "#831843",
      "--accent-rgb": "219, 39, 119",
      "--accent-bright-rgb": "236, 72, 153",
      "--accent-deep-rgb": "131, 24, 67",
      "--surface-overlay-rgb": "255, 240, 245",
      "--shadow-color-rgb": "120, 40, 70",
      "--highlight-rgb": "255, 255, 255",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#fdf2f5",
  },
  mint: {
    label: "Menta", icon: "🍃",
    vars: {
      "--bg": "#f0fdf6", "--bg-2": "#ffffff",
      "--panel": "#ffffff", "--panel-2": "#dcfce7",
      "--line": "#bbf7d0", "--line-2": "#86efac",
      "--ink": "#14361f", "--ink-dim": "#3d6149", "--ink-mute": "#6f8d7a",
      "--gold": "#059669", "--gold-2": "#10b981", "--gold-deep": "#064e3b",
      "--accent-rgb": "5, 150, 105",
      "--accent-bright-rgb": "16, 185, 129",
      "--accent-deep-rgb": "6, 78, 59",
      "--surface-overlay-rgb": "240, 255, 245",
      "--shadow-color-rgb": "20, 80, 50",
      "--highlight-rgb": "255, 255, 255",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#f0fdf6",
  },
  nordic: {
    label: "Nórdico", icon: "❄️",
    vars: {
      "--bg": "#eceff4", "--bg-2": "#f8fafc",
      "--panel": "#ffffff", "--panel-2": "#e5e9f0",
      "--line": "#d8dee9", "--line-2": "#aeb8cc",
      "--ink": "#2e3440", "--ink-dim": "#4c566a", "--ink-mute": "#7b8494",
      "--gold": "#5e81ac", "--gold-2": "#88c0d0", "--gold-deep": "#2e3440",
      "--accent-rgb": "94, 129, 172",
      "--accent-bright-rgb": "136, 192, 208",
      "--accent-deep-rgb": "46, 52, 64",
      "--surface-overlay-rgb": "236, 239, 244",
      "--shadow-color-rgb": "46, 52, 64",
      "--highlight-rgb": "255, 255, 255",
      "--btn-fg": "#ffffff",
    },
    metaColor: "#eceff4",
  },
};


const buildCustomTheme = (c) => {
  const bg = c.bg || DEFAULT_CUSTOM.bg;
  const panel = c.panel || DEFAULT_CUSTOM.panel;
  const ink = c.ink || DEFAULT_CUSTOM.ink;
  const accent = c.accent || DEFAULT_CUSTOM.accent;
  const isLight = luminance(bg) > 0.5;
  const accentRgb = hexToRgb(accent) || [155,107,255];
  const accentBright = lighten(accent, 0.25);
  const accentDeep = darken(accent, 0.55);
  const inkRgb = hexToRgb(ink) || [238,238,238];
  return {
    "--bg": bg,
    "--bg-2": isLight ? darken(bg, 0.04) : lighten(bg, 0.04),
    "--panel": panel,
    "--panel-2": isLight ? darken(panel, 0.03) : lighten(panel, 0.04),
    "--line": isLight ? darken(panel, 0.10) : lighten(panel, 0.10),
    "--line-2": isLight ? darken(panel, 0.18) : lighten(panel, 0.18),
    "--ink": ink,
    "--ink-dim": isLight ? lighten(ink, 0.30) : darken(ink, 0.30),
    "--ink-mute": isLight ? lighten(ink, 0.55) : darken(ink, 0.50),
    "--gold": accent,
    "--gold-2": accentBright,
    "--gold-deep": accentDeep,
    "--accent-rgb": rgbStr(accentRgb),
    "--accent-bright-rgb": rgbStr(hexToRgb(accentBright)),
    "--accent-deep-rgb": rgbStr(hexToRgb(accentDeep)),
    "--surface-overlay-rgb": isLight ? "245, 240, 230" : "10, 9, 7",
    "--shadow-color-rgb": isLight ? "60, 50, 30" : "0, 0, 0",
    "--highlight-rgb": isLight ? rgbStr(inkRgb) : "255, 255, 255",
    "--btn-fg": luminance(accent) > 0.55 ? "#1a1a1a" : "#ffffff",
  };
};

const applyTheme = (themeId, customConfig) => {
  let vars;
  let metaColor;
  if (themeId === 'custom') {
    vars = buildCustomTheme(customConfig || DEFAULT_CUSTOM);
    metaColor = vars["--bg"];
  } else {
    const t = THEMES[themeId] || THEMES.dark;
    vars = t.vars;
    metaColor = t.metaColor;
  }
  const root = document.documentElement;
  root.setAttribute('data-theme', themeId);
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', metaColor);
};



/* ═══════════════════════════════════════
   UTILS
   js/utils.js
═══════════════════════════════════════ */

// ---------- Utils ----------
const fmtCLP = (n) => {
  if (!isFinite(n)) n = 0;
  return new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 }).format(Math.round(n));
};
const fmtDate = (t) => {
  const d = new Date(t);
  return d.toLocaleDateString('es-CL', { day:'2-digit', month:'short' }).replace('.','') +
         ' · ' + d.toLocaleTimeString('es-CL', { hour:'2-digit', minute:'2-digit' });
};
const _dayStart = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const fmtRelDate = (t) => {
  const d = new Date(t);
  const diff = Math.round((_dayStart(new Date()) - _dayStart(d)) / 86400000);
  const time = d.toLocaleTimeString('es-CL', {hour:'2-digit', minute:'2-digit'});
  if (diff === 0) return `Hoy · ${time}`;
  if (diff === 1) return `Ayer · ${time}`;
  if (diff < 7) { const w=d.toLocaleDateString('es-CL',{weekday:'short'}).replace('.',''); return `${w[0].toUpperCase()+w.slice(1)} · ${time}`; }
  return d.toLocaleDateString('es-CL',{day:'2-digit',month:'short'}).replace('.','') + ` · ${time}`;
};
const fmtDayGroup = (ts) => {
  const d = new Date(ts);
  const diff = Math.round((_dayStart(new Date()) - _dayStart(d)) / 86400000);
  if (diff === 0) return 'Hoy';
  if (diff === 1) return 'Ayer';
  if (diff < 7) { const w=d.toLocaleDateString('es-CL',{weekday:'long'}).replace('.',''); return w[0].toUpperCase()+w.slice(1); }
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return sameYear
    ? d.toLocaleDateString('es-CL',{day:'numeric',month:'long'}).replace('.','')
    : d.toLocaleDateString('es-CL',{day:'numeric',month:'short',year:'numeric'}).replace(/\./g,'');
};
const uid = () => Math.random().toString(36).slice(2, 9);

const CATEGORY_EMOJI = {
  collar_pulsera_mujer_925: "🇨🇱",
  collar_pulsera_hombre_925: "🇨🇱",
  aros_colgantes_925: "🇨🇱",
  anillos_925: "🇨🇱",
  collar_pulsera_micro: "🇨🇱",
  italiana_925: "🇮🇹",
  gf_18k: "☀️"
};
const emojiForCategory = (key, cat) => {
  if (CATEGORY_EMOJI[key]) return CATEGORY_EMOJI[key];
  const mat = (cat?.material || "").toUpperCase();
  if (mat.includes("GF")) return "☀️";
  if (mat === "925") return "🇮🇹";
  return "🇨🇱";
};

const MESSAGE_GROUPS = [
  { key: "collares", label: "Cadena", emoji: "🇨🇱",
    categories: ["collar_pulsera_mujer_925", "collar_pulsera_hombre_925"] },
  { key: "micro", label: "Micro", emoji: "🇨🇱",
    categories: ["collar_pulsera_micro", "aros_colgantes_925", "anillos_925"] },
  { key: "italiana", label: "Italiana 925", emoji: "🇮🇹",
    categories: ["italiana_925"] },
  { key: "gf", label: "GF 18K", emoji: "☀️",
    categories: ["gf_18k"] }
];
const fmtGrams = (g) => {
  const r = Math.round(g * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
};
// Mapa de tipo de lote → clave de grupo de mensaje
const LOTE_GROUP_MAP = {
  cadena:   'collares',
  micro:    'micro',
  italiana: 'italiana',
  gf18k:    'gf',
};
const buildMessagePiezas = (validLines, prices) => {
  const sums = new Map();
  const order = [];
  const ungrouped = [];
  const insumos = [];

  const addToGroup = (groupKey, grams) => {
    const group = MESSAGE_GROUPS.find(g => g.key === groupKey);
    if (!group) return;
    if (!sums.has(group.key)) { sums.set(group.key, 0); order.push(group); }
    sums.set(group.key, sums.get(group.key) + grams);
  };

  // Todas las líneas (incluidos regalos) se agrupan por categoría para el costo interno
  for (const l of validLines) {
    if (l.category === INSUMO_KEY) { insumos.push(l); continue; }
    if (l.category === LOTE_KEY) {
      const gramsMap = l.loteGramsMap || {};
      for (const [typeKey, groupKey] of Object.entries(LOTE_GROUP_MAP)) {
        const g = Number(gramsMap[typeKey]) || 0;
        if (g > 0) addToGroup(groupKey, g);
      }
      continue;
    }
    const grams = Number(l.grams) || 0;
    const group = MESSAGE_GROUPS.find(g => g.categories.includes(l.category));
    if (group) {
      if (!sums.has(group.key)) { sums.set(group.key, 0); order.push(group); }
      sums.set(group.key, sums.get(group.key) + grams);
    } else {
      const cat = prices[l.category];
      ungrouped.push({ grams, label: cat?.name || l.category, emoji: emojiForCategory(l.category, cat) });
    }
  }
  const lines = order.map(g => `${fmtGrams(sums.get(g.key))} | ${g.emoji} ${g.label}`);
  for (const u of ungrouped) lines.push(`${fmtGrams(u.grams)} | ${u.emoji} ${u.label}`);
  for (const ins of insumos) {
    const cost  = Number(ins.insumoCost)  || Number(ins.insumoPrice) || 0;
    const qty   = Number(ins.insumoQty)  || 1;
    const name  = ins.insumoName || 'Insumo';
    const nameStartsWithNumber = /^\d/.test(name.trim());
    const qtyPrefix = (qty > 1 && !nameStartsWithNumber) ? `${qty} ` : nameStartsWithNumber ? '' : '';
    lines.push(`💎 ${qtyPrefix}${name}: $${fmtCLP(cost * qty)}`);
  }
  return lines.join('\n');
};

function computeTotals(lines, prices){
  const regular = lines.filter(l => l.category !== INSUMO_KEY && l.category !== LOTE_KEY);
  const regularWeight = regular.reduce((s,l) => s + (Number(l.grams)||0), 0);
  const loteWeight = lines.filter(l => l.category === LOTE_KEY).reduce((s,l) => {
    if (l.loteGramsMap && Object.keys(l.loteGramsMap).length > 0) {
      return s + Object.values(l.loteGramsMap).reduce((sum,v) => sum + (Number(v)||0), 0);
    }
    return s + (Number(l.grams)||0);
  }, 0);
  const totalWeight = regularWeight + loteWeight;
  const regularTotal = regular.filter(l => !l.isGift).reduce((s,l) => {
    return s + (Number(l.customPrice)||0) * (Number(l.grams)||0);
  }, 0);
  const insumoTotal = lines.filter(l => l.category === INSUMO_KEY && !l.isGift).reduce((s,l) => {
    const cost  = Number(l.insumoCost) || 0;
    const valor = (l.insumoValor !== '' && l.insumoValor !== undefined && l.insumoValor !== null)
      ? Number(l.insumoValor) : cost;
    return s + valor;
  }, 0);
  const loteTotal = lines.filter(l => l.category === LOTE_KEY).reduce((s,l) => s + (Number(l.lotePrice)||0), 0);
  const total = regularTotal + insumoTotal + loteTotal;
  return { total, totalWeight };
}

// ---------- Precio por gramo de líneas en ventas guardadas ----------
// Ventas nuevas: cada línea regular guarda su customPrice (precio/g fijado por el vendedor).
// Ventas antiguas (sistema de tramos): no guardaban precio por línea, así que se reparte
// el total cobrado de la venta proporcionalmente entre los gramos de plata vendidos,
// descontando lo ya cubierto por insumos y lotes.
function _legacyPricePerGram(q){
  if (!q || !Array.isArray(q.lines)) return 0;
  const regular = q.lines.filter(l => l.category !== INSUMO_KEY && l.category !== LOTE_KEY && !l.isGift);
  const totalGrams = regular.reduce((s,l) => s + (Number(l.grams)||0), 0);
  if (totalGrams <= 0) return 0;
  let accounted = 0;
  for (const l of q.lines){
    if (l.isGift) continue;
    if (l.category === INSUMO_KEY){
      const val = (l.insumoValor!==undefined&&l.insumoValor!==null&&l.insumoValor!=='') ? Number(l.insumoValor) : (Number(l.insumoCost)||0);
      accounted += val * (Number(l.insumoQty)||1);
    } else if (l.category === LOTE_KEY){
      accounted += Number(l.lotePrice)||0;
    }
  }
  const distributable = Math.max(0, (Number(q.total)||0) - accounted);
  return distributable / totalGrams;
}
// Precio/g efectivo de una línea regular de una venta guardada (nueva o antigua).
function regularLinePrice(q, l){
  const cp = Number(l.customPrice)||0;
  if (cp > 0) return cp;
  return _legacyPricePerGram(q);
}

/* ═══════════════════════════════════════
   LOGIC
   js/logic.js
═══════════════════════════════════════ */

// ---------- Lógica de negocio ----------
const meetsKileroConditions = (total, totalWeight) => total > 250000 || totalWeight > 500;
const costFor = (cat, kilero) => {
  if (!cat) return 0;
  const n = kilero ? Number(cat.costKilero) : Number(cat.cost);
  return isFinite(n) ? n : (Number(cat.cost) || 0);
};
const KILERO_CODE = "10";

const quoteCostAndProfit = (quote, prices) => {
  // Si la venta tiene totalCost guardado, usarlo directamente — evita recálculo incorrecto de LOTEs kilero
  if (typeof quote.totalCost === 'number' && quote.totalCost > 0) {
    // Ventas guardadas entre SW v90–v92 no incluían BASE_COST $1000 — corregir en tiempo de lectura
    const stored = quote.baseCostIncluded ? quote.totalCost : quote.totalCost + 1000;
    const profit = (Number(quote.total) || 0) - stored;
    return { totalCost: stored, profit };
  }
  // Fallback para ventas muy antiguas sin totalCost guardado
  const BASE_COST = 1000;
  let tCost = BASE_COST;
  for (const l of (quote.lines || [])) {
    if (l.category === INSUMO_KEY) {
      const cost = Number(l.insumoCost) || 0;
      const qty  = Number(l.insumoQty)  || 1;
      tCost += cost * qty;
      continue;
    }
    if (l.category === LOTE_KEY) {
      const gramsMap = l.loteGramsMap || {};
      for (const [typeKey, catKey] of Object.entries(LOTE_CAT_MAP)) {
        const g = Number(gramsMap[typeKey]) || 0;
        if (g > 0) {
          const snap = quote.costsSnap && quote.costsSnap[catKey];
          const c = (typeof snap === 'number') ? snap : (Number(prices?.[catKey]?.cost) || 0);
          tCost += c * g;
        }
      }
      continue;
    }
    const g = Number(l.grams) || 0;
    const snap = quote.costsSnap && quote.costsSnap[l.category];
    const c = (typeof snap === 'number') ? snap : (Number(prices?.[l.category]?.cost) || 0);
    tCost += c * g;
  }
  const profit = (Number(quote.total) || 0) - tCost;
  return { totalCost: tCost, profit };
};

const computeCommissions = (quote, prices) => {
  const { profit } = quoteCostAndProfit(quote, prices);
  const base = Math.max(0, profit);
  const sched = (quote.scheduler || "").trim();
  const att   = (quote.attendant || "").trim();
  const splits = {};
  const add = (name, amt) => {
    if (!name) return;
    splits[name] = (splits[name] || 0) + amt;
  };
  add(sched || EMPRESA, base * PCT_SCHEDULER);
  add(att   || EMPRESA, base * PCT_ATTENDANT);
  add(EMPRESA, base * PCT_EMPRESA);
  return splits;
};

const monthKey = (ts) => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
};
const monthLabel = (key) => {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m-1, 1);
  return d.toLocaleDateString('es-CL', { month: 'long', year: 'numeric' });
};

/* ═══════════════════════════════════════
   ICON
   components/Icon.js
═══════════════════════════════════════ */

// ---------- Icons ----------
const Icon = ({ name, size=16 }) => {
  const common = { width:size, height:size, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:1.5, strokeLinecap:"round", strokeLinejoin:"round" };
  switch(name){
    case 'calc': return <svg {...common}><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h3M13 11h3M8 15h3M13 15h3M8 19h3M13 19h3"/></svg>;
    case 'clock': return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'list': return <svg {...common}><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>;
    case 'trash': return <svg {...common}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a2 2 0 002 2h6a2 2 0 002-2l1-13M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3"/></svg>;
    case 'copy': return <svg {...common}><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/></svg>;
    case 'share': return <svg {...common}><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>;
    case 'search': return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>;
    case 'x': return <svg {...common}><path d="M6 6l12 12M18 6L6 18"/></svg>;
    case 'sliders': return <svg {...common}><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h14M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>;
    case 'check': return <svg {...common}><path d="M20 6L9 17l-5-5"/></svg>;
    case 'users': return <svg {...common}><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0111 0"/><path d="M16 5.2a3 3 0 010 5.6M17.5 14.2a5 5 0 013 4.8"/></svg>;
    case 'contrast': return <svg {...common}><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 010 17z" fill="currentColor"/></svg>;
    case 'logout': return <svg {...common}><path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/></svg>;
    case 'gem': return <svg {...common}><path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16M7.5 9L12 4l4.5 5"/></svg>;
    case 'edit': return <svg {...common}><path d="M4 20h4L19 9a2.8 2.8 0 00-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>;
    case 'circle': return <svg {...common}><circle cx="12" cy="12" r="8"/></svg>;
    case 'clipboard': return <svg {...common}><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M8 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2h-2"/><path d="M9 12h6M9 16h4"/></svg>;
    default: return null;
  }
};

/* ═══════════════════════════════════════
   LOGIN
   components/Login.js
═══════════════════════════════════════ */

// ---------- Login Firebase ----------
function LoginScreen({ onAuth }){
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !pwd) { setErr("Completa todos los campos"); return; }
    setLoading(true); setErr("");
    try {
      const cred = await window.__FB.signIn(email.trim().toLowerCase(), pwd);
      const profile = await window.__FB.getUserProfile(cred.user.uid);
      if (!profile) {
        await window.__FB.saveUserProfile(cred.user.uid, {
          uid: cred.user.uid, email: cred.user.email,
          name: email.split("@")[0],
          role: cred.user.email === window.__FB.ADMIN_EMAIL ? "admin" : "user",
          createdAt: Date.now()
        });
      }
      onAuth(cred.user);
    } catch(e) {
      const msgs = {
        "auth/invalid-credential":  "Email o contraseña incorrectos",
        "auth/user-not-found":      "Usuario no encontrado",
        "auth/wrong-password":      "Contraseña incorrecta",
        "auth/invalid-email":       "Email inválido",
        "auth/too-many-requests":   "Demasiados intentos. Espera unos minutos.",
      };
      setErr(msgs[e.code] || "Error al iniciar sesión");
    } finally { setLoading(false); }
  };

  return (
    <div className="app">
      <header className="brand">
        <div className="mark" aria-hidden>◆</div>
        <div>
          <h1>Joyería <em>Aravena</em></h1>
          <div className="sub">Ventas Presenciales</div>
        </div>
      </header>
      <div className="card" style={{marginTop:20}}>
        <div className="card-head">
          <h2>Acceso <em>restringido</em></h2>
          <span className="eyebrow">Ingresa tus credenciales</span>
        </div>
        <form onSubmit={submit} className="client" style={{padding:"18px 16px 20px"}}>
          <div className="control-labeled">
            <label>Email</label>
            <div className="control">
              <input type="email" autoFocus value={email}
                onChange={e => { setEmail(e.target.value); setErr(""); }}
                placeholder="tu@email.com" autoComplete="email" />
            </div>
          </div>
          <div className="control-labeled">
            <label>Contraseña</label>
            <div className="control" style={err ? {borderColor:"var(--danger)"} : null}>
              <input type="password" value={pwd}
                onChange={e => { setPwd(e.target.value); setErr(""); }}
                placeholder="••••••••" autoComplete="current-password" />
            </div>
            {err && <span style={{color:"var(--danger)",fontSize:12,marginTop:4,fontFamily:"var(--mono)"}}>{err}</span>}
          </div>
          <div className="actions" style={{marginTop:16}}>
            <button type="submit" className="btn accent" style={{flex:1}} disabled={loading}>
              {loading ? "Entrando…" : "Entrar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ---------- Admin Panel ----------
function AdminPanel({ currentUser, onClose }){
  const [users, setUsers]         = useState([]);
  const [allQuotes, setAllQuotes] = useState([]);
  const [newEmail, setNewEmail]   = useState("");
  const [newPwd, setNewPwd]       = useState("");
  const [newName, setNewName]     = useState("");
  const [newRole, setNewRole]     = useState("user");
  const [creating, setCreating]   = useState(false);
  const [err, setErr]             = useState("");
  const [adminTab, setAdminTab]   = useState("users");
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    setLoading(true);
    window.__FB.getUsers().then(u => { setUsers(u); setLoading(false); });
    const unsub = window.__FB.listenAllQuotes(q => setAllQuotes(q));
    return () => unsub();
  }, []);

  const createUser = async (e) => {
    e.preventDefault();
    if (!newEmail || !newPwd || !newName) { setErr("Completa todos los campos"); return; }
    setCreating(true); setErr("");
    try {
      const cred = await window.__FB.createUser(newEmail.trim().toLowerCase(), newPwd);
      const profile = { uid: cred.user.uid, email: cred.user.email, name: newName.trim(), role: newRole, createdAt: Date.now() };
      await window.__FB.saveUserProfile(cred.user.uid, profile);
      setUsers(u => [...u, profile]);
      setNewEmail(""); setNewPwd(""); setNewName(""); setNewRole("user");
    } catch(e) {
      const msgs = {
        "auth/email-already-in-use": "Este email ya está registrado",
        "auth/weak-password":        "Contraseña de al menos 6 caracteres",
        "auth/invalid-email":        "Email inválido",
      };
      setErr(msgs[e.code] || e.message);
    } finally { setCreating(false); }
  };

  const deleteUser = async (uid, name) => {
    if (!confirm(`¿Eliminar a ${name}? Solo se elimina su perfil.`)) return;
    await window.__FB.deleteUserProfile(uid);
    setUsers(u => u.filter(x => x.uid !== uid));
  };

  const statsByUser = useMemo(() => {
    const map = {};
    for (const q of allQuotes) {
      if (!q.userId) continue;
      map[q.userId] = map[q.userId] || { count: 0, total: 0 };
      map[q.userId].count++;
      if (q.concretada) map[q.userId].total += Number(q.total) || 0;
    }
    return map;
  }, [allQuotes]);

  const totalGlobal = allQuotes.filter(q=>q.concretada).reduce((s,q)=>s+(Number(q.total)||0),0);

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.75)',backdropFilter:'blur(6px)',zIndex:9100,display:'flex',alignItems:'flex-start',justifyContent:'center',padding:'20px 12px',overflowY:'auto'}}>
      <div style={{width:'100%',maxWidth:480,background:'var(--panel)',border:'1px solid var(--line-2)',borderRadius:14,boxShadow:'0 30px 60px -20px rgba(0,0,0,.9)',marginBottom:20}}>
        <div style={{padding:'14px 16px',borderBottom:'1px solid var(--line)',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <div style={{fontWeight:700,fontSize:15,letterSpacing:'.04em'}}>👑 Panel de Admin</div>
            <div style={{fontFamily:'var(--mono)',fontSize:9,letterSpacing:'.2em',color:'var(--ink-mute)',textTransform:'uppercase',marginTop:2}}>Solo visible para administradores</div>
          </div>
          <button className="icon-btn" onClick={onClose}><Icon name="x" size={14}/></button>
        </div>
        <div style={{display:'flex',gap:2,padding:'10px 12px 0',borderBottom:'1px solid var(--line)'}}>
          {[['users','👥 Usuarios'],['stats','📊 Resumen']].map(([id,lbl]) => (
            <button key={id} onClick={()=>setAdminTab(id)}
              style={{padding:'8px 14px',borderRadius:'8px 8px 0 0',border:'1px solid var(--line)',borderBottom:'none',fontSize:12,fontWeight:600,
                background:adminTab===id?'var(--panel-2)':'transparent',
                color:adminTab===id?'var(--gold-2)':'var(--ink-mute)',cursor:'pointer'}}>
              {lbl}
            </button>
          ))}
        </div>
        <div style={{padding:'14px 16px 20px'}}>
          {adminTab === 'users' && (
            <>
              <div style={{marginBottom:16}}>
                <div style={{fontFamily:'var(--mono)',fontSize:10,letterSpacing:'.2em',color:'var(--ink-mute)',textTransform:'uppercase',marginBottom:10}}>Usuarios registrados ({users.length})</div>
                {loading ? <div style={{color:'var(--ink-mute)',fontSize:13,padding:'10px 0'}}>Cargando…</div>
                  : users.map(u => (
                  <div key={u.uid} style={{display:'flex',alignItems:'center',gap:10,padding:'10px 12px',background:'var(--bg-2)',border:'1px solid var(--line)',borderRadius:10,marginBottom:6}}>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:600,fontSize:14}}>{u.name}</div>
                      <div style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)',marginTop:2,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{u.email}</div>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:6,flexShrink:0}}>
                      <span style={{fontFamily:'var(--mono)',fontSize:10,padding:'2px 8px',border:'1px solid',borderRadius:999,
                        color:u.role==='admin'?'var(--gold-2)':'var(--ink-mute)',
                        borderColor:u.role==='admin'?'rgba(var(--accent-rgb),.4)':'var(--line)'}}>
                        {u.role}
                      </span>
                      {u.uid !== currentUser.uid && (
                        <button className="icon-btn danger" style={{width:32,height:32}} onClick={()=>deleteUser(u.uid,u.name)}>
                          <Icon name="trash" size={12}/>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{borderTop:'1px solid var(--line)',paddingTop:14}}>
                <div style={{fontFamily:'var(--mono)',fontSize:10,letterSpacing:'.2em',color:'var(--gold-2)',textTransform:'uppercase',marginBottom:12}}>➕ Crear nuevo usuario</div>
                <form onSubmit={createUser} style={{display:'flex',flexDirection:'column',gap:10}}>
                  <div className="control-labeled">
                    <label>Nombre</label>
                    <div className="control"><input type="text" value={newName} onChange={e=>setNewName(e.target.value)} placeholder="Ej. Valentina"/></div>
                  </div>
                  <div className="control-labeled">
                    <label>Email</label>
                    <div className="control"><input type="email" value={newEmail} onChange={e=>setNewEmail(e.target.value)} placeholder="usuario@email.com"/></div>
                  </div>
                  <div className="control-labeled">
                    <label>Contraseña temporal</label>
                    <div className="control"><input type="password" value={newPwd} onChange={e=>setNewPwd(e.target.value)} placeholder="Mínimo 6 caracteres"/></div>
                  </div>
                  <div className="control-labeled">
                    <label>Rol</label>
                    <div className="control">
                      <select value={newRole} onChange={e=>setNewRole(e.target.value)}>
                        <option value="user">Usuario</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                  </div>
                  {err && <span style={{color:'var(--danger)',fontSize:12,fontFamily:'var(--mono)'}}>{err}</span>}
                  <button type="submit" className="btn primary" disabled={creating}>{creating?'Creando…':'Crear usuario'}</button>
                </form>
              </div>
            </>
          )}
          {adminTab === 'stats' && (
            <>
              <div style={{fontFamily:'var(--mono)',fontSize:10,letterSpacing:'.2em',color:'var(--ink-mute)',textTransform:'uppercase',marginBottom:12}}>Actividad por usuario</div>
              {users.map(u => {
                const s = statsByUser[u.uid] || { count: 0, total: 0 };
                return (
                  <div key={u.uid} style={{display:'grid',gridTemplateColumns:'1fr auto',gap:8,padding:'10px 12px',background:'var(--bg-2)',border:'1px solid var(--line)',borderRadius:10,marginBottom:6}}>
                    <div>
                      <div style={{fontWeight:600,fontSize:14}}>{u.name}</div>
                      <div style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--ink-mute)',marginTop:3}}>{s.count} cotización{s.count===1?'':'es'}</div>
                    </div>
                    <div style={{textAlign:'right'}}>
                      <div style={{fontWeight:700,fontSize:15,color:'var(--gold-2)'}}>${fmtCLP(s.total)}</div>
                      <div style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)',marginTop:2,letterSpacing:'.1em'}}>VENTAS</div>
                    </div>
                  </div>
                );
              })}
              <div style={{borderTop:'1px solid var(--line)',marginTop:14,paddingTop:14,display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
                <span style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)',textTransform:'uppercase',letterSpacing:'.15em'}}>Total global</span>
                <span style={{fontWeight:700,fontSize:22,color:'var(--gold-2)'}}>${fmtCLP(totalGlobal)}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


/* ═══════════════════════════════════════
   SALES LIST
   components/SalesList.js
═══════════════════════════════════════ */

// ---------- SalesList (expandable) ----------
function SalesList({ quotes, prices }){
  const [expanded, setExpanded] = useState(null);
  const toggle = (id) => setExpanded(e => e === id ? null : id);

  return (
    <div className="report-list">
      {quotes.map(q => {
        const isOpen = expanded === q.id;
        const c = computeCommissions(q, prices);
        const { totalCost, profit } = quoteCostAndProfit(q, prices);
        return (
          <div key={q.id} className="report-item" style={{cursor:'pointer',transition:'all .2s'}} onClick={() => toggle(q.id)}>
            <div className="ri-head">
              <div className="ri-client">{q.client || <em>Sin cliente</em>}</div>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <div className="ri-total">${fmtCLP(q.total)}</div>
                <span style={{color:'var(--ink-mute)',fontSize:12,transition:'transform .2s',transform:isOpen?'rotate(180deg)':'rotate(0deg)'}}>▼</span>
              </div>
            </div>
            <div className="ri-sub">
              <span>{fmtDate(q.at)}</span>
              <span className="sep">·</span>
              <span>Agendó: <b>{normName(q.scheduler || EMPRESA)}</b></span>
              <span className="sep">·</span>
              <span>Atendió: <b>{normName(q.attendant || EMPRESA)}</b></span>
            </div>
            {isOpen && (
              <div className="fade-in" style={{marginTop:10}}>
                <div style={{borderTop:'1px solid var(--line)',paddingTop:10}}>
                  <div className="eyebrow" style={{marginBottom:8}}>Detalle de productos</div>
                  {q.lines.map((l, i) => {
                    if (l.category === INSUMO_KEY) {
                      // Mostrar valor de venta (insumoValor × qty), no insumoPrice que puede confundirse con costo
                      const displayPrice = (l.insumoValor !== undefined && l.insumoValor !== null)
                        ? Number(l.insumoValor) * (Number(l.insumoQty) || 1)
                        : (l.insumoPrice || 0);
                      return (
                        <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',padding:'4px 0',fontSize:13,color:'var(--ink-dim)'}}>
                          <span>{l.insumoName || 'Insumo'} 💎</span>
                          <span style={{fontFamily:'var(--mono)',fontWeight:600,color:'var(--ink)'}}>${fmtCLP(displayPrice)}</span>
                        </div>
                      );
                    }
                    if (l.category === LOTE_KEY) {
                      const gramsMap = l.loteGramsMap || {};
                      const totalGrams = Object.values(gramsMap).reduce((s,v) => s+(Number(v)||0), 0);
                      return (
                        <div key={i} style={{padding:'4px 0',fontSize:13,color:'var(--ink-dim)'}}>
                          <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
                            <span>📦 Lote{l.loteName ? ` · ${l.loteName}` : ''}{totalGrams ? ` · ${totalGrams}g` : ''}</span>
                            <span style={{fontFamily:'var(--mono)',fontWeight:600,color:'var(--ink)'}}>${fmtCLP(l.lotePrice || 0)}</span>
                          </div>
                          {LOTE_TYPES.filter(t => Number(gramsMap[t.key]) > 0).map(t => (
                            <div key={t.key} style={{fontSize:11,color:'var(--ink-mute)',paddingLeft:8}}>{t.emoji} {t.label}: {gramsMap[t.key]}g</div>
                          ))}
                        </div>
                      );
                    }
                    const cat = prices[l.category];
                    const price = Number(l.customPrice) || 0;
                    const sub = price * (Number(l.grams) || 0);
                    return (
                      <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',padding:'4px 0',fontSize:13,color:'var(--ink-dim)',gap:8}}>
                        <span style={{flex:1,minWidth:0}}>{cat ? cat.name : l.category}</span>
                        <span style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--ink-mute)',whiteSpace:'nowrap'}}>
                          {l.grams}g{price>0?` × $${fmtCLP(price)}`:''}
                        </span>
                        <span style={{fontFamily:'var(--mono)',fontWeight:600,color:'var(--ink)',whiteSpace:'nowrap'}}>
                          ${fmtCLP(sub)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div style={{borderTop:'1px solid var(--line)',marginTop:10,paddingTop:10,display:'grid',gridTemplateColumns:'1fr 1fr',gap:6}}>
                  <div className="ri-sub" style={{margin:0}}><span>Peso: <b>{fmtCLP(q.totalWeight)}g</b></span></div>
                  {q.pago && <div className="ri-sub" style={{margin:0}}><span>Pago: <b>{normName(q.pago)}</b></span></div>}
                  <div className="ri-sub" style={{margin:0}}><span>Costo: <b>${fmtCLP(totalCost)}</b></span></div>
                  <div className="ri-sub" style={{margin:0}}><span>Ganancia: <b style={{color:'var(--gold-2)'}}>${fmtCLP(profit)}</b></span></div>
                </div>

                <div style={{borderTop:'1px solid var(--line)',marginTop:10,paddingTop:10}}>
                  <div className="eyebrow" style={{marginBottom:6}}>Comisiones</div>
                  <div className="ri-splits">
                    {Object.entries(c).map(([n, v]) => (
                      <span key={n} className="ri-chip">{n}: ${fmtCLP(v)}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════
   CALC TAB
   components/CalcTab.js
═══════════════════════════════════════ */

// ---------- Calculator Tab ----------
function CalcTab({ clientName, setClientName, pago, setPago, scheduler, setScheduler, attendant, setAttendant, concretada, setConcretada, lines, prices, addLine, removeLine, updateLine, totals, resetCalc, saveQuote, isSaving, copyMessage, canCopy, customTotal, setCustomTotal, kileroActive, kileroAuto, kileroSpecial, onKileroToggle, editingQuote, cancelEdit }){
  const [openPickerId, setOpenPickerId] = useState(null);
  const [editingTotal, setEditingTotal] = useState(false);
  const [hideSummary, setHideSummary] = useState(() => { try { return localStorage.getItem('joya.hideSummary') === '1'; } catch { return false; } });
  const toggleHideSummary = () => setHideSummary(h => { const n = !h; try { localStorage.setItem('joya.hideSummary', n ? '1' : '0'); } catch {} return n; });
  const displayTotal = customTotal !== "" ? (Number(customTotal.toString().replace(/\D/g,"")) || 0) : totals.total;
  const saleSummary = useMemo(() => {
    const grams = { cadena: 0, micro: 0, italy: 0, gf18k: 0 };
    const regularGroupMap = {
      collar_pulsera_mujer_925: 'cadena',
      collar_pulsera_hombre_925: 'cadena',
      aros_colgantes_925: 'micro',
      anillos_925: 'micro',
      collar_pulsera_micro: 'micro',
      italiana_925: 'italy',
      gf_18k: 'gf18k',
    };
    const loteGroupMap = { cadena: 'cadena', micro: 'micro', italiana: 'italy', gf18k: 'gf18k' };
    let totalCost = 1000;
    const insumos = [];

    for (const line of lines) {
      if (line.category === INSUMO_KEY) {
        const cost = Number(line.insumoCost) || Number(line.insumoPrice) || 0;
        const qty = 1;
        totalCost += cost * qty;
        if (cost > 0 || line.insumoName) {
          insumos.push({
            name: line.insumoName || 'Insumo',
            cost: cost * qty,
          });
        }
        continue;
      }

      if (line.category === LOTE_KEY) {
        for (const [typeKey, groupKey] of Object.entries(loteGroupMap)) {
          const g = Number((line.loteGramsMap || {})[typeKey]) || 0;
          grams[groupKey] += g;
          const cat = prices[LOTE_CAT_MAP[typeKey]];
          totalCost += costFor(cat, kileroActive) * g;
        }
        continue;
      }

      const g = Number(line.grams) || 0;
      const groupKey = regularGroupMap[line.category];
      if (groupKey) grams[groupKey] += g;
      totalCost += costFor(prices[line.category], kileroActive) * g;
    }

    return { grams, insumos, totalCost, profit: (Number(displayTotal) || 0) - totalCost };
  }, [lines, prices, displayTotal, kileroActive]);
  return (
    <div className="fade-in calc-layout">
      {editingQuote && (
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,margin:'0 0 10px',padding:'10px 14px',borderRadius:12,border:'1px solid var(--gold-2)',background:'rgba(var(--accent-rgb),.12)'}}>
          <div style={{minWidth:0}}>
            <div style={{fontFamily:'var(--mono)',fontSize:11,fontWeight:700,color:'var(--gold-2)',letterSpacing:'.08em',textTransform:'uppercase'}}>✏︎ Editando venta</div>
            <div style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)',marginTop:2,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>
              {editingQuote.client || 'Sin nombre'} · {fmtRelDate(editingQuote.at)} · original ${fmtCLP(editingQuote.total||0)}
            </div>
          </div>
          <button onClick={cancelEdit} disabled={isSaving} style={{flexShrink:0,fontFamily:'var(--mono)',fontSize:10,padding:'6px 10px',borderRadius:8,border:'1px solid var(--line)',background:'transparent',color:'var(--ink)',cursor:'pointer'}}>Cancelar</button>
        </div>
      )}
      <div className="card">
        <div className="card-head">
          <h2>Detalles de <em>venta</em></h2>
          <span className="eyebrow line-count">{lines.length} {lines.length === 1 ? 'línea' : 'líneas'}</span>
        </div>
        <div className="client">
          <div className="control-labeled">
            <label>A quién le pago <span style={{color:'var(--danger)'}}>*</span></label>
            <div className="control">
              <select value={pago} onChange={e => setPago(e.target.value)}>
                <option value="">—</option>
                {TEAM.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
          <div className="control-labeled">
            <label>Nombre del cliente (opcional)</label>
            <div className="control">
              <input
                type="text"
                value={clientName}
                onChange={e => setClientName(e.target.value)}
                placeholder="Ej. María Fernández"
              />
            </div>
          </div>
          <div className="control-labeled">
            <label>Agendó <span style={{color:'var(--danger)'}}>*</span></label>
            <div className="control">
              <select value={scheduler} onChange={e => setScheduler(e.target.value)}>
                <option value="">—</option>
                {TEAM.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
          <div className="control-labeled">
            <label>Atendió <span style={{color:'var(--danger)'}}>*</span></label>
            <div className="control">
              <select value={attendant} onChange={e => setAttendant(e.target.value)}>
                <option value="">—</option>
                {TEAM.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="lines">
          {lines.map((line, i) => {
            const isInsumo = line.category === INSUMO_KEY;
            const isLote   = line.category === LOTE_KEY;
            const isGift   = !!line.isGift && !isLote;
            const cat = (!isInsumo && !isLote) ? prices[line.category] : null;
            const price = Number(line.customPrice) || 0;
            const g = Number(line.grams) || 0;
            const insumoCostVal  = Number(line.insumoCost)  || Number(line.insumoPrice) || 0;
            const insumoValorVal = Number(line.insumoValor) || insumoCostVal;
            const insumoQtyVal   = 1;
            const lotePriceVal   = Number(line.lotePrice)   || 0;
            const sub = isGift ? 0 : isInsumo ? insumoValorVal : isLote ? lotePriceVal : price * g;
            return (
              <div className={`line${isInsumo ? ' line-insumo' : ''}`} key={line.id}>
                <span className="line-idx">N°{String(i+1).padStart(2,'0')}</span>
                {(isInsumo || isLote) ? (
                  <>
                    <div className="field line-category-field" style={{gridColumn:'1 / -1'}}>
                      <label>Categoría</label>
                      <div className="control">
                        <select value={line.category} onChange={e => {
                          const v = e.target.value;
                          updateLine(line.id, { category: v, ...(v === LOTE_KEY ? { isGift: false } : {}) });
                        }}>
                          {CATEGORY_ORDER.map(k => (
                            <option key={k} value={k}>{prices[k].name}</option>
                          ))}
                          <option value={INSUMO_KEY}>Insumos 💎</option>
                          <option value={LOTE_KEY}>Lotes 📦</option>
                        </select>
                      </div>
                    </div>
                    {isInsumo && (
                    <div className="field insumo-name-primary" style={{gridColumn:'1 / -1'}}>
                      <label>Nombre del insumo</label>
                      <div className="control">
                        <input type="text"
                          value={line.insumoName || ''}
                          onChange={e => updateLine(line.id, { insumoName: e.target.value })}
                          placeholder="Ej. Maletero, Caja, etc."
                          style={{paddingRight:0}}
                        />
                        <span className="unit">ðŸ’Ž</span>
                      </div>
                    </div>
                    )}
                    {isInsumo && (
                    <div className="field insumo-cost-field">
                      <label>Costo producto</label>
                      <div className="control">
                        <span className="unit" style={{marginLeft:0,marginRight:6}}>$</span>
                        <input
                          type="number"
                          inputMode="numeric"
                          min="0"
                          value={line.insumoCost || ''}
                          onChange={e => updateLine(line.id, { insumoCost: e.target.value })}
                          placeholder="0"
                        />
                      </div>
                    </div>
                    )}
                    {isInsumo ? (
                      <>
                        <div className="field insumo-qty-field">
                          <label>Cantidad</label>
                          <div className="control">
                            <input type="number" inputMode="numeric" min="1"
                              value={line.insumoQty || ''}
                              onChange={e => updateLine(line.id, { insumoQty: e.target.value })}
                              placeholder="1"
                            />
                            <span className="unit">un.</span>
                          </div>
                        </div>
                        <button className="remove" onClick={() => removeLine(line.id)} aria-label="Eliminar línea" disabled={lines.length === 1}>
                          <Icon name="x" size={14}/>
                        </button>
                        {!isGift && (
                        <div className="field insumo-value-field">
                          <label>Precio de venta</label>
                          <div className="control">
                            <span className="unit" style={{marginLeft:0,marginRight:6}}>$</span>
                            <input type="number" inputMode="numeric" min="0"
                              value={line.insumoValor || ''}
                              onChange={e => updateLine(line.id, { insumoValor: e.target.value })}
                              placeholder="0"
                            />
                          </div>
                        </div>
                        )}
                        <button
                          onClick={() => updateLine(line.id, { isGift: !line.isGift })}
                          aria-label="Marcar como regalo"
                          style={{gridColumn:'1 / -1',display:'flex',alignItems:'center',gap:8,padding:'7px 12px',background: isGift ? 'rgba(var(--accent-rgb),.15)' : 'var(--surface-2,rgba(255,255,255,.04))',border:`1px solid ${isGift ? 'var(--gold-2)' : 'var(--line)'}`,borderRadius:8,color: isGift ? 'var(--gold-2)' : 'var(--ink-mute)',cursor:'pointer',fontSize:12,fontFamily:'var(--mono)',fontWeight: isGift ? 700 : 400,transition:'all .15s'}}
                        >
                          <span style={{fontSize:15}}>🎁</span>
                          <span>{isGift ? 'REGALO · no se cobra al cliente' : 'Marcar como regalo'}</span>
                        </button>
                        <div className="field insumo-name-old" style={{gridColumn:'1 / -1'}}>
                          <label>Nombre del insumo</label>
                          <div className="control">
                            <input type="text"
                              value={line.insumoName || ''}
                              onChange={e => updateLine(line.id, { insumoName: e.target.value })}
                              placeholder="Ej. Maletero, Caja, etc."
                            />
                            <span className="unit">💎</span>
                          </div>
                        </div>
                        <div className="insumo-note" style={{gridColumn:'1 / -1'}}>
                          Para bolsas/paquetes: usa cantidad 1, costo total del paquete y valor de venta total.
                        </div>
                      </>
                    ) : (
                      <>
                        <button className="remove" style={{gridColumn:'3'}} onClick={() => removeLine(line.id)} aria-label="Eliminar línea" disabled={lines.length === 1}>
                          <Icon name="x" size={14}/>
                        </button>
                        <div style={{gridColumn:'1 / -1', display:'flex', flexDirection:'column', gap:6}}>
                          <div className="field">
                            <label>Nombre del lote</label>
                            <div className="control">
                              <input type="text"
                                value={line.loteName || ''}
                                onChange={e => updateLine(line.id, { loteName: e.target.value })}
                                placeholder="Ej. Lote 1, Navidad, etc."
                              />
                              <span className="unit">📦</span>
                            </div>
                          </div>
                          {LOTE_TYPES.map(t => (
                            <div key={t.key} style={{display:'grid', gridTemplateColumns:'90px 1fr', gap:6, alignItems:'center'}}>
                              <div style={{display:'flex',alignItems:'center',gap:6,padding:'8px 10px',background:'rgba(var(--surface-overlay-rgb),.4)',border:'1px solid var(--line)',borderRadius:8,fontFamily:'var(--mono)',fontSize:12,fontWeight:600,color:'var(--gold-2)',whiteSpace:'nowrap'}}>
                                <span>{t.emoji}</span><span>{t.label}</span>
                              </div>
                              <div className="control" style={{minHeight:40}}>
                                <input
                                  type="text"
                                  inputMode="decimal"
                                  value={(line.loteGramsMap || {})[t.key] || ''}
                                  onChange={e => updateLine(line.id, { loteGramsMap: { ...(line.loteGramsMap||{}), [t.key]: e.target.value.replace(',', '.') } })}
                                  placeholder="0"
                                  style={{fontSize:13}}
                                />
                                <span className="unit">g</span>
                              </div>
                            </div>
                          ))}
                          <div className="field" style={{marginTop:2}}>
                            <label>Precio</label>
                            <div className="control">
                              <span className="unit" style={{marginLeft:0,marginRight:4}}>$</span>
                              <input type="number" inputMode="numeric" min="0"
                                value={line.lotePrice || ''}
                                onChange={e => updateLine(line.id, { lotePrice: e.target.value })}
                                placeholder="0"
                              />
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <div className="field">
                      <label>Categoría</label>
                      <div className="control">
                        <select value={line.category} onChange={e => {
                          const v = e.target.value;
                          updateLine(line.id, { category: v, ...(v === LOTE_KEY ? { isGift: false } : {}) });
                        }}>
                          {CATEGORY_ORDER.map(k => (
                            <option key={k} value={k}>{prices[k].name}</option>
                          ))}
                          <option value={INSUMO_KEY}>Insumos 💎</option>
                          <option value={LOTE_KEY}>Lotes 📦</option>
                        </select>
                      </div>
                    </div>
                    <div className="field">
                      <label>Gramaje</label>
                      <div className="control">
                        <input
                          type="text"
                          inputMode="decimal"
                          value={line.grams}
                          onChange={e => updateLine(line.id, { grams: e.target.value.replace(',', '.') })}
                          placeholder="0"
                        />
                        <span className="unit">g</span>
                      </div>
                    </div>
                    <button className="remove" onClick={() => removeLine(line.id)} aria-label="Eliminar línea" disabled={lines.length === 1}>
                      <Icon name="x" size={14}/>
                    </button>
                    <button
                      onClick={() => updateLine(line.id, { isGift: !line.isGift })}
                      aria-label="Marcar como regalo"
                      title="Marcar como regalo"
                      style={{gridColumn:'1 / -1',display:'flex',alignItems:'center',gap:8,padding:'7px 12px',background: isGift ? 'rgba(var(--accent-rgb),.15)' : 'var(--surface-2,rgba(255,255,255,.04))',border:`1px solid ${isGift ? 'var(--gold-2)' : 'var(--line)'}`,borderRadius:8,color: isGift ? 'var(--gold-2)' : 'var(--ink-mute)',cursor:'pointer',fontSize:12,fontFamily:'var(--mono)',fontWeight: isGift ? 700 : 400,transition:'all .15s'}}
                    >
                      <span style={{fontSize:15}}>🎁</span>
                      <span>{isGift ? 'REGALO · no se cobra al cliente' : 'Marcar como regalo'}</span>
                    </button>
                  </>
                )}
                {!isInsumo && !isLote && !isGift && (
                  <div className="field custom-price-field" style={{gridColumn:'1 / -1',marginTop:2}}>
                    <label>Precio a cobrar</label>
                    <div className="control">
                      <span className="unit" style={{marginLeft:0,marginRight:6}}>$</span>
                      <input
                        type="number"
                        inputMode="numeric"
                        min="0"
                        value={line.customPrice || ''}
                        onChange={e => updateLine(line.id, { customPrice: e.target.value })}
                        placeholder="Precio por gramo"
                      />
                      <span className="unit">CLP/g</span>
                    </div>
                  </div>
                )}
                <div className="line-meta">
                  {isGift ? (
                    <>
                      <span className="price-tag" style={{color:'var(--gold-2)'}}>
                        {isInsumo
                          ? `🎁 Regalo · costo $${fmtCLP(insumoCostVal)}`
                          : `🎁 Regalo · ${g}g`}
                      </span>
                      <span className="subtotal" style={{color:'var(--ink-mute)'}}>$0</span>
                    </>
                  ) : isInsumo ? (
                    <>
                      <span className="price-tag insumo-price-tag-clean">
                        {insumoQtyVal === 1 ? (
                          <>Insumo &middot; ${fmtCLP(insumoValorVal)}</>
                        ) : (
                          <>Insumo &middot; {insumoQtyVal} un. &times; ${fmtCLP(insumoValorVal)}</>
                        )}
                      </span>
                      <span className="price-tag insumo-price-tag">
                        {insumoQtyVal === 1
                          ? `Insumo Â· $${fmtCLP(insumoValorVal)}`
                          : `Insumo Â· $${fmtCLP(insumoValorVal)}`}
                      </span>
                      <span className="price-tag">Insumo · {insumoQtyVal} un. × ${fmtCLP(insumoValorVal)}</span>
                      <span className="subtotal">${fmtCLP(sub)}</span>
                    </>
                  ) : isLote ? (
                    <>
                      <span className="price-tag">Lote 📦{line.loteName ? ` · ${line.loteName}` : ''}{Object.values(line.loteGramsMap||{}).reduce((s,v)=>s+(Number(v)||0),0) ? ` · ${Object.values(line.loteGramsMap||{}).reduce((s,v)=>s+(Number(v)||0),0)}g` : ''} · precio fijo</span>
                      <span className="subtotal">${fmtCLP(sub)}</span>
                    </>
                  ) : (
                    <>
                      <span className="price-tag">
                        {price>0 ? `$${fmtCLP(price)}/g` : 'Sin precio'}
                      </span>
                      <span className="subtotal">${fmtCLP(sub)}</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{padding:'0 16px 16px'}}>
          <button className="add-line" onClick={addLine}>
            <span className="plus">+</span> Añadir línea
          </button>
        </div>
      </div>

      <div className="card summary-card">
        <div className="card-head">
          <h2>Resumen</h2>
          <button className={`summary-toggle${hideSummary ? ' on' : ''}`} onClick={toggleHideSummary}
            aria-pressed={hideSummary} title={hideSummary ? 'Mostrar gramos, costos y utilidad' : 'Ocultar gramos, costos y utilidad'}>
            <span style={{fontSize:12,letterSpacing:0}}>{hideSummary ? '👁' : '🙈'}</span>{hideSummary ? 'Mostrar datos' : 'Ocultar datos'}
          </button>
        </div>
        <div className={`summary${hideSummary ? ' data-hidden' : ''}`}>
          <div className="totals">
            <div className="row">
              <span className="k">Peso total</span>
              <span className="v">{fmtCLP(totals.totalWeight)} g</span>
            </div>
            <div className="row">
              <span className="k">Líneas</span>
              <span className="v">{lines.filter(l => {
                if (l.category === LOTE_KEY) return l.loteGramsMap ? Object.values(l.loteGramsMap).some(v => Number(v) > 0) : Number(l.grams) > 0;
                if (l.category === INSUMO_KEY) return Number(l.insumoCost) > 0 || !!(l.insumoName && l.insumoName.trim());
                return Number(l.grams) > 0;
              }).length} de {lines.length}</span>
            </div>
            <div className="row grand">
              <span className="k">Total</span>
              <span className="v"><span className="currency">CLP</span>${fmtCLP(totals.total)}</span>
            </div>
            <div className="summary-block">
              <h3>Gramos vendidos</h3>
              <div className="row">
                <span className="k">Cadena</span>
                <span className="v">{fmtCLP(saleSummary.grams.cadena)} g</span>
              </div>
              <div className="row">
                <span className="k">Micro</span>
                <span className="v">{fmtCLP(saleSummary.grams.micro)} g</span>
              </div>
              <div className="row">
                <span className="k">Italy</span>
                <span className="v">{fmtCLP(saleSummary.grams.italy)} g</span>
              </div>
              <div className="row">
                <span className="k">GF 18 K</span>
                <span className="v">{fmtCLP(saleSummary.grams.gf18k)} g</span>
              </div>
            </div>
            <div className="summary-block">
              <h3>Insumos vendidos</h3>
              {saleSummary.insumos.length ? saleSummary.insumos.map((insumo, idx) => (
                <div className="row" key={`${insumo.name}-${idx}`}>
                  <span className="k">{insumo.name}</span>
                  <span className="v">(${fmtCLP(insumo.cost)})</span>
                </div>
              )) : (
                <div className="row muted">
                  <span className="k">Sin insumos</span>
                  <span className="v">($0)</span>
                </div>
              )}
            </div>
            <div className="summary-block sale-detail">
              <h3>Detalles venta</h3>
              <div className="row">
                <span className="k">+ Venta Total</span>
                <span className="v">${fmtCLP(displayTotal)}</span>
              </div>
              <div className="row">
                <span className="k">- Costo Total</span>
                <span className="v">${fmtCLP(saleSummary.totalCost)}</span>
              </div>
              <div className="row grand">
                <span className="k">Utilidad Total</span>
                <span className="v"><span className="currency">CLP</span>${fmtCLP(saleSummary.profit)}</span>
              </div>
              <div className="row cobrar">
                <span className="k" style={{display:'flex',alignItems:'center',gap:6}}>
                  Total Venta a Cobrar
                  <button
                    onClick={()=>{ setEditingTotal(e=>!e); if(editingTotal) setCustomTotal(""); }}
                    style={{background:'none',border:'none',cursor:'pointer',padding:'2px 4px',borderRadius:4,color: customTotal !== "" ? 'var(--gold-2)' : 'var(--ink-mute)',fontSize:11,lineHeight:1}}
                    title={customTotal !== "" ? "Restaurar precio calculado" : "Personalizar monto"}
                  >{customTotal !== "" ? "✕ reset" : "✏︎"}</button>
                </span>
                {editingTotal ? (
                  <input
                    type="text"
                    inputMode="numeric"
                    value={customTotal}
                    onChange={e => setCustomTotal(e.target.value.replace(/\D/g,""))}
                    onBlur={()=>{ if(customTotal==="") setEditingTotal(false); }}
                    placeholder={String(totals.total)}
                    autoFocus
                    style={{fontFamily:'var(--serif)',fontSize:28,fontWeight:700,color:'var(--gold-2)',background:'transparent',border:'none',borderBottom:'2px solid var(--gold-2)',outline:'none',width:'100%',textAlign:'right',padding:'2px 0'}}
                  />
                ) : (
                  <span className="v" style={customTotal !== "" ? {color:'var(--gold-2)',textDecoration:'none'} : {}}>
                    <span className="currency">CLP</span>${fmtCLP(displayTotal)}
                    {customTotal !== "" && <span style={{display:'block',fontSize:10,color:'var(--ink-mute)',fontFamily:'var(--mono)',fontWeight:400,marginTop:2}}>calculado: ${fmtCLP(totals.total)}</span>}
                  </span>
                )}
              </div>
            </div>
          </div>
          {/* ── Toggle Normal / Kilero ── */}
          <div style={{padding:'4px 16px 14px'}}>
            <div style={{display:'flex',background:'var(--bg-2)',border:'1px solid var(--line)',borderRadius:12,padding:4,gap:4}}>
              <button onClick={()=>onKileroToggle(false)} style={{flex:1,padding:'9px',borderRadius:9,border:'none',
                background:!kileroActive?'var(--panel)':'transparent',color:!kileroActive?'var(--ink)':'var(--ink-mute)',
                fontFamily:'var(--mono)',fontSize:12,fontWeight:700,cursor:'pointer',transition:'all .15s'}}>
                Normal
              </button>
              <button onClick={()=>onKileroToggle(true)} style={{flex:1,padding:'9px',borderRadius:9,border:'none',
                background:kileroActive?'rgba(201,168,76,.18)':'transparent',color:kileroActive?'var(--gold-2)':'var(--ink-mute)',
                fontFamily:'var(--mono)',fontSize:12,fontWeight:800,cursor:'pointer',transition:'all .15s'}}>
                ⚖️ Kilero{kileroSpecial?' ⭐':''}
              </button>
            </div>
            {kileroAuto && <div style={{marginTop:5,fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)',textAlign:'center',letterSpacing:'.05em'}}>Detectado automáticamente por volumen</div>}
            {kileroSpecial && <div style={{marginTop:5,fontFamily:'var(--mono)',fontSize:10,color:'var(--gold-2)',textAlign:'center',letterSpacing:'.06em'}}>⭐ Venta especial autorizada</div>}
          </div>

          <div className="actions">
            <button className="btn ghost" onClick={editingQuote ? cancelEdit : resetCalc} disabled={isSaving}>{editingQuote ? 'Cancelar' : 'Limpiar'}</button>
            <button className="btn primary" onClick={saveQuote} disabled={isSaving}>
              {isSaving ? '⏳ Guardando…' : editingQuote ? 'Guardar cambios' : 'Guardar cotización'}
            </button>
          </div>
        </div>
      </div>

      <div className="flourish" style={{margin:'26px 0 0'}}>
        <span>Aravena · Orfebrería</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   HISTORY TAB
   components/HistoryTab.js
═══════════════════════════════════════ */

// ---------- History Tab ----------
function HistoryTab({ history, prices, onDelete, onDuplicate, onEdit, onShare, onCopyInternal, onToggleConcretada }){
  const [q, setQ] = useState("");
  const [filterAttendant, setFilterAttendant] = useState("");
  const [filterScheduler, setFilterScheduler] = useState("");
  const [filterPago, setFilterPago] = useState("");
  const [filterKilo, setFilterKilo] = useState("");
  const [period, setPeriod] = useState('');
  const [navIdx, setNavIdx] = useState(0);

  const allDays   = useMemo(()=>{ const s=new Set(history.map(q=>dayKey(q.at)));   s.add(dayKey(Date.now()));   return [...s].sort().reverse(); },[history]);
  const allWeeks  = useMemo(()=>{ const s=new Set(history.map(q=>weekKey(q.at)));  s.add(weekKey(Date.now()));  return [...s].sort().reverse(); },[history]);
  const allMonths = useMemo(()=>{ const s=new Set(history.map(q=>monthKey(q.at))); s.add(monthKey(Date.now())); return [...s].sort().reverse(); },[history]);
  const allYears  = useMemo(()=>{ const s=new Set(history.map(q=>yearKey(q.at)));  s.add(yearKey(Date.now()));  return [...s].sort().reverse(); },[history]);

  const { activeList, labelFn, keyFn: histKeyFn } = useMemo(()=>{
    if(period==='daily')  return { activeList:allDays,   labelFn:dayLabel,   keyFn:dayKey   };
    if(period==='weekly') return { activeList:allWeeks,  labelFn:weekLabel,  keyFn:weekKey  };
    if(period==='yearly') return { activeList:allYears,  labelFn:yearLabel,  keyFn:yearKey  };
    if(period==='monthly') return { activeList:allMonths, labelFn:monthLabel, keyFn:monthKey };
    return { activeList:[], labelFn:()=>'', keyFn:()=>'' };
  },[period,allDays,allWeeks,allMonths,allYears]);

  const boundedIdx  = Math.min(navIdx, Math.max(0, activeList.length-1));
  const activeHKey  = period ? (activeList[boundedIdx]||'') : '';
  const activeHLabel = activeHKey ? labelFn(activeHKey) : '';

  const uniqueNames = useMemo(() => {
    const att=new Set(), sched=new Set(), pago=new Set();
    for (const h of history) {
      if (h.attendant) att.add(normName(h.attendant));
      if (h.scheduler) sched.add(normName(h.scheduler));
      if (h.pago) pago.add(normName(h.pago));
    }
    return { att:[...att].sort(), sched:[...sched].sort(), pago:[...pago].sort() };
  }, [history]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return history.filter(h => {
      if (needle && !(
        (h.client || '').toLowerCase().includes(needle) ||
        (h.scheduler || '').toLowerCase().includes(needle) ||
        (h.attendant || '').toLowerCase().includes(needle) ||
        h.lines.some(l => l.category === INSUMO_KEY
          ? (l.insumoName || '').toLowerCase().includes(needle)
          : l.category === LOTE_KEY
          ? (l.loteType || '').toLowerCase().includes(needle)
          : ((prices[l.category] && prices[l.category].name) || '').toLowerCase().includes(needle))
      )) return false;
      if (filterAttendant && normName(h.attendant||'') !== filterAttendant) return false;
      if (filterScheduler && normName(h.scheduler||'') !== filterScheduler) return false;
      if (filterPago && normName(h.pago||'') !== filterPago) return false;
      if (period && activeHKey && histKeyFn(h.at) !== activeHKey) return false;
      const hKilero = h.kilero || meetsKileroConditions(h.total||0, h.totalWeight||0);
      if (filterKilo === 'kilo' && !hKilero) return false;
      if (filterKilo === 'individual' && hKilero) return false;
      return true;
    });
  }, [q, filterAttendant, filterScheduler, filterPago, period, filterKilo, activeHKey, histKeyFn, history, prices]);

  const hasFilters = filterAttendant || filterScheduler || filterPago || filterKilo;
  const clearAll = ()=>{setFilterAttendant('');setFilterScheduler('');setFilterPago('');setFilterKilo('');setPeriod('');setNavIdx(0);};

  const dayGroups = useMemo(() => {
    const groups = [], seen = new Map();
    for (const h of filtered) {
      const d = new Date(h.at);
      const dk = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      if (!seen.has(dk)) { const g={dk,ts:h.at,items:[],dayTotal:0}; seen.set(dk,g); groups.push(g); }
      const g = seen.get(dk);
      g.items.push(h);
      if (h.concretada) g.dayTotal += Number(h.total)||0;
    }
    return groups;
  }, [filtered]);

  const selStyle = {fontFamily:'var(--mono)',fontSize:11,padding:'5px 8px',borderRadius:8,border:'1px solid var(--line)',background:'var(--panel)',color:'var(--ink-dim)',cursor:'pointer',flexShrink:0};
  const chipStyle = (active)=>({fontFamily:'var(--mono)',fontSize:11,fontWeight:700,padding:'5px 12px',borderRadius:20,border:'1px solid var(--line)',background:active?'var(--accent)':'var(--panel)',color:active?'#fff':'var(--ink-dim)',cursor:'pointer',whiteSpace:'nowrap',transition:'background .15s,color .15s'});

  return (
    <div className="fade-in">
      <div className="history-search">
        <Icon name="search" size={15}/>
        <input
          type="text" placeholder="Buscar por cliente o categoría…"
          value={q} onChange={e => setQ(e.target.value)}
        />
        {q && <button className="icon-btn" style={{width:28,height:28}} onClick={()=>setQ("")} aria-label="Limpiar búsqueda"><Icon name="x" size={12}/></button>}
      </div>

      {/* ── filtros en tabla ── */}
      <div style={{margin:'8px 14px 6px',border:'1px solid var(--line)',borderRadius:10,overflow:'hidden',background:'var(--panel)'}}>
        {/* fila 1: período */}
        <div style={{display:'flex',borderBottom:'1px solid var(--line)'}}>
          {[['','Todo'],['daily','Hoy'],['weekly','Semana'],['monthly','Mes'],['yearly','Año']].map(([k,lbl],i,arr)=>(
            <button key={k} onClick={()=>{setPeriod(k);setNavIdx(0);}}
              style={{flex:1,padding:'8px 0',fontFamily:'var(--mono)',fontSize:10,fontWeight:700,letterSpacing:'.08em',
                textTransform:'uppercase',border:'none',borderLeft:i>0?'1px solid var(--line)':'none',
                background:period===k?'rgba(var(--accent-rgb),.12)':'transparent',
                color:period===k?'var(--gold-2)':'var(--ink-mute)',cursor:'pointer',transition:'all .15s'}}>
              {lbl}
            </button>
          ))}
        </div>
        {/* fila 2: selects */}
        <div style={{display:'flex'}}>
          {[
            uniqueNames.att.length>0  && ['att',  filterAttendant, setFilterAttendant, 'Atendió',  uniqueNames.att],
            uniqueNames.sched.length>0 && ['sch', filterScheduler, setFilterScheduler, 'Agendó',   uniqueNames.sched],
            uniqueNames.pago.length>0  && ['pag', filterPago,      setFilterPago,      'Pago',     uniqueNames.pago],
            ['kilo', filterKilo, setFilterKilo, 'Tipo', null],
          ].filter(Boolean).map(([key, val, setter, label, opts], i) => (
            <div key={key} style={{flex:1,borderLeft:i>0?'1px solid var(--line)':'none',position:'relative'}}>
              <select value={val} onChange={e=>setter(e.target.value)}
                style={{width:'100%',padding:'7px 6px',fontFamily:'var(--mono)',fontSize:10,fontWeight:600,
                  border:'none',background:'transparent',color: val ? 'var(--gold-2)' : 'var(--ink-mute)',
                  cursor:'pointer',appearance:'none',WebkitAppearance:'none',textAlign:'center'}}>
                <option value="">{label}</option>
                {key==='kilo'
                  ? [<option key="kilo" value="kilo">⚖️ Kilo</option>,<option key="ind" value="individual">💍 Individual</option>]
                  : opts.map(n=><option key={n} value={n}>{n}</option>)
                }
              </select>
            </div>
          ))}
          {(hasFilters||period) && (
            <div style={{borderLeft:'1px solid var(--line)',display:'flex',alignItems:'center',padding:'0 8px'}}>
              <button onClick={clearAll} style={{fontFamily:'var(--mono)',fontSize:10,fontWeight:700,color:'var(--ink-mute)',background:'none',border:'none',cursor:'pointer',whiteSpace:'nowrap',padding:'4px 0'}}>✕</button>
            </div>
          )}
        </div>
      </div>
      {/* nav de fecha */}
      {period&&activeHKey&&(
        <div className="chart-nav" style={{margin:'0 14px 6px'}}>
          <button className="chart-nav-btn" onClick={()=>setNavIdx(i=>Math.min(i+1,activeList.length-1))} disabled={boundedIdx>=activeList.length-1}>‹</button>
          <div className="chart-nav-center">
            <div className="chart-nav-label" style={{fontSize:13,textTransform:'capitalize'}}>{activeHLabel}</div>
            {boundedIdx>0&&<button className="chart-nav-back" onClick={()=>setNavIdx(0)}>Volver a hoy</button>}
          </div>
          <button className="chart-nav-btn" onClick={()=>setNavIdx(i=>Math.max(i-1,0))} disabled={boundedIdx<=0}>›</button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="card">
          <div className="empty">
            <div className="diamond"/>
            <p>{history.length === 0 ? "Aún no hay cotizaciones guardadas." : "Sin resultados."}</p>
            <div className="hint">{history.length === 0 ? "Crea una desde la Calculadora" : "Prueba otra búsqueda"}</div>
          </div>
        </div>
      ) : (
        <div>
          {dayGroups.map(({dk, ts, items, dayTotal}) => (
            <React.Fragment key={dk}>
              <div className="q-day-header">
                <span className="q-day-label">{fmtDayGroup(ts)}</span>
                {dayTotal > 0 && <span className="q-day-total">${fmtCLP(dayTotal)}</span>}
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:8,marginBottom:4}}>
                {items.map(h => {
                  const totalG = Math.round(h.lines.reduce((s,l)=>l.category===INSUMO_KEY?s:s+(Number(l.grams)||0),0)*10)/10;
                  const isKilero = h.kilero || meetsKileroConditions(h.total||0, h.totalWeight||0);
                  const isSpecial = h.kileroSpecial;
                  return (
                    <div className={`quote${h.concretada ? ' q-ok' : ''}`} key={h.id}
                      style={isKilero ? {borderColor:'rgba(201,168,76,.55)',boxShadow:'0 0 0 1px rgba(201,168,76,.18)'} : {}}>

                      <div className="quote-inner-pad" style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:8}}>
                        <div style={{display:'flex',alignItems:'baseline',gap:8,minWidth:0,flexWrap:'wrap'}}>
                          <div className="quote-name" style={{margin:0}}>{h.client || <em>Sin nombre</em>}</div>
                          {isKilero && <span style={{fontFamily:'var(--mono)',fontSize:9,fontWeight:800,letterSpacing:'.1em',color:'var(--gold-2)',background:'rgba(201,168,76,.12)',border:'1px solid rgba(201,168,76,.4)',borderRadius:4,padding:'1px 6px',flexShrink:0}}>{isSpecial ? '⭐ ESPECIAL' : '⚖️ KILO'}</span>}
                        </div>
                        <div className="quote-date" style={{flexShrink:0}}>{fmtRelDate(h.at)}</div>
                      </div>

                      <div className="quote-lines">
                        {/* encabezado de tabla */}
                        <div className="q-table-head">
                          <span className="q-col-name">Producto</span>
                          <span className="q-col-g">Gramos / Un.</span>
                          <span className="q-col-price">Venta</span>
                        </div>
                        {h.lines.map((l, i) => {
                          const catColor = CAT_CHIP_STYLE[l.category]?.borderColor;
                          const rowStyle = catColor ? {borderLeft:`3px solid ${catColor}`} : {};
                          if (l.category === INSUMO_KEY) {
                            const esRegalo = (l.insumoValor !== undefined && l.insumoValor !== null) ? Number(l.insumoValor) === 0 : (l.insumoPrice || 0) === 0;
                            const displayVal = (l.insumoValor !== undefined && l.insumoValor !== null) ? Number(l.insumoValor) * (Number(l.insumoQty)||1) : (l.insumoPrice || 0);
                            return (
                              <div key={i} className="q-chip">
                                <span className="q-chip-name">💎 {l.insumoName || 'Insumo'}</span>
                                <span className="q-grams">{Number(l.insumoQty)||1} un.</span>
                                {esRegalo
                                  ? <span className="q-price" style={{color:'var(--gold-2)'}}>🎁 Regalo</span>
                                  : <span className="q-price">${fmtCLP(displayVal)}</span>
                                }
                              </div>
                            );
                          }
                          if (l.category === LOTE_KEY) {
                            return (
                              <div key={i} className="q-chip">
                                <span className="q-chip-name">📦 {l.loteName || 'Lote'}</span>
                                <span className="q-grams">{l.grams ? `${l.grams}g` : '—'}</span>
                                <span className="q-price">${fmtCLP(l.lotePrice || 0)}</span>
                              </div>
                            );
                          }
                          const effPrice = regularLinePrice(h, l);
                          const lineTotal = effPrice * (Number(l.grams)||0);
                          return (
                            <div key={i} className="q-chip" style={rowStyle}>
                              <span className="q-chip-name">{(prices[l.category] && prices[l.category].name) || l.category}</span>
                              <span className="q-grams">{Number(l.grams) > 0 ? `${l.grams}g` : '—'}</span>
                              <span className="q-price">{lineTotal > 0 ? `$${fmtCLP(Math.round(lineTotal))}` : '—'}</span>
                            </div>
                          );
                        })}
                        {/* fila total */}
                        <div className="q-chip" style={{background:'var(--bg-2)'}}>
                          <span className="q-foot-label">Total Vendido</span>
                          <span className="q-grams-foot">{totalG > 0 ? `${totalG}g` : '—'}</span>
                          <span className="q-price" style={{fontSize:13,fontWeight:800,color:'var(--gold-2)'}}>${fmtCLP(h.total)}</span>
                        </div>
                      </div>

                      {(h.scheduler || h.attendant || h.pago || h.userName) && (
                        <>
                          <div className="q-divider" style={{margin:0}}/>
                          <div className="quote-staff" style={{padding:'10px 16px'}}>
                            {h.scheduler && (
                              <span className="q-person">
                                <span className="q-avatar">{initials(normName(h.scheduler))}</span>
                                <span className="q-pinfo">
                                  <span className="q-role">Agendó</span>
                                  <span className="q-pname">{normName(h.scheduler)}</span>
                                </span>
                              </span>
                            )}
                            {h.attendant && (
                              <span className="q-person">
                                <span className="q-avatar">{initials(normName(h.attendant))}</span>
                                <span className="q-pinfo">
                                  <span className="q-role">Atendió</span>
                                  <span className="q-pname">{normName(h.attendant)}</span>
                                </span>
                              </span>
                            )}
                            {h.pago && (
                              <span className="q-person">
                                <span className="q-avatar" style={{background:'rgba(110,231,183,.15)',borderColor:'rgba(110,231,183,.3)',color:'#6ee7b7'}}>
                                  {initials(normName(h.pago))}
                                </span>
                                <span className="q-pinfo">
                                  <span className="q-role">Pago A</span>
                                  <span className="q-pname">{normName(h.pago)}</span>
                                </span>
                              </span>
                            )}
                            {h.userName && (
                              <span className="q-person" title={h.editedBy ? `Editada por ${h.editedBy}` : undefined}>
                                <span className="q-avatar" style={{background:'rgba(196,181,253,.15)',borderColor:'rgba(196,181,253,.32)',color:'#c4b5fd'}}>
                                  {initials(normName(h.userName))}
                                </span>
                                <span className="q-pinfo">
                                  <span className="q-role">Registró</span>
                                  <span className="q-pname">{normName(h.userName)}</span>
                                </span>
                              </span>
                            )}
                          </div>
                        </>
                      )}

                      <div className="quote-foot" style={{padding:'10px 16px',borderTop:'1px solid var(--line)',background:'var(--bg-2)'}}>
                        <div>
                          <div className="quote-total"><span className="currency">CLP</span>${fmtCLP(h.total)}</div>
                        </div>
                        <div className="quote-actions">
                          <button className="icon-btn" onClick={()=>onShare(h)} aria-label="Mensaje cliente" title="Mensaje cliente"><Icon name="share" size={14}/></button>
                          <button className="icon-btn" onClick={()=>onCopyInternal(h)} aria-label="Resumen interno" title="Resumen interno"><Icon name="clipboard" size={14}/></button>
                          <button className="icon-btn" onClick={()=>onEdit(h)} aria-label="Editar venta" title="Editar venta"><Icon name="edit" size={14}/></button>
                          <button className="icon-btn" onClick={()=>onDuplicate(h)} aria-label="Duplicar" title="Duplicar"><Icon name="copy" size={14}/></button>
                          <button className="icon-btn danger" onClick={()=>{ if (confirm('¿Eliminar esta cotización?')) onDelete(h.id); }} aria-label="Eliminar"><Icon name="trash" size={14}/></button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </React.Fragment>
          ))}
        </div>
      )}

      <div className="flourish" style={{margin:'26px 0 0'}}>
        <span>
          {(q || hasFilters) && filtered.length < history.length
            ? `${filtered.length} de ${history.length} ventas`
            : `${history.length} venta${history.length===1?'':'s'} guardada${history.length===1?'':'s'}`
          }
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   REPORTS TAB
   components/ReportsTab.js
═══════════════════════════════════════ */

// ---------- Reports Tab ----------
// ── helpers de período ──
const dayKey  = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const weekKey = (ts) => {
  const d = new Date(ts);
  // ISO week: lunes = día 1
  const day = d.getDay() || 7;
  const mon = new Date(d); mon.setDate(d.getDate() - day + 1);
  return `${mon.getFullYear()}-W${String(getISOWeek(mon)).padStart(2,'0')}`;
};
const getISOWeek = (d) => {
  const jan4 = new Date(d.getFullYear(), 0, 4);
  const startOfWeek1 = new Date(jan4); startOfWeek1.setDate(jan4.getDate() - (jan4.getDay()||7) + 1);
  return Math.ceil(((d - startOfWeek1) / 86400000 + 1) / 7);
};
const yearKey     = (ts) => String(new Date(ts).getFullYear());
const quarterKey  = (ts) => { const d=new Date(ts); return `${d.getFullYear()}-Q${Math.floor(d.getMonth()/3)+1}`; };
const semesterKey = (ts) => { const d=new Date(ts); return `${d.getFullYear()}-H${d.getMonth()<6?1:2}`; };

const dayLabel  = (k) => { const [y,m,d] = k.split('-'); return new Date(+y,+m-1,+d).toLocaleDateString('es-CL',{weekday:'short',day:'2-digit',month:'short',year:'numeric'}); };
const weekLabel = (k) => {
  const [yearStr, wStr] = k.split('-W');
  const year = +yearStr, week = +wStr;
  const jan4 = new Date(year, 0, 4);
  const startW1 = new Date(jan4); startW1.setDate(jan4.getDate() - (jan4.getDay()||7) + 1);
  const mon = new Date(startW1); mon.setDate(startW1.getDate() + (week-1)*7);
  const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
  const fmt = (d) => d.toLocaleDateString('es-CL',{day:'2-digit',month:'short'});
  return `${fmt(mon)} – ${fmt(sun)}`;
};
const yearLabel     = (k) => k;
const quarterLabel  = (k) => { const [y,q]=k.split('-Q'); return `${q}°T ${y}`; };
const semesterLabel = (k) => { const [y,h]=k.split('-H'); return `${h}°S ${y}`; };

// ── Ticker de noticias ──────────────────────────────────────────────────
function TickerBand({items}){
  if(!items||!items.length) return null;
  const all=[...items,...items];
  return(
    <div className="ticker-wrap">
      <div className="ticker-track">
        {all.map((item,i)=>(
          <span key={i} className="ticker-item">
            <span style={{fontSize:14}}>{item.icon}</span>
            <span className="ticker-label">{item.label}</span>
            <span className="ticker-val" style={{color:item.color||'var(--ink-dim)'}}>{item.value}</span>
            {item.sub&&<span className="ticker-sub">{item.sub}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

function ReportsTab({ history, prices, onToggleConcretada, onGotoCharts, isAdmin, onFixTotal, onFixFields }){
  const [period, setPeriod] = useState('monthly');
  const [navIdx, setNavIdx] = useState(0);
  const [salesOpen, setSalesOpen] = useState(false);

  useEffect(()=>{ setNavIdx(0); setSalesOpen(false); },[period]);

  const allDays = useMemo(()=>{ const s=new Set(history.map(q=>dayKey(q.at))); s.add(dayKey(Date.now())); return [...s].sort().reverse(); },[history]);
  const allWeeks = useMemo(()=>{ const s=new Set(history.map(q=>weekKey(q.at))); s.add(weekKey(Date.now())); return [...s].sort().reverse(); },[history]);
  const allMonths = useMemo(()=>{ const s=new Set(history.map(q=>monthKey(q.at))); s.add(monthKey(Date.now())); return [...s].sort().reverse(); },[history]);
  const allYears = useMemo(()=>{ const s=new Set(history.map(q=>yearKey(q.at))); s.add(yearKey(Date.now())); return [...s].sort().reverse(); },[history]);

  const { activeList, labelFn, keyFn, periodName } = useMemo(()=>{
    if(period==='all')   return { activeList:['all'], labelFn:()=>'Todo el historial', keyFn:()=>'all', periodName:'Histórico' };
    if(period==='daily')  return { activeList:allDays,   labelFn:dayLabel,   keyFn:dayKey,   periodName:'Diario'  };
    if(period==='weekly') return { activeList:allWeeks,  labelFn:weekLabel,  keyFn:weekKey,  periodName:'Semanal' };
    if(period==='yearly') return { activeList:allYears,  labelFn:yearLabel,  keyFn:yearKey,  periodName:'Anual'   };
    return                       { activeList:allMonths, labelFn:monthLabel, keyFn:monthKey, periodName:'Mensual' };
  },[period,allDays,allWeeks,allMonths,allYears]);

  const boundedIdx = Math.min(navIdx, Math.max(0, activeList.length-1));
  const activeKey   = activeList[boundedIdx] || '';
  const activeLabel = activeKey ? labelFn(activeKey) : '';

  const periodQuotes = useMemo(()=>{
    if(period==='all') return history.filter(q=>q.concretada);
    return history.filter(q=>keyFn(q.at)===activeKey&&q.concretada);
  },[history,keyFn,activeKey,period]);

  // Período anterior para delta
  const prevKey = useMemo(()=>{
    const idx=activeList.indexOf(activeKey);
    return idx>=0&&idx<activeList.length-1?activeList[idx+1]:null;
  },[activeList,activeKey]);
  const prevQuotes = useMemo(()=>prevKey?history.filter(q=>keyFn(q.at)===prevKey&&q.concretada):[]
  ,[history,keyFn,prevKey]);
  const prevVentas = useMemo(()=>prevQuotes.reduce((s,q)=>s+(Number(q.total)||0),0),[prevQuotes]);
  const prevGanancia = useMemo(()=>prevQuotes.reduce((s,q)=>s+quoteCostAndProfit(q,prices).profit,0),[prevQuotes,prices]);

  // Ranking vendedores (todos los datos históricos)
  const vendedoresRanking = useMemo(()=>{
    const byP={};
    for(const q of history){
      if(!q.concretada) continue;
      const k=normName((q.attendant||'').trim()||EMPRESA);
      if(!byP[k]) byP[k]={name:k,total:0,count:0};
      byP[k].total+=Number(q.total)||0; byP[k].count++;
    }
    const rows=Object.values(byP).filter(p=>p.count>0).sort((a,b)=>b.total-a.total);
    return {rows,maxT:rows[0]?.total||1};
  },[history]);

  // Ranking agendadores (periodo activo)
  const agendadoresRanking = useMemo(()=>{
    const byP={};
    for(const q of periodQuotes){
      const k=normName((q.scheduler||'').trim()||EMPRESA);
      if(!byP[k]) byP[k]={name:k,count:0};
      byP[k].count++;
    }
    const rows=Object.values(byP).filter(p=>p.count>0).sort((a,b)=>b.count-a.count);
    return {rows,maxC:rows[0]?.count||1};
  },[periodQuotes]);

  const salesPattern = useMemo(()=>{
    const DAYS=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
    const byDow=Array(7).fill(0).map((_,i)=>({label:DAYS[i],total:0,count:0}));
    const bySlot=Array(12).fill(0).map((_,i)=>({label:`${String(i*2).padStart(2,'0')}:00`,total:0,count:0}));
    for(const q of periodQuotes){
      const d=new Date(q.at);
      const dow=(d.getDay()+6)%7;
      byDow[dow].total+=Number(q.total)||0; byDow[dow].count++;
      const slot=Math.min(11,Math.floor(d.getHours()/2));
      bySlot[slot].total+=Number(q.total)||0; bySlot[slot].count++;
    }
    const topDow=[...byDow].sort((a,b)=>b.total-a.total).slice(0,3).filter(d=>d.count>0);
    const topSlot=[...bySlot].sort((a,b)=>b.total-a.total).slice(0,3).filter(d=>d.count>0);
    return {topDow,topSlot,maxDow:topDow[0]?.total||1,maxSlot:topSlot[0]?.total||1,hasData:byDow.some(d=>d.count>0)};
  },[periodQuotes]);

  // Ventas por persona — período activo
  const personRanking = useMemo(()=>{
    const byP={};
    for(const q of periodQuotes){
      const k=normName((q.attendant||'').trim()||EMPRESA);
      if(!byP[k]) byP[k]={name:k,total:0,count:0};
      byP[k].total+=Number(q.total)||0; byP[k].count++;
    }
    const rows=Object.values(byP).sort((a,b)=>b.total-a.total);
    return {rows,maxT:rows[0]?.total||1};
  },[periodQuotes]);

  const [sortCol, setSortCol] = useState('grams');
  const productStats = useMemo(()=>{
    const CAT_TO_GROUP={
      collar_pulsera_mujer_925:'cadena',collar_pulsera_hombre_925:'cadena',
      collar_pulsera_micro:'micro',aros_colgantes_925:'micro',anillos_925:'micro',
      italiana_925:'italiana',gf_18k:'gf18k',
    };
    const G={
      cadena:{name:'Cadena',emoji:'🔗',count:0,grams:0,revenue:0},
      micro: {name:'Micro', emoji:'💎',count:0,grams:0,revenue:0},
      italiana:{name:'Italiana',emoji:'🇮🇹',count:0,grams:0,revenue:0},
      gf18k:{name:'GF 18K',emoji:'☀️',count:0,grams:0,revenue:0},
      insumos:{name:'Insumos',emoji:'🔩',count:0,grams:0,revenue:0,isInsumo:true},
    };
    for(const q of periodQuotes){
      const seen=new Set();
      for(const l of(q.lines||[])){
        if(l.isGift) continue;
        if(l.category===INSUMO_KEY){
          const val=(l.insumoValor!==undefined&&l.insumoValor!==null&&l.insumoValor!=='')?Number(l.insumoValor):(Number(l.insumoCost)||0);
          const qty=Number(l.insumoQty)||1;
          G.insumos.revenue+=val*qty; G.insumos.grams+=qty; seen.add('insumos');
        } else if(l.category===LOTE_KEY){
          const gm=l.loteGramsMap||{};
          for(const k of['cadena','micro','italiana','gf18k']){const g=Number(gm[k])||0;if(g>0){G[k].grams+=g;seen.add(k);}}
        } else {
          const grp=CAT_TO_GROUP[l.category]; if(!grp) continue;
          const g=Number(l.grams)||0; if(!g) continue;
          const price=regularLinePrice(q,l);
          G[grp].grams+=g; G[grp].revenue+=g*price; seen.add(grp);
        }
      }
      seen.forEach(k=>G[k].count++);
    }
    const totRev=Object.values(G).reduce((s,v)=>s+v.revenue,0);
    const totG=Object.entries(G).filter(([k])=>k!=='insumos').reduce((s,[,v])=>s+v.grams,0);
    return Object.entries(G)
      .map(([key,v])=>({key,name:v.name,emoji:v.emoji,count:v.count,isInsumo:!!v.isInsumo,
        grams:v.isInsumo?Math.round(v.grams):Math.round(v.grams*10)/10,
        avg:v.count?Math.round(v.grams/v.count*10)/10:0,
        revenue:Math.round(v.revenue),
        pct:totRev?Math.round(v.revenue/totRev*100):0}))
      .filter(x=>x.grams>0||x.revenue>0).sort((a,b)=>b.revenue-a.revenue);
  },[periodQuotes,prices]);

  const giftStats = useMemo(()=>{
    let count=0,value=0,insumoVal=0,joyeriaVal=0;
    const byQ=new Set();
    for(const q of periodQuotes){
      let hadGift=false;
      for(const l of(q.lines||[])){
        if(!l.isGift) continue;
        count++; hadGift=true;
        if(l.category===INSUMO_KEY){
          const val=(l.insumoValor!==undefined&&l.insumoValor!==null&&l.insumoValor!=='')?Number(l.insumoValor):(Number(l.insumoCost)||0);
          const qty=Number(l.insumoQty)||1;
          insumoVal+=val*qty; value+=val*qty;
        } else {
          const price=regularLinePrice(q,l);
          const v=price*(Number(l.grams)||0);
          joyeriaVal+=v; value+=v;
        }
      }
      if(hadGift) byQ.add(q.id||q.at);
    }
    return {count,value:Math.round(value),insumoVal:Math.round(insumoVal),joyeriaVal:Math.round(joyeriaVal),quotes:byQ.size};
  },[periodQuotes,prices]);

  // Costos por categoría — período activo
  const costsByCategory = useMemo(()=>{
    const cats={
      cadena:   {name:'Cadena',   emoji:'🔗', cost:0},
      micro:    {name:'Micro',    emoji:'💎', cost:0},
      italiana: {name:'Italiana', emoji:'🇮🇹', cost:0},
      gf18k:    {name:'GF 18K',  emoji:'☀️', cost:0},
      insumos:  {name:'Insumos',  emoji:'🔩', cost:0},
    };
    const catToGroup={collar_pulsera_mujer_925:'cadena',collar_pulsera_hombre_925:'cadena',collar_pulsera_micro:'micro',aros_colgantes_925:'micro',anillos_925:'micro',italiana_925:'italiana',gf_18k:'gf18k'};
    for(const q of periodQuotes){
      for(const l of(q.lines||[])){
        if(l.category===INSUMO_KEY){
          cats.insumos.cost+=(Number(l.insumoCost)||0)*(Number(l.insumoQty)||1);
        } else if(l.category===LOTE_KEY){
          const gm=l.loteGramsMap||{};
          for(const [typeKey,catKey] of Object.entries(LOTE_CAT_MAP)){
            const g=Number(gm[typeKey])||0; if(!g) continue;
            const snap=q.costsSnap&&q.costsSnap[catKey];
            const c=(typeof snap==='number')?snap:(Number(prices?.[catKey]?.cost)||0);
            cats[typeKey].cost+=c*g;
          }
        } else {
          const grp=catToGroup[l.category]; if(!grp) continue;
          const g=Number(l.grams)||0; if(!g) continue;
          const snap=q.costsSnap&&q.costsSnap[l.category];
          const c=(typeof snap==='number')?snap:(Number(prices?.[l.category]?.cost)||0);
          cats[grp].cost+=c*g;
        }
      }
    }
    const rows=Object.values(cats).filter(v=>v.cost>0).sort((a,b)=>b.cost-a.cost);
    const baseCost=periodQuotes.length*1000;
    if(baseCost>0) rows.push({name:'Base / Bolsas',emoji:'🛍️',cost:baseCost});
    const total=rows.reduce((s,v)=>s+v.cost,0);
    return {rows,total};
  },[periodQuotes,prices]);

  // Conversión: cotizaciones totales del período (concretadas + no concretadas)
  const totalCotizaciones = useMemo(()=>history.filter(q=>keyFn(q.at)===activeKey).length,[history,keyFn,activeKey]);

  const summary = useMemo(()=>{
    const byPerson={};
    let totalVentas=0,totalCostos=0,totalGanancia=0;
    const gramsByGroup={cadena:0,micro:0,italiana:0,gf18k:0};
    const catToGroup={collar_pulsera_mujer_925:'cadena',collar_pulsera_hombre_925:'cadena',collar_pulsera_micro:'micro',aros_colgantes_925:'micro',anillos_925:'micro',italiana_925:'italiana',gf_18k:'gf18k'};
    const inc=(n,k,v)=>{ byPerson[n]=byPerson[n]||{agendado:0,atendido:0,empresa:0}; byPerson[n][k]+=v; };
    for(const q of periodQuotes){
      const total=Number(q.total)||0;
      const {totalCost,profit}=quoteCostAndProfit(q,prices);
      const base=Math.max(0,profit);
      totalVentas+=total; totalCostos+=totalCost; totalGanancia+=profit;
      inc(normName((q.scheduler||'').trim()||EMPRESA),'agendado',base*PCT_SCHEDULER);
      inc(normName((q.attendant||'').trim()||EMPRESA),'atendido',base*PCT_ATTENDANT);
      inc(EMPRESA,'empresa',base*PCT_EMPRESA);
      for(const l of(q.lines||[])){
        if(l.category===LOTE_KEY){ const gm=l.loteGramsMap||{}; for(const k of['cadena','micro','italiana','gf18k']) gramsByGroup[k]+=(Number(gm[k])||0); }
        else if(catToGroup[l.category]) gramsByGroup[catToGroup[l.category]]+=Number(l.grams)||0;
      }
    }
    const pagosByPerson={};
    for(const q of periodQuotes){ const who=normName((q.pago||'').trim()); if(who){ pagosByPerson[who]=(pagosByPerson[who]||0)+(Number(q.total)||0); } }
    const rows=Object.entries(byPerson).map(([name,v])=>({name,...v,comision:v.agendado+v.atendido+v.empresa})).filter(r=>r.comision>0).sort((a,b)=>b.comision-a.comision);
    const totalComisionEquipo=rows.reduce((s,r)=>s+r.agendado+r.atendido,0);
    const totalEmpresa=rows.reduce((s,r)=>s+r.empresa,0);
    const margen=totalVentas>0?Math.round(totalGanancia/totalVentas*100):0;
    return {rows,totalVentas,totalCostos,totalGanancia,totalComisionEquipo,totalEmpresa,gramsByGroup,margen,pagosByPerson};
  },[periodQuotes,prices]);

  const liquidacion = useMemo(()=>{
    const empresaRecibe = summary.totalVentas - summary.totalComisionEquipo;
    const allNames=new Set([...summary.rows.map(r=>r.name),...Object.keys(summary.pagosByPerson||{})]);
    const rows=[...allNames].map(name=>{
      const row=summary.rows.find(r=>r.name===name)||{comision:0,agendado:0,atendido:0,empresa:0};
      const pagosRecibidos=(summary.pagosByPerson||{})[name]||0;
      // Empresa recibe: ventas − comisiones del equipo + las comisiones que la propia
      // Empresa ganó por agendar/atender (ventas sin agendó/atendió asignado). Sin esto,
      // esas comisiones se restan de empresaRecibe pero no se re-suman y el balance no cuadra.
      const efectivo=name===EMPRESA ? (empresaRecibe + (row.agendado||0) + (row.atendido||0)) : (row.comision||0);
      const balance=efectivo-pagosRecibidos;
      return {
        name,comision:efectivo,pagosRecibidos,balance,isEmpresa:name===EMPRESA,
        agendado: row.agendado||0,
        atendido: row.atendido||0,
        empresaComision: name===EMPRESA ? summary.totalEmpresa : null,
        empresaCostos:   name===EMPRESA ? summary.totalCostos  : null,
      };
    }).sort((a,b)=>Math.abs(b.balance)-Math.abs(a.balance));
    const totalBalance=rows.reduce((s,r)=>s+r.balance,0);
    const totalPagos=rows.reduce((s,r)=>s+r.pagosRecibidos,0);
    return {rows,totalBalance,totalPagos};
  },[summary]);

  const exportCSV = () => {
    const catToGroup={collar_pulsera_mujer_925:'cadena',collar_pulsera_hombre_925:'cadena',collar_pulsera_micro:'micro',aros_colgantes_925:'micro',anillos_925:'micro',italiana_925:'italiana',gf_18k:'gf18k'};
    const header=["Fecha","Kilo","Pago A","Atendió","Agendó","G. Cadena","G. Micro","G. Italiana","G. GF 18K","Insumos","Venta","Costo","Ganancia","Com. Agendó (35%)","Com. Atendió (35%)","Com. Empresa (30%)"];
    const r1=x=>{const n=Math.round((x||0)*10)/10; return n===0?'':n.toLocaleString('es-CL',{maximumFractionDigits:1});};
    const clp=n=>{const v=Math.round(n||0); return v===0?'':v.toLocaleString('es-CL');};
    const rows=periodQuotes.map(q=>{
      const {totalCost,profit}=quoteCostAndProfit(q,prices);
      const base=Math.max(0,profit);
      const d=new Date(q.at);
      const fecha=d.toLocaleDateString('es-CL')+' '+d.toLocaleTimeString('es-CL',{hour:'2-digit',minute:'2-digit'});
      const g={cadena:0,micro:0,italiana:0,gf18k:0};
      let insumos=0;
      for(const l of(q.lines||[])){
        if(l.category===INSUMO_KEY){ insumos+=(Number(l.insumoCost)||0)*(Number(l.insumoQty)||1); }
        else if(l.category===LOTE_KEY){const gm=l.loteGramsMap||{};for(const k of['cadena','micro','italiana','gf18k'])g[k]+=Number(gm[k])||0;}
        else if(catToGroup[l.category])g[catToGroup[l.category]]+=Number(l.grams)||0;
      }
      return [fecha,(q.kilero||meetsKileroConditions(q.total||0,q.totalWeight||0))?'Sí':'No',normName(q.pago||''),normName(q.attendant||EMPRESA),normName(q.scheduler||EMPRESA),r1(g.cadena),r1(g.micro),r1(g.italiana),r1(g.gf18k),clp(insumos),clp(q.total),clp(totalCost),clp(profit),clp(base*PCT_SCHEDULER),clp(base*PCT_ATTENDANT),clp(base*PCT_EMPRESA)];
    });
    const esc=v=>{const s=String(v??'');return /[",;\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;};
    const csv=[header,...rows.reverse()].map(r=>r.map(esc).join(';')).join('\r\n');
    const blob=new Blob(['﻿'+csv],{type:'text/csv;charset=utf-8'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download=`ventas_${period}_${activeKey}.csv`;
    document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
  };

  // Inteligencia de negocio
  const insights = useMemo(()=>{
    const catToGroup={collar_pulsera_mujer_925:'cadena',collar_pulsera_hombre_925:'cadena',collar_pulsera_micro:'micro',aros_colgantes_925:'micro',anillos_925:'micro',italiana_925:'italiana',gf_18k:'gf18k'};
    const groupLabels={cadena:'Cadena 🔗',micro:'Micro 💎',italiana:'Italiana 🇮🇹',gf18k:'GF 18K ☀️'};
    const isCurrentPeriod=keyFn(Date.now())===activeKey;

    // Días activos vs total del período
    const activeDaySet=new Set(periodQuotes.map(q=>dayKey(q.at)));
    const activeDays=activeDaySet.size;
    let totalDays=1;
    if(period==='monthly'){
      const parts=activeKey.split('-');
      totalDays=new Date(Number(parts[0]),Number(parts[1]),0).getDate();
    } else if(period==='weekly') totalDays=7;
    else if(period==='yearly') totalDays=365;

    // Proyección (solo período actual, mensual o semanal)
    let projection=null;
    if(isCurrentPeriod&&periodQuotes.length>0&&(period==='monthly'||period==='weekly')){
      const now=new Date();
      let start,daysPassed,daysLeft;
      if(period==='monthly'){
        start=new Date(now.getFullYear(),now.getMonth(),1);
        daysPassed=Math.max(1,Math.ceil((Date.now()-start.getTime())/864e5));
        daysLeft=totalDays-daysPassed;
      } else {
        const dow=now.getDay()||7;
        start=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(dow-1));
        daysPassed=Math.max(1,dow);
        daysLeft=7-daysPassed;
      }
      if(daysLeft>0){
        projection=Math.round(summary.totalVentas+(summary.totalVentas/daysPassed)*daysLeft);
      }
    }

    // Persona que más vende (por total atendido)
    const salesByPerson={};
    const schedByPerson={};
    for(const q of periodQuotes){
      const att=normName((q.attendant||'').trim()||EMPRESA);
      if(!salesByPerson[att]) salesByPerson[att]={count:0,total:0};
      salesByPerson[att].count++; salesByPerson[att].total+=Number(q.total)||0;
      const sched=normName((q.scheduler||'').trim()||EMPRESA);
      if(!schedByPerson[sched]) schedByPerson[sched]={count:0};
      schedByPerson[sched].count++;
    }
    const personStar=Object.entries(salesByPerson).filter(([n])=>n!==EMPRESA).sort((a,b)=>b[1].total-a[1].total)[0];
    const agendaStar=Object.entries(schedByPerson).filter(([n])=>n!==EMPRESA).sort((a,b)=>b[1].count-a[1].count)[0];

    // Producto estrella (por ingresos generados)
    const revenueByGroup={cadena:0,micro:0,italiana:0,gf18k:0};
    for(const q of periodQuotes){
      for(const l of(q.lines||[])){
        const grp=catToGroup[l.category]; if(!grp) continue;
        const price=regularLinePrice(q,l);
        revenueByGroup[grp]+=(Number(l.grams)||0)*price;
      }
    }
    const productStar=Object.entries(revenueByGroup).filter(([k,v])=>v>0).sort((a,b)=>b[1]-a[1])[0];

    // Sugerencia de compra (gramos vendidos + 15% buffer)
    const buySuggestion=Object.entries(summary.gramsByGroup)
      .filter(([k,v])=>v>0)
      .map(([k,v])=>({label:groupLabels[k]||k,sold:Math.round(v*10)/10,suggest:Math.ceil(v*1.15)}))
      .sort((a,b)=>b.sold-a.sold);

    // Días sin ventas consecutivos (desde hoy hacia atrás, solo período actual)
    let deadStreak=0;
    if(isCurrentPeriod){
      const todayStart=_dayStart(new Date());
      for(let d=0;d<60;d++){
        const dk=dayKey(todayStart.getTime()-d*864e5);
        if(activeDaySet.has(dk)) break;
        deadStreak++;
      }
    }

    return {activeDays,totalDays,projection,personStar,agendaStar,productStar,buySuggestion,deadStreak,isCurrentPeriod};
  },[periodQuotes,summary,period,activeKey,keyFn,prices]);

  const fmt$=v=>`$${fmtCLP(Math.round(v))}`;
  const delta=(curr,prev)=>prev>0?Math.round((curr-prev)/prev*100):null;
  const deltaVentas=delta(summary.totalVentas,prevVentas);
  const deltaGanancia=delta(summary.totalGanancia,prevGanancia);
  const ticketPromedio=periodQuotes.length>0?Math.round(summary.totalVentas/periodQuotes.length):0;
  const tasaConversion=totalCotizaciones>0?Math.round(periodQuotes.length/totalCotizaciones*100):null;
  const PAL=['#c9a84c','#6ee7b7','#4ade80','#38bdf8','#f472b6','#818cf8','#fb923c','#a78bfa'];
  const GCOLORS={cadena:'#a0a0a0',micro:'#38bdf8',italiana:'#4ade80',gf18k:'#c9a84c'};

  return (
    <div className="fade-in">

      {/* ── period chips ── */}
      <div className="chart-period-sel" style={{marginBottom:10,flexWrap:'wrap'}}>
        {[['daily','Diario'],['weekly','Semanal'],['monthly','Mensual'],['yearly','Anual'],['all','Todo']].map(([k,lbl])=>(
          <button key={k} className={`chart-period-btn${period===k?' active':''}`} onClick={()=>setPeriod(k)}>{lbl}</button>
        ))}
      </div>

      {/* ── nav bar (oculto en modo Todo) ── */}
      {period!=='all'&&(
      <div className="chart-nav">
        <button className="chart-nav-btn" onClick={()=>setNavIdx(i=>Math.min(i+1,activeList.length-1))} disabled={boundedIdx>=activeList.length-1}>‹</button>
        <div className="chart-nav-center">
          <div className="chart-nav-label">{activeLabel}</div>
          {navIdx>0&&<button className="chart-nav-back" onClick={()=>setNavIdx(0)}>Volver a hoy</button>}
        </div>
        <button className="chart-nav-btn" onClick={()=>setNavIdx(i=>Math.max(i-1,0))} disabled={navIdx===0}>›</button>
      </div>
      )}
      {period==='all'&&(
      <div className="chart-nav" style={{marginBottom:8}}>
        <div className="chart-nav-center"><div className="chart-nav-label" style={{fontSize:13}}>Todo el historial · {periodQuotes.length} ventas</div></div>
      </div>
      )}

      {/* ── Ticker de métricas estilo TV ── */}
      {(()=>{
        const g=summary.totalGanancia;
        const items=[
          {icon:'📊',label:'Ventas',value:fmt$(summary.totalVentas),color:'var(--gold-2)',sub:`· ${periodQuotes.length} venta${periodQuotes.length!==1?'s':''}`},
          {icon:'💰',label:'Ganancia',value:fmt$(Math.abs(Math.round(g))),color:g>=0?'#4ade80':'var(--danger)',sub:`· ${summary.margen}% margen`},
          {icon:'💸',label:'Costos',value:fmt$(summary.totalCostos),color:'var(--ink-dim)',sub:'mercadería'},
          ...(deltaVentas!==null?[{icon:deltaVentas>=0?'↑':'↓',label:'vs anterior',value:`${Math.abs(deltaVentas)}%`,color:deltaVentas>=0?'#4ade80':'var(--danger)',sub:'ventas'}]:[]),
          ...(deltaGanancia!==null?[{icon:deltaGanancia>=0?'↑':'↓',label:'ganancia',value:`${Math.abs(deltaGanancia)}%`,color:deltaGanancia>=0?'#4ade80':'var(--danger)',sub:'vs ant.'}]:[]),
          ...(ticketPromedio>0?[{icon:'🎫',label:'Ticket prom.',value:fmt$(ticketPromedio),color:'var(--ink-dim)'}]:[]),
          ...(tasaConversion!==null?[{icon:'🎯',label:'Conversión',value:`${tasaConversion}%`,color:tasaConversion>=60?'#4ade80':tasaConversion>=30?'var(--gold-2)':'var(--danger)'}]:[]),
        ];
        return items.length>0&&<TickerBand key={period+activeKey} items={items}/>;
      })()}

      {/* ── inteligencia de negocio ── */}
      {periodQuotes.length>0&&(()=>{
        const chips=[];
        if(insights.projection) chips.push({icon:'📈',label:'Proyección del mes',value:fmt$(insights.projection),sub:'Al ritmo actual',color:'var(--gold-2)'});
        if(insights.personStar) chips.push({icon:'⭐',label:'Mayor vendedor',value:insights.personStar[0],sub:`${insights.personStar[1].count} ventas · ${fmt$(insights.personStar[1].total)}`,color:'var(--ink)'});
        if(insights.agendaStar) chips.push({icon:'📋',label:'Más agenda',value:insights.agendaStar[0],sub:`${insights.agendaStar[1].count} cita${insights.agendaStar[1].count!==1?'s':''} agendada${insights.agendaStar[1].count!==1?'s':''}`,color:'var(--ink)'});
        if(insights.productStar) chips.push({icon:'💎',label:'Producto estrella',value:{cadena:'Cadena',micro:'Micro',italiana:'Italiana',gf18k:'GF 18K'}[insights.productStar[0]]||insights.productStar[0],sub:`${fmt$(Math.round(insights.productStar[1]))} en ingresos`,color:'var(--ink)'});
        return(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Inteligencia <em>de negocio</em></h3><span className="eyebrow">{activeLabel}</span></div>
          <div style={{padding:'8px 12px 12px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
            {chips.map(c=>(
              <div key={c.label} style={{background:'var(--bg-2)',borderRadius:12,padding:'11px 13px',border:'1px solid var(--line)'}}>
                <div style={{fontSize:9,fontFamily:'var(--mono)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--ink-mute)',marginBottom:5}}>{c.icon} {c.label}</div>
                <div style={{fontSize:16,fontWeight:800,color:c.color,fontFamily:'var(--mono)',letterSpacing:'-.01em',marginBottom:3,wordBreak:'break-word'}}>{c.value}</div>
                <div style={{fontSize:10,fontFamily:'var(--mono)',color:'var(--ink-mute)'}}>{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
        );
      })()}

      {liquidacion.rows.length>0&&(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Liquidación <em>de pagos</em></h3><span className="eyebrow">{activeLabel}</span></div>
          {/* person cards */}
          <div style={{padding:'8px 10px 4px',display:'flex',flexDirection:'column',gap:6}}>
            {liquidacion.rows.map(r=>{
              const c=r.isEmpresa?'#a0a0a0':personColor(r.name);
              const balPos=r.balance>0;
              const balNeg=r.balance<0;
              const balColor=balPos?'#4ade80':balNeg?'var(--danger)':'var(--ink-mute)';
              const balBg=balPos?'rgba(74,222,128,.13)':balNeg?'rgba(239,68,68,.13)':'rgba(255,255,255,.03)';
              const ini=r.name.split(' ').slice(0,2).map(w=>w[0]||'').join('').toUpperCase();
              return(
              <div key={r.name} style={{border:`1px solid var(--line)`,borderRadius:12,overflow:'hidden',background:'var(--bg-2)'}}>
                {/* nombre + avatar */}
                <div style={{display:'flex',alignItems:'center',gap:10,padding:'10px 12px 8px'}}>
                  <div style={{width:36,height:36,borderRadius:'50%',background:`${c}18`,border:`2px solid ${c}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                    <span style={{fontFamily:'var(--mono)',fontSize:12,fontWeight:800,color:c}}>{ini}</span>
                  </div>
                  <div style={{minWidth:0}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:700,color:c}}>{r.name}</div>
                    {/* origen de comisiones */}
                    <div style={{display:'flex',gap:6,marginTop:3,flexWrap:'wrap'}}>
                      {r.isEmpresa?(
                        <span style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)'}}>
                          30% com. <b style={{color:'#a0a0a0'}}>${fmtCLP(Math.round(r.empresaComision))}</b>
                        </span>
                      ):(
                        <>
                          {r.agendado>0&&<span style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)'}}>Agendó <b style={{color:c}}>${fmtCLP(Math.round(r.agendado))}</b></span>}
                          {r.atendido>0&&<span style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)'}}>Atendió <b style={{color:c}}>${fmtCLP(Math.round(r.atendido))}</b></span>}
                        </>
                      )}
                    </div>
                  </div>
                </div>
                {/* fila de 3 columnas con separadores */}
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',borderTop:'1px solid var(--line)'}}>
                  <div style={{padding:'7px 10px',textAlign:'center',borderRight:'1px solid var(--line)'}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-mute)',marginBottom:3}}>Pagos recibidos</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:600,color:'var(--ink-dim)'}}>
                      {r.pagosRecibidos>0?`$${fmtCLP(Math.round(r.pagosRecibidos))}`:'—'}
                    </div>
                  </div>
                  <div style={{padding:'7px 10px',textAlign:'center',borderRight:'1px solid var(--line)'}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-mute)',marginBottom:3}}>Comisiones</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:600,color:'var(--ink-dim)'}}>
                      {r.comision>0?`$${fmtCLP(Math.round(r.comision))}`:'—'}
                    </div>
                  </div>
                  <div style={{padding:'7px 10px',textAlign:'center',background:balBg}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',color:balColor,opacity:.7,marginBottom:2}}>{balPos?'Recibe':'Devuelve'}</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:14,fontWeight:800,color:balColor}}>
                      {r.balance===0?'$0':`${balPos?'+':'-'}$${fmtCLP(Math.abs(Math.round(r.balance)))}`}
                    </div>
                    {r.isEmpresa&&r.empresaCostos>0&&(
                      <div style={{fontFamily:'var(--mono)',fontSize:7.5,color:balColor,opacity:.6,marginTop:2,letterSpacing:'.04em'}}>
                        com.+costos inc.
                      </div>
                    )}
                  </div>
                </div>
              </div>
              );
            })}
          </div>
          {/* verification footer */}
          {(()=>{
            const cuadra=Math.abs(liquidacion.totalBalance)<1;
            const pagosOk=Math.abs(liquidacion.totalPagos-summary.totalVentas)<1;
            return(
            <div style={{margin:'4px 10px 10px',borderRadius:10,background:'var(--bg-2)',border:`1px solid ${cuadra&&pagosOk?'rgba(74,222,128,.3)':'rgba(239,68,68,.3)'}`,overflow:'hidden'}}>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',borderBottom:'1px solid var(--line)'}}>
                {[
                  {label:'Total pagos',val:`$${fmtCLP(Math.round(liquidacion.totalPagos))}`,ok:pagosOk},
                  {label:'Total ventas',val:`$${fmtCLP(Math.round(summary.totalVentas))}`,ok:pagosOk},
                  {label:'Balance neto',val:cuadra?'$0':`${liquidacion.totalBalance>0?'+':'-'}$${fmtCLP(Math.abs(Math.round(liquidacion.totalBalance)))}`,ok:cuadra},
                ].map(({label,val,ok},i)=>(
                  <div key={label} style={{padding:'8px 10px',textAlign:'center',borderRight:i<2?'1px solid var(--line)':'none'}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:8,color:'var(--ink-mute)',textTransform:'uppercase',letterSpacing:'.08em',marginBottom:3}}>{label}</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:800,color:ok?'#4ade80':'var(--danger)'}}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{padding:'6px 12px',display:'flex',alignItems:'center',gap:8,justifyContent:'center'}}>
                <span style={{fontFamily:'var(--mono)',fontSize:10,color:cuadra&&pagosOk?'#4ade80':'var(--danger)',fontWeight:700}}>
                  {cuadra&&pagosOk?'✓ Liquidación cuadrada':'✗ Revisar datos'}
                </span>
                <span style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)'}}>· ✚ recibe · − devuelve</span>
              </div>
            </div>
            );
          })()}
        </div>
      )}

      {/* ── deshacer correcciones de monto ── */}
      {isAdmin && (()=>{
        const corregidas = periodQuotes.filter(q=>q.montoCorregidoAt && typeof q.totalAnterior==='number' && q.totalAnterior>0);
        if (!corregidas.length) return null;
        return (
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,margin:'0 0 8px',padding:'8px 12px',borderRadius:10,border:'1px solid var(--line)',fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)'}}>
            <span>{corregidas.length} venta{corregidas.length>1?'s':''} con monto corregido en este período</span>
            <button onClick={async()=>{
              if(!confirm(`¿Deshacer la corrección de ${corregidas.length} venta${corregidas.length>1?'s':''}?\n\nVuelven a su monto anterior.`)) return;
              await onFixFields(corregidas.map(q=>{
                const { totalCost } = quoteCostAndProfit(q, prices);
                return { q, patch:{ total:q.totalAnterior, profit:q.totalAnterior-totalCost, montoRevisado:false, montoCorregidoAt:null, totalAnterior:null } };
              }));
            }} style={{fontFamily:'var(--mono)',fontSize:10,padding:'4px 8px',borderRadius:6,border:'1px solid var(--line)',background:'transparent',color:'var(--ink)',cursor:'pointer',whiteSpace:'nowrap'}}>↶ Deshacer</button>
          </div>
        );
      })()}

      {/* ── ventas con monto distinto al calculado (falla hasta v118) ── */}
      {(()=>{
        const sospechosas = periodQuotes.map(q=>{
          if (q.montoRevisado) return null;
          const ls = q.lines||[];
          // Ventas antiguas sin precio por línea no se pueden recalcular
          const legacy = ls.some(l=>l.category!==INSUMO_KEY&&l.category!==LOTE_KEY&&!l.isGift&&!(Number(l.customPrice)>0));
          if (legacy || ls.length===0) return null;
          const calc = Math.round(computeTotals(ls, prices).total);
          const saved = Math.round(Number(q.total)||0);
          if (calc<=0 || Math.abs(calc-saved) <= Math.max(500, calc*0.01)) return null;
          const { totalCost } = quoteCostAndProfit(q, prices);
          const comSaved = Math.max(0, saved-totalCost)*(PCT_SCHEDULER+PCT_ATTENDANT);
          const comCalc  = Math.max(0, calc-totalCost)*(PCT_SCHEDULER+PCT_ATTENDANT);
          const ratio = saved/calc;
          const punto = saved>0 && [10,100,1000].some(f=>Math.abs(saved*f-calc)/calc<0.05);
          const tipo = punto ? 'Posible error de punto' : ratio<0.5 ? 'Monto muy bajo' : saved<calc ? 'Descuento' : 'Sobreprecio';
          return { q, calc, saved, totalCost, diffCom: comCalc-comSaved, tipo, grave: punto||ratio<0.5 };
        }).filter(Boolean).sort((a,b)=>(b.grave-a.grave)||((b.calc-b.saved)-(a.calc-a.saved)));
        if (sospechosas.length===0) return null;
        const graves = sospechosas.filter(x=>x.grave);
        const comPerdida = graves.reduce((s,x)=>s+Math.max(0,x.diffCom),0);
        const descuentos = sospechosas.filter(x=>!x.grave);
        // Diferencia de comisión por persona: lo que recibió (monto guardado) − lo que habría recibido con el monto calculado
        const porPersona = {};
        const addP = (n,k,v)=>{ porPersona[n]=porPersona[n]||{agendo:0,atendio:0,empresa:0}; porPersona[n][k]+=v; };
        for (const x of sospechosas) {
          const d = Math.max(0,x.saved-x.totalCost) - Math.max(0,x.calc-x.totalCost);
          addP(normName((x.q.scheduler||'').trim()||EMPRESA),'agendo',d*PCT_SCHEDULER);
          addP(normName((x.q.attendant||'').trim()||EMPRESA),'atendio',d*PCT_ATTENDANT);
          addP(EMPRESA,'empresa',d*PCT_EMPRESA);
        }
        const filasPersona = Object.entries(porPersona).map(([name,v])=>({name,...v,total:v.agendo+v.atendio+v.empresa}))
          .filter(r=>Math.round(r.total)!==0).sort((a,b)=>a.total-b.total);
        const sgn = (v)=>{ const r=Math.round(v); return (r<0?'−':r>0?'+':'')+'$'+fmtCLP(Math.abs(r)); };
        const col = (v)=>Math.round(v)<0?'var(--danger)':Math.round(v)>0?'#22c55e':'var(--ink-mute)';
        return (
          <div className="chart-card" style={{marginBottom:8,border:'1px solid rgba(var(--accent-rgb),.4)'}}>
            <div className="chart-head">
              <h3>Ventas <em>con monto editado</em></h3>
              <span className="eyebrow" style={{color:'var(--gold-2)'}}>{sospechosas.length}</span>
            </div>
            <div style={{padding:'4px 12px 12px'}}>
              <div style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)',marginBottom:8,lineHeight:1.4}}>
                El total guardado no coincide con el calculado según precios y gramos.
                {graves.length>0 && <> <b style={{color:'var(--danger)'}}>{graves.length} probable{graves.length>1?'s':''} error{graves.length>1?'es':''}</b> · comisiones del equipo afectadas ≈ <b style={{color:'var(--danger)'}}>${fmtCLP(Math.round(comPerdida))}</b>.</>}
                {' '}Los descuentos pueden ser legítimos: verifica con lo que pagó el cliente.
              </div>
              {filasPersona.length>0 && (
                <div style={{margin:'4px 0 10px',padding:'8px 10px',borderRadius:8,background:'var(--bg-2)',border:'1px solid var(--line)'}}>
                  <div style={{fontFamily:'var(--mono)',fontSize:10,fontWeight:700,color:'var(--ink)',marginBottom:2}}>Diferencia de comisiones por persona</div>
                  <div style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)',marginBottom:6,lineHeight:1.4}}>
                    Recibido con el monto guardado vs. lo que habría recibido con el monto calculado. Negativo = recibió menos. Solo corresponde ajustar si el cliente realmente pagó el monto calculado.
                  </div>
                  <div style={{display:'grid',gridTemplateColumns:'1fr auto auto auto auto',gap:'4px 10px',fontFamily:'var(--mono)',fontSize:10,alignItems:'baseline'}}>
                    <span style={{color:'var(--ink-mute)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase'}}>Persona</span>
                    <span style={{color:'var(--ink-mute)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',textAlign:'right'}}>Agendó</span>
                    <span style={{color:'var(--ink-mute)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',textAlign:'right'}}>Atendió</span>
                    <span style={{color:'var(--ink-mute)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',textAlign:'right'}}>Empresa</span>
                    <span style={{color:'var(--ink-mute)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',textAlign:'right'}}>Total</span>
                    {filasPersona.map(r=>(
                      <React.Fragment key={r.name}>
                        <span style={{color:'var(--ink)',fontWeight:700}}>{r.name}</span>
                        <span style={{textAlign:'right',color:col(r.agendo)}}>{Math.round(r.agendo)?sgn(r.agendo):'—'}</span>
                        <span style={{textAlign:'right',color:col(r.atendio)}}>{Math.round(r.atendio)?sgn(r.atendio):'—'}</span>
                        <span style={{textAlign:'right',color:col(r.empresa)}}>{Math.round(r.empresa)?sgn(r.empresa):'—'}</span>
                        <span style={{textAlign:'right',color:col(r.total),fontWeight:700}}>{sgn(r.total)}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
              {isAdmin && descuentos.length>0 && (
                <button onClick={async()=>{
                  if(!confirm(`¿Marcar las ${descuentos.length} ventas con descuento/sobreprecio como correctas?\n\nSe mantiene el monto guardado (lo que pagó el cliente) y se quitan de esta lista. Las marcadas en rojo no se tocan.`)) return;
                  await onFixFields(descuentos.map(x=>({ q:x.q, patch:{ montoRevisado:true } })));
                }} style={{width:'100%',marginBottom:8,fontFamily:'var(--mono)',fontSize:10,padding:'7px 8px',borderRadius:6,border:'1px solid var(--line)',background:'transparent',color:'var(--ink)',cursor:'pointer'}}>
                  ✓ Todas las {descuentos.length} con descuento están bien
                </button>
              )}
              {isAdmin && (
                <button onClick={async()=>{
                  const totalDif = sospechosas.reduce((s,x)=>s+(x.calc-x.saved),0);
                  if(!confirm(`¿Corregir las ${sospechosas.length} ventas al monto CALCULADO?\n\nDiferencia total en ventas: ${totalDif<0?'−':'+'}$${fmtCLP(Math.abs(totalDif))}\n\nSe actualizan total, utilidad y comisiones. El monto anterior queda respaldado en cada venta.\n\nHazlo solo si los clientes pagaron el precio calculado.`)) return;
                  const now = Date.now();
                  await onFixFields(sospechosas.map(x=>({ q:x.q, patch:{ total:x.calc, profit:x.calc-x.totalCost, montoRevisado:true, totalAnterior:Number(x.q.total)||0, montoCorregidoAt:now } })));
                }} style={{width:'100%',marginBottom:8,fontFamily:'var(--mono)',fontSize:10,fontWeight:700,padding:'7px 8px',borderRadius:6,border:'1px solid var(--gold-2)',background:'rgba(var(--accent-rgb),.12)',color:'var(--gold-2)',cursor:'pointer'}}>
                  ⟳ Corregir las {sospechosas.length} al monto calculado
                </button>
              )}
              {sospechosas.map(x=>(
                <div key={x.q.id||x.q.at} style={{padding:'8px 0',borderBottom:'1px solid var(--line)'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8}}>
                    <div style={{minWidth:0}}>
                      <div style={{fontFamily:'var(--mono)',fontSize:12,fontWeight:700,color:'var(--ink)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{x.q.client||'Sin nombre'}</div>
                      <div style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)',marginTop:2}}>{fmtRelDate(x.q.at)} · guardado ${fmtCLP(x.saved)} · calculado ${fmtCLP(x.calc)}</div>
                      <div style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)',marginTop:2}}>Agendó {x.q.scheduler||'—'} · Atendió {x.q.attendant||'—'} · Pago {x.q.pago||'—'}</div>
                      {x.q.userName && <div style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--gold-2)',marginTop:2}}>Registró: {x.q.userName}</div>}
                    </div>
                    <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:4,flexShrink:0}}>
                      <span style={{fontFamily:'var(--mono)',fontSize:9,fontWeight:700,whiteSpace:'nowrap',borderRadius:4,padding:'2px 6px',
                        color:x.grave?'var(--danger)':'var(--gold-2)',background:x.grave?'rgba(239,68,68,.12)':'rgba(var(--accent-rgb),.12)',border:`1px solid ${x.grave?'rgba(239,68,68,.3)':'rgba(var(--accent-rgb),.3)'}`}}>{x.tipo}</span>
                      {Math.round(x.diffCom)!==0 && <span style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)'}} title="Comisión equipo (agendó + atendió) vs. monto calculado">com. {x.diffCom>0?'−':'+'}${fmtCLP(Math.abs(Math.round(x.diffCom)))}</span>}
                    </div>
                  </div>
                  {isAdmin && (
                    <div style={{display:'flex',gap:6,marginTop:6,justifyContent:'flex-end'}}>
                      <button onClick={()=>onFixTotal(x.q,{revisado:true})} style={{fontFamily:'var(--mono)',fontSize:10,padding:'4px 8px',borderRadius:6,border:'1px solid var(--line)',background:'transparent',color:'var(--ink-mute)',cursor:'pointer'}}>Está bien</button>
                      <button onClick={()=>onFixTotal(x.q,{sugerido:x.calc,totalCost:x.totalCost})} style={{fontFamily:'var(--mono)',fontSize:10,padding:'4px 8px',borderRadius:6,border:'1px solid var(--gold-2)',background:'transparent',color:'var(--gold-2)',cursor:'pointer'}}>Corregir monto</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* ── ventas con datos incompletos ── */}
      {(()=>{
        const incompletas = periodQuotes.filter(q =>
          !(q.pago||'').trim() || !(q.scheduler||'').trim() || !(q.attendant||'').trim()
        );
        if (incompletas.length === 0) return null;
        return (
          <div className="chart-card" style={{marginBottom:8,border:'1px solid rgba(239,68,68,.35)'}}>
            <div className="chart-head">
              <h3>Ventas <em>con datos incompletos</em></h3>
              <span className="eyebrow" style={{color:'var(--danger)'}}>{incompletas.length}</span>
            </div>
            <div style={{padding:'4px 12px 12px'}}>
              <div style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)',marginBottom:8,lineHeight:1.4}}>
                Estas ventas descuadran el balance. {isAdmin ? 'Elige la persona en cada venta y se guarda al instante.' : 'Pide a un administrador que las complete.'}
              </div>
              {isAdmin && (()=>{
                const sinPago = incompletas.filter(q=>!(q.pago||'').trim());
                const conRegistro = sinPago.filter(q=>TEAM.includes(normName((q.userName||'').trim())));
                if (sinPago.length===0) return null;
                const bulk = async (getName, label) => {
                  const items = sinPago.map(q=>({q,name:getName(q)})).filter(x=>x.name);
                  if (!items.length) return;
                  if (!confirm(`¿Asignar Pago ${label} a ${items.length} venta${items.length>1?'s':''}?`)) return;
                  await onFixFields(items.map(x=>({ q:x.q, patch:{ pago:x.name } })));
                };
                return (
                  <div style={{display:'flex',flexWrap:'wrap',gap:6,alignItems:'center',padding:'8px',marginBottom:6,borderRadius:8,background:'rgba(239,68,68,.06)',border:'1px dashed rgba(239,68,68,.3)'}}>
                    <span style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink)',fontWeight:700}}>Pago de las {sinPago.length}:</span>
                    {conRegistro.length>0 && (
                      <button onClick={()=>bulk(q=>{ const n=normName((q.userName||'').trim()); return TEAM.includes(n)?n:''; }, '= quien la registró')}
                        style={{fontFamily:'var(--mono)',fontSize:10,padding:'4px 8px',borderRadius:6,border:'1px solid var(--gold-2)',background:'transparent',color:'var(--gold-2)',cursor:'pointer'}}>
                        = quien registró ({conRegistro.length})
                      </button>
                    )}
                    <select value="" onChange={e=>{ const n=e.target.value; if(n) bulk(()=>n, `a ${n}`); }}
                      style={{fontFamily:'var(--mono)',fontSize:10,padding:'4px 6px',borderRadius:6,border:'1px solid var(--line)',background:'var(--bg-2)',color:'var(--ink)'}}>
                      <option value="">Todas a…</option>
                      {TEAM.map(n=><option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                );
              })()}
              {incompletas.map(q=>{
                const faltan=[];
                if(!(q.pago||'').trim()) faltan.push('Pago');
                if(!(q.scheduler||'').trim()) faltan.push('Agendó');
                if(!(q.attendant||'').trim()) faltan.push('Atendió');
                return (
                  <div key={q.id||q.at} style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,padding:'8px 0',borderBottom:'1px solid var(--line)'}}>
                    <div style={{minWidth:0}}>
                      <div style={{fontFamily:'var(--mono)',fontSize:12,fontWeight:700,color:'var(--ink)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{q.client||'Sin nombre'}</div>
                      <div style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)',marginTop:2}}>{fmtRelDate(q.at)} · ${fmtCLP(q.total||0)}</div>
                      {q.userName && <div style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--gold-2)',marginTop:2}}>Registró: {q.userName}</div>}
                    </div>
                    <div style={{display:'flex',flexDirection:'column',gap:4,flexShrink:0,alignItems:'flex-end'}}>
                      {faltan.map(f=>{
                        const field = f==='Pago'?'pago':f==='Agendó'?'scheduler':'attendant';
                        if (!isAdmin) return (
                          <span key={f} style={{fontFamily:'var(--mono)',fontSize:9,fontWeight:700,color:'var(--danger)',background:'rgba(239,68,68,.12)',border:'1px solid rgba(239,68,68,.3)',borderRadius:4,padding:'2px 6px',whiteSpace:'nowrap'}}>Falta {f}</span>
                        );
                        return (
                          <select key={f} value="" onChange={e=>{ const n=e.target.value; if(n) onFixFields([{ q, patch:{ [field]:n } }]); }}
                            style={{fontFamily:'var(--mono)',fontSize:10,fontWeight:700,color:'var(--danger)',background:'rgba(239,68,68,.12)',border:'1px solid rgba(239,68,68,.4)',borderRadius:6,padding:'4px 6px',maxWidth:130}}>
                            <option value="">Falta {f} ▾</option>
                            {TEAM.map(n=><option key={n} value={n}>{n}</option>)}
                          </select>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* ── ventas por categoría de producto — período activo ── */}
      {periodQuotes.length>0&&(()=>{
        // Valor de cada línea según su precio; luego se ajusta al total realmente cobrado
        // de la venta (descuentos o montos editados), para que la suma cuadre con las ventas.
        const rows={};
        const add=(key,name,emoji)=>rows[key]||(rows[key]={key,name,emoji,value:0,grams:0,sales:new Set()});
        CATEGORY_ORDER.forEach(k=>{ const nm=String(prices?.[k]?.name||DEFAULT_PRICES[k].name); add(k,nm,''); });
        add(LOTE_KEY,'Lotes 📦',''); add(INSUMO_KEY,'Insumos 🔩','');
        let totalVendido=0;
        for(const q of periodQuotes){
          const parts=[];
          for(const l of(q.lines||[])){
            if(l.isGift) continue;
            if(l.category===INSUMO_KEY){
              const v=(l.insumoValor!==undefined&&l.insumoValor!==null&&l.insumoValor!=='')?Number(l.insumoValor):(Number(l.insumoCost)||0);
              parts.push({key:INSUMO_KEY,v:Number(v)||0,g:0});
            } else if(l.category===LOTE_KEY){
              const g=Object.values(l.loteGramsMap||{}).reduce((s,x)=>s+(Number(x)||0),0)||(Number(l.grams)||0);
              parts.push({key:LOTE_KEY,v:Number(l.lotePrice)||0,g});
            } else if(rows[l.category]){
              const g=Number(l.grams)||0;
              parts.push({key:l.category,v:g*regularLinePrice(q,l),g});
            }
          }
          const sum=parts.reduce((s,p)=>s+p.v,0);
          const qt=Number(q.total)||0;
          const f=sum>0?qt/sum:0;
          totalVendido+=qt;
          for(const p of parts){
            const r=rows[p.key];
            r.value+=p.v*f; r.grams+=p.g;
            if(p.v>0||p.g>0) r.sales.add(q.id||q.at);
          }
        }
        const list=Object.values(rows).filter(r=>r.value>0||r.grams>0).sort((x,y)=>y.value-x.value);
        if(!list.length) return null;
        const maxV=Math.max(...list.map(r=>r.value),1);
        const sumV=list.reduce((s,r)=>s+r.value,0);
        const fmtG=g=>`${(Math.round(g*10)/10).toLocaleString('es-CL')} g`;
        const CPAL=['#c9a84c','#38bdf8','#4ade80','#f472b6','#a78bfa','#fb923c','#2dd4bf','#94a3b8','#e879f9'];
        return (
          <div className="chart-card" style={{marginBottom:8}}>
            <div className="chart-head"><h3>Ventas <em>por categoría</em></h3><span className="eyebrow">{activeLabel}</span></div>
            <div style={{padding:'8px 0 8px'}}>
              {list.map((r,i)=>{
                const color=CPAL[i%CPAL.length];
                const raw=sumV?r.value/sumV*100:0;
                const pct=raw>0&&raw<1?'<1':Math.round(raw);
                const ppg=r.grams>0&&r.key!==INSUMO_KEY?r.value/r.grams:0;
                return (
                  <div key={r.key} style={{padding:'9px 16px',borderBottom:'1px solid var(--line)'}}>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:8,marginBottom:4}}>
                      <span style={{fontFamily:'var(--mono)',fontSize:12.5,fontWeight:700,color:'var(--ink)',minWidth:0}}>{r.name}</span>
                      <div style={{display:'flex',alignItems:'baseline',gap:6,whiteSpace:'nowrap'}}>
                        <span style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)'}}>{pct}%</span>
                        <span style={{fontFamily:'var(--mono)',fontSize:14,fontWeight:700,color}}>{fmt$(r.value)}</span>
                      </div>
                    </div>
                    <div style={{height:5,borderRadius:3,background:'var(--line)',overflow:'hidden'}}>
                      <div style={{height:'100%',width:`${Math.round(r.value/maxV*100)}%`,background:color,borderRadius:3,transition:'width .4s'}}/>
                    </div>
                    <div style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-dim)',marginTop:4}}>
                      {r.key!==INSUMO_KEY&&<>{fmtG(r.grams)} · </>}{r.sales.size} {r.sales.size===1?'venta':'ventas'}{ppg>0&&<> · promedio ${fmtCLP(Math.round(ppg))}/g</>}
                    </div>
                  </div>
                );
              })}
              <div style={{padding:'10px 16px 2px',display:'flex',justifyContent:'space-between',fontFamily:'var(--mono)',fontSize:12}}>
                <span style={{color:'var(--ink-mute)'}}>Total vendido</span>
                <span style={{fontWeight:800,color:'var(--ink)'}}>{fmt$(totalVendido)}</span>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── ventas por monto — período activo: todos los tramos hasta la venta más alta ── */}
      {periodQuotes.length>0&&(()=>{
        const totals=periodQuotes.map(q=>Number(q.total)||0).sort((x,y)=>x-y);
        const n=totals.length;
        const max=totals[n-1], min=totals[0];
        const avg=totals.reduce((s,t)=>s+t,0)/n;
        const med=n%2?totals[(n-1)/2]:(totals[n/2-1]+totals[n/2])/2;
        // Cortes 1-2-5 (50 mil, 100 mil, 200 mil, 500 mil, 1 M, 2 M, 5 M, 10 M, …) hasta cubrir la venta más alta
        const cuts=[50000];
        while(cuts[cuts.length-1]<=max){ const c=cuts[cuts.length-1]; const e=Math.pow(10,Math.floor(Math.log10(c))); const m=c/e; cuts.push((m<2?2:m<5?5:10)*e); }
        const fmtK=v=>v>=1e6?`$${(v/1e6).toLocaleString('es-CL',{maximumFractionDigits:1})} M`:`$${fmtCLP(v)}`;
        let acum=0;
        const tramos=cuts.map((hi,i)=>{
          const lo=i?cuts[i-1]:0;
          const qs=totals.filter(t=>t>=lo&&t<hi);
          acum+=qs.length;
          return {label:i?`$${fmtCLP(lo)} a $${fmtCLP(hi-1)}`:`Menos de $${fmtCLP(hi)}`,hasta:hi,count:qs.length,sum:qs.reduce((s,t)=>s+t,0),acum};
        });
        const maxCount=Math.max(...tramos.map(r=>r.count),1);
        const pct=c=>Math.round(c/n*100);
        return (
          <div className="chart-card" style={{marginBottom:8}}>
            <div className="chart-head"><h3>Ventas <em>por monto</em></h3><span className="eyebrow">{activeLabel} · {n} {n===1?'venta':'ventas'}</span></div>
            <div style={{padding:'10px 16px 14px'}}>
              <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:6,marginBottom:12}}>
                {[['Mínima',min],['Mediana',med],['Promedio',avg],['Máxima',max]].map(([k,v])=>(
                  <div key={k} style={{padding:'7px 6px',borderRadius:8,border:'1px solid var(--line)',background:'var(--bg-2)',textAlign:'center',minWidth:0}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:8.5,color:'var(--ink-mute)',textTransform:'uppercase',letterSpacing:'.08em'}}>{k}</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:11.5,fontWeight:700,color:'var(--ink)',marginTop:2,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{fmtK(Math.round(v))}</div>
                  </div>
                ))}
              </div>
              {tramos.map(r=>(
                <div key={r.label} style={{marginBottom:9,opacity:r.count?1:.5}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:8,marginBottom:3}}>
                    <span style={{fontFamily:'var(--mono)',fontSize:11.5,fontWeight:700,color:'var(--ink)',whiteSpace:'nowrap'}}>{r.label}</span>
                    <span style={{fontFamily:'var(--mono)',fontSize:10.5,color:'var(--ink-dim)',textAlign:'right'}}>
                      <b style={{color:'var(--ink)'}}>{r.count}</b> {r.count===1?'venta':'ventas'} · {pct(r.count)}%{r.sum?` · $${fmtCLP(r.sum)}`:''}
                    </span>
                  </div>
                  <div style={{height:6,borderRadius:3,background:'var(--line)',overflow:'hidden'}}>
                    <div style={{height:'100%',width:`${Math.round(r.count/maxCount*100)}%`,background:'var(--gold-2)',borderRadius:3,transition:'width .4s'}}/>
                  </div>
                  <div style={{fontFamily:'var(--mono)',fontSize:9.5,color:'var(--ink-mute)',marginTop:2}}>
                    Hasta ${fmtCLP(r.hasta-1)}: {r.acum} {r.acum===1?'venta':'ventas'} ({pct(r.acum)}%)
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* ── ventas por persona — período activo ── */}
      {personRanking.rows.length>0&&(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Ventas <em>por persona</em></h3><span className="eyebrow">{activeLabel}</span></div>
          <div style={{padding:'10px 16px 14px'}}>
            {personRanking.rows.map((r)=>{
              const c=personColor(r.name);
              return(
              <div key={r.name} style={{marginBottom:10}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:4}}>
                  <span style={{fontFamily:'var(--mono)',fontSize:12,fontWeight:700,color:c}}>{r.name}</span>
                  <span style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--ink-dim)'}}>${fmtCLP(r.total)} · {r.count} {r.count===1?'venta':'ventas'}</span>
                </div>
                <div style={{height:6,borderRadius:3,background:'var(--line)',overflow:'hidden'}}>
                  <div style={{height:'100%',width:`${Math.round(r.total/personRanking.maxT*100)}%`,background:c,borderRadius:3,transition:'width .4s'}}/>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── comisiones por persona ── */}
      {summary.rows.length>0&&(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Comisiones <em>por persona</em></h3><span className="eyebrow">{fmt$(summary.totalComisionEquipo+summary.totalEmpresa)} total</span></div>
          <div style={{padding:'4px 0 8px'}}>
            {summary.rows.map((r,i)=>{
              const tot=summary.totalComisionEquipo+summary.totalEmpresa;
              const pct=tot?Math.round(r.comision/tot*100):0;
              const color=r.name===EMPRESA?'#a0a0a0':personColor(r.name);
              const isEmpresa=r.name===EMPRESA;
              return(
              <div key={r.name} style={{padding:'10px 16px',borderBottom:'1px solid var(--line)'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:5}}>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <span style={{width:24,height:24,borderRadius:'50%',background:`${color}22`,border:`1px solid ${color}55`,display:'inline-flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--mono)',fontSize:8,fontWeight:800,color,flexShrink:0}}>
                      {initials(r.name)}
                    </span>
                    <span style={{fontWeight:700,fontSize:14,color:'var(--ink-dim)'}}>{r.name}</span>
                    {isEmpresa&&<span style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)',letterSpacing:'.1em'}}>30%</span>}
                  </div>
                  <div style={{display:'flex',alignItems:'baseline',gap:6}}>
                    <span style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)'}}>{pct}%</span>
                    <span style={{fontFamily:'var(--mono)',fontSize:14,fontWeight:700,color}}>{fmt$(r.comision)}</span>
                  </div>
                </div>
                <div style={{height:5,borderRadius:3,background:'var(--line)',overflow:'hidden',marginBottom:5}}>
                  <div style={{height:'100%',width:`${pct}%`,background:color,borderRadius:3}}/>
                </div>
                <div style={{display:'flex',gap:14,fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)'}}>
                  {r.agendado>0&&<span>Agendó <b style={{color:'var(--ink-dim)'}}>{fmt$(r.agendado)}</b></span>}
                  {r.atendido>0&&<span>Atendió <b style={{color:'var(--ink-dim)'}}>{fmt$(r.atendido)}</b></span>}
                  {r.empresa>0&&<span>Empresa <b style={{color:'var(--ink-dim)'}}>{fmt$(r.empresa)}</b></span>}
                </div>
              </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── ranking agendadores — periodo activo ── */}
      {agendadoresRanking.rows.length>0&&(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Agendadores <em>ranking</em></h3><span className="eyebrow">{activeLabel} · por agendas</span></div>
          <div style={{padding:'10px 16px 14px'}}>
            {agendadoresRanking.rows.map((r)=>{
              const c=personColor(r.name);
              return(
              <div key={r.name} style={{marginBottom:11}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:4}}>
                  <span style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:700,color:c}}>{r.name}</span>
                  <span style={{fontFamily:'var(--mono)',fontSize:12,color:c,fontWeight:700}}>{r.count} <span style={{fontWeight:400,color:'var(--ink-mute)',fontSize:11}}>agendas</span></span>
                </div>
                <div style={{height:6,borderRadius:3,background:'var(--line)',overflow:'hidden'}}>
                  <div style={{height:'100%',width:`${Math.round(r.count/agendadoresRanking.maxC*100)}%`,background:c,borderRadius:3,transition:'width .4s'}}/>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── mejor día / mejor hora de ventas ── */}
      {salesPattern.topDow.length>0&&(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Mejor <em>día</em> de ventas</h3><span className="eyebrow">{activeLabel}</span></div>
          <div style={{padding:'12px 16px 14px'}}>
            {salesPattern.topDow.map((d,i)=>(
              <div key={d.label} style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
                <div style={{width:28,fontFamily:'var(--mono)',fontSize:11,fontWeight:700,color:i===0?'var(--gold-2)':'var(--ink-dim)',flexShrink:0}}>{d.label}</div>
                <div style={{flex:1,height:6,borderRadius:3,background:'var(--line)',overflow:'hidden'}}>
                  <div style={{height:'100%',width:`${Math.round(d.total/salesPattern.maxDow*100)}%`,background:i===0?'var(--gold-2)':'rgba(255,255,255,.15)',borderRadius:3,transition:'width .4s'}}/>
                </div>
                <div style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)',flexShrink:0,textAlign:'right',minWidth:52}}>{d.count} {d.count===1?'venta':'ventas'}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {salesPattern.topSlot.length>0&&(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Mejor <em>hora</em> de ventas</h3><span className="eyebrow">{activeLabel}</span></div>
          <div style={{padding:'12px 16px 14px'}}>
            {salesPattern.topSlot.map((s,i)=>(
              <div key={s.label} style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
                <div style={{width:36,fontFamily:'var(--mono)',fontSize:11,fontWeight:700,color:i===0?'var(--gold-2)':'var(--ink-dim)',flexShrink:0}}>{s.label}</div>
                <div style={{flex:1,height:6,borderRadius:3,background:'var(--line)',overflow:'hidden'}}>
                  <div style={{height:'100%',width:`${Math.round(s.total/salesPattern.maxSlot*100)}%`,background:i===0?'var(--gold-2)':'rgba(255,255,255,.15)',borderRadius:3,transition:'width .4s'}}/>
                </div>
                <div style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)',flexShrink:0,textAlign:'right',minWidth:52}}>{s.count} {s.count===1?'venta':'ventas'}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── análisis de regalos ── */}
      {giftStats.count>0&&(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Análisis <em>de regalos</em></h3><span className="eyebrow">{activeLabel}</span></div>
          <div style={{padding:'8px 12px 12px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
            <div style={{background:'var(--bg-2)',borderRadius:12,padding:'11px 13px',border:'1px solid var(--line)'}}>
              <div style={{fontSize:9,fontFamily:'var(--mono)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--ink-mute)',marginBottom:5}}>🎁 Ítems regalados</div>
              <div style={{fontSize:20,fontWeight:800,color:'var(--gold-2)',fontFamily:'var(--mono)',marginBottom:3}}>{giftStats.count}</div>
              <div style={{fontSize:10,fontFamily:'var(--mono)',color:'var(--ink-mute)'}}>{giftStats.quotes} {giftStats.quotes===1?'venta':'ventas'} con regalo</div>
            </div>
            <div style={{background:'var(--bg-2)',borderRadius:12,padding:'11px 13px',border:'1px solid var(--line)'}}>
              <div style={{fontSize:9,fontFamily:'var(--mono)',letterSpacing:'.12em',textTransform:'uppercase',color:'var(--ink-mute)',marginBottom:5}}>💸 Valor regalado</div>
              <div style={{fontSize:16,fontWeight:800,color:'var(--danger,#f87171)',fontFamily:'var(--mono)',marginBottom:3}}>${fmtCLP(giftStats.value)}</div>
              <div style={{fontSize:10,fontFamily:'var(--mono)',color:'var(--ink-mute)'}}>precio de venta</div>
            </div>
          </div>
          {(giftStats.joyeriaVal>0||giftStats.insumoVal>0)&&(
            <div style={{padding:'0 16px 14px',display:'flex',flexDirection:'column',gap:6}}>
              {giftStats.joyeriaVal>0&&(
                <div style={{display:'flex',justifyContent:'space-between',fontFamily:'var(--mono)',fontSize:12,padding:'6px 10px',background:'var(--bg-2)',borderRadius:8,border:'1px solid var(--line)'}}>
                  <span style={{color:'var(--ink-dim)'}}>💍 Joyería</span>
                  <span style={{color:'var(--gold-2)',fontWeight:700}}>${fmtCLP(giftStats.joyeriaVal)}</span>
                </div>
              )}
              {giftStats.insumoVal>0&&(
                <div style={{display:'flex',justifyContent:'space-between',fontFamily:'var(--mono)',fontSize:12,padding:'6px 10px',background:'var(--bg-2)',borderRadius:8,border:'1px solid var(--line)'}}>
                  <span style={{color:'var(--ink-dim)'}}>🔩 Insumos</span>
                  <span style={{color:'#f472b6',fontWeight:700}}>${fmtCLP(giftStats.insumoVal)}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ── tabla comparativa por producto ── */}
      {productStats.length>0&&(()=>{
        const CAT_COLORS={cadena:'#c9a84c',micro:'#6ee7b7',italiana:'#f4a380',gf18k:'#fb923c',insumos:'#f472b6'};
        const sorted=[...productStats].sort((a,b)=>b.revenue-a.revenue);
        const fmt$=v=>`$${fmtCLP(Math.round(v))}`;
        const totRev=productStats.reduce((s,d)=>s+d.revenue,0);
        const totCnt=productStats.reduce((s,d)=>s+d.count,0);
        return(
        <div className="chart-card" style={{overflow:'hidden'}}>
          <div className="chart-head" style={{cursor:onGotoCharts?'pointer':undefined}} onClick={onGotoCharts}>
            <h3>Tabla <em>comparativa</em></h3>
            {onGotoCharts&&<span style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)'}}>→ 📊</span>}
          </div>
          {/* product cards */}
          <div style={{padding:'8px 10px 4px',display:'flex',flexDirection:'column',gap:6}}>
            {sorted.map(d=>{
              const c=CAT_COLORS[d.key]||'var(--ink-dim)';
              const barW=totRev>0?Math.round(d.revenue/totRev*100):0;
              return(
              <div key={d.key} style={{border:'1px solid var(--line)',borderRadius:12,overflow:'hidden',background:'var(--bg-2)'}}>
                {/* nombre + barra */}
                <div style={{padding:'10px 12px 8px'}}>
                  <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:6}}>
                    <div style={{display:'flex',alignItems:'center',gap:8}}>
                      <span style={{fontSize:18,lineHeight:1}}>{d.emoji}</span>
                      <span style={{fontFamily:'var(--mono)',fontSize:14,fontWeight:700,color:c}}>{d.name}</span>
                    </div>
                    <span style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:800,color:c}}>{d.pct}%</span>
                  </div>
                  <div style={{height:4,borderRadius:2,background:'var(--line)',overflow:'hidden'}}>
                    <div style={{height:'100%',width:`${barW}%`,background:c,borderRadius:2,transition:'width .4s'}}/>
                  </div>
                </div>
                {/* stats row */}
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',borderTop:'1px solid var(--line)'}}>
                  <div style={{padding:'7px 10px',textAlign:'center',borderRight:'1px solid var(--line)'}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-mute)',marginBottom:3}}>Ventas</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:14,fontWeight:700,color:'var(--ink-dim)'}}>{d.count}</div>
                  </div>
                  <div style={{padding:'7px 10px',textAlign:'center',borderRight:'1px solid var(--line)'}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-mute)',marginBottom:3}}>G / Uni</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:700,color:'var(--ink-dim)'}}>{d.isInsumo?`${d.grams} un.`:`${d.grams}g`}</div>
                  </div>
                  <div style={{padding:'7px 10px',textAlign:'center',background:`${c}0d`}}>
                    <div style={{fontFamily:'var(--mono)',fontSize:8,letterSpacing:'.1em',textTransform:'uppercase',color:'var(--ink-mute)',marginBottom:3}}>Ingresos</div>
                    <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:800,color:c}}>{d.revenue>0?fmt$(d.revenue):'—'}</div>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
          {/* total footer */}
          <div style={{margin:'4px 10px 10px',borderRadius:10,background:'var(--bg-2)',border:'1px solid var(--line)',overflow:'hidden'}}>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',borderBottom:'1px solid var(--line)'}}>
              {[
                {label:'Total ventas',val:String(totCnt)},
                {label:'Productos',  val:String(productStats.length)},
                {label:'Total ingresos',val:totRev>0?fmt$(totRev):'—'},
              ].map(({label,val},i)=>(
                <div key={label} style={{padding:'8px 10px',textAlign:'center',borderRight:i<2?'1px solid var(--line)':'none'}}>
                  <div style={{fontFamily:'var(--mono)',fontSize:8,color:'var(--ink-mute)',textTransform:'uppercase',letterSpacing:'.08em',marginBottom:3}}>{label}</div>
                  <div style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:800,color:'var(--gold-2)'}}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{padding:'6px 12px',display:'flex',alignItems:'center',justifyContent:'center'}}>
              <span style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)'}}>100% de los ingresos del período</span>
            </div>
          </div>
        </div>
        );
      })()}

      {/* ── ventas colapsables + CSV ── */}
      <div className="chart-card">
        <div className="chart-head" style={{cursor:'pointer'}} onClick={()=>setSalesOpen(o=>!o)}>
          <h3>Ventas <em>del {periodName.toLowerCase()}</em></h3>
          <div style={{display:'flex',alignItems:'center',gap:10}}>
            <button onClick={e=>{e.stopPropagation();exportCSV();}} disabled={periodQuotes.length===0}
              style={{fontFamily:'var(--mono)',fontSize:9,letterSpacing:'.1em',padding:'3px 8px',borderRadius:6,border:'1px solid var(--line)',background:'transparent',color:'var(--ink-mute)',cursor:'pointer',textTransform:'uppercase'}}>
              CSV
            </button>
            <span className="eyebrow">{periodQuotes.length}</span>
            <span style={{color:'var(--ink-mute)',fontSize:12,transition:'transform .2s',display:'inline-block',transform:salesOpen?'rotate(180deg)':'rotate(0deg)'}}>▼</span>
          </div>
        </div>
        {salesOpen&&(periodQuotes.length===0?(
          <div className="empty" style={{padding:'20px 0'}}>
            <div className="diamond"/>
            <p>No hay ventas concretadas en este período</p>
          </div>
        ):(
          <SalesList quotes={periodQuotes} prices={prices}/>
        ))}
      </div>

    </div>
  );
}







/* ═══════════════════════════════════════
   PRICES TAB
   components/PricesTab.js
═══════════════════════════════════════ */

// ---------- Prices Tab ----------
function PricesTab({ prices }){
  return (
    <div className="fade-in">
      <div className="card">
        <div className="card-head">
          <h2>Costos <em>internos</em></h2>
        </div>
        <div className="ptable">
          {MATERIAL_COSTS.map(mat => {
            const cat = prices[mat.cats[0]];
            if (!cat) return null;
            return (
              <div className="ptable-row" key={mat.key}>
                <div className="ptable-name">
                  <span style={{fontSize:15,fontWeight:700}}>{mat.name}</span>
                  <span className="mat" style={{fontSize:10,color:'var(--ink-mute)'}}>
                    {mat.cats.map(c => DEFAULT_PRICES[c]?.name).join(' · ')}
                  </span>
                </div>
                <div className="ptable-cost">
                  <span className="cost-label">Costo Normal / g</span>
                  <span className="cost-value">${fmtCLP(cat.cost ?? 0)}</span>
                </div>
                <div className="ptable-cost" style={{borderTop:'1px solid var(--line)',paddingTop:8,marginTop:4}}>
                  <span className="cost-label" style={{color:'var(--gold-2)'}}>Costo Kilero / g</span>
                  <span className="cost-value" style={{color:'var(--gold-2)'}}>${fmtCLP(cat.costKilero ?? cat.cost ?? 0)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {costsByCategory.rows.length>0&&(
        <div className="chart-card" style={{marginBottom:8}}>
          <div className="chart-head"><h3>Costos <em>por categoría</em></h3><span className="eyebrow">{activeLabel}</span></div>
          <div style={{padding:'8px 0 8px'}}>
            {costsByCategory.rows.map((r,i)=>{
              const pct=costsByCategory.total?Math.round(r.cost/costsByCategory.total*100):0;
              const CPAL=['#c9a84c','#38bdf8','#4ade80','#f472b6','#a78bfa'];
              const color=CPAL[i%CPAL.length];
              return(
              <div key={r.name} style={{padding:'9px 16px',borderBottom:'1px solid var(--line)'}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:5}}>
                  <span style={{fontFamily:'var(--mono)',fontSize:13,fontWeight:700,color}}>{r.emoji} {r.name}</span>
                  <div style={{display:'flex',alignItems:'baseline',gap:6}}>
                    <span style={{fontFamily:'var(--mono)',fontSize:10,color:'var(--ink-mute)'}}>{pct}%</span>
                    <span style={{fontFamily:'var(--mono)',fontSize:14,fontWeight:700,color}}>{fmt$(Math.round(r.cost))}</span>
                  </div>
                </div>
                <div style={{height:5,borderRadius:3,background:'var(--line)',overflow:'hidden'}}>
                  <div style={{height:'100%',width:`${pct}%`,background:color,borderRadius:3,transition:'width .4s'}}/>
                </div>
              </div>
              );
            })}
            <div style={{padding:'10px 16px 2px',display:'flex',justifyContent:'space-between',fontFamily:'var(--mono)',fontSize:12}}>
              <span style={{color:'var(--ink-mute)'}}>Total costos</span>
              <span style={{fontWeight:800,color:'var(--ink-dim)'}}>{fmt$(Math.round(costsByCategory.total))}</span>
            </div>
          </div>
        </div>
      )}

      <div className="flourish" style={{margin:'26px 0 0'}}>
        <span>Tarifa vigente · por gramo</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   THEME PICKER
   components/ThemePicker.js
═══════════════════════════════════════ */

// ---------- Theme Picker ----------
function ThemePicker({ theme, setTheme, customTheme, setCustomTheme, onClose }){
  const update = (k, v) => setCustomTheme(c => ({ ...c, [k]: v }));
  return (
    <div className="theme-overlay" onClick={onClose}>
      <div className="theme-modal" onClick={e=>e.stopPropagation()}>
        <div className="theme-head">
          <h3>Tema</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="x" size={14}/></button>
        </div>
        <div className="theme-grid">
          {Object.entries(THEMES).map(([id, t]) => (
            <button
              key={id}
              className={"theme-chip" + (theme === id ? ' active' : '')}
              onClick={()=>setTheme(id)}
              style={{
                background: t.vars["--panel"],
                color: t.vars["--ink"],
                borderColor: theme === id ? t.vars["--gold"] : t.vars["--line"],
              }}
            >
              <div className="theme-swatches">
                <span style={{background:t.vars["--gold"]}}/>
                <span style={{background:t.vars["--gold-2"]}}/>
                <span style={{background:t.vars["--bg"]}}/>
              </div>
              <div className="theme-label">{t.icon} {t.label}</div>
            </button>
          ))}
          <button
            className={"theme-chip" + (theme === 'custom' ? ' active' : '')}
            onClick={()=>setTheme('custom')}
          >
            <div className="theme-swatches">
              <span style={{background:customTheme.accent}}/>
              <span style={{background:customTheme.panel}}/>
              <span style={{background:customTheme.bg}}/>
            </div>
            <div className="theme-label">🎨 Personalizado</div>
          </button>
        </div>
        {theme === 'custom' && (
          <div className="theme-custom">
            <div className="theme-custom-row">
              <label>Fondo</label>
              <input type="color" value={customTheme.bg} onChange={e=>update('bg', e.target.value)}/>
              <span className="theme-hex">{customTheme.bg}</span>
            </div>
            <div className="theme-custom-row">
              <label>Tarjeta</label>
              <input type="color" value={customTheme.panel} onChange={e=>update('panel', e.target.value)}/>
              <span className="theme-hex">{customTheme.panel}</span>
            </div>
            <div className="theme-custom-row">
              <label>Texto</label>
              <input type="color" value={customTheme.ink} onChange={e=>update('ink', e.target.value)}/>
              <span className="theme-hex">{customTheme.ink}</span>
            </div>
            <div className="theme-custom-row">
              <label>Acento</label>
              <input type="color" value={customTheme.accent} onChange={e=>update('accent', e.target.value)}/>
              <span className="theme-hex">{customTheme.accent}</span>
            </div>
            <button className="btn ghost" style={{width:'100%',marginTop:8}} onClick={()=>setCustomTheme(DEFAULT_CUSTOM)}>
              Restablecer custom
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   TWEAKS PANEL
   components/TweaksPanel.js
═══════════════════════════════════════ */

// ---------- Tweaks (host toolbar) ----------
function TweaksPanel({ prices, setPrices, onClose }){
  const [matKey, setMatKey] = useState(MATERIAL_COSTS[0].key);
  const mat = MATERIAL_COSTS.find(m => m.key === matKey);
  const repCat = mat.cats[0];
  return (
    <div className="tweaks open">
      <div className="tweaks-head">
        <strong>◆ Tweaks</strong>
        <button className="icon-btn" onClick={onClose} style={{width:28,height:28}}><Icon name="x" size={12}/></button>
      </div>
      <div className="tweaks-body">
        <div className="tweak-row">
          <label>Material</label>
          <select value={matKey} onChange={e=>setMatKey(e.target.value)}>
            {MATERIAL_COSTS.map(m => <option key={m.key} value={m.key}>{m.name}</option>)}
          </select>
        </div>
        {['cost','costKilero'].map(field => (
          <div className="tweak-row" key={field}>
            <label>{field === 'cost' ? 'Costo Normal (CLP/g)' : 'Costo Kilero (CLP/g)'}</label>
            <input
              type="number"
              value={prices[repCat]?.[field] ?? 0}
              onChange={e => {
                const v = Number(e.target.value) || 0;
                setPrices(p => {
                  const next = { ...p };
                  mat.cats.forEach(c => { next[c] = { ...next[c], [field]: v }; });
                  return next;
                });
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════
   CHARTS TAB
   components/ChartsTab.js
═══════════════════════════════════════ */

// ---------- Charts Tab ----------
const CHART_PERIODS = [
  { key:'day',   label:'Diario'  },
  { key:'week',  label:'Semanal' },
  { key:'month', label:'Mensual' },
  { key:'year',  label:'Anual'   },
  { key:'all',   label:'Todo'    },
];

function ChartsTab({ history, prices }) {
  const [period, setPeriod] = useState('week');
  const [navOffset, setNavOffset] = useState(0);
  const getCssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  useEffect(()=>{ setNavOffset(0); },[period]);

  // Compute the date range + display label for the current period + offset
  const navRange = useMemo(()=>{
    const now=new Date();
    const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
    if(period==='all'){
      const minTs=history.filter(q=>q.concretada).reduce((m,q)=>Math.min(m,q.at||Date.now()),Date.now());
      const startY=new Date(minTs).getFullYear();
      return {start:new Date(startY,0,1),end:new Date(now.getFullYear()+1,0,1),label:'Todo el historial'};
    }
    if(period==='day'){
      const start=new Date(today.getTime()-navOffset*864e5);
      const end=new Date(start.getTime()+864e5);
      const label=navOffset===0?'Hoy':navOffset===1?'Ayer':
        start.toLocaleDateString('es-CL',{weekday:'short',day:'numeric',month:'short'}).replace(/\./g,'');
      return {start,end,label};
    }
    if(period==='week'){
      const dow=today.getDay()||7;
      const thisMon=new Date(today.getTime()-(dow-1)*864e5);
      const start=new Date(thisMon.getTime()-navOffset*7*864e5);
      const end=new Date(start.getTime()+7*864e5);
      const sun=new Date(end.getTime()-864e5);
      const ms=start.getMonth()===sun.getMonth();
      const fmt=d=>d.toLocaleDateString('es-CL',{day:'numeric',month:'short'}).replace(/\./g,'');
      const label=ms?`${start.getDate()} – ${sun.getDate()} ${start.toLocaleDateString('es-CL',{month:'short'}).replace(/\./g,'')}`:`${fmt(start)} – ${fmt(sun)}`;
      return {start,end,label};
    }
    if(period==='month'){
      const start=new Date(now.getFullYear(),now.getMonth()-navOffset,1);
      const end=new Date(start.getFullYear(),start.getMonth()+1,1);
      const l=start.toLocaleDateString('es-CL',{month:'long',year:'numeric'});
      return {start,end,label:l.charAt(0).toUpperCase()+l.slice(1)};
    }
    const y=now.getFullYear()-navOffset;
    return {start:new Date(y,0,1),end:new Date(y+1,0,1),label:String(y)};
  },[period,navOffset]);

  const timeData = useMemo(()=>{
    const {start,end}=navRange;
    const buckets=[];
    if(period==='all'){
      for(let y=start.getFullYear();y<=end.getFullYear();y++){
        const s=new Date(y,0,1).getTime(),e=new Date(y+1,0,1).getTime();
        buckets.push({key:String(y),label:String(y),start:s,end:e,total:0,ganancia:0,count:0});
      }
    }else if(period==='day'){
      for(let h=0;h<24;h+=2){
        const s=start.getTime()+h*3600000;
        buckets.push({key:String(h),label:`${String(h).padStart(2,'0')}h`,start:s,end:s+7200000,total:0,ganancia:0,count:0});
      }
    }else if(period==='week'){
      const DAYS=['LUN','MAR','MIÉ','JUE','VIE','SÁB','DOM'];
      for(let d=0;d<7;d++){
        const s=start.getTime()+d*864e5;
        buckets.push({key:String(d),label:DAYS[d],start:s,end:s+864e5,total:0,ganancia:0,count:0});
      }
    }else if(period==='month'){
      const cur=new Date(start),endMs=end.getTime();
      while(cur.getTime()<endMs){
        const s=cur.getTime();
        const e=new Date(cur.getFullYear(),cur.getMonth(),cur.getDate()+1).getTime();
        buckets.push({key:String(cur.getDate()),label:String(cur.getDate()),start:s,end:e,total:0,ganancia:0,count:0});
        cur.setDate(cur.getDate()+1);
      }
    }else{
      const MONTHS=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
      const y=start.getFullYear();
      for(let m=0;m<12;m++){
        const s=new Date(y,m,1).getTime(),e=new Date(y,m+1,1).getTime();
        buckets.push({key:String(m),label:MONTHS[m],start:s,end:e,total:0,ganancia:0,count:0});
      }
    }
    for(const q of history){
      if(!q.concretada) continue;
      const at=q.at;
      for(const b of buckets){
        if(at>=b.start&&at<b.end){
          b.total+=Number(q.total)||0;
          b.ganancia+=quoteCostAndProfit(q,prices).profit;
          b.count++;break;
        }
      }
    }
    return buckets;
  },[navRange,period,history,prices]);

  const visibleSales = useMemo(()=>{
    const startMs=navRange.start.getTime(),endMs=navRange.end.getTime();
    return history.filter(q=>q.concretada&&q.at>=startMs&&q.at<endMs);
  },[navRange,history]);

  const groupedTimeData = useMemo(()=>{
    if(period!=='month'||timeData.length<=7) return timeData;
    const weeks=[];
    for(let i=0;i<timeData.length;i+=7){
      const chunk=timeData.slice(i,Math.min(i+7,timeData.length));
      weeks.push({key:chunk[0].key,label:chunk.length>1?`${chunk[0].label}-${chunk[chunk.length-1].label}`:chunk[0].label,start:chunk[0].start,end:chunk[chunk.length-1].end,total:chunk.reduce((s,b)=>s+b.total,0),ganancia:chunk.reduce((s,b)=>s+b.ganancia,0),count:chunk.reduce((s,b)=>s+b.count,0)});
    }
    return weeks;
  },[period,timeData]);

  // Patrón histórico sobre TODOS los datos
  const personData = useMemo(()=>{
    const totals={};
    const inc=(name,field,val)=>{ if(!totals[name]) totals[name]={agendado:0,atendido:0,empresa:0}; totals[name][field]+=val; };
    for(const q of visibleSales){
      const base=Math.max(0,quoteCostAndProfit(q,prices).profit);
      const sched=normName((q.scheduler||'').trim()||EMPRESA),att=normName((q.attendant||'').trim()||EMPRESA);
      inc(sched,'agendado', base*PCT_SCHEDULER);
      inc(att,  'atendido', base*PCT_ATTENDANT);
      inc(EMPRESA,'empresa', base*PCT_EMPRESA);
    }
    return Object.entries(totals)
      .map(([name,v])=>({name,agendado:Math.round(v.agendado),atendido:Math.round(v.atendido),empresa:Math.round(v.empresa||0),value:Math.round(v.agendado+v.atendido+(v.empresa||0))}))
      .filter(x=>x.value>0).sort((a,b)=>b.value-a.value);
  },[visibleSales,prices]);

  const gramsData = useMemo(()=>{
    const CAT_TO_GROUP={
      collar_pulsera_mujer_925:'cadena',collar_pulsera_hombre_925:'cadena',
      collar_pulsera_micro:'micro',aros_colgantes_925:'micro',anillos_925:'micro',
      italiana_925:'italiana',gf_18k:'gf18k',
    };
    const GROUPS={cadena:{name:'Cadena 🔗',g:0},micro:{name:'Micro 💎',g:0},italiana:{name:'Italiana 🇮🇹',g:0},gf18k:{name:'GF 18K ☀️',g:0}};
    for(const q of visibleSales){
      for(const l of(q.lines||[])){
        if(l.category===INSUMO_KEY) continue;
        if(l.category===LOTE_KEY){
          const gm=l.loteGramsMap||{};
          for(const k of['cadena','micro','italiana','gf18k']) if(GROUPS[k]) GROUPS[k].g+=(Number(gm[k])||0);
        } else {
          const grp=CAT_TO_GROUP[l.category];
          if(grp) GROUPS[grp].g+=Number(l.grams)||0;
        }
      }
    }
    return Object.entries(GROUPS).map(([key,{name,g}])=>({key,name,grams:Math.round(g*10)/10})).filter(x=>x.grams>0).sort((a,b)=>b.grams-a.grams);
  },[visibleSales]);

  // KPIs desde visibleSales — se actualiza con focusKey
  const kpis = useMemo(()=>{
    let ventas=0,ganancia=0,count=0;
    for(const q of visibleSales){
      ventas+=Number(q.total)||0;
      ganancia+=quoteCostAndProfit(q,prices).profit;
      count++;
    }
    const margen=ventas>0?Math.round(ganancia/ventas*100):0;
    return {ventas,count,ganancia,margen};
  },[visibleSales,prices]);

  // Tendencia mensual — últimos 12 meses
  // Vendedores — mismo período que el filtro activo
  const vendedoresMonthly = useMemo(()=>{
    const labels=groupedTimeData.map(b=>b.label);
    const byP={};
    for(const q of visibleSales){
      const bIdx=groupedTimeData.findIndex(b=>q.at>=b.start&&q.at<b.end); if(bIdx<0) continue;
      const k=normName((q.attendant||'').trim()||EMPRESA);
      if(!byP[k]) byP[k]={name:k,vals:Array(groupedTimeData.length).fill(0)};
      byP[k].vals[bIdx]+=Number(q.total)||0;
    }
    const series=Object.values(byP).sort((a,b)=>b.vals.reduce((s,v)=>s+v,0)-a.vals.reduce((s,v)=>s+v,0)).map((p)=>({...p,color:personColor(p.name)}));
    return {labels,series};
  },[groupedTimeData,visibleSales]);

  const agendadoresMonthly = useMemo(()=>{
    const labels=groupedTimeData.map(b=>b.label);
    const byP={};
    for(const q of visibleSales){
      const bIdx=groupedTimeData.findIndex(b=>q.at>=b.start&&q.at<b.end); if(bIdx<0) continue;
      const k=normName((q.scheduler||'').trim()||EMPRESA);
      if(!byP[k]) byP[k]={name:k,vals:Array(groupedTimeData.length).fill(0)};
      byP[k].vals[bIdx]++;
    }
    const series=Object.values(byP).sort((a,b)=>b.vals.reduce((s,v)=>s+v,0)-a.vals.reduce((s,v)=>s+v,0)).map((p)=>({...p,color:personColor(p.name)}));
    return {labels,series};
  },[groupedTimeData,visibleSales]);

  // Mix de ingresos por categoría — período activo
  const mixData = useMemo(()=>{
    const catToGroup={collar_pulsera_mujer_925:'cadena',collar_pulsera_hombre_925:'cadena',collar_pulsera_micro:'micro',aros_colgantes_925:'micro',anillos_925:'micro',italiana_925:'italiana',gf_18k:'gf18k'};
    const buckets=groupedTimeData.map(b=>({...b,cadena:0,micro:0,italiana:0,gf18k:0,insumos:0,total:0}));
    for(const q of visibleSales){
      const bIdx=buckets.findIndex(b=>q.at>=b.start&&q.at<b.end); if(bIdx<0) continue;
      for(const l of(q.lines||[])){
        if(l.isGift) continue;
        if(l.category===INSUMO_KEY){
          const val=(l.insumoValor!==undefined&&l.insumoValor!==null&&l.insumoValor!=='')?Number(l.insumoValor):(Number(l.insumoCost)||0);
          const qty=Number(l.insumoQty)||1;
          buckets[bIdx].insumos+=val*qty; buckets[bIdx].total+=val*qty;
        } else {
          const grp=catToGroup[l.category]; if(!grp) continue;
          const price=regularLinePrice(q,l);
          const rev=(Number(l.grams)||0)*price;
          buckets[bIdx][grp]+=rev; buckets[bIdx].total+=rev;
        }
      }
    }
    return buckets;
  },[groupedTimeData,visibleSales,prices]);

  const salesRef=useRef(null);
  const mixRef=useRef(null);
  const vendRef=useRef(null);
  const agendRef=useRef(null);

  useEffect(()=>{
    const canvas=salesRef.current; if(!canvas) return;
    const dpr=window.devicePixelRatio||1,W=canvas.offsetWidth,H=220;
    canvas.width=W*dpr;canvas.height=H*dpr;
    const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
    const gold2=getCssVar('--gold-2'),lineC=getCssVar('--line'),inkMute=getCssVar('--ink-mute');
    ctx.clearRect(0,0,W,H);
    const pad={top:20,right:16,bottom:44,left:16},cW=W-pad.left-pad.right,cH=H-pad.top-pad.bottom;
    const n=timeData.length; if(!n) return;
    const maxVal=Math.max(...timeData.map(d=>d.total),1);
    ctx.strokeStyle=lineC;ctx.lineWidth=0.5;
    [0,.25,.5,.75,1].forEach(t=>{const y=pad.top+cH*(1-t);ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(W-pad.right,y);ctx.stroke();});
    const pt=(i,v)=>({x:pad.left+(n<2?cW/2:i/(n-1)*cW),y:pad.top+cH*(1-Math.max(0,v)/maxVal)});
    const drawSeriesLine=(vals,color,lw,fill)=>{
      const pts=vals.map((v,i)=>pt(i,v));
      if(fill){
        const grad=ctx.createLinearGradient(0,pad.top,0,pad.top+cH);
        grad.addColorStop(0,color+'33');grad.addColorStop(1,color+'00');
        ctx.beginPath();ctx.moveTo(pts[0].x,pad.top+cH);ctx.lineTo(pts[0].x,pts[0].y);
        for(let i=1;i<pts.length;i++){const cpx=(pts[i-1].x+pts[i].x)/2;ctx.bezierCurveTo(cpx,pts[i-1].y,cpx,pts[i].y,pts[i].x,pts[i].y);}
        ctx.lineTo(pts[pts.length-1].x,pad.top+cH);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
      }
      ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
      for(let i=1;i<pts.length;i++){const cpx=(pts[i-1].x+pts[i].x)/2;ctx.bezierCurveTo(cpx,pts[i-1].y,cpx,pts[i].y,pts[i].x,pts[i].y);}
      ctx.stroke();
      pts.forEach((p,i)=>{if(vals[i]>0){ctx.fillStyle=color;ctx.beginPath();ctx.arc(p.x,p.y,3,0,Math.PI*2);ctx.fill();}});
    };
    drawSeriesLine(timeData.map(d=>d.total),gold2,2,true);
    drawSeriesLine(timeData.map(d=>Math.max(0,d.ganancia)),'#4ade80',1.5,false);
    timeData.forEach((d,i)=>{
      const showLabel=n<=14||i%Math.ceil(n/14)===0||i===n-1;
      if(showLabel){const x=pad.left+(n<2?cW/2:i/(n-1)*cW);ctx.fillStyle=inkMute;ctx.font=`500 8px 'Montserrat',sans-serif`;ctx.textAlign='center';ctx.fillText(d.label.toUpperCase(),x,H-6);}
    });
    const ly=H-16;ctx.font=`500 8px 'Montserrat',sans-serif`;
    ctx.fillStyle=gold2;ctx.fillRect(pad.left,ly-7,10,7);ctx.fillStyle=inkMute;ctx.textAlign='left';ctx.fillText('Venta',pad.left+13,ly);
    ctx.fillStyle='#4ade80';ctx.fillRect(pad.left+55,ly-7,10,7);ctx.fillStyle=inkMute;ctx.fillText('Ganancia',pad.left+68,ly);
  },[timeData]);

  useEffect(()=>{
    const canvas=mixRef.current; if(!canvas) return;
    const dpr=window.devicePixelRatio||1,W=canvas.offsetWidth,H=160;
    canvas.width=W*dpr;canvas.height=H*dpr;
    const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
    const lineC=getCssVar('--line'),inkMute=getCssVar('--ink-mute');
    ctx.clearRect(0,0,W,H);
    const pad={top:16,right:16,bottom:30,left:16},cW=W-pad.left-pad.right,cH=H-pad.top-pad.bottom;
    const n=mixData.length; if(!n) return;
    const SERIES=[{k:'cadena',color:'#c9a84c'},{k:'micro',color:'#38bdf8'},{k:'italiana',color:'#4ade80'},{k:'gf18k',color:'#a78bfa'},{k:'insumos',color:'#f472b6'}];
    const allVals=mixData.flatMap(m=>SERIES.map(s=>m[s.k]||0));
    const maxVal=Math.max(...allVals,1);
    ctx.strokeStyle=lineC;ctx.lineWidth=0.5;
    [0,0.5,1].forEach(t=>{const y=pad.top+cH*(1-t);ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(W-pad.right,y);ctx.stroke();});
    const pt=(i,v)=>({x:pad.left+(n<2?cW/2:i/(n-1)*cW),y:pad.top+cH*(1-Math.max(0,v)/maxVal)});
    SERIES.forEach(({k,color})=>{
      const vals=mixData.map(m=>m[k]||0);
      if(!vals.some(v=>v>0)) return;
      const pts=vals.map((v,i)=>pt(i,v));
      const grad=ctx.createLinearGradient(0,pad.top,0,pad.top+cH);
      grad.addColorStop(0,color+'22');grad.addColorStop(1,color+'00');
      ctx.beginPath();ctx.moveTo(pts[0].x,pad.top+cH);ctx.lineTo(pts[0].x,pts[0].y);
      for(let i=1;i<pts.length;i++){const cpx=(pts[i-1].x+pts[i].x)/2;ctx.bezierCurveTo(cpx,pts[i-1].y,cpx,pts[i].y,pts[i].x,pts[i].y);}
      ctx.lineTo(pts[pts.length-1].x,pad.top+cH);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
      ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
      for(let i=1;i<pts.length;i++){const cpx=(pts[i-1].x+pts[i].x)/2;ctx.bezierCurveTo(cpx,pts[i-1].y,cpx,pts[i].y,pts[i].x,pts[i].y);}
      ctx.stroke();
      pts.forEach((p,i)=>{if(vals[i]>0){ctx.fillStyle=color;ctx.beginPath();ctx.arc(p.x,p.y,3,0,Math.PI*2);ctx.fill();}});
    });
    mixData.forEach((m,i)=>{
      const x=pad.left+(n<2?cW/2:i/(n-1)*cW);
      ctx.fillStyle=inkMute;ctx.font=`500 7px 'Montserrat',sans-serif`;ctx.textAlign='center';ctx.fillText(m.label.toUpperCase(),x,H-4);
    });
  },[mixData]);

  const drawMultiLine=(canvas,H,data,labelFn)=>{
    if(!canvas||!data.series.length) return;
    const series=data.series;
    const cols=series.length>3?2:1;
    const perCol=Math.ceil(series.length/cols);
    const legH=perCol*12+8;
    const effectiveH=Math.max(H,14+60+20+legH);
    canvas.style.height=effectiveH+'px';
    const dpr=window.devicePixelRatio||1,W=canvas.offsetWidth;
    canvas.width=W*dpr;canvas.height=effectiveH*dpr;
    const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
    const lineC=getCssVar('--line'),inkMute=getCssVar('--ink-mute');
    ctx.clearRect(0,0,W,effectiveH);
    const pad={top:14,right:16,bottom:20+legH,left:16},cW=W-pad.left-pad.right,cH=effectiveH-pad.top-pad.bottom;
    const n=data.labels.length; if(!n) return;
    const allVals=series.flatMap(s=>s.vals);
    const maxVal=Math.max(...allVals,1);
    ctx.strokeStyle=lineC;ctx.lineWidth=0.5;
    [0,0.5,1].forEach(t=>{const y=pad.top+cH*(1-t);ctx.beginPath();ctx.moveTo(pad.left,y);ctx.lineTo(W-pad.right,y);ctx.stroke();});
    const pt=(i,v)=>({x:pad.left+(n<2?cW/2:i/(n-1)*cW),y:pad.top+cH*(1-Math.max(0,v)/maxVal)});
    series.forEach(({vals,color})=>{
      const pts=vals.map((v,i)=>pt(i,v));
      const grad=ctx.createLinearGradient(0,pad.top,0,pad.top+cH);
      grad.addColorStop(0,color+'12');grad.addColorStop(1,color+'00');
      ctx.beginPath();ctx.moveTo(pts[0].x,pad.top+cH);ctx.lineTo(pts[0].x,pts[0].y);
      for(let i=1;i<pts.length;i++){const cpx=(pts[i-1].x+pts[i].x)/2;ctx.bezierCurveTo(cpx,pts[i-1].y,cpx,pts[i].y,pts[i].x,pts[i].y);}
      ctx.lineTo(pts[pts.length-1].x,pad.top+cH);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
      ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.lineCap='round';ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
      for(let i=1;i<pts.length;i++){const cpx=(pts[i-1].x+pts[i].x)/2;ctx.bezierCurveTo(cpx,pts[i-1].y,cpx,pts[i].y,pts[i].x,pts[i].y);}
      ctx.stroke();
      // dot only at peak
      const peakI=vals.indexOf(Math.max(...vals));
      if(peakI>=0&&vals[peakI]>0){ctx.fillStyle=color;ctx.beginPath();ctx.arc(pts[peakI].x,pts[peakI].y,3.5,0,Math.PI*2);ctx.fill();}
    });
    const step=n>20?Math.ceil(n/10):n>10?2:1;
    data.labels.forEach((lbl,i)=>{
      if(i%step!==0&&i!==n-1) return;
      const x=pad.left+(n<2?cW/2:i/(n-1)*cW);
      ctx.fillStyle=inkMute;ctx.font=`500 7px 'Montserrat',sans-serif`;ctx.textAlign='center';ctx.fillText(lbl.toUpperCase(),x,pad.top+cH+14);
    });
    // legend
    const colW=cW/cols;
    series.forEach(({name,color},i)=>{
      const col=Math.floor(i/perCol),row=i%perCol;
      const lx=pad.left+col*colW,ly=pad.top+cH+20+row*12;
      ctx.fillStyle=color;ctx.beginPath();ctx.arc(lx+4,ly-4,3,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=inkMute;ctx.font=`500 8px 'Montserrat',sans-serif`;ctx.textAlign='left';
      const label=labelFn?labelFn(name,i):name;
      ctx.fillText(label,lx+10,ly);
    });
  };

  useEffect(()=>{ drawMultiLine(vendRef.current,180,vendedoresMonthly,null); },[vendedoresMonthly]);
  useEffect(()=>{ drawMultiLine(agendRef.current,160,agendadoresMonthly,null); },[agendadoresMonthly]);

  const hasData=history.some(q=>q.concretada);
  return (
    <div className="fade-in">
      {/* ── period chips ── */}
      <div className="chart-period-sel" style={{marginBottom:10,flexWrap:'wrap'}}>
        {CHART_PERIODS.map(p=>(
          <button key={p.key} className={`chart-period-btn${period===p.key?' active':''}`} onClick={()=>setPeriod(p.key)}>{p.label}</button>
        ))}
      </div>
      {/* ── nav bar: arrows + label + volver (oculto en Todo) ── */}
      {period!=='all'?(
      <div className="chart-nav">
        <button className="chart-nav-btn" onClick={()=>setNavOffset(o=>o+1)}>‹</button>
        <div className="chart-nav-center">
          <div className="chart-nav-label">{navRange.label}</div>
          {navOffset>0&&<button className="chart-nav-back" onClick={()=>setNavOffset(0)}>Volver a hoy</button>}
        </div>
        <button className="chart-nav-btn" onClick={()=>setNavOffset(o=>Math.max(0,o-1))} disabled={navOffset===0}>›</button>
      </div>
      ):(
      <div className="chart-nav" style={{marginBottom:8}}>
        <div className="chart-nav-center"><div className="chart-nav-label" style={{fontSize:13}}>Todo el historial · {kpis.count} ventas</div></div>
      </div>
      )}
      {!hasData?(
        <div className="card"><div className="chart-empty"><div style={{fontSize:36,marginBottom:12}}>📊</div><p style={{margin:0,color:'var(--ink-dim)',fontWeight:600}}>Sin datos todavía</p><p style={{margin:'6px 0 0',fontSize:12,color:'var(--ink-mute)'}}>Confirma ventas desde Historial para ver tus gráficos</p></div></div>
      ):(
        <div className="charts-grid">
          <TickerBand key={period+navOffset} items={[
            {icon:'📊',label:'Ventas',value:`$${fmtCLP(kpis.ventas)}`,color:'var(--gold-2)',sub:`· ${kpis.count} venta${kpis.count!==1?'s':''}`},
            {icon:'💰',label:'Ganancia',value:`$${fmtCLP(Math.abs(Math.round(kpis.ganancia)))}`,color:kpis.ganancia>=0?'#4ade80':'var(--danger)',sub:'neta'},
            {icon:'📈',label:'Margen',value:`${kpis.margen}%`,color:kpis.margen>=30?'#4ade80':kpis.margen>=15?'var(--gold-2)':'var(--danger)',sub:'bruto'},
            {icon:'💸',label:'Costos',value:`$${fmtCLP(Math.round(kpis.ventas-kpis.ganancia))}`,color:'var(--ink-dim)'},
          ]}/>
          <div className="chart-card">
            <div className="chart-head">
              <h3>Venta <em>vs</em> Ganancia</h3>
              <span className="eyebrow">{kpis.count} venta{kpis.count!==1?'s':''} · ${fmtCLP(kpis.ventas)}</span>
            </div>
            <div className="chart-body">
              <div className="chart-canvas-wrap">
                <canvas ref={salesRef} style={{height:220}}/>
              </div>
            </div>
          </div>
          {/* ── cantidad de ventas por período ── */}
          {timeData.some(d=>d.count>0)&&(()=>{
            const maxC=Math.max(...timeData.map(d=>d.count),1);
            const PAL=['#38bdf8'];
            return(
            <div className="chart-card">
              <div className="chart-head"><h3>Cantidad <em>de ventas</em></h3><span className="eyebrow">{navRange.label}</span></div>
              <div style={{padding:'12px 16px 10px'}}>
                <div style={{display:'flex',gap:3,alignItems:'flex-end',height:90,marginBottom:8}}>
                  {timeData.map((d,i)=>{
                    const h=d.count>0?Math.max(8,Math.round(d.count/maxC*80)):0;
                    return(
                    <div key={d.key} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'flex-end',gap:2}}>
                      {d.count>0&&<span style={{fontFamily:'var(--mono)',fontSize:7,color:'var(--ink-mute)',fontWeight:700}}>{d.count}</span>}
                      <div style={{width:'100%',height:`${h}px`,background:'#38bdf8',borderRadius:'3px 3px 0 0',minHeight:d.count>0?4:0,transition:'height .3s'}}/>
                    </div>
                    );
                  })}
                </div>
                <div style={{display:'flex',gap:3}}>
                  {timeData.map((d,i)=>{
                    const n=timeData.length,show=n<=14||i%Math.ceil(n/14)===0||i===n-1;
                    return(
                    <div key={d.key} style={{flex:1,fontFamily:'var(--mono)',fontSize:7,textAlign:'center',color:'var(--ink-mute)',textTransform:'uppercase',overflow:'hidden',opacity:show?1:0}}>
                      {show?d.label:''}
                    </div>
                    );
                  })}
                </div>
              </div>
            </div>
            );
          })()}

          {/* ── mix de ingresos por categoría ── */}
          {mixData.some(m=>m.total>0)&&(()=>{
            const MCOLORS={cadena:'#c9a84c',micro:'#38bdf8',italiana:'#4ade80',gf18k:'#a78bfa',insumos:'#f472b6'};
            return(
            <div className="chart-card">
              <div className="chart-head"><h3>Mix <em>de ingresos</em></h3><span className="eyebrow">{navRange.label}</span></div>
              <div className="chart-body" style={{padding:'4px 0 0'}}>
                <div className="chart-canvas-wrap">
                  <canvas ref={mixRef} style={{height:160}}/>
                </div>
              </div>
              <div style={{display:'flex',gap:12,flexWrap:'wrap',padding:'0 16px 14px'}}>
                {Object.entries(MCOLORS).map(([k,c])=>(
                  <div key={k} style={{display:'flex',alignItems:'center',gap:5}}>
                    <div style={{width:8,height:8,borderRadius:2,background:c}}/>
                    <span style={{fontFamily:'var(--mono)',fontSize:9,color:'var(--ink-mute)',textTransform:'capitalize'}}>{k==='gf18k'?'GF 18K':k==='insumos'?'Insumos':k.charAt(0).toUpperCase()+k.slice(1)}</span>
                  </div>
                ))}
              </div>
            </div>
            );
          })()}

          {/* ── rendimiento vendedores — líneas mensuales ── */}
          {vendedoresMonthly.series.length>0&&(
            <div className="chart-card">
              <div className="chart-head"><h3>Rendimiento <em>vendedores</em></h3><span className="eyebrow">{navRange.label}</span></div>
              <div className="chart-body" style={{padding:'4px 0 0'}}>
                <div className="chart-canvas-wrap">
                  <canvas ref={vendRef} style={{height:180}}/>
                </div>
              </div>
            </div>
          )}

          {/* ── actividad agendadores — líneas mensuales ── */}
          {agendadoresMonthly.series.length>0&&(
            <div className="chart-card">
              <div className="chart-head"><h3>Actividad <em>agendadores</em></h3><span className="eyebrow">{navRange.label}</span></div>
              <div className="chart-body" style={{padding:'4px 0 0'}}>
                <div className="chart-canvas-wrap">
                  <canvas ref={agendRef} style={{height:160}}/>
                </div>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}

// ---------- App ----------
function App(){
  const [fbUser, setFbUser]           = useState(undefined); // undefined=cargando, null=no authed
  const [userProfile, setUserProfile] = useState(null);
  const isAdmin = userProfile?.role === 'admin' || fbUser?.email === window.__FB?.ADMIN_EMAIL;
  const [adminOpen, setAdminOpen]     = useState(false);

  // Escuchar estado de auth Firebase
  // Firebase se carga como módulo y puede quedar listo DESPUÉS de que la app arranca:
  // si aún no está, esperar el evento 'fb-ready' en vez de quedarse en "Conectando…".
  const [fbReady, setFbReady] = useState(() => !!window.__FB);
  useEffect(() => {
    if (fbReady) return;
    const onReady = () => setFbReady(true);
    window.addEventListener('fb-ready', onReady);
    if (window.__FB) setFbReady(true);
    return () => window.removeEventListener('fb-ready', onReady);
  }, [fbReady]);

  useEffect(() => {
    if (!fbReady || !window.__FB) return;
    const unsub = window.__FB.onAuthStateChanged(async (user) => {
      setFbUser(user);
      if (user) {
        let profile = await window.__FB.getUserProfile(user.uid);
        if (!profile) {
          profile = { uid: user.uid, email: user.email, name: user.email.split('@')[0],
            role: user.email === window.__FB.ADMIN_EMAIL ? 'admin' : 'user', createdAt: Date.now() };
          await window.__FB.saveUserProfile(user.uid, profile);
        }
        setUserProfile(profile);
      } else {
        setUserProfile(null);
      }
    });
    return () => unsub();
  }, [fbReady]);

  const [tab, setTab] = useState(() => localStorage.getItem(LS_TAB) || 'calc');
  const [prices, setPrices] = useState(() => {
    try {
      const s = localStorage.getItem(LS_PRICES);
      if (s) {
        const stored = JSON.parse(s);
        const merged = {};
        for (const k of Object.keys(stored)) {
          merged[k] = { ...stored[k] };
          if (DEFAULT_PRICES[k]) {
            merged[k].cost        = DEFAULT_PRICES[k].cost;
            merged[k].costKilero  = DEFAULT_PRICES[k].costKilero;
            merged[k].prices      = [...DEFAULT_PRICES[k].prices];
            merged[k].name        = DEFAULT_PRICES[k].name;
            merged[k].material    = DEFAULT_PRICES[k].material;
          }
        }
        for (const k of Object.keys(DEFAULT_PRICES)) {
          if (!merged[k]) merged[k] = { ...DEFAULT_PRICES[k] };
        }
        return merged;
      }
    } catch(e){}
    return DEFAULT_PRICES;
  });

  // Historia desde Firestore (tiempo real)
  const [history, setHistory]           = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  useEffect(() => {
    if (!fbUser || !window.__FB) return;
    setHistoryLoading(true);
    let unsub;
    if (isAdmin) {
      unsub = window.__FB.listenAllQuotes(quotes => { setHistory(quotes); setHistoryLoading(false); });
    } else {
      unsub = window.__FB.listenMyQuotes(fbUser.uid, quotes => { setHistory(quotes); setHistoryLoading(false); });
    }
    return () => unsub && unsub();
  }, [fbUser?.uid, isAdmin]);

  const [clientName, setClientName] = useState(() => { try { return JSON.parse(localStorage.getItem(LS_DRAFT))?.clientName || ""; } catch { return ""; } });
  const [scheduler, setScheduler]   = useState(() => { try { return JSON.parse(localStorage.getItem(LS_DRAFT))?.scheduler || ""; } catch { return ""; } });
  const [attendant, setAttendant]   = useState(() => { try { return JSON.parse(localStorage.getItem(LS_DRAFT))?.attendant || ""; } catch { return ""; } });
  const [pago, setPago]             = useState(() => { try { return JSON.parse(localStorage.getItem(LS_DRAFT))?.pago || localStorage.getItem(LS_PAGO) || ""; } catch { return localStorage.getItem(LS_PAGO) || ""; } });
  const [concretada, setConcretada] = useState(false);
  const [lines, setLines]           = useState(() => { try { const d = JSON.parse(localStorage.getItem(LS_DRAFT)); return d?.lines?.length ? d.lines : [{ id: uid(), category: CATEGORY_ORDER[0], grams: "" }]; } catch { return [{ id: uid(), category: CATEGORY_ORDER[0], grams: "" }]; } });
  const [customTotal, setCustomTotal] = useState(() => { try { const v = JSON.parse(localStorage.getItem(LS_DRAFT))?.customTotal; return v ? String(v) : ""; } catch { return ""; } });

  const [toast, setToast]   = useState("");
  const toastTimer           = useRef(null);
  const showToast            = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  }, []);

  // Tweaks (modo edición por postMessage)
  const [editMode, setEditMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  // Venta original que se está editando (null = venta nueva)
  const [editingQuote, setEditingQuote] = useState(() => { try { return JSON.parse(localStorage.getItem(LS_DRAFT))?.editingQuote || null; } catch { return null; } });
  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode')   setEditMode(true);
      if (e.data.type === '__deactivate_edit_mode') setEditMode(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // Persistencia local (precios, tab, pago, borrador calculadora)
  useEffect(() => { localStorage.setItem(LS_TAB,    tab);                     }, [tab]);
  useEffect(() => { localStorage.setItem(LS_PRICES, JSON.stringify(prices));  }, [prices]);
  useEffect(() => { localStorage.setItem(LS_PAGO,   pago);                    }, [pago]);
  useEffect(() => {
    localStorage.setItem(LS_DRAFT, JSON.stringify({ clientName, scheduler, attendant, pago, lines, customTotal, editingQuote }));
  }, [clientName, scheduler, attendant, pago, lines, customTotal, editingQuote]);

  // Tema
  const [theme, setTheme]           = useState(() => localStorage.getItem(LS_THEME) || 'dark');
  const [customTheme, setCustomTheme] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_CUSTOM_THEME)) || DEFAULT_CUSTOM; }
    catch(e) { return DEFAULT_CUSTOM; }
  });
  const [themeOpen, setThemeOpen] = useState(false);
  useEffect(() => { applyTheme(theme, customTheme); localStorage.setItem(LS_THEME, theme); }, [theme, customTheme]);
  useEffect(() => { localStorage.setItem(LS_CUSTOM_THEME, JSON.stringify(customTheme)); }, [customTheme]);

  const logout = async () => {
    await window.__FB.signOut();
    setFbUser(null); setUserProfile(null);
  };

  const totals    = useMemo(() => computeTotals(lines, prices), [lines, prices]);
  const addLine   = () => setLines(ls => [...ls, { id: uid(), category: CATEGORY_ORDER[0], grams: "" }]);
  const removeLine = (id) => setLines(ls => ls.length > 1 ? ls.filter(l => l.id !== id) : ls);
  const updateLine = (id, patch) => setLines(ls => ls.map(l => l.id === id ? { ...l, ...patch } : l));

  // Kilero manual override
  const [kileroManual, setKileroManual]       = useState(null); // null=auto, true=forced, false=off
  const [showKileroModal, setShowKileroModal] = useState(false);
  const [kileroCodeInput, setKileroCodeInput] = useState('');
  const [kileroCodeError, setKileroCodeError] = useState('');
  const kileroAuto    = useMemo(() => meetsKileroConditions(totals.total, totals.totalWeight), [totals.total, totals.totalWeight]);
  const kileroActive  = kileroManual !== null ? kileroManual : kileroAuto;
  const kileroSpecial = kileroManual === true && !kileroAuto;

  const handleKileroToggle = useCallback((checked) => {
    if (checked && !kileroAuto) {
      setKileroCodeInput(''); setKileroCodeError('');
      setShowKileroModal(true);
    } else {
      setKileroManual(checked ? true : false);
    }
  }, [kileroAuto]);

  const submitKileroCode = useCallback(() => {
    if (kileroCodeInput.trim() === KILERO_CODE) {
      setKileroManual(true);
      setShowKileroModal(false); setKileroCodeInput(''); setKileroCodeError('');
    } else {
      setKileroCodeError('Código incorrecto. Solicita autorización a Diego Aravena.');
    }
  }, [kileroCodeInput]);


  const resetCalc = () => {
    setLines([{ id: uid(), category: CATEGORY_ORDER[0], grams: "" }]);
    setClientName(""); setScheduler(""); setAttendant(""); setPago(""); setConcretada(false);
    setCustomTotal("");
    setKileroManual(null); setShowKileroModal(false); setKileroCodeInput(''); setKileroCodeError('');
    setEditingQuote(null);
    localStorage.removeItem(LS_DRAFT);
  };

  const isValidLine = (l) => {
    if (l.category === INSUMO_KEY) return Number(l.insumoCost) > 0 || !!(l.insumoName && l.insumoName.trim());
    if (l.category === LOTE_KEY)   return Number(l.lotePrice) > 0;
    if (l.isGift)                  return Number(l.grams) > 0;
    return Number(l.grams) > 0 && Number(l.customPrice) > 0;
  };
  const hasValidLines = lines.some(isValidLine);

  const copyMessage = async () => {
    const validLines = lines.filter(isValidLine);
    if (validLines.length === 0) return;
    const piezas = buildMessagePiezas(validLines, prices);
    const ventaTotal = customTotal !== "" ? (Number(customTotal.toString().replace(/\D/g,"")) || totals.total) : totals.total;
    const msg = `Nombre Cliente : ${clientName.trim()}
Pago: ${pago}
Atencion : ${attendant}
Agenda : ${scheduler}

${piezas}

Venta: $${fmtCLP(ventaTotal)}${kileroActive ? '\n(Precio Kilero)' : ''}`;
    try {
      if (navigator.share) {
        await navigator.share({ text: msg });
        showToast("¡Mensaje enviado!");
      } else {
        await navigator.clipboard.writeText(msg); showToast("¡Mensaje copiado!");
      }
    } catch (e) {
      if (e?.name === 'AbortError') return;
      const ta = document.createElement('textarea');
      ta.value = msg; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast("¡Mensaje copiado!"); } catch(_){ showToast("No se pudo copiar"); }
      document.body.removeChild(ta);
    }
  };

  const saveQuote = async () => {
    if (isSaving) return;
    const validLines = lines.filter(isValidLine);
    if (validLines.length === 0) { showToast("Agrega al menos una línea"); return; }
    if (!pago || !pago.trim())           { showToast("Falta: ¿A quién le pago?"); return; }
    if (!scheduler || !scheduler.trim()) { showToast("Falta: ¿Quién agendó?"); return; }
    if (!attendant || !attendant.trim()) { showToast("Falta: ¿Quién atendió?"); return; }
    setIsSaving(true);
    const costsSnap = {};
    let totalCost = 1000; // BASE_COST: empaque/bolsas
    const kilero = kileroActive;
    // Al editar, conservar el costo con que se registró la venta (si no cambió el modo kilero)
    const origSnap = (editingQuote && !!editingQuote.kilero === !!kilero && editingQuote.costsSnap) || {};
    const costOf = (catKey) => (typeof origSnap[catKey] === 'number') ? origSnap[catKey] : costFor(prices[catKey], kileroActive);
    for (const l of validLines) {
      if (l.category === INSUMO_KEY) {
        const cost = Number(l.insumoCost) || 0;
        const qty  = 1;
        totalCost += cost * qty; continue;
      }
      if (l.category === LOTE_KEY) {
        const gramsMap = l.loteGramsMap || {};
        let loteCost = 0;
        for (const [typeKey, catKey] of Object.entries(LOTE_CAT_MAP)) {
          const g = Number(gramsMap[typeKey]) || 0;
          if (g > 0) {
            const c = costOf(catKey);
            costsSnap[catKey] = c;
            loteCost += c * g;
          }
        }
        totalCost += loteCost;
        continue;
      }
      const g = Number(l.grams) || 0;
      const c = costOf(l.category);
      costsSnap[l.category] = c;
      totalCost += c * g;
    }
    const savedTotal = customTotal !== "" ? (Number(customTotal.toString().replace(/\D/g,"")) || totals.total) : totals.total;
    const profit = savedTotal - totalCost;
    const orig = editingQuote;
    const entry = {
      id: orig ? orig.id : uid(), at: orig ? orig.at : Date.now(),
      client: clientName.trim(), pago, scheduler, attendant,
      concretada: orig ? (orig.concretada !== false) : true,
      userId:   orig ? (orig.userId || fbUser.uid) : fbUser.uid,
      userName: orig ? (orig.userName || userProfile?.name || fbUser.email) : (userProfile?.name || fbUser.email),
      ...(orig ? { editedAt: Date.now(), editedBy: userProfile?.name || fbUser.email } : {}),
      lines: validLines.map(l => {
        if (l.category === INSUMO_KEY) {
          const cost  = Number(l.insumoCost) || 0;
          // Si insumoValor fue ingresado (incluso como 0 = regalo), respetarlo; si no, usar cost
          const valor = (l.insumoValor !== '' && l.insumoValor !== undefined && l.insumoValor !== null)
            ? Number(l.insumoValor)
            : cost;
          const qty   = 1;
          return { category: INSUMO_KEY, insumoName: l.insumoName || 'Insumo', insumoCost: cost, insumoValor: valor, insumoQty: qty, insumoPrice: valor, grams: 0, isGift: !!l.isGift };
        }
        if (l.category === LOTE_KEY) {
          const gramsMap    = l.loteGramsMap || {};
          const totalGrams  = Object.values(gramsMap).reduce((s,v) => s+(Number(v)||0), 0);
          return { category: LOTE_KEY, loteName: l.loteName || '', loteGramsMap: gramsMap, lotePrice: Number(l.lotePrice) || 0, grams: totalGrams };
        }
        return { category: l.category, grams: Number(l.grams), customPrice: Number(l.customPrice) || 0, isGift: !!l.isGift };
      }),
      total: savedTotal, totalWeight: totals.totalWeight,
      pago, kilero, kileroSpecial, costsSnap, totalCost, profit, baseCostIncluded: true,
    };
    try {
      // Limpiar undefined antes de guardar en Firestore
      const cleanEntry = JSON.parse(JSON.stringify(entry, (k, v) => v === undefined ? null : v));
      await window.__FB.saveQuote(cleanEntry.userId, cleanEntry);
      resetCalc();
      showToast(orig ? "Venta actualizada ✏︎" : "Cotización guardada ☁️");
      if (orig) setTab('hist');
    } catch(e) {
      showToast("Error al guardar: " + e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const loadQuote = (q) => {
    setEditingQuote(null); // duplicar = venta nueva
    setClientName(q.client || ""); setScheduler(normName(q.scheduler || "")); setAttendant(normName(q.attendant || "")); setConcretada(!!q.concretada);
    const loaded = q.lines.map(l => ({
      id: uid(), category: l.category,
      grams:      (l.category === INSUMO_KEY || l.category === LOTE_KEY) ? '' : String(l.grams),
      insumoName: l.insumoName  || '',
      insumoCost: l.insumoCost  ? String(l.insumoCost)  : (l.insumoPrice ? String(l.insumoPrice) : ''),
      insumoValor: (l.insumoValor !== undefined && l.insumoValor !== null && l.insumoValor !== '') ? String(l.insumoValor) : '',
      insumoQty:  '1',
      loteName:   l.loteName    || '',
      loteGramsMap: l.loteGramsMap || {},
      lotePrice:  l.lotePrice   ? String(l.lotePrice)   : '',
      customPrice: l.customPrice ? String(l.customPrice) : '',
      isGift: !!l.isGift
    }));
    setLines(loaded);
    // Si la venta original tenía un monto editado, conservarlo
    const calc = computeTotals(loaded, prices).total;
    const saved = Number(q.total) || 0;
    setCustomTotal(saved > 0 && Math.round(saved) !== Math.round(calc) ? String(Math.round(saved)) : "");
    setTab('calc');
    showToast("Cotización cargada");
  };

  const startEdit = (q) => {
    if (editingQuote && editingQuote.id !== q.id && !confirm('Ya estás editando otra venta. ¿Descartar esos cambios?')) return;
    loadQuote(q);
    setPago(normName(q.pago || ''));
    setKileroManual(!!q.kilero);
    setEditingQuote({ id: q.id, at: q.at, client: q.client || '', total: Number(q.total)||0, userId: q.userId || null, userName: q.userName || null,
      concretada: q.concretada, kilero: !!q.kilero, costsSnap: q.costsSnap || {} });
    showToast("Editando venta · guarda para aplicar cambios");
  };
  const cancelEdit = () => {
    if (!confirm('¿Cancelar la edición? No se guardarán los cambios.')) return;
    resetCalc();
    setTab('hist');
  };

  const toggleConcretada = async (id) => {
    const quote = history.find(q => q.id === id);
    if (!quote) return;
    if (!quote.concretada) {
      if (!confirm(`¿Confirmar venta${quote.client ? ' de ' + quote.client : ''} por $${fmtCLP(quote.total)}?\n\nSe agregará a los reportes de ventas.`)) return;
      await window.__FB.updateQuote(id, { concretada: true });
      showToast("✅ Venta confirmada · Agregada a reportes");
    } else {
      if (!confirm('¿Quitar la confirmación de esta venta?\n\nSe eliminará de los reportes.')) return;
      await window.__FB.updateQuote(id, { concretada: false });
      showToast("Venta removida de reportes");
    }
  };

  // Completar Pago / Agendó / Atendió de una o varias ventas guardadas (admin)
  const fixQuoteFields = async (items) => {
    try {
      await Promise.all(items.map(({ q, patch }) => window.__FB.updateQuote(q.id, patch)));
      showToast(items.length > 1 ? `${items.length} ventas actualizadas` : "Venta actualizada");
    } catch(e) { showToast("Error: " + e.message); }
  };

  // Corregir el total de una venta guardada (admin) o marcarla como revisada
  const fixQuoteTotal = async (q, { revisado, sugerido, totalCost } = {}) => {
    try {
      if (revisado) {
        if (!confirm(`¿El monto $${fmtCLP(q.total)} de ${q.client||'esta venta'} es correcto?\n\nSe quitará de la lista de montos editados.`)) return;
        await window.__FB.updateQuote(q.id, { montoRevisado: true });
        showToast("Venta marcada como revisada");
        return;
      }
      const input = prompt(`Monto real cobrado a ${q.client||'el cliente'}:\n(guardado: $${fmtCLP(q.total)} · calculado: $${fmtCLP(sugerido)})`, String(sugerido));
      if (input === null) return;
      const nuevo = Number(String(input).replace(/\D/g,""));
      if (!nuevo) { showToast("Monto inválido"); return; }
      await window.__FB.updateQuote(q.id, { total: nuevo, profit: nuevo - totalCost, montoRevisado: true, totalAnterior: Number(q.total)||0, montoCorregidoAt: Date.now() });
      showToast(`Monto corregido a $${fmtCLP(nuevo)}`);
    } catch(e) { showToast("Error: " + e.message); }
  };

  const deleteQuote = async (id) => {
    await window.__FB.deleteQuote(id);
  };

  const copyInternalSummary = async (q) => {
    const piezas = buildMessagePiezas(q.lines, prices);
    const msg = `Nombre Cliente : ${q.client || ''}
Pago: ${normName(q.pago || '')}
Atencion : ${normName(q.attendant || '')}
Agenda : ${normName(q.scheduler || '')}

${piezas}

Venta: $${fmtCLP(q.total)}${q.kilero ? '\n(Precio Kilero)' : ''}`;
    try {
      if (navigator.share) { await navigator.share({ text: msg }); showToast("¡Enviado!"); }
      else { await navigator.clipboard.writeText(msg); showToast("¡Resumen copiado!"); }
    } catch(e) {
      if (e?.name === 'AbortError') return;
      const ta = document.createElement('textarea');
      ta.value = msg; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast("¡Resumen copiado!"); } catch(_){ showToast("No se pudo copiar"); }
      document.body.removeChild(ta);
    }
  };

  const shareQuote = async (q) => {
    const p = prices;

    const linesText = q.lines.map(l => {
      if (l.isGift) {
        if (l.category === INSUMO_KEY) {
          const name   = l.insumoName || 'Insumo';
          const qty    = Number(l.insumoQty) || 1;
          const prefix = qty > 1 ? `${qty}× ` : '';
          return `🎁 ${prefix}${name}\n   ↳ Regalo especial`;
        }
        const cat   = p[l.category];
        const grams = Number(l.grams) || 0;
        return `🎁 ${cat ? cat.name : l.category}\n   ↳ ${grams}g · Regalo especial`;
      }
      if (l.category === INSUMO_KEY) {
        const qty     = Number(l.insumoQty) || 1;
        const name    = l.insumoName || 'Insumo';
        const unitVal = (l.insumoValor !== undefined && l.insumoValor !== null) ? Number(l.insumoValor) : (l.insumoPrice || 0);
        const total   = unitVal * qty;
        const prefix  = qty > 1 ? `${qty}× ` : '';
        if (total === 0) return `🎁 ${prefix}${name}\n   ↳ Regalo especial`;
        return `💎 ${prefix}${name}\n   ↳ $${fmtCLP(total)}`;
      }
      if (l.category === LOTE_KEY) {
        const nombre = l.loteName || 'Lote';
        return `📦 ${nombre}\n   ↳ $${fmtCLP(Number(l.lotePrice) || 0)}`;
      }
      const cat   = p[l.category];
      const price = Number(l.customPrice) || 0;
      const grams = Number(l.grams) || 0;
      const total = Math.round(price * grams);
      const emoji = emojiForCategory(l.category, cat);
      return `${emoji} ${cat ? cat.name : l.category}\n   ↳ ${grams}g × $${fmtCLP(price)}/g  =  $${fmtCLP(total)}`;
    }).join('\n\n');

    // Resumen personalizado
    const firstName = (q.client || '').split(' ')[0].trim();
    const hasGift   = q.lines.some(l => l.isGift);
    const jewNames  = [...new Set(q.lines
      .filter(l => l.category !== INSUMO_KEY && l.category !== LOTE_KEY && !l.isGift)
      .map(l => p[l.category]?.name || l.category))];
    const loteNames = q.lines.filter(l => l.category === LOTE_KEY).map(l => l.loteName || 'lote');
    const allItems  = [...jewNames, ...loteNames];
    const joined    = allItems.length === 0 ? '' :
      allItems.length === 1 ? allItems[0].toLowerCase() :
      allItems.length === 2 ? `${allItems[0].toLowerCase()} y ${allItems[1].toLowerCase()}` :
      allItems.slice(0,-1).map(s => s.toLowerCase()).join(', ') + ` y ${allItems[allItems.length-1].toLowerCase()}`;

    const sep  = '──────────────────────';
    const text =
`✨ Detalle de ${q.client || 'cliente'}
${fmtDate(q.at)}

${linesText}

${sep}
⚖️  Peso total: ${fmtCLP(q.totalWeight)}g
💰  Total: $${fmtCLP(q.total)} CLP
${sep}`;

    if (navigator.share) { try { await navigator.share({ text }); return; } catch(_){} }
    try { await navigator.clipboard.writeText(text); showToast("¡Mensaje copiado al portapapeles!"); }
    catch(_) { showToast("No se pudo compartir"); }
  };

  // ── Pantalla de carga inicial ──
  if (fbUser === undefined) {
    return (
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',minHeight:'100vh',flexDirection:'column',gap:12}}>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <div style={{width:36,height:36,borderRadius:'50%',border:'3px solid var(--line)',borderTopColor:'var(--gold)',animation:'spin 1s linear infinite'}}/>
        <div style={{fontFamily:'var(--mono)',fontSize:11,color:'var(--ink-mute)',letterSpacing:'.2em'}}>CONECTANDO…</div>
      </div>
    );
  }

  if (!fbUser) return <LoginScreen onAuth={(user) => setFbUser(user)} />;

  return (
    <div className="app">
      <header className="brand">
        <div className="mark" aria-hidden><Icon name="gem" size={20}/></div>
        <div style={{flex:1}}>
          <h1>Joyería <em>Aravena</em></h1>
          <div className="sub">{userProfile?.name || fbUser.email}{isAdmin ? ' · Admin' : ''}</div>
        </div>
        {isAdmin && (
          <button className="icon-btn" onClick={()=>setAdminOpen(true)} aria-label="Panel admin" title="Panel admin" style={{marginRight:6}}>
            <Icon name="users" size={16}/>
          </button>
        )}
        <button className="icon-btn" onClick={()=>setThemeOpen(true)} aria-label="Cambiar tema" title="Cambiar tema" style={{marginRight:6}}>
          <Icon name="contrast" size={16}/>
        </button>
        <button className="icon-btn" onClick={logout} aria-label="Cerrar sesión" title="Cerrar sesión">
          <Icon name="logout" size={16}/>
        </button>
      </header>

      {themeOpen && (
        <ThemePicker theme={theme} setTheme={setTheme}
          customTheme={customTheme} setCustomTheme={setCustomTheme}
          onClose={()=>setThemeOpen(false)} />
      )}
      {adminOpen && isAdmin && (
        <AdminPanel currentUser={fbUser} onClose={()=>setAdminOpen(false)} />
      )}

      <nav className="tabs" role="tablist">
        <button className="tab" role="tab" aria-selected={tab==='calc'}    onClick={()=>setTab('calc')}>
          <Icon name="calc" size={14}/> Venta
        </button>
        <button className="tab" role="tab" aria-selected={tab==='hist'}    onClick={()=>setTab('hist')}>
          <Icon name="clock" size={14}/> Historial
        </button>
        <button className="tab" role="tab" aria-selected={tab==='reports'} onClick={()=>setTab('reports')}>
          <Icon name="share" size={14}/> Reportes
        </button>
        <button className="tab" role="tab" aria-selected={tab==='charts'}  onClick={()=>setTab('charts')}>
          <span style={{fontSize:13}}>📊</span> Gráficos
        </button>
      </nav>

      {tab === 'calc' && (
        <CalcTab
          clientName={clientName} setClientName={setClientName}
          pago={pago} setPago={setPago}
          scheduler={scheduler} setScheduler={setScheduler}
          attendant={attendant} setAttendant={setAttendant}
          concretada={concretada} setConcretada={setConcretada}
          lines={lines} prices={prices}
          addLine={addLine} removeLine={removeLine} updateLine={updateLine}
          totals={totals} resetCalc={resetCalc} saveQuote={saveQuote} isSaving={isSaving}
          copyMessage={copyMessage} canCopy={hasValidLines}
          customTotal={customTotal} setCustomTotal={setCustomTotal}
          editingQuote={editingQuote} cancelEdit={cancelEdit}
          kileroActive={kileroActive} kileroAuto={kileroAuto} kileroSpecial={kileroSpecial}
          onKileroToggle={handleKileroToggle}
        />
      )}
      {tab === 'hist' && (
        <HistoryTab history={history} prices={prices}
          onDelete={deleteQuote} onDuplicate={loadQuote} onEdit={startEdit} onShare={shareQuote}
          onCopyInternal={copyInternalSummary} onToggleConcretada={toggleConcretada} />
      )}
      {tab === 'reports' && (
        <ReportsTab history={history} prices={prices} onToggleConcretada={toggleConcretada} onGotoCharts={()=>setTab('charts')} isAdmin={isAdmin} onFixTotal={fixQuoteTotal} onFixFields={fixQuoteFields} />
      )}
      {tab === 'charts' && (
        <ChartsTab history={history} prices={prices} />
      )}

      <div className={"toast" + (toast ? " show" : "")}>{toast}</div>

      {/* ── Modal autorización kilero especial ── */}
      {showKileroModal && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.78)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:2000,padding:20}}>
          <div style={{background:'var(--panel)',borderRadius:18,padding:'24px 22px',maxWidth:340,width:'100%',border:'1px solid var(--line)',boxShadow:'0 24px 60px rgba(0,0,0,.5)'}}>
            <div style={{fontFamily:'var(--mono)',fontSize:10,letterSpacing:'.14em',color:'var(--gold-2)',textTransform:'uppercase',marginBottom:6}}>⭐ Venta Especial</div>
            <h3 style={{margin:'0 0 12px',fontSize:17,fontWeight:800}}>Requiere autorización</h3>
            <p style={{fontSize:13,color:'var(--ink-dim)',lineHeight:1.55,margin:'0 0 10px'}}>
              Esta venta <strong>no cumple</strong> las condiciones para precio kilero:
            </p>
            <div style={{background:'var(--bg-2)',border:'1px solid var(--line)',borderRadius:10,padding:'10px 14px',marginBottom:14,fontSize:12,fontFamily:'var(--mono)',color:'var(--ink-dim)',lineHeight:1.7}}>
              <div>• Venta mayor a <strong style={{color:'var(--ink)'}}>$250.000</strong></div>
              <div>• Peso mayor a <strong style={{color:'var(--ink)'}}>500g</strong></div>
            </div>
            <p style={{fontSize:13,color:'var(--ink-dim)',lineHeight:1.5,margin:'0 0 14px'}}>
              Para aplicar precio kilero como <strong>Venta Especial</strong>, ingresa el código de <strong>Diego Aravena</strong>.
            </p>
            <input
              type="password"
              placeholder="Código de autorización"
              value={kileroCodeInput}
              onChange={e=>setKileroCodeInput(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&submitKileroCode()}
              autoFocus
              style={{width:'100%',fontFamily:'var(--mono)',fontSize:15,padding:'11px 14px',borderRadius:10,border:'1px solid var(--line)',background:'var(--bg-2)',color:'var(--ink)',marginBottom:8,boxSizing:'border-box',outline:'none'}}
            />
            {kileroCodeError && (
              <div style={{color:'#f87171',fontSize:11,fontFamily:'var(--mono)',marginBottom:10,padding:'6px 10px',background:'rgba(248,113,113,.08)',borderRadius:6,border:'1px solid rgba(248,113,113,.2)'}}>
                {kileroCodeError}
              </div>
            )}
            <div style={{display:'flex',gap:8,marginTop:4}}>
              <button onClick={()=>{setShowKileroModal(false);setKileroCodeInput('');setKileroCodeError('');}}
                style={{flex:1,padding:'11px',borderRadius:10,border:'1px solid var(--line)',background:'transparent',color:'var(--ink-dim)',cursor:'pointer',fontFamily:'var(--mono)',fontSize:12,fontWeight:600}}>
                Cancelar
              </button>
              <button onClick={submitKileroCode}
                style={{flex:1,padding:'11px',borderRadius:10,border:'none',background:'var(--gold-2)',color:'#000',cursor:'pointer',fontFamily:'var(--mono)',fontSize:12,fontWeight:800}}>
                Confirmar ⭐
              </button>
            </div>
          </div>
        </div>
      )}

      {editMode && <TweaksPanel prices={prices} setPrices={setPrices} onClose={()=>setEditMode(false)} />}
    </div>
  );
}


ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
