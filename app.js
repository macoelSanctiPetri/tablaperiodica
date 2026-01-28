const ELEMENTS = [
  { symbol: "H", name: "Hidrogeno", atomic: 1, group: 1, period: 1 },
  { symbol: "He", name: "Helio", atomic: 2, group: 18, period: 1 },
  { symbol: "Li", name: "Litio", atomic: 3, group: 1, period: 2 },
  { symbol: "Be", name: "Berilio", atomic: 4, group: 2, period: 2 },
  { symbol: "B", name: "Boro", atomic: 5, group: 13, period: 2 },
  { symbol: "C", name: "Carbono", atomic: 6, group: 14, period: 2 },
  { symbol: "N", name: "Nitrogeno", atomic: 7, group: 15, period: 2 },
  { symbol: "O", name: "Oxigeno", atomic: 8, group: 16, period: 2 },
  { symbol: "F", name: "Fluor", atomic: 9, group: 17, period: 2 },
  { symbol: "Ne", name: "Neon", atomic: 10, group: 18, period: 2 },
  { symbol: "Na", name: "Sodio", atomic: 11, group: 1, period: 3 },
  { symbol: "Mg", name: "Magnesio", atomic: 12, group: 2, period: 3 },
  { symbol: "Al", name: "Aluminio", atomic: 13, group: 13, period: 3 },
  { symbol: "Si", name: "Silicio", atomic: 14, group: 14, period: 3 },
  { symbol: "P", name: "Fosforo", atomic: 15, group: 15, period: 3 },
  { symbol: "S", name: "Azufre", atomic: 16, group: 16, period: 3 },
  { symbol: "Cl", name: "Cloro", atomic: 17, group: 17, period: 3 },
  { symbol: "Ar", name: "Argon", atomic: 18, group: 18, period: 3 },
  { symbol: "K", name: "Potasio", atomic: 19, group: 1, period: 4 },
  { symbol: "Ca", name: "Calcio", atomic: 20, group: 2, period: 4 },
  { symbol: "Sc", name: "Escandio", atomic: 21, group: 3, period: 4 },
  { symbol: "Ti", name: "Titanio", atomic: 22, group: 4, period: 4 },
  { symbol: "V", name: "Vanadio", atomic: 23, group: 5, period: 4 },
  { symbol: "Cr", name: "Cromo", atomic: 24, group: 6, period: 4 },
  { symbol: "Mn", name: "Manganeso", atomic: 25, group: 7, period: 4 },
  { symbol: "Fe", name: "Hierro", atomic: 26, group: 8, period: 4 },
  { symbol: "Co", name: "Cobalto", atomic: 27, group: 9, period: 4 },
  { symbol: "Ni", name: "Niquel", atomic: 28, group: 10, period: 4 },
  { symbol: "Cu", name: "Cobre", atomic: 29, group: 11, period: 4 },
  { symbol: "Zn", name: "Zinc", atomic: 30, group: 12, period: 4 },
  { symbol: "Ga", name: "Galio", atomic: 31, group: 13, period: 4 },
  { symbol: "Ge", name: "Germanio", atomic: 32, group: 14, period: 4 },
  { symbol: "As", name: "Arsenico", atomic: 33, group: 15, period: 4 },
  { symbol: "Se", name: "Selenio", atomic: 34, group: 16, period: 4 },
  { symbol: "Br", name: "Bromo", atomic: 35, group: 17, period: 4 },
  { symbol: "Kr", name: "Kripton", atomic: 36, group: 18, period: 4 },
  { symbol: "Rb", name: "Rubidio", atomic: 37, group: 1, period: 5 },
  { symbol: "Sr", name: "Estroncio", atomic: 38, group: 2, period: 5 },
  { symbol: "Y", name: "Itrio", atomic: 39, group: 3, period: 5 },
  { symbol: "Zr", name: "Zirconio", atomic: 40, group: 4, period: 5 },
  { symbol: "Nb", name: "Niobio", atomic: 41, group: 5, period: 5 },
  { symbol: "Mo", name: "Molibdeno", atomic: 42, group: 6, period: 5 },
  { symbol: "Tc", name: "Tecnecio", atomic: 43, group: 7, period: 5 },
  { symbol: "Ru", name: "Rutenio", atomic: 44, group: 8, period: 5 },
  { symbol: "Rh", name: "Rodio", atomic: 45, group: 9, period: 5 },
  { symbol: "Pd", name: "Paladio", atomic: 46, group: 10, period: 5 },
  { symbol: "Ag", name: "Plata", atomic: 47, group: 11, period: 5 },
  { symbol: "Cd", name: "Cadmio", atomic: 48, group: 12, period: 5 },
  { symbol: "In", name: "Indio", atomic: 49, group: 13, period: 5 },
  { symbol: "Sn", name: "Estano", atomic: 50, group: 14, period: 5 },
  { symbol: "Sb", name: "Antimonio", atomic: 51, group: 15, period: 5 },
  { symbol: "Te", name: "Telurio", atomic: 52, group: 16, period: 5 },
  { symbol: "I", name: "Yodo", atomic: 53, group: 17, period: 5 },
  { symbol: "Xe", name: "Xenon", atomic: 54, group: 18, period: 5 },
  { symbol: "Cs", name: "Cesio", atomic: 55, group: 1, period: 6 },
  { symbol: "Ba", name: "Bario", atomic: 56, group: 2, period: 6 },
  { symbol: "La", name: "Lantano", atomic: 57, group: 3, period: 6 },
  { symbol: "Hf", name: "Hafnio", atomic: 72, group: 4, period: 6 },
  { symbol: "Ta", name: "Tantalio", atomic: 73, group: 5, period: 6 },
  { symbol: "W", name: "Wolframio", atomic: 74, group: 6, period: 6 },
  { symbol: "Re", name: "Renio", atomic: 75, group: 7, period: 6 },
  { symbol: "Os", name: "Osmio", atomic: 76, group: 8, period: 6 },
  { symbol: "Ir", name: "Iridio", atomic: 77, group: 9, period: 6 },
  { symbol: "Pt", name: "Platino", atomic: 78, group: 10, period: 6 },
  { symbol: "Au", name: "Oro", atomic: 79, group: 11, period: 6 },
  { symbol: "Hg", name: "Mercurio", atomic: 80, group: 12, period: 6 },
  { symbol: "Tl", name: "Talio", atomic: 81, group: 13, period: 6 },
  { symbol: "Pb", name: "Plomo", atomic: 82, group: 14, period: 6 },
  { symbol: "Bi", name: "Bismuto", atomic: 83, group: 15, period: 6 },
  { symbol: "Po", name: "Polonio", atomic: 84, group: 16, period: 6 },
  { symbol: "At", name: "Astato", atomic: 85, group: 17, period: 6 },
  { symbol: "Rn", name: "Radon", atomic: 86, group: 18, period: 6 },
  { symbol: "Fr", name: "Francio", atomic: 87, group: 1, period: 7 },
  { symbol: "Ra", name: "Radio", atomic: 88, group: 2, period: 7 },
  { symbol: "Ac", name: "Actinio", atomic: 89, group: 3, period: 7 },
  { symbol: "Rf", name: "Rutherfordio", atomic: 104, group: 4, period: 7 },
  { symbol: "Db", name: "Dubnio", atomic: 105, group: 5, period: 7 },
  { symbol: "Sg", name: "Seaborgio", atomic: 106, group: 6, period: 7 },
  { symbol: "Bh", name: "Bohrio", atomic: 107, group: 7, period: 7 },
  { symbol: "Hs", name: "Hassio", atomic: 108, group: 8, period: 7 },
  { symbol: "Mt", name: "Meitnerio", atomic: 109, group: 9, period: 7 },
  { symbol: "Ds", name: "Darmstadtio", atomic: 110, group: 10, period: 7 },
  { symbol: "Rg", name: "Roentgenio", atomic: 111, group: 11, period: 7 },
  { symbol: "Cn", name: "Copernicio", atomic: 112, group: 12, period: 7 },
  { symbol: "Nh", name: "Nihonio", atomic: 113, group: 13, period: 7 },
  { symbol: "Fl", name: "Flerovio", atomic: 114, group: 14, period: 7 },
  { symbol: "Mc", name: "Moscovio", atomic: 115, group: 15, period: 7 },
  { symbol: "Lv", name: "Livermorio", atomic: 116, group: 16, period: 7 },
  { symbol: "Ts", name: "Tenesino", atomic: 117, group: 17, period: 7 },
  { symbol: "Og", name: "Oganeson", atomic: 118, group: 18, period: 7 },
  { symbol: "Ce", name: "Cerio", atomic: 58, group: 3, period: 8 },
  { symbol: "Pr", name: "Praseodimio", atomic: 59, group: 4, period: 8 },
  { symbol: "Nd", name: "Neodimio", atomic: 60, group: 5, period: 8 },
  { symbol: "Pm", name: "Prometio", atomic: 61, group: 6, period: 8 },
  { symbol: "Sm", name: "Samario", atomic: 62, group: 7, period: 8 },
  { symbol: "Eu", name: "Europio", atomic: 63, group: 8, period: 8 },
  { symbol: "Gd", name: "Gadolinio", atomic: 64, group: 9, period: 8 },
  { symbol: "Tb", name: "Terbio", atomic: 65, group: 10, period: 8 },
  { symbol: "Dy", name: "Disprosio", atomic: 66, group: 11, period: 8 },
  { symbol: "Ho", name: "Holmio", atomic: 67, group: 12, period: 8 },
  { symbol: "Er", name: "Erbio", atomic: 68, group: 13, period: 8 },
  { symbol: "Tm", name: "Tulio", atomic: 69, group: 14, period: 8 },
  { symbol: "Yb", name: "Iterbio", atomic: 70, group: 15, period: 8 },
  { symbol: "Lu", name: "Lutecio", atomic: 71, group: 16, period: 8 },
  { symbol: "Th", name: "Torio", atomic: 90, group: 3, period: 9 },
  { symbol: "Pa", name: "Protactinio", atomic: 91, group: 4, period: 9 },
  { symbol: "U", name: "Uranio", atomic: 92, group: 5, period: 9 },
  { symbol: "Np", name: "Neptunio", atomic: 93, group: 6, period: 9 },
  { symbol: "Pu", name: "Plutonio", atomic: 94, group: 7, period: 9 },
  { symbol: "Am", name: "Americio", atomic: 95, group: 8, period: 9 },
  { symbol: "Cm", name: "Curio", atomic: 96, group: 9, period: 9 },
  { symbol: "Bk", name: "Berkelio", atomic: 97, group: 10, period: 9 },
  { symbol: "Cf", name: "Californio", atomic: 98, group: 11, period: 9 },
  { symbol: "Es", name: "Einstenio", atomic: 99, group: 12, period: 9 },
  { symbol: "Fm", name: "Fermio", atomic: 100, group: 13, period: 9 },
  { symbol: "Md", name: "Mendelevio", atomic: 101, group: 14, period: 9 },
  { symbol: "No", name: "Nobelio", atomic: 102, group: 15, period: 9 },
  { symbol: "Lr", name: "Lawrencio", atomic: 103, group: 16, period: 9 }
];

const PERIODS = 7;
const GROUPS = 18;

const tableEl = document.getElementById("table");
const currentGroupEl = document.getElementById("current-group");
const nextElementEl = document.getElementById("next-element");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const messageEl = document.getElementById("message");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const skipBtn = document.getElementById("skip-btn");
const answerInput = document.getElementById("answer-input");
const checkBtn = document.getElementById("check-btn");
const micBtn = document.getElementById("mic-btn");
const micStatus = document.getElementById("mic-status");
const configBtn = document.getElementById("config-btn");
const configModal = document.getElementById("config-modal");
const closeConfigBtn = document.getElementById("close-config");
const selectionTable = document.getElementById("selection-table");
const selectionCount = document.getElementById("selection-count");
const selectAllBtn = document.getElementById("select-all");
const selectNoneBtn = document.getElementById("select-none");
const infoFloat = document.getElementById("info-float");
const soundToggle = document.getElementById("sound-toggle");
const modeGroup = document.getElementById("mode-group");
const modeRandom = document.getElementById("mode-random");
const modeLocate = document.getElementById("mode-locate");
const randomCountInput = document.getElementById("random-count");
const dragCard = document.getElementById("drag-card");
const dragSymbol = document.getElementById("drag-symbol");
const dragName = document.getElementById("drag-name");
const infoNameEl = document.getElementById("info-name");
const infoSymbolEl = document.getElementById("info-symbol");
const infoAtomicEl = document.getElementById("info-atomic");
const infoMassEl = document.getElementById("info-mass");
const infoFamilyEl = document.getElementById("info-family");
const infoPhaseEl = document.getElementById("info-phase");
const infoGroupPeriodEl = document.getElementById("info-group-period");
const infoDiscoveredEl = document.getElementById("info-discovered");
const infoConfigEl = document.getElementById("info-config");
const infoSummaryEl = document.getElementById("info-summary");
const moellerDiagramEl = document.getElementById("moeller-diagram");
const moellerExplainEl = document.getElementById("moeller-explain");
const moellerElementNameEl = document.getElementById("moeller-element-name");
const moellerElementSymbolEl = document.getElementById("moeller-element-symbol");
const moellerElementAtomicEl = document.getElementById("moeller-element-atomic");
const bohrDiagramEl = document.getElementById("bohr-diagram");
const bohrLegendEl = document.getElementById("bohr-legend");

let activeGroup = null;
let currentIndex = 0;
let score = 0;
let timerId = null;
let startTime = null;
let running = false;
let recognition = null;
let expectedList = [];
let micWanted = false;
let micActive = false;
let micEnabled = false;
const selectedSymbols = new Set();
const STORAGE_KEY = "tabla-periodica-seleccion";
const detailsBySymbol = new Map();
const detailsByAtomic = new Map();
let infoSelectedCell = null;
const spanishSummaryCache = new Map();
const SUMMARY_STORAGE_KEY = "tabla-periodica-resumenes-es";
let trainingMode = "group";
let dragCurrentSymbol = null;
let soundEnabled = true;
let audioCtx = null;
const SOUND_STORAGE_KEY = "tabla-periodica-sonidos";
const ORBITAL_CAPACITY = { s: 2, p: 6, d: 10, f: 14 };
const ORBITAL_COLORS = {
  s: { fill: "rgba(0, 210, 255, 0.9)", stroke: "rgba(0, 210, 255, 0.95)" },
  p: { fill: "rgba(255, 90, 0, 0.9)", stroke: "rgba(255, 90, 0, 0.95)" },
  d: { fill: "rgba(160, 0, 255, 0.9)", stroke: "rgba(160, 0, 255, 0.95)" },
  f: { fill: "rgba(255, 215, 0, 0.9)", stroke: "rgba(255, 215, 0, 0.95)" }
};
const ORBITAL_ORDER = [
  { n: 1, l: "s" },
  { n: 2, l: "s" },
  { n: 2, l: "p" },
  { n: 3, l: "s" },
  { n: 3, l: "p" },
  { n: 4, l: "s" },
  { n: 3, l: "d" },
  { n: 4, l: "p" },
  { n: 5, l: "s" },
  { n: 4, l: "d" },
  { n: 5, l: "p" },
  { n: 6, l: "s" },
  { n: 4, l: "f" },
  { n: 5, l: "d" },
  { n: 6, l: "p" },
  { n: 7, l: "s" },
  { n: 5, l: "f" },
  { n: 6, l: "d" },
  { n: 7, l: "p" }
];

const CATEGORY_MAP = {
  alkali: ["Li", "Na", "K", "Rb", "Cs", "Fr"],
  alkaline: ["Be", "Mg", "Ca", "Sr", "Ba", "Ra"],
  metalloid: ["B", "Si", "Ge", "As", "Sb", "Te", "Po"],
  nonmetal: ["H", "C", "N", "O", "P", "S", "Se"],
  halogen: ["F", "Cl", "Br", "I", "At", "Ts"],
  noble: ["He", "Ne", "Ar", "Kr", "Xe", "Rn", "Og"],
  post: ["Al", "Ga", "In", "Sn", "Tl", "Pb", "Bi", "Nh", "Fl", "Mc", "Lv"],
  lanthanide: [
    "La",
    "Ce",
    "Pr",
    "Nd",
    "Pm",
    "Sm",
    "Eu",
    "Gd",
    "Tb",
    "Dy",
    "Ho",
    "Er",
    "Tm",
    "Yb",
    "Lu"
  ],
  actinide: [
    "Ac",
    "Th",
    "Pa",
    "U",
    "Np",
    "Pu",
    "Am",
    "Cm",
    "Bk",
    "Cf",
    "Es",
    "Fm",
    "Md",
    "No",
    "Lr"
  ]
};

function getCategory(el) {
  if (CATEGORY_MAP.alkali.includes(el.symbol)) return "alkali";
  if (CATEGORY_MAP.alkaline.includes(el.symbol)) return "alkaline";
  if (CATEGORY_MAP.lanthanide.includes(el.symbol)) return "lanthanide";
  if (CATEGORY_MAP.actinide.includes(el.symbol)) return "actinide";
  if (CATEGORY_MAP.metalloid.includes(el.symbol)) return "metalloid";
  if (CATEGORY_MAP.nonmetal.includes(el.symbol)) return "nonmetal";
  if (CATEGORY_MAP.halogen.includes(el.symbol)) return "halogen";
  if (CATEGORY_MAP.noble.includes(el.symbol)) return "noble";
  if (CATEGORY_MAP.post.includes(el.symbol)) return "post";
  if (el.group >= 3 && el.group <= 12) return "transition";
  return "other";
}

function translateFamily(category) {
  const map = {
    "alkali metal": "metal alcalino",
    "alkaline earth metal": "alcalinoterreo",
    "diatomic nonmetal": "no metal diatómico",
    "polyatomic nonmetal": "no metal poliatómico",
    "transition metal": "metal de transicion",
    "post-transition metal": "metal post-transicion",
    metalloid: "metaloide",
    nonmetal: "no metal",
    halogen: "halogeno",
    "noble gas": "gas noble",
    lanthanide: "lantanido",
    actinide: "actinido"
  };
  return map[category] || category || "Sin datos";
}

function translatePhase(phase) {
  const map = {
    Solid: "Solido",
    Liquid: "Liquido",
    Gas: "Gas",
    unknown: "Desconocida"
  };
  return map[phase] || phase || "Sin datos";
}

function buildFallbackConfigMap(atomicNumber) {
  const map = new Map();
  let remaining = atomicNumber;
  ORBITAL_ORDER.forEach(({ n, l }) => {
    if (remaining <= 0) return;
    const capacity = ORBITAL_CAPACITY[l];
    const value = Math.min(capacity, remaining);
    map.set(`${n}${l}`, value);
    remaining -= value;
  });
  return map;
}

function parseConfigMap(configText) {
  const map = new Map();
  if (!configText) return map;
  const matches = configText.matchAll(/(\d)([spdf])(\d+)/g);
  for (const match of matches) {
    const key = `${match[1]}${match[2]}`;
    map.set(key, Number(match[3]));
  }
  return map;
}

function configMapToText(map) {
  const parts = [];
  ORBITAL_ORDER.forEach(({ n, l }) => {
    const key = `${n}${l}`;
    const count = map.get(key);
    if (count) parts.push(`${key}${count}`);
  });
  return parts.join(" ");
}

function formatElectronConfig(configText) {
  if (!configText) return "Sin datos";
  if (configText.includes("<sup>")) return configText;
  return configText.replace(
    /(\d)([spdf])(\d+)/g,
    (_, n, l, count) => `${n}${l}<sup>${count}</sup>`
  );
}

function getShellCounts(configText, atomicNumber) {
  let configMap = parseConfigMap(configText);
  if (!configMap.size && atomicNumber) {
    configMap = buildFallbackConfigMap(atomicNumber);
  }
  const shellCounts = new Map();
  configMap.forEach((count, key) => {
    const n = Number(key[0]);
    shellCounts.set(n, (shellCounts.get(n) || 0) + count);
  });
  return { shellCounts, configMap };
}

function renderBohrDiagram(details, base) {
  if (!bohrDiagramEl) return;
  const configText =
    details?.electron_configuration ||
    details?.electron_configuration_semantic ||
    "";
  const { shellCounts, configMap } = getShellCounts(configText, base?.atomic);
  const maxShell = Math.max(1, ...shellCounts.keys());

  bohrDiagramEl.innerHTML = "";
  if (bohrLegendEl) bohrLegendEl.innerHTML = "";
  const svgNS = "http://www.w3.org/2000/svg";
  const size = 240;
  const center = size / 2;
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`);

  const nucleus = document.createElementNS(svgNS, "circle");
  nucleus.setAttribute("class", "bohr-nucleus");
  nucleus.setAttribute("cx", String(center));
  nucleus.setAttribute("cy", String(center));
  nucleus.setAttribute("r", "16");
  svg.appendChild(nucleus);

  if (base?.symbol) {
    const nucleusSymbol = document.createElementNS(svgNS, "text");
    nucleusSymbol.setAttribute("x", String(center));
    nucleusSymbol.setAttribute("y", String(center - 3));
    nucleusSymbol.setAttribute("text-anchor", "middle");
    nucleusSymbol.setAttribute("class", "bohr-nucleus-text");
    nucleusSymbol.textContent = base.symbol;
    svg.appendChild(nucleusSymbol);
  }

  if (typeof base?.atomic === "number") {
    const nucleusAtomic = document.createElementNS(svgNS, "text");
    nucleusAtomic.setAttribute("x", String(center));
    nucleusAtomic.setAttribute("y", String(center + 9));
    nucleusAtomic.setAttribute("text-anchor", "middle");
    nucleusAtomic.setAttribute("class", "bohr-nucleus-atomic");
    nucleusAtomic.textContent = String(base.atomic);
    svg.appendChild(nucleusAtomic);
  }

  const maxRadius = 94;
  const minRadius = 34;
  const step = maxShell > 1 ? (maxRadius - minRadius) / (maxShell - 1) : 0;

  for (let n = 1; n <= maxShell; n += 1) {
    const radius = maxShell === 1 ? minRadius : minRadius + step * (n - 1);
    const shell = document.createElementNS(svgNS, "circle");
    shell.setAttribute("class", "bohr-shell");
    shell.setAttribute("cx", String(center));
    shell.setAttribute("cy", String(center));
    shell.setAttribute("r", String(radius));
    svg.appendChild(shell);

    const electrons = shellCounts.get(n) || 0;
    if (electrons > 0) {
      const angleStep = (Math.PI * 2) / electrons;
      const startAngle = (n * 0.7) % (Math.PI * 2);
      const electronSlots = [];
      ORBITAL_ORDER.forEach(({ n: orderN, l }) => {
        if (orderN !== n) return;
        const key = `${orderN}${l}`;
        const count = configMap.get(key) || 0;
        for (let i = 0; i < count; i += 1) {
          electronSlots.push({ l, key });
        }
      });
      for (let i = 0; i < electrons; i += 1) {
        const angle = startAngle + i * angleStep;
        const x = center + Math.cos(angle) * radius;
        const y = center + Math.sin(angle) * radius;
        const electron = document.createElementNS(svgNS, "circle");
        electron.setAttribute("class", "bohr-electron");
        electron.setAttribute("cx", x.toFixed(2));
        electron.setAttribute("cy", y.toFixed(2));
        electron.setAttribute("r", "3.2");
        const slot = electronSlots[i];
        if (slot) {
          const colors = ORBITAL_COLORS[slot.l];
          if (colors) {
            electron.style.fill = colors.fill;
            electron.style.stroke = colors.stroke;
          }
        }
        svg.appendChild(electron);
      }
    }

    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("class", "bohr-label");
    label.setAttribute("x", String(center));
    label.setAttribute("y", String(center - radius - 6));
    label.textContent = `n=${n} (${electrons})`;
    svg.appendChild(label);
  }

  bohrDiagramEl.appendChild(svg);

  if (bohrLegendEl) {
    const table = document.createElement("table");
    const head = document.createElement("thead");
    head.innerHTML = "<tr><th>Subnivel</th><th>Electrones</th></tr>";
    table.appendChild(head);
    const body = document.createElement("tbody");
    ORBITAL_ORDER.forEach(({ n, l }) => {
      const key = `${n}${l}`;
      const count = configMap.get(key);
      if (!count) return;
      const row = document.createElement("tr");
      const cellSub = document.createElement("td");
      const dot = document.createElement("span");
      dot.className = "bohr-dot";
      const colors = ORBITAL_COLORS[l];
      if (colors) {
        dot.style.background = colors.fill;
        dot.style.borderColor = colors.stroke;
      }
      const label = document.createElement("span");
      label.innerHTML = formatElectronConfig(`${key}${count}`);
      cellSub.appendChild(dot);
      cellSub.appendChild(document.createTextNode(" "));
      cellSub.appendChild(label);
      const cellCount = document.createElement("td");
      cellCount.textContent = String(count);
      row.appendChild(cellSub);
      row.appendChild(cellCount);
      body.appendChild(row);
    });
    table.appendChild(body);
    bohrLegendEl.appendChild(table);
  }
}

function renderMoellerDiagram(details, base) {
  if (!moellerDiagramEl) return;
  const configText =
    details?.electron_configuration ||
    details?.electron_configuration_semantic ||
    "";
  let configMap = parseConfigMap(configText);
  if (!configMap.size && base?.atomic) {
    configMap = buildFallbackConfigMap(base.atomic);
  }

  const summary = moellerDiagramEl.querySelector(".moeller-summary");
  moellerDiagramEl.innerHTML = "";
  if (summary) moellerDiagramEl.appendChild(summary);

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 520 260");

  const marker = document.createElementNS(svgNS, "marker");
  marker.setAttribute("id", "moeller-arrowhead");
  marker.setAttribute("markerWidth", "6");
  marker.setAttribute("markerHeight", "6");
  marker.setAttribute("refX", "5");
  marker.setAttribute("refY", "3");
  marker.setAttribute("orient", "auto");
  const arrowPath = document.createElementNS(svgNS, "path");
  arrowPath.setAttribute("d", "M0,0 L6,3 L0,6 Z");
  arrowPath.setAttribute("fill", "rgba(238, 240, 246, 0.45)");
  marker.appendChild(arrowPath);
  const defs = document.createElementNS(svgNS, "defs");
  defs.appendChild(marker);
  svg.appendChild(defs);

  const positions = new Map();
  const columns = ["s", "p", "d", "f"];
  const maxN = 7;
  const colX = { s: 20, p: 150, d: 280, f: 410 };
  const rowY = (n) => 20 + (n - 1) * 32;
  const boxW = 58;
  const boxH = 24;

  for (let n = 1; n <= maxN; n += 1) {
    columns.forEach((l) => {
      const minN = l === "s" ? 1 : l === "p" ? 2 : l === "d" ? 3 : 4;
      if (n < minN) return;
      const key = `${n}${l}`;
      const x = colX[l];
      const y = rowY(n);
      positions.set(key, { x, y, n, l });
    });
  }

  const diagonals = new Map();
  positions.forEach(({ n, l }, key) => {
    const lIndex = columns.indexOf(l);
    const sum = n + lIndex;
    if (!diagonals.has(sum)) diagonals.set(sum, []);
    diagonals.get(sum).push(key);
  });

  Array.from(diagonals.keys())
    .sort((a, b) => a - b)
    .forEach((sum) => {
      const keys = diagonals.get(sum);
      keys.sort((a, b) => positions.get(a).n - positions.get(b).n);
      if (keys.length < 2) return;
      const first = positions.get(keys[0]);
      const last = positions.get(keys[keys.length - 1]);
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", String(last.x + boxW / 2));
      line.setAttribute("y1", String(last.y + boxH / 2));
      line.setAttribute("x2", String(first.x + boxW / 2));
      line.setAttribute("y2", String(first.y + boxH / 2));
      line.setAttribute("class", "moeller-arrow");
      line.setAttribute("marker-end", "url(#moeller-arrowhead)");
      svg.appendChild(line);
    });

  positions.forEach(({ x, y, l }, key) => {
    const count = configMap.get(key) || 0;
    const capacity = ORBITAL_CAPACITY[l];
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", String(x));
    rect.setAttribute("y", String(y));
    rect.setAttribute("width", String(boxW));
    rect.setAttribute("height", String(boxH));
    rect.setAttribute("rx", "6");
    rect.setAttribute("class", "moeller-box");
    if (count > 0) rect.classList.add("filled");
    if (count > 0 && count < capacity) rect.classList.add("partial");
    svg.appendChild(rect);

    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", String(x + boxW / 2));
    label.setAttribute("y", String(y + 9));
    label.setAttribute("class", "moeller-label");
    const baseSpan = document.createElementNS(svgNS, "tspan");
    baseSpan.textContent = key;
    label.appendChild(baseSpan);
    if (count > 0) {
      const supSpan = document.createElementNS(svgNS, "tspan");
      supSpan.setAttribute("baseline-shift", "super");
      supSpan.setAttribute("font-size", "9");
      supSpan.textContent = String(count);
      label.appendChild(supSpan);
    }
    svg.appendChild(label);

    const countText = document.createElementNS(svgNS, "text");
    countText.setAttribute("x", String(x + boxW / 2));
    countText.setAttribute("y", String(y + 14));
    countText.setAttribute("class", "moeller-count");
    countText.textContent = `${count}/${capacity}`;
    svg.appendChild(countText);
  });

  moellerDiagramEl.appendChild(svg);

  if (moellerExplainEl) {
    const configReadable = formatElectronConfig(
      configText || configMapToText(configMap) || "-"
    );
    const atomic = base?.atomic ? `Z = ${base.atomic}` : "Z = ?";
    moellerExplainEl.innerHTML = `${atomic} → se llenan los orbitales en orden de energía (diagonales). Resultado: ${configReadable}.`;
  }
}

function buildBaseGrid(container) {
  container.innerHTML = "";
  for (let period = 1; period <= PERIODS; period += 1) {
    for (let group = 1; group <= GROUPS; group += 1) {
      const cell = document.createElement("div");
      cell.className = "cell hole";
      cell.dataset.period = period;
      cell.dataset.group = group;
      container.appendChild(cell);
    }
  }

  const lanthanides = document.createElement("div");
  lanthanides.className = "fblock";
  lanthanides.dataset.row = "lanthanides";
  const actinides = document.createElement("div");
  actinides.className = "fblock";
  actinides.dataset.row = "actinides";

  for (let col = 1; col <= 15; col += 1) {
    const cell = document.createElement("div");
    cell.className = "cell hole";
    cell.dataset.period = 8;
    cell.dataset.group = col + 2;
    lanthanides.appendChild(cell);
  }

  for (let col = 1; col <= 15; col += 1) {
    const cell = document.createElement("div");
    cell.className = "cell hole";
    cell.dataset.period = 9;
    cell.dataset.group = col + 2;
    actinides.appendChild(cell);
  }

  container.appendChild(lanthanides);
  container.appendChild(actinides);
}

function loadSpanishSummaries() {
  try {
    const raw = localStorage.getItem(SUMMARY_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    Object.entries(parsed).forEach(([symbol, summary]) => {
      if (typeof summary === "string") {
        spanishSummaryCache.set(symbol, summary);
      }
    });
  } catch (error) {
    // ignore
  }
}

function saveSpanishSummaries() {
  const obj = {};
  spanishSummaryCache.forEach((summary, symbol) => {
    obj[symbol] = summary;
  });
  localStorage.setItem(SUMMARY_STORAGE_KEY, JSON.stringify(obj));
}

async function fetchSpanishSummary(title, symbol) {
  try {
    const url = `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      title
    )}?redirect=true`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("No se pudo cargar el resumen");
    const data = await response.json();
    if (data && data.extract) {
      spanishSummaryCache.set(symbol, data.extract);
      saveSpanishSummaries();
      return data.extract;
    }
  } catch (error) {
    return null;
  }
  return null;
}

function applyElementCell(cell, el, showContent) {
  cell.classList.remove("hole");
  cell.classList.add("element");
  cell.dataset.symbol = el.symbol;
  cell.dataset.name = el.name;
  cell.dataset.atomic = el.atomic;
  cell.dataset.category = getCategory(el);
  cell.dataset.selected = selectedSymbols.has(el.symbol) ? "true" : "false";
  cell.innerHTML = `
    <span class="atomic">${el.atomic}</span>
    <span class="symbol">${showContent ? el.symbol : ""}</span>
    <span class="name">${el.name}</span>
  `;
}

function showElementInfo(symbol, cell) {
  const base = ELEMENTS.find((el) => el.symbol === symbol);
  let details = detailsBySymbol.get(symbol);
  if (!base) return;
  const shouldRevealSymbol = !tableEl.classList.contains("filled");
  if (!details || (details.number && details.number !== base.atomic)) {
    details = detailsByAtomic.get(base.atomic) || details;
  }

  if (infoSelectedCell) {
    infoSelectedCell.classList.remove("info-selected");
    if (shouldRevealSymbol) {
      const prevSymbol = infoSelectedCell.querySelector(".symbol");
      if (prevSymbol) prevSymbol.textContent = "";
    }
  }
  infoSelectedCell = cell;
  if (infoSelectedCell) {
    infoSelectedCell.classList.add("info-selected");
    if (shouldRevealSymbol) {
      const currentSymbol = infoSelectedCell.querySelector(".symbol");
      if (currentSymbol) currentSymbol.textContent = base.symbol;
    }
  }

  infoFloat.classList.add("open");
  infoFloat.setAttribute("aria-hidden", "false");

  infoNameEl.textContent = base.name;
  infoSymbolEl.textContent = base.symbol;
  infoAtomicEl.textContent = details?.number ?? base.atomic ?? "Sin datos";
  infoMassEl.textContent = details?.atomic_mass
    ? `${Number(details.atomic_mass).toFixed(4)} u`
    : "Sin datos";
  infoFamilyEl.textContent = translateFamily(details?.category) || "Sin datos";
  infoPhaseEl.textContent = translatePhase(details?.phase) || "Sin datos";
  infoGroupPeriodEl.textContent = `${base.group} / ${base.period}`;
  infoDiscoveredEl.textContent = details?.discovered_by || "Desconocido";
  infoConfigEl.innerHTML = formatElectronConfig(
    details?.electron_configuration ||
      details?.electron_configuration_semantic ||
      "Sin datos"
  );
  if (moellerElementNameEl) moellerElementNameEl.textContent = base.name;
  if (moellerElementSymbolEl) moellerElementSymbolEl.textContent = base.symbol;
  if (moellerElementAtomicEl)
    moellerElementAtomicEl.textContent = `Z = ${base.atomic}`;
  renderMoellerDiagram(details, base);
  renderBohrDiagram(details, base);
  const cachedSummary = spanishSummaryCache.get(symbol);
  infoSummaryEl.textContent =
    cachedSummary || "Cargando informacion adicional...";
  if (!cachedSummary) {
    fetchSpanishSummary(base.name, symbol).then((summary) => {
      if (!summary) {
        infoSummaryEl.textContent =
          details?.summary || "Sin informacion adicional.";
        return;
      }
      if (infoSymbolEl.textContent === symbol) {
        infoSummaryEl.textContent = summary;
      }
    });
  }
}

function hideElementInfo() {
  const shouldRevealSymbol = !tableEl.classList.contains("filled");
  if (infoSelectedCell) {
    infoSelectedCell.classList.remove("info-selected");
    if (shouldRevealSymbol) {
      const symbol = infoSelectedCell.querySelector(".symbol");
      if (symbol) symbol.textContent = "";
    }
    infoSelectedCell = null;
  }
  infoFloat.classList.remove("open");
  infoFloat.setAttribute("aria-hidden", "true");
}

function renderTable() {
  buildBaseGrid(tableEl);
  tableEl.classList.add("filled");
  ELEMENTS.forEach((el) => {
    const cell = findCell(tableEl, el.period, el.group);
    if (!cell) return;
    applyElementCell(cell, el, true);
  });
  updateStudyHighlight();
}

function renderSelectionTable() {
  buildBaseGrid(selectionTable);
  ELEMENTS.forEach((el) => {
    const cell = findCell(selectionTable, el.period, el.group);
    if (!cell) return;
    applyElementCell(cell, el, true);
    cell.classList.toggle("selected", selectedSymbols.has(el.symbol));
    cell.addEventListener("click", () => {
      const isSelected = selectedSymbols.has(el.symbol);
      if (isSelected) {
        selectedSymbols.delete(el.symbol);
      } else {
        selectedSymbols.add(el.symbol);
      }
      cell.classList.toggle("selected", !isSelected);
      cell.dataset.selected = !isSelected ? "true" : "false";
      updateSelectionCount();
      saveSelection();
      updateStudyHighlight();
    });
  });
}

function updateStudyHighlight() {
  tableEl.querySelectorAll(".cell.element").forEach((cell) => {
    const symbol = cell.dataset.symbol;
    const selected = selectedSymbols.has(symbol);
    cell.dataset.selected = selected ? "true" : "false";
  });
}

function updateSelectionCount() {
  const count = selectedSymbols.size;
  selectionCount.textContent = `${count} seleccionados`;
}

function findCell(container, period, group) {
  if (period <= 7) {
    return container.querySelector(
      `.cell[data-period="${period}"][data-group="${group}"]`
    );
  }
  return container.querySelector(
    `.fblock .cell[data-period="${period}"][data-group="${group}"]`
  );
}

function updateColumnsState() {
  tableEl.querySelectorAll(".cell.element").forEach((cell) => {
    cell.classList.remove("pending", "active-group");
    const isGroupMatch =
      trainingMode === "group" && Number(cell.dataset.group) === activeGroup;
    const isSelected = cell.dataset.selected === "true";
    cell.classList.toggle("active-group", isGroupMatch && isSelected);
  });

  if (expectedList.length && trainingMode !== "locate") {
    const current = expectedList[currentIndex];
    if (!current) return;
    const pending = findCell(tableEl, current.period, current.group);
    if (pending) pending.classList.add("pending");
  }
}

function refreshPendingForMode() {
  updateColumnsState();
}

function setMessage(text, type) {
  messageEl.textContent = text;
  messageEl.style.color =
    type === "success"
      ? "var(--success)"
      : type === "error"
      ? "var(--danger)"
      : "var(--muted)";
}

function updateNextLabel() {
  if (!expectedList.length) {
    nextElementEl.textContent = "-";
    return;
  }
  const total = expectedList.length;
  nextElementEl.textContent = `${currentIndex + 1} / ${total}`;
}

function startTimer() {
  startTime = Date.now();
  timerId = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const seconds = Math.floor(elapsed / 1000);
    const minutes = Math.floor(seconds / 60);
    const display = `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
    timerEl.textContent = display;
  }, 200);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function resetBoardVisuals() {
  tableEl.querySelectorAll(".cell.element").forEach((cell) => {
    cell.classList.remove("correct", "wrong", "pending", "revealed");
    if (!tableEl.classList.contains("filled")) {
      const symbol = cell.querySelector(".symbol");
      if (symbol) symbol.textContent = "";
    }
  });
}

function pickGroup() {
  const available = ELEMENTS.filter((el) => selectedSymbols.has(el.symbol));
  const groupsAvailable = Array.from(
    new Set(available.map((el) => el.group))
  );
  if (groupsAvailable.length === 0) {
    activeGroup = null;
    expectedList = [];
    return;
  }
  activeGroup =
    groupsAvailable[Math.floor(Math.random() * groupsAvailable.length)];
  expectedList = available.filter((el) => el.group === activeGroup).sort(
    (a, b) => a.atomic - b.atomic
  );
}

function pickRandomSet() {
  const available = ELEMENTS.filter((el) => selectedSymbols.has(el.symbol));
  const raw = randomCountInput.value;
  const count =
    raw === "all"
      ? available.length
      : Math.min(Math.max(Number(raw) || 10, 3), available.length);
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  expectedList = shuffled.slice(0, count);
  activeGroup = null;
}

function startGame() {
  if (selectedSymbols.size === 0) {
    setMessage("Selecciona al menos un elemento antes de iniciar.", "error");
    return;
  }
  saveSelection();
  running = true;
  score = 0;
  scoreEl.textContent = score;
  currentIndex = 0;
  tableEl.classList.remove("filled");
  trainingMode = modeRandom.checked ? "random" : "group";
  if (modeLocate.checked) trainingMode = "locate";
  if (trainingMode === "group") {
    pickGroup();
    if (!expectedList.length) {
      setMessage(
        "No hay elementos seleccionados en ningun grupo disponible.",
        "error"
      );
      resetGame();
      return;
    }
  } else {
    pickRandomSet();
  }
  resetBoardVisuals();
  updateColumnsState();
  updateNextLabel();
  currentGroupEl.textContent =
    trainingMode === "group" ? activeGroup : trainingMode === "locate" ? "Ubicar" : "Aleatorio";
  answerInput.disabled = trainingMode === "locate";
  checkBtn.disabled = trainingMode === "locate";
  skipBtn.disabled = false;
  micBtn.disabled = trainingMode === "locate";
  answerInput.value = "";
  answerInput.focus();
  timerEl.textContent = "00:00";
  stopTimer();
  startTimer();
  setPromptForCurrent();
  updateColumnsState();
  if (trainingMode !== "locate" && micEnabled) {
    startListening();
  } else {
    stopListening();
  }
  if (trainingMode === "locate") {
    showDragCard();
  } else {
    hideDragCard();
  }
}

function resetGame() {
  running = false;
  activeGroup = null;
  currentIndex = 0;
  score = 0;
  expectedList = [];
  trainingMode = modeRandom.checked ? "random" : "group";
  if (modeLocate.checked) trainingMode = "locate";
  scoreEl.textContent = score;
  currentGroupEl.textContent = "-";
  timerEl.textContent = "00:00";
  nextElementEl.textContent = "-";
  answerInput.value = "";
  answerInput.disabled = true;
  checkBtn.disabled = true;
  skipBtn.disabled = true;
  micBtn.disabled = true;
  stopTimer();
  resetBoardVisuals();
  updateColumnsState();
  stopListening();
  setMessage("Listo para empezar.");
  hideElementInfo();
  hideDragCard();
  tableEl.classList.add("filled");
  renderTable();
  updateMicUI();
}

function loadSelection() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    ELEMENTS.forEach((el) => selectedSymbols.add(el.symbol));
    return;
  }
  try {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed) && parsed.length > 0) {
      parsed.forEach((symbol) => selectedSymbols.add(symbol));
    } else {
      ELEMENTS.forEach((el) => selectedSymbols.add(el.symbol));
    }
  } catch (error) {
    ELEMENTS.forEach((el) => selectedSymbols.add(el.symbol));
  }
}

function saveSelection() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...selectedSymbols]));
}

function openConfig() {
  configModal.classList.add("open");
  configModal.setAttribute("aria-hidden", "false");
}

function closeConfig() {
  configModal.classList.remove("open");
  configModal.setAttribute("aria-hidden", "true");
}

function normalizeText(value) {
  if (!value) return "";
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]/g, "");
}

function setPromptForCurrent() {
  const expected = expectedList[currentIndex];
  if (!expected) return;
  if (trainingMode === "locate") {
    updateDragCard(expected);
  } else {
    setMessage("", "");
  }
}

function revealSymbol(expected) {
  const cell = findCell(tableEl, expected.period, expected.group);
  if (!cell) return;
  cell.classList.add("revealed", "correct");
  const symbol = cell.querySelector(".symbol");
  if (symbol) symbol.textContent = expected.symbol;
}

function handleCorrect(expected) {
  revealSymbol(expected);
  score += 10;
  scoreEl.textContent = score;
  playSuccessSound();
  currentIndex += 1;
  updateColumnsState();
  updateNextLabel();
  if (trainingMode === "locate") {
    const next = expectedList[currentIndex];
    if (next) updateDragCard(next);
  }

  if (currentIndex >= expectedList.length) {
    setMessage("Excelente. Completaste la columna.", "success");
    running = false;
    answerInput.disabled = true;
    checkBtn.disabled = true;
    skipBtn.disabled = true;
    micBtn.disabled = true;
    stopTimer();
    stopListening();
  } else {
    setMessage("Correcto. Siguiente.", "success");
    setTimeout(setPromptForCurrent, 400);
  }
}

function markWrong(expected) {
  const cell = findCell(tableEl, expected.period, expected.group);
  if (cell) {
    cell.classList.add("wrong");
    setTimeout(() => cell.classList.remove("wrong"), 600);
  }
  score = Math.max(0, score - 5);
  scoreEl.textContent = score;
  playErrorSound();
  setMessage("No es correcto. Intenta de nuevo.", "error");
}

function checkAnswer(input) {
  if (!running) return;
  if (trainingMode === "locate") return;
  const expected = expectedList[currentIndex];
  if (!expected) return;
  const normalized = normalizeText(input);
  const symbolNormalized = normalizeText(expected.symbol);
  const nameNormalized = normalizeText(expected.name);

  if (normalized === symbolNormalized || normalized === nameNormalized) {
    handleCorrect(expected);
  } else {
    markWrong(expected);
  }
}

function onElementClick(event) {
  const target = event.target.closest(".cell.element");
  if (!target) return;
  if (!running) {
    showElementInfo(target.dataset.symbol, target);
    return;
  }
  if (trainingMode !== "locate") return;
  const expected = expectedList[currentIndex];
  if (!expected) return;
  if (Number(target.dataset.atomic) === expected.atomic) {
    handleCorrect(expected);
  } else {
    markWrong(expected);
  }
}

function updateDragCard(expected) {
  dragCurrentSymbol = expected.symbol;
  dragSymbol.textContent = expected.symbol;
  dragName.textContent = expected.name;
}

function showDragCard() {
  const expected = expectedList[currentIndex];
  if (expected) updateDragCard(expected);
  dragCard.classList.add("open");
  dragCard.setAttribute("aria-hidden", "false");
}

function hideDragCard() {
  dragCard.classList.remove("open");
  dragCard.setAttribute("aria-hidden", "true");
  dragCurrentSymbol = null;
}

function onDragStart(event) {
  if (!running || trainingMode !== "locate") return;
  event.dataTransfer.setData("text/plain", dragCurrentSymbol || "");
  event.dataTransfer.effectAllowed = "move";
}

function onDragOver(event) {
  if (!running || trainingMode !== "locate") return;
  event.preventDefault();
  const cell = event.target.closest(".cell.element");
  if (cell) cell.classList.add("drop-target");
}

function onDragLeave(event) {
  const cell = event.target.closest(".cell.element");
  if (cell) cell.classList.remove("drop-target");
}

function onDrop(event) {
  if (!running || trainingMode !== "locate") return;
  event.preventDefault();
  const cell = event.target.closest(".cell.element");
  if (!cell) return;
  cell.classList.remove("drop-target");
  const expected = expectedList[currentIndex];
  if (!expected) return;
  if (Number(cell.dataset.atomic) === expected.atomic) {
    handleCorrect(expected);
  } else {
    markWrong(expected);
  }
}

async function loadDetails() {
  try {
    const data =
      typeof window !== "undefined" && window.PERIODIC_DATA
        ? window.PERIODIC_DATA
        : await (async () => {
            const response = await fetch("data/PeriodicTableJSON.json");
            if (!response.ok) throw new Error("No se pudo cargar el dataset");
            return response.json();
          })();
    if (Array.isArray(data.elements)) {
      data.elements.forEach((el) => {
        detailsBySymbol.set(el.symbol, el);
        if (typeof el.number === "number") {
          detailsByAtomic.set(el.number, el);
        }
      });
    }
  } catch (error) {
    setMessage("No se pudo cargar la informacion detallada.", "error");
  }
}

function ensureRecognition() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    micStatus.textContent = "Microfono no soportado";
    return null;
  }
  const recognizer = new SpeechRecognition();
  recognizer.lang = "es-ES";
  recognizer.interimResults = false;
  recognizer.maxAlternatives = 1;
  recognizer.continuous = true;
  recognizer.onstart = () => {
    micActive = true;
    updateMicUI();
  };
  recognizer.onend = () => {
    micActive = false;
    updateMicUI();
    if (running && micWanted) {
      setTimeout(() => {
        try {
          recognizer.start();
        } catch (error) {
          // ignore
        }
      }, 400);
    }
  };
  recognizer.onerror = (event) => {
    micStatus.textContent = `Error microfono: ${event.error}`;
  };
  recognizer.onresult = (event) => {
    const result = event.results[event.results.length - 1];
    if (!result || !result.isFinal) return;
    const transcript = result[0].transcript;
    checkAnswer(transcript);
  };
  return recognizer;
}

function startListening() {
  if (!recognition) recognition = ensureRecognition();
  if (!recognition) return;
  micWanted = true;
  if (micActive) return;
  try {
    recognition.start();
  } catch (error) {
    updateMicUI();
  }
}

function stopListening() {
  if (!recognition) return;
  try {
    micWanted = false;
    recognition.stop();
  } catch (error) {
    // ignore
  }
  updateMicUI();
}

function updateMicUI() {
  micBtn.textContent = micEnabled ? "Desactivar micro" : "Activar micro";
  micStatus.textContent = micEnabled
    ? micActive
      ? "Microfono activo"
      : "Microfono en espera"
    : "Microfono apagado";
}

function loadSoundSetting() {
  const stored = localStorage.getItem(SOUND_STORAGE_KEY);
  if (stored === "false") soundEnabled = false;
  soundToggle.checked = soundEnabled;
}

function saveSoundSetting() {
  localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
}

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playTone(frequency, duration, type = "sine") {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.value = 0.05;
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start();
  oscillator.stop(ctx.currentTime + duration);
}

function playSuccessSound() {
  playTone(880, 0.12, "triangle");
  setTimeout(() => playTone(1320, 0.1, "triangle"), 140);
}

function playErrorSound() {
  playTone(220, 0.18, "sawtooth");
}

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);
skipBtn.addEventListener("click", () => {
  if (!running) return;
  const expected = expectedList[currentIndex];
  if (!expected) return;
  setMessage(`Omitido: ${expected.symbol} - ${expected.name}`, "error");
  revealSymbol(expected);
  currentIndex += 1;
  updateColumnsState();
  updateNextLabel();
  if (currentIndex >= expectedList.length) {
    running = false;
    answerInput.disabled = true;
    checkBtn.disabled = true;
    skipBtn.disabled = true;
    micBtn.disabled = true;
    stopTimer();
    stopListening();
  } else {
    setTimeout(setPromptForCurrent, 400);
  }
});

checkBtn.addEventListener("click", () => {
  checkAnswer(answerInput.value);
  answerInput.value = "";
  answerInput.focus();
});

answerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkAnswer(answerInput.value);
    answerInput.value = "";
  }
});


modeGroup.addEventListener("change", () => {
  trainingMode = "group";
  refreshPendingForMode();
});

modeRandom.addEventListener("change", () => {
  trainingMode = "random";
  refreshPendingForMode();
});

modeLocate.addEventListener("change", () => {
  trainingMode = "locate";
  refreshPendingForMode();
});

selectAllBtn.addEventListener("click", () => {
  ELEMENTS.forEach((el) => selectedSymbols.add(el.symbol));
  renderSelectionTable();
  updateSelectionCount();
  saveSelection();
  updateStudyHighlight();
});

selectNoneBtn.addEventListener("click", () => {
  selectedSymbols.clear();
  renderSelectionTable();
  updateSelectionCount();
  saveSelection();
  updateStudyHighlight();
});

micBtn.addEventListener("click", () => {
  if (!running || micBtn.disabled) return;
  micEnabled = !micEnabled;
  if (micEnabled) {
    startListening();
  } else {
    stopListening();
  }
  updateMicUI();
});

soundToggle.addEventListener("change", () => {
  soundEnabled = soundToggle.checked;
  saveSoundSetting();
});

document.addEventListener("click", (event) => {
  if (!infoFloat.classList.contains("open")) return;
  if (infoFloat.contains(event.target)) return;
  if (event.target.closest(".cell.element")) return;
  hideElementInfo();
});

configBtn.addEventListener("click", () => {
  renderSelectionTable();
  updateSelectionCount();
  openConfig();
});

closeConfigBtn.addEventListener("click", closeConfig);
configModal.addEventListener("click", (event) => {
  if (event.target === configModal) closeConfig();
});

tableEl.addEventListener("click", onElementClick);
tableEl.addEventListener("dragover", onDragOver);
tableEl.addEventListener("dragleave", onDragLeave);
tableEl.addEventListener("drop", onDrop);
dragCard.setAttribute("draggable", "true");
dragCard.addEventListener("dragstart", onDragStart);

loadSelection();
loadSpanishSummaries();
loadSoundSetting();
loadDetails().finally(() => {
  renderTable();
  renderSelectionTable();
  updateSelectionCount();
  resetGame();
  updateMicUI();
});

