
const f = (factor) => ({
  toBase: (v) => v * factor,
  fromBase: (v) => v / factor,
});


const CATEGORIES = {
  longueur: {
    label: "Longueur",            
    units: {
      mm: { label: "Millimètre (mm)", ...f(0.001) },
      cm: { label: "Centimètre (cm)", ...f(0.01) },
      m:  { label: "Mètre (m)", ...f(1) },
      km: { label: "Kilomètre (km)", ...f(1000) },
      in: { label: "Pouce (in)", ...f(0.0254) },
      ft: { label: "Pied (ft)", ...f(0.3048) },
      mi: { label: "Mile (mi)", ...f(1609.344) },
    },
  },
  masse: {
    label: "Masse",             
    units: {
      mg: { label: "Milligramme (mg)", ...f(0.000001) },
      g:  { label: "Gramme (g)", ...f(0.001) },
      kg: { label: "Kilogramme (kg)", ...f(1) },
      t:  { label: "Tonne (t)", ...f(1000) },
      lb: { label: "Livre (lb)", ...f(0.45359237) },
      oz: { label: "Once (oz)", ...f(0.028349523125) },
    },
  },
  temperature: {
    label: "Température",        
    units: {
      C: { label: "Celsius (°C)", toBase: (v) => v, fromBase: (v) => v },
      F: { label: "Fahrenheit (°F)", toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => v * 9 / 5 + 32 },
      K: { label: "Kelvin (K)", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
    },
  },
  devises: {
    label: "Devises",            
    note: "Taux indicatifs saisis dans le code, modifiables dans l'objet RATES.",
    units: {},                   
  },
};

 
const RATES = { TND: 1, EUR: 3.4, USD: 3.1, GBP: 3.9 };

for (const [code, rate] of Object.entries(RATES)) {
  CATEGORIES.devises.units[code] = { label: code, ...f(rate) };
}


const categoryEl = document.getElementById("category");
const valueEl = document.getElementById("value");
const fromEl = document.getElementById("from");
const toEl = document.getElementById("to");
const swapBtn = document.getElementById("swap");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");
const noteEl = document.getElementById("note");

function fillSelect(select, options, selected) {
  select.innerHTML = "";
  for (const [key, label] of options) {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = label;
    select.appendChild(opt);
  }
  if (selected) select.value = selected;
}


function loadCategory() {
  const cat = CATEGORIES[categoryEl.value];
  const options = Object.entries(cat.units).map(([k, u]) => [k, u.label]);
  const keys = options.map((o) => o[0]);

  fillSelect(fromEl, options, keys[0]);
  fillSelect(toEl, options, keys[1] || keys[0]);   // different default unit for "Vers"
  noteEl.textContent = cat.note || "";
  convert();
}


function format(n) {
  const clean = Number(n.toPrecision(12));          // removes 0.1+0.2 style errors
  return clean.toLocaleString("fr-FR", { maximumFractionDigits: 6 });
}

function convert() {
  const raw = valueEl.value.trim().replace(",", ".");   // accept "12,5" and "12.5"

  
  if (raw === "") {
    showError("Veuillez saisir une valeur.");
    return;
  }
  const number = Number(raw);
  if (!Number.isFinite(number)) {
    showError("La valeur doit être un nombre (ex : 12,5).");
    return;
  }

  errorEl.textContent = "";
  valueEl.classList.remove("invalid");

  const cat = CATEGORIES[categoryEl.value];
  const from = cat.units[fromEl.value];
  const to = cat.units[toEl.value];

  
  const result = to.fromBase(from.toBase(number));
  resultEl.textContent = `${format(number)} ${fromEl.value} = ${format(result)} ${toEl.value}`;
}

function showError(message) {
  errorEl.textContent = message;
  resultEl.textContent = "—";
}


function swapUnits() {
  const tmp = fromEl.value;
  fromEl.value = toEl.value;
  toEl.value = tmp;
  convert();
}


categoryEl.addEventListener("change", loadCategory);
valueEl.addEventListener("input", convert);      // live result while typing
fromEl.addEventListener("change", convert);
toEl.addEventListener("change", convert);
swapBtn.addEventListener("click", swapUnits);


fillSelect(categoryEl, Object.entries(CATEGORIES).map(([k, c]) => [k, c.label]));
valueEl.value = "1";
loadCategory();