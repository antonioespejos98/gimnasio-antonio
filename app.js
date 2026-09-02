const ASSET = "./assets/training/";
const STORAGE_KEY = "antonio-gym-app-v1";

const routines = [
  {
    id: "martes",
    day: "Martes",
    short: "DÍA 1",
    title: "Empuje",
    goal: "Pecho · Hombro · Tríceps",
    sections: [
      {
        title: "Calentamiento",
        note: "Activa hombros antes de empezar",
        items: [
          ["Calentamiento de rotadores con goma", "2 × 10 rep · 70 % 1RM", "antonio-rotadores-goma-generado.webp", "Sin descanso indicado en la rutina."]
        ]
      },
      {
        title: "Bloque principal",
        note: "Trabajo de fuerza",
        items: [
          ["Press inclinado con mancuernas", "3 series", "antonio-press-inclinado-mancuernas.png", "8 rep · 70 % · 90 s / 8 rep · 80 % · 120 s / 8 rep · 80 % · 120 s."],
          ["Press horizontal en máquina", "3 series", "antonio-press-horizontal-maquina.png", "10 rep · 70 % · 90 s / 10 rep · 70 % · 90 s / 8 rep · 80 % · 120 s."],
          ["Aperturas en contractor de pecho", "3 × 12 rep · 70 % 1RM", "antonio-aperturas-contractor.png", "90 s de descanso entre series."],
          ["Elevaciones laterales con polea baja", "3 series", "antonio-elevaciones-laterales-polea.png", "8 rep · 70 % · 90 s / 8 rep · 80 % · 120 s / 8 rep · 80 % · 120 s."],
          ["Fondos en paralelas", "3 series", "antonio-fondos-paralelas.png", "8 rep · 70 % · 90 s / 8 rep · 80 % · 120 s / 8 rep · 80 % · 120 s."],
          ["Tríceps unilateral tras nuca en polea", "3 series", "antonio-triceps-unilateral-tras-nuca-generado.webp", "8 rep · 70 % · 90 s / 8 rep · 80 % · 120 s / 8 rep · 80 % · 120 s."]
        ]
      },
      {
        title: "Estiramientos",
        note: "Vuelta a la calma",
        items: [
          ["Estiramiento de hombro", "Sin tiempo indicado", "antonio-estiramiento-hombro.png", "Vuelta a la calma."],
          ["Estiramiento de pectoral", "Sin tiempo indicado", "antonio-estiramiento-pectoral.png", "Vuelta a la calma."],
          ["Estiramiento de tríceps", "Sin tiempo indicado", "antonio-estiramiento-triceps.png", "Vuelta a la calma."]
        ]
      }
    ]
  },
  {
    id: "jueves",
    day: "Jueves",
    short: "DÍA 2",
    title: "Tirón",
    goal: "Espalda · Hombro posterior · Bíceps",
    sections: [
      {
        title: "Calentamiento",
        note: "Activa espalda y hombros",
        items: [
          ["Remo en suspensión", "3 × 10 rep", "antonio-remo-suspension.png", "30 s de descanso entre series."],
          ["Calentamiento de rotadores con goma", "3 × 10 rep · 70 % 1RM", "antonio-rotadores-goma-generado.webp", "30 s de descanso entre series."]
        ]
      },
      {
        title: "Bloque principal",
        note: "Trabajo de fuerza",
        items: [
          ["Dominadas en semipronación", "3 × 8 rep · 70 % 1RM", "antonio-dominadas-semipronacion.png", "90 s de descanso entre series."],
          ["Remo en barra T (agarre ancho)", "3 series", "antonio-remo-barra-t.png", "10 rep · 70 % · 90 s / 8 rep · 80 % · 120 s / 8 rep · 80 % · 120 s."],
          ["Remo sentado en polea baja", "3 series", "antonio-remo-sentado-polea-baja.png", "10 rep · 70 % · 90 s / 8 rep · 80 % · 120 s / 8 rep · 80 % · 120 s."],
          ["Pullover unilateral", "3 × 12 rep · 70 % 1RM", "antonio-pullover-unilateral-generado.webp", "90 s de descanso entre series."],
          ["Pájaros en máquina", "3 × 12 rep · 70 % 1RM", "antonio-pajaros-maquina.png", "90 s de descanso entre series."],
          ["Curl de bíceps con barra", "3 × 10 rep · 70 % 1RM", "antonio-curl-biceps-barra.png", "90 s de descanso entre series."]
        ]
      },
      {
        title: "Estiramientos",
        note: "Vuelta a la calma",
        items: [
          ["Estiramiento de dorsal", "Sin tiempo indicado", "antonio-estiramiento-dorsal.png", "Vuelta a la calma."],
          ["Estiramiento de lumbares (II)", "Sin tiempo indicado", "antonio-estiramiento-lumbares.png", "Vuelta a la calma."]
        ]
      }
    ]
  },
  {
    id: "sabado",
    day: "Sábado",
    short: "DÍA 3",
    title: "Torso",
    goal: "Pecho · Espalda · Hombros · Brazos",
    sections: [
      {
        title: "Calentamiento",
        note: "Prepara el tren superior",
        items: [
          ["Calentamiento de rotadores con goma", "2 × 10 rep · 70 % 1RM", "antonio-rotadores-goma-generado.webp", "30 s de descanso entre series."],
          ["Remo en suspensión", "2 × 10 rep", "antonio-remo-suspension.png", "30 s de descanso entre series."]
        ]
      },
      {
        title: "Bloque principal",
        note: "Trabajo completo de torso",
        items: [
          ["Press de banca plano con barra", "3 × 8 rep · 80 % 1RM", "antonio-press-banca-barra.png", "120 s de descanso entre series."],
          ["Remo con barra", "3 × 8 rep · 80 % 1RM", "antonio-remo-barra.png", "120 s de descanso entre series."],
          ["Press militar de pie", "3 × 8 rep · 80 % 1RM", "antonio-press-militar-pie-generado.webp", "120 s de descanso entre series."],
          ["Jalón polea al frente (agarre amplio)", "3 × 12 rep · 70 % 1RM", "antonio-jalon-frente-amplio.png", "90 s de descanso entre series."],
          ["Cruces de pie con poleas", "3 × 10 rep · 70 % 1RM", "antonio-cruces-poleas.png", "90 s de descanso entre series."],
          ["Press francés con mancuerna", "3 × 10 rep · 70 % 1RM", "antonio-press-frances-mancuerna.png", "90 s de descanso entre series."],
          ["Curl de bíceps sentado con mancuernas", "3 × 10 rep · 70 % 1RM", "antonio-curl-biceps-sentado.png", "90 s de descanso entre series."]
        ]
      }
    ]
  }
];

const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
}[char]));

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      activeDay: saved?.activeDay || suggestedDay(),
      weights: saved?.weights || {},
      history: saved?.history && typeof saved.history === "object" ? saved.history : {}
    };
  } catch {
    return { activeDay: suggestedDay(), weights: {}, history: {} };
  }
}

function suggestedDay() {
  const today = new Date().getDay();
  if (today === 2) return "martes";
  if (today === 4) return "jueves";
  if (today === 6) return "sabado";
  if (today < 2 || today === 0) return "martes";
  if (today < 4) return "jueves";
  return "sabado";
}

const state = loadState();
const tabs = document.querySelector("#dayTabs");
const content = document.querySelector("#routineContent");
const viewer = document.querySelector("#imageViewer");

function itemKey(routine, section, name) {
  return `${routine.id}|${section.title}|${name}`;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function removeNonMainWeightData() {
  const allowedKeys = new Set(routines.flatMap((routine) => routine.sections
    .filter((section) => section.title === "Bloque principal")
    .flatMap((section) => section.items.map(([name]) => itemKey(routine, section, name)))));
  let changed = false;

  for (const key of Object.keys(state.weights)) {
    if (allowedKeys.has(key)) continue;
    delete state.weights[key];
    changed = true;
  }
  for (const key of Object.keys(state.history)) {
    if (allowedKeys.has(key)) continue;
    delete state.history[key];
    changed = true;
  }
  if (changed) saveState();
}

function localDateKey() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatHistoryDate(date) {
  return new Intl.DateTimeFormat("es-ES", { day: "2-digit", month: "short", year: "numeric" })
    .format(new Date(`${date}T12:00:00`));
}

function formatWeight(weight) {
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(weight);
}

function renderHistory(history, key, openHistoryKey) {
  if (!history.length) return `<p class="history-empty">Sin marcas todavía</p>`;

  const first = history[0].weight;
  const last = history[history.length - 1].weight;
  const change = Math.round((last - first) * 100) / 100;
  const changeText = history.length > 1
    ? `${change > 0 ? "+" : ""}${formatWeight(change)} kg`
    : "Primera marca";
  const changeClass = change > 0 ? "is-up" : change < 0 ? "is-down" : "";

  return `
    <details class="weight-history"${key === openHistoryKey ? " open" : ""}>
      <summary>
        <span>Historial <b>${history.length}</b></span>
        <em class="${changeClass}">${escapeHtml(changeText)}</em>
      </summary>
      <ol>
        ${[...history].reverse().map((entry) => `
          <li>
            <label class="history-date">
              <span>Fecha</span>
              <input
                type="date"
                value="${entry.date}"
                max="${localDateKey()}"
                data-history-date
                data-history-key="${escapeHtml(key)}"
                data-original-date="${entry.date}"
                aria-label="Fecha del registro de ${escapeHtml(formatWeight(entry.weight))} kg"
              />
            </label>
            <strong>${escapeHtml(formatWeight(entry.weight))} kg</strong>
            <button
              class="delete-mark"
              type="button"
              data-delete-history
              data-history-key="${escapeHtml(key)}"
              data-history-date="${entry.date}"
              aria-label="Borrar registro del ${escapeHtml(formatHistoryDate(entry.date))}"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" /></svg>
            </button>
          </li>
        `).join("")}
      </ol>
    </details>
  `;
}

function registerWeight(key) {
  const rawWeight = String(state.weights[key] || "").trim().replace(",", ".");
  const weight = Number(rawWeight);
  if (!rawWeight || !Number.isFinite(weight) || weight < 0) return;

  const date = localDateKey();
  const history = Array.isArray(state.history[key]) ? [...state.history[key]] : [];
  const todayIndex = history.findIndex((entry) => entry.date === date);
  const mark = { date, weight: Math.round(weight * 100) / 100 };

  if (todayIndex >= 0) history[todayIndex] = mark;
  else history.push(mark);

  history.sort((a, b) => a.date.localeCompare(b.date));
  state.history[key] = history;
  state.weights[key] = String(mark.weight);
  saveState();
  renderRoutine(key);
}

function updateHistoryDate(key, originalDate, newDate) {
  if (!newDate || newDate === originalDate) return;
  const history = Array.isArray(state.history[key]) ? [...state.history[key]] : [];
  const movingEntry = history.find((entry) => entry.date === originalDate);
  if (!movingEntry) return;

  if (newDate > localDateKey()) {
    window.alert("La fecha no puede ser posterior a hoy.");
    renderRoutine(key);
    return;
  }

  if (history.some((entry) => entry.date === newDate)) {
    window.alert("Ya existe una marca para esa fecha.");
    renderRoutine(key);
    return;
  }

  movingEntry.date = newDate;
  history.sort((a, b) => a.date.localeCompare(b.date));
  state.history[key] = history;
  state.weights[key] = String(history[history.length - 1].weight);
  saveState();
  renderRoutine(key);
}

function deleteHistoryEntry(key, date) {
  const history = Array.isArray(state.history[key]) ? state.history[key] : [];
  const entry = history.find((mark) => mark.date === date);
  if (!entry) return;
  if (!window.confirm(`¿Borrar la marca de ${formatWeight(entry.weight)} kg del ${formatHistoryDate(date)}?`)) return;

  const remaining = history.filter((mark) => mark.date !== date);
  if (remaining.length) {
    state.history[key] = remaining;
    state.weights[key] = String(remaining[remaining.length - 1].weight);
  } else {
    delete state.history[key];
    delete state.weights[key];
  }
  saveState();
  renderRoutine(remaining.length ? key : "");
}

function renderTabs() {
  tabs.innerHTML = routines.map((routine) => `
    <button class="day-tab" type="button" role="tab" data-day="${routine.id}" aria-selected="${routine.id === state.activeDay}">
      ${routine.day}<small>${routine.short}</small>
    </button>
  `).join("");
}

function renderRoutine(openHistoryKey = "") {
  const routine = routines.find((entry) => entry.id === state.activeDay) || routines[0];
  document.querySelector("#routineDay").textContent = `${routine.day.toUpperCase()} · ${routine.short}`;
  document.querySelector("#routineTitle").textContent = routine.title;
  document.querySelector("#routineGoal").textContent = routine.goal;

  content.innerHTML = routine.sections.map((section, sectionIndex) => `
    <section class="routine-section">
      <div class="section-head">
        <span>${String(sectionIndex + 1).padStart(2, "0")}</span>
        <div><h3>${escapeHtml(section.title)}</h3><p>${escapeHtml(section.note)}</p></div>
      </div>
      <div class="exercise-grid">
        ${section.items.map(([name, dose, image, cue]) => {
          const tracksWeight = section.title === "Bloque principal";
          const key = tracksWeight ? itemKey(routine, section, name) : "";
          const value = tracksWeight ? state.weights[key] || "" : "";
          const history = tracksWeight && Array.isArray(state.history[key]) ? state.history[key] : [];
          return `
            <article class="exercise-card">
              <button class="exercise-image" type="button" data-image="${ASSET}${escapeHtml(image)}" data-title="${escapeHtml(name)}" aria-label="Ampliar imagen de ${escapeHtml(name)}">
                <img src="${ASSET}${escapeHtml(image)}" alt="Demostración de ${escapeHtml(name)}" loading="lazy" />
                <span aria-hidden="true">↗</span>
              </button>
              <div class="exercise-body">
                <h4>${escapeHtml(name)}</h4>
                <p class="dose">${escapeHtml(dose)}</p>
                <p class="cue">${escapeHtml(cue)}</p>
                ${tracksWeight ? `
                  <div class="weight-entry">
                    <label class="weight-field">
                      <input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done" data-weight-key="${escapeHtml(key)}" value="${escapeHtml(value)}" aria-label="Peso usado en ${escapeHtml(name)}" placeholder="Peso usado" />
                      <span>KG</span>
                    </label>
                    <button class="record-weight" type="button" data-record-key="${escapeHtml(key)}" aria-label="Registrar peso de ${escapeHtml(name)}">Registrar</button>
                  </div>
                  ${renderHistory(history, key, openHistoryKey)}
                ` : ""}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `).join("");

  updateProgress();
}

function updateProgress() {
  const routine = routines.find((entry) => entry.id === state.activeDay) || routines[0];
  const keys = routine.sections
    .filter((section) => section.title === "Bloque principal")
    .flatMap((section) => section.items.map(([name]) => itemKey(routine, section, name)));
  const filled = keys.filter((key) => String(state.weights[key] || "").trim()).length;
  const percent = keys.length ? Math.round((filled / keys.length) * 100) : 0;
  document.querySelector("#progressValue").textContent = `${filled}/${keys.length}`;
  document.querySelector("#progressBar").style.width = `${percent}%`;
}

function selectDay(id) {
  if (!routines.some((routine) => routine.id === id)) return;
  state.activeDay = id;
  saveState();
  renderTabs();
  renderRoutine();
  document.querySelector(".routine-head").scrollIntoView({ behavior: "smooth", block: "start" });
}

tabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-day]");
  if (button) selectDay(button.dataset.day);
});

content.addEventListener("input", (event) => {
  const input = event.target.closest("[data-weight-key]");
  if (!input) return;
  state.weights[input.dataset.weightKey] = input.value;
  saveState();
  updateProgress();
});

content.addEventListener("keydown", (event) => {
  const input = event.target.closest("[data-weight-key]");
  if (!input || event.key !== "Enter") return;
  event.preventDefault();
  registerWeight(input.dataset.weightKey);
});

content.addEventListener("change", (event) => {
  const dateInput = event.target.closest("[data-history-date]");
  if (!dateInput) return;
  updateHistoryDate(dateInput.dataset.historyKey, dateInput.dataset.originalDate, dateInput.value);
});

content.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete-history]");
  if (deleteButton) {
    deleteHistoryEntry(deleteButton.dataset.historyKey, deleteButton.dataset.historyDate);
    return;
  }

  const recordButton = event.target.closest("[data-record-key]");
  if (recordButton) {
    registerWeight(recordButton.dataset.recordKey);
    return;
  }

  const button = event.target.closest("[data-image]");
  if (!button) return;
  document.querySelector("#viewerImage").src = button.dataset.image;
  document.querySelector("#viewerImage").alt = `Demostración de ${button.dataset.title}`;
  document.querySelector("#viewerTitle").textContent = button.dataset.title;
  viewer.showModal();
});

document.querySelector("#viewerClose").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (event) => {
  const bounds = viewer.getBoundingClientRect();
  const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (outside) viewer.close();
});

function updateConnection() {
  const status = document.querySelector("#connectionStatus");
  const online = navigator.onLine;
  status.classList.toggle("is-offline", !online);
  status.querySelector("span").textContent = online ? "Disponible" : "Sin conexión";
}

window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);

removeNonMainWeightData();
renderTabs();
renderRoutine();
updateConnection();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js"));
}
