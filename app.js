const ASSET = "./assets/training/";
const STORAGE_KEY = "antonio-gym-app-v1";
const MANAGER_STORAGE_KEY = "manager-antonio-app-v1";
const DATABASE_NAME = "antonio-gym-storage";
const DATABASE_VERSION = 1;
const DATABASE_STORE = "app-state";
const DATABASE_RECORD_KEY = "current";
const BACKUP_FORMAT = "antonio-gym-backup";
const LAST_BACKUP_KEY = "antonio-gym-last-file-backup";

let durableWriteQueue = Promise.resolve();
let saveRevision = 0;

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
    id: "viernes",
    day: "Viernes",
    short: "DÍA 3",
    title: "Piernas",
    goal: "Cuádriceps · Isquios · Gemelos · Aductores · Glúteos",
    sections: [
      {
        title: "Bloque principal",
        note: "Trabajo completo de piernas",
        items: [
          ["Prensa de piernas para cuádriceps", "3 × 10 rep · 70 % 1RM", "antonio-prensa-cuadriceps-generado.webp", "90 s de descanso entre series."],
          ["Curl femoral tumbado para isquios", "3 × 12 rep · 70 % 1RM", "antonio-curl-femoral-generado.webp", "90 s de descanso entre series."],
          ["Elevaciones de gemelos en prensa", "3 × 15 rep · 70 % 1RM", "antonio-gemelos-prensa-generado.webp", "60 s de descanso entre series."],
          ["Aductores en máquina", "3 × 12 rep · 70 % 1RM", "antonio-aductores-maquina-generado.jpg", "90 s de descanso entre series."],
          ["Patada de glúteo en máquina", "3 × 12 rep por pierna · 70 % 1RM", "antonio-patada-gluteo-maquina-generado.jpg", "90 s de descanso entre series."]
        ]
      }
    ]
  },
  {
    id: "sabado",
    day: "Sábado",
    short: "DÍA 4",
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

// Keep the original storage IDs when moving these exercises to Friday. This
// preserves localStorage, IndexedDB and older backups without copying records.
const movedLegExercises = new Set([
  "Prensa de piernas para cuádriceps",
  "Curl femoral tumbado para isquios",
  "Elevaciones de gemelos en prensa"
]);

// Alternatives share a routine slot, but keep the name-based storage key of
// each exercise. Existing keys must never change when adding a variation.
const exerciseAlternatives = {
  "Press de banca plano con barra": [["Press de banca plano en máquina", "antonio-press-banca-plano-maquina-generado.jpg"]],
  "Press inclinado con mancuernas": [["Press inclinado en máquina", "antonio-press-inclinado-maquina-generado.jpg"]],
  "Elevaciones laterales con polea baja": [["Elevaciones laterales con mancuernas", "antonio-elevaciones-laterales-mancuernas-generado.jpg"]],
  "Curl de bíceps con barra": [["Curl de bíceps en máquina", "antonio-curl-biceps-maquina-generado.jpg"]],
  "Press militar de pie": [["Press militar en máquina", "antonio-press-militar-maquina-generado.jpg"]],
  "Curl de bíceps sentado con mancuernas": [["Curl de bíceps en máquina", "antonio-curl-biceps-maquina-generado.jpg"]],
  "Patada de glúteo en máquina": [["Patada de glúteo en polea", "antonio-patada-gluteo-polea-generado.jpg"]]
};

function exerciseVariants(item) {
  return [item, ...(exerciseAlternatives[item[0]] || []).map(([name, image]) => [name, item[1], image, item[3]])];
}

const metricConfig = {
  weight: {
    title: "Peso corporal",
    subtitle: "Evolución corporal",
    unit: "kg",
    step: "0.1",
    icon: "KG",
    color: "#b9ef57"
  },
  pushups: {
    title: "Flexiones máximas",
    subtitle: "Máximo en una serie",
    unit: "flexiones",
    step: "1",
    icon: "FX",
    color: "#70b8ff"
  }
};

const metricSeed = {
  weight: [{ date: "2026-07-21", value: 75 }, { date: "2026-10-11", value: 80.5 }],
  pushups: [{ date: "2026-07-21", value: 30 }]
};

const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
}[char]));

function cleanMetricRows(rows, fallback) {
  const source = Array.isArray(rows) ? rows : fallback;
  return source
    .filter((entry) => entry && /^\d{4}-\d{2}-\d{2}$/.test(String(entry.date)) && Number.isFinite(Number(entry.value)))
    .map((entry) => ({ date: String(entry.date), value: Number(entry.value) }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function initialMetrics(saved) {
  const confirmedWeight = (rows, version) => Number(version || 0) >= 1 ? rows : [...rows.filter((row) => row.date !== "2026-10-11"), { date: "2026-10-11", value: 80.5 }].sort((a, b) => a.date.localeCompare(b.date));
  if (saved?.metrics && Array.isArray(saved.metrics.weight) && Array.isArray(saved.metrics.pushups)) {
    return {
      reportedWeightVersion: 1,
      weight: confirmedWeight(cleanMetricRows(saved.metrics.weight, []), saved.metrics.reportedWeightVersion),
      pushups: cleanMetricRows(saved.metrics.pushups, [])
    };
  }

  try {
    const manager = JSON.parse(managerStorage.getItem(MANAGER_STORAGE_KEY));
    if (manager?.muscle && Array.isArray(manager.muscle.weight) && Array.isArray(manager.muscle.pushups)) {
      return {
        reportedWeightVersion: 1,
        weight: confirmedWeight(cleanMetricRows(manager.muscle.weight, metricSeed.weight), manager.muscle.reportedWeightVersion),
        pushups: cleanMetricRows(manager.muscle.pushups, metricSeed.pushups)
      };
    }
  } catch {
    // El Manager puede no haberse usado en este navegador.
  }

  return {
    reportedWeightVersion: 1,
    weight: cleanMetricRows(metricSeed.weight, []),
    pushups: cleanMetricRows(metricSeed.pushups, [])
  };
}

function normalizeExerciseHistory(savedHistory) {
  if (!savedHistory || typeof savedHistory !== "object") return {};
  return Object.fromEntries(Object.entries(savedHistory).map(([key, history]) => [
    key,
    Array.isArray(history) ? history.map((entry) => {
      const normalized = { ...entry };
      const repetitions = entry?.reps ?? entry?.sets;
      delete normalized.sets;
      if (repetitions !== undefined && repetitions !== "") normalized.reps = repetitions;
      return normalized;
    }) : history
  ]));
}

function normalizeState(saved) {
  const savedAt = Number(saved?._savedAt);
  return {
    activeDay: routines.some((routine) => routine.id === saved?.activeDay) ? saved.activeDay : suggestedDay(),
    weights: saved?.weights && typeof saved.weights === "object" ? saved.weights : {},
    reps: saved?.reps && typeof saved.reps === "object"
      ? saved.reps
      : saved?.sets && typeof saved.sets === "object" ? saved.sets : {},
    history: normalizeExerciseHistory(saved?.history),
    activeVariants: saved?.activeVariants && typeof saved.activeVariants === "object" ? { ...saved.activeVariants } : {},
    metrics: initialMetrics(saved),
    _savedAt: Number.isFinite(savedAt) && savedAt > 0 ? savedAt : 0
  };
}

function loadState() {
  try {
    const saved = JSON.parse(managerStorage.getItem(STORAGE_KEY));
    return normalizeState(saved);
  } catch {
    return normalizeState(null);
  }
}

function suggestedDay() {
  const today = new Date().getDay();
  if (today === 2) return "martes";
  if (today === 4) return "jueves";
  if (today === 5) return "viernes";
  if (today === 6) return "sabado";
  if (today < 2 || today === 0) return "martes";
  if (today < 4) return "jueves";
  return "sabado";
}

const state = loadState();
const tabs = document.querySelector("#dayTabs");
const content = document.querySelector("#routineContent");
const viewer = document.querySelector("#imageViewer");
const metricCards = document.querySelector("#metricCards");

function itemKey(routine, section, name) {
  const storageDay = routine.id === "viernes" && section.title === "Bloque principal" && movedLegExercises.has(name)
    ? "sabado" : routine.id;
  return `${storageDay}|${section.title}|${name}`;
}

function setSaveStatus(message, status = "saved") {
  const element = document.querySelector("#saveStatus");
  if (!element) return;
  element.textContent = message;
  element.dataset.status = status;
}

function openStorageDatabase() {
  if (!("indexedDB" in window)) return Promise.resolve(null);
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(DATABASE_STORE)) {
        database.createObjectStore(DATABASE_STORE, { keyPath: "key" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function writeIndexedState(snapshot) {
  const database = await openStorageDatabase();
  if (!database) return false;
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(DATABASE_STORE, "readwrite");
    transaction.objectStore(DATABASE_STORE).put({
      key: DATABASE_RECORD_KEY,
      savedAt: snapshot._savedAt,
      state: snapshot
    });
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
  database.close();
  return true;
}

async function readIndexedState() {
  const database = await openStorageDatabase();
  if (!database) return null;
  const record = await new Promise((resolve, reject) => {
    const transaction = database.transaction(DATABASE_STORE, "readonly");
    const request = transaction.objectStore(DATABASE_STORE).get(DATABASE_RECORD_KEY);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
  database.close();
  return record;
}

function stateSnapshot() {
  return JSON.parse(JSON.stringify(state));
}

function formatBackupMoment(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function setBackupStatus(message, status = "saved") {
  const element = document.querySelector("#backupFileStatus");
  if (!element) return;
  element.textContent = message;
  element.dataset.status = status;
}

function loadBackupStatus() {
  try {
    const moment = managerStorage.getItem(LAST_BACKUP_KEY);
    const formatted = formatBackupMoment(moment);
    if (formatted) setBackupStatus(`Última copia descargada: ${formatted}`);
  } catch {
    // El estado de la copia es informativo; no impide guardar los entrenamientos.
  }
}

function downloadBackupFile() {
  saveState();
  if (window.managerDesktop) {
    try { window.managerDesktop.saveBackup('gym'); setBackupStatus('Copia guardada en datos/copias-manuales.'); }
    catch (error) { setBackupStatus(`No se pudo guardar la copia: ${error.message}`, 'error'); }
    return;
  }
  const createdAt = new Date().toISOString();
  const payload = {
    format: BACKUP_FORMAT,
    version: 1,
    createdAt,
    state: stateSnapshot()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `antonio-gimnasio-${localDateKey()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  try {
    managerStorage.setItem(LAST_BACKUP_KEY, createdAt);
  } catch {
    // La descarga ya contiene todos los datos aunque no se recuerde su fecha.
  }
  setBackupStatus(`Copia descargada: ${formatBackupMoment(createdAt)}`);
}

async function restoreBackupFile(file) {
  if (!file) return;
  setBackupStatus("Comprobando la copia…", "saving");
  try {
    const payload = JSON.parse(await file.text());
    if (payload?.format !== BACKUP_FORMAT || payload?.version !== 1 || !payload?.state) {
      throw new Error("Formato de copia no reconocido");
    }
    const restored = payload.state;
    const hasValidData = restored
      && typeof restored === "object"
      && restored.weights && typeof restored.weights === "object"
      && restored.history && typeof restored.history === "object"
      && Array.isArray(restored.metrics?.weight)
      && Array.isArray(restored.metrics?.pushups);
    if (!hasValidData) throw new Error("La copia está incompleta");

    Object.assign(state, normalizeState(restored));
    removeNonMainWeightData(false);
    saveState();
    renderTabs();
    renderMetricCards();
    renderRoutine();
    setBackupStatus(`Copia restaurada: ${formatBackupMoment(payload.createdAt || Date.now())}`);
  } catch {
    setBackupStatus("No se pudo restaurar: el archivo no es una copia válida.", "error");
  }
}

function saveState() {
  state._savedAt = Date.now();
  const snapshot = stateSnapshot();
  const revision = ++saveRevision;
  let savedLocally = false;
  setSaveStatus("Guardando…", "saving");

  try {
    managerStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    savedLocally = true;
  } catch {
    // IndexedDB sigue disponible como almacenamiento alternativo en muchos navegadores.
  }

  if (window.managerDisk) {
    managerDisk.queue.then((saved) => setSaveStatus(saved ? "Guardado en el archivo de datos" : "Pendiente de guardar en disco", saved ? "saved" : "error"));
    return;
  }
  durableWriteQueue = durableWriteQueue
    .catch(() => undefined)
    .then(() => writeIndexedState(snapshot));

  durableWriteQueue.then((savedInDatabase) => {
    if (revision !== saveRevision) return;
    if (savedLocally || savedInDatabase) setSaveStatus("Guardado en este dispositivo", "saved");
    else setSaveStatus("No se pudo guardar. Comprueba el navegador.", "error");
  }).catch(() => {
    if (revision !== saveRevision) return;
    if (savedLocally) setSaveStatus("Guardado en este dispositivo", "saved");
    else setSaveStatus("No se pudo guardar. Comprueba el navegador.", "error");
  });
}

function removeNonMainWeightData(persistChanges = true) {
  const allowedKeys = new Set(routines.flatMap((routine) => routine.sections
    .filter((section) => section.title === "Bloque principal")
    .flatMap((section) => section.items.flatMap((item) => exerciseVariants(item)
      .map(([name]) => itemKey(routine, section, name))))));
  let changed = false;

  for (const key of Object.keys(state.weights)) {
    if (allowedKeys.has(key)) continue;
    delete state.weights[key];
    changed = true;
  }
  for (const key of Object.keys(state.reps)) {
    if (allowedKeys.has(key)) continue;
    delete state.reps[key];
    changed = true;
  }
  for (const key of Object.keys(state.history)) {
    if (allowedKeys.has(key)) continue;
    delete state.history[key];
    changed = true;
  }
  if (changed && persistChanges) saveState();
  return changed;
}

async function hydrateDurableState() {
  try {
    const record = await readIndexedState();
    const databaseSavedAt = Number(record?.savedAt || record?.state?._savedAt || 0);
    const currentSavedAt = Number(state._savedAt || 0);

    if (record?.state && databaseSavedAt > currentSavedAt) {
      Object.assign(state, normalizeState(record.state));
      removeNonMainWeightData(false);
      try {
        managerStorage.setItem(STORAGE_KEY, JSON.stringify(stateSnapshot()));
      } catch {
        // La copia de IndexedDB ya permite recuperar los datos.
      }
      renderTabs();
      renderMetricCards();
      renderRoutine();
      setSaveStatus("Datos recuperados y guardados", "saved");
      return;
    }
  } catch {
    // Si IndexedDB no está disponible, localStorage continúa funcionando.
  }

  saveState();
}

async function requestPersistentStorage() {
  if (!navigator.storage?.persist) return;
  try {
    const alreadyPersistent = navigator.storage.persisted ? await navigator.storage.persisted() : false;
    if (!alreadyPersistent) await navigator.storage.persist();
  } catch {
    // Algunos navegadores móviles no ofrecen almacenamiento persistente explícito.
  }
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

function currentWeekRange() {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  const toKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  return { start: toKey(monday), end: toKey(sunday) };
}

function weeklyLoadSummary() {
  const { start, end } = currentWeekRange();
  let total = 0;
  let records = 0;

  Object.values(state.history).forEach((history) => {
    if (!Array.isArray(history)) return;
    history.forEach((entry) => {
      if (!entry?.date || entry.date < start || entry.date > end) return;
      const weight = Number(entry.weight);
      if (!Number.isFinite(weight) || weight < 0) return;
      const reps = Number.isInteger(Number(entry.reps)) && Number(entry.reps) > 0 ? Number(entry.reps) : 1;
      total += weight * reps;
      records += 1;
    });
  });

  return { total: Math.round(total * 100) / 100, records };
}

function formatMetricValue(metric, value) {
  const maximumFractionDigits = metric === "pushups" ? 0 : 2;
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits }).format(value);
}

function metricChart(rows, metric) {
  if (!rows.length) return `<div class="metric-chart-empty">Sin datos para mostrar</div>`;
  const config = metricConfig[metric];
  const values = rows.map((entry) => Number(entry.value));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = Math.max((max - min) * 0.2, max * 0.04, 1);
  const chartMin = Math.max(0, min - padding);
  const range = Math.max(max + padding - chartMin, 1);
  const left = 12;
  const right = 288;
  const top = 12;
  const bottom = 78;
  const xAt = (index) => rows.length === 1 ? 150 : left + (index / (rows.length - 1)) * (right - left);
  const yAt = (value) => bottom - ((value - chartMin) / range) * (bottom - top);
  const points = values.map((value, index) => `${xAt(index)},${yAt(value)}`).join(" ");

  return `
    <svg class="metric-chart" viewBox="0 0 300 90" role="img" aria-label="Evolución de ${escapeHtml(config.title)}">
      <line x1="12" y1="78" x2="288" y2="78" />
      <line x1="12" y1="45" x2="288" y2="45" />
      <polyline points="${points}" style="stroke:${config.color}" />
      ${values.map((value, index) => `<circle cx="${xAt(index)}" cy="${yAt(value)}" r="4" style="stroke:${config.color}" />`).join("")}
    </svg>
  `;
}

function renderMetricCards(openMetric = "") {
  metricCards.innerHTML = Object.entries(metricConfig).map(([metric, config]) => {
    const rows = state.metrics[metric] || [];
    const first = rows[0];
    const latest = rows.at(-1);
    const change = first && latest ? Math.round((latest.value - first.value) * 100) / 100 : 0;
    const changeText = rows.length > 1
      ? `${change > 0 ? "+" : ""}${formatMetricValue(metric, change)} ${config.unit}`
      : "Primer registro";
    const changeClass = change > 0 ? "is-up" : change < 0 ? "is-down" : "";

    return `
      <details class="metric-card" data-metric-card="${metric}"${metric === openMetric ? " open" : ""}>
        <summary>
          <span class="metric-icon">${config.icon}</span>
          <span class="metric-summary-copy"><small>${escapeHtml(config.subtitle)}</small><strong>${escapeHtml(config.title)}</strong></span>
          <span class="metric-current"><strong>${latest ? `${formatMetricValue(metric, latest.value)} <small>${escapeHtml(config.unit)}</small>` : "Sin datos"}</strong><em class="${changeClass}">${escapeHtml(changeText)}</em></span>
        </summary>
        <div class="metric-card__body">
          ${metricChart(rows, metric)}
          <div class="metric-new-entry">
            <label><span>Fecha</span><input type="date" max="${localDateKey()}" value="${localDateKey()}" data-metric-new-date="${metric}" /></label>
            <label><span>${metric === "weight" ? "Peso" : "Máximo"}</span><input type="number" min="0" step="${config.step}" inputmode="decimal" placeholder="${latest ? formatMetricValue(metric, latest.value) : "0"}" data-metric-new-value="${metric}" /></label>
            <button type="button" data-metric-add="${metric}">Registrar</button>
          </div>
          <div class="metric-history">
            <div class="metric-history__head"><strong>Historial</strong><span>${rows.length} ${rows.length === 1 ? "registro" : "registros"}</span></div>
            ${rows.length ? `
              <ol>
                ${[...rows].reverse().map((entry) => `
                  <li>
                    <input type="date" max="${localDateKey()}" value="${entry.date}" data-metric-date="${metric}" data-original-date="${entry.date}" aria-label="Fecha de ${escapeHtml(config.title)}" />
                    <span class="metric-value-edit"><input type="number" min="0" step="${config.step}" inputmode="decimal" value="${entry.value}" data-metric-value="${metric}" data-metric-date-key="${entry.date}" aria-label="Valor de ${escapeHtml(config.title)} del ${escapeHtml(formatHistoryDate(entry.date))}" /><small>${escapeHtml(config.unit)}</small></span>
                    <button class="delete-mark" type="button" data-metric-delete="${metric}" data-metric-delete-date="${entry.date}" aria-label="Borrar ${escapeHtml(config.title)} del ${escapeHtml(formatHistoryDate(entry.date))}">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" /></svg>
                    </button>
                  </li>
                `).join("")}
              </ol>
            ` : `<p class="metric-history-empty">Todavía no hay registros.</p>`}
          </div>
        </div>
      </details>
    `;
  }).join("");
}

function normalizeMetricValue(metric, rawValue) {
  const parsed = Number(String(rawValue).trim().replace(",", "."));
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return metric === "pushups" ? Math.round(parsed) : Math.round(parsed * 100) / 100;
}

function addMetricEntry(metric) {
  const date = metricCards.querySelector(`[data-metric-new-date="${metric}"]`)?.value;
  const valueInput = metricCards.querySelector(`[data-metric-new-value="${metric}"]`);
  const value = normalizeMetricValue(metric, valueInput?.value ?? "");
  if (!date || value === null || valueInput?.value === "") {
    window.alert("Introduce una fecha y un valor válidos.");
    return;
  }

  const rows = [...(state.metrics[metric] || [])];
  const existingIndex = rows.findIndex((entry) => entry.date === date);
  const entry = { date, value };
  if (existingIndex >= 0) rows[existingIndex] = entry;
  else rows.push(entry);
  rows.sort((a, b) => a.date.localeCompare(b.date));
  state.metrics[metric] = rows;
  saveState();
  renderMetricCards(metric);
}

function saveMetricWhileTyping(metric, date, rawValue) {
  const value = normalizeMetricValue(metric, rawValue);
  if (!date || value === null || String(rawValue).trim() === "") return;
  const rows = [...(state.metrics[metric] || [])];
  const existingIndex = rows.findIndex((entry) => entry.date === date);
  const entry = { date, value };
  if (existingIndex >= 0) rows[existingIndex] = entry;
  else rows.push(entry);
  rows.sort((a, b) => a.date.localeCompare(b.date));
  state.metrics[metric] = rows;
  saveState();
}

function updateMetricDate(metric, originalDate, newDate) {
  if (!newDate || newDate === originalDate) return;
  const rows = [...(state.metrics[metric] || [])];
  const entry = rows.find((row) => row.date === originalDate);
  if (!entry) return;
  if (newDate > localDateKey()) {
    window.alert("La fecha no puede ser posterior a hoy.");
    renderMetricCards(metric);
    return;
  }
  if (rows.some((row) => row.date === newDate)) {
    window.alert("Ya existe un registro para esa fecha.");
    renderMetricCards(metric);
    return;
  }
  entry.date = newDate;
  rows.sort((a, b) => a.date.localeCompare(b.date));
  state.metrics[metric] = rows;
  saveState();
  renderMetricCards(metric);
}

function updateMetricValue(metric, date, rawValue) {
  const value = normalizeMetricValue(metric, rawValue);
  if (value === null) {
    window.alert("Introduce un valor válido.");
    renderMetricCards(metric);
    return;
  }
  state.metrics[metric] = (state.metrics[metric] || []).map((entry) => entry.date === date ? { ...entry, value } : entry);
  saveState();
  renderMetricCards(metric);
}

function deleteMetricEntry(metric, date) {
  const config = metricConfig[metric];
  const entry = (state.metrics[metric] || []).find((row) => row.date === date);
  if (!config || !entry) return;
  if (!window.confirm(`¿Borrar el registro de ${formatMetricValue(metric, entry.value)} ${config.unit} del ${formatHistoryDate(date)}?`)) return;
  state.metrics[metric] = state.metrics[metric].filter((row) => row.date !== date);
  saveState();
  renderMetricCards(metric);
}

// Epley applies to repetitions in one set, not the sum of several sets.
function estimateOneRepMax(weight, reps) {
  const load = Number(weight);
  const repetitions = Number(reps);
  if (!Number.isFinite(load) || load <= 0 || !Number.isInteger(repetitions) || repetitions < 1 || repetitions > 15) return null;
  const estimate = repetitions === 1 ? load : load * (1 + repetitions / 30);
  return Number.isFinite(estimate) ? estimate : null;
}

function renderOneRepMax(history, name) {
  // Imported histories may not be sorted. Always use the latest date, even
  // when that record is incomplete; an older estimate would be misleading.
  const latest = history.reduce((last, entry) => !last || entry.date > last.date ? entry : last, null);
  const estimate = latest ? estimateOneRepMax(latest.weight, latest.reps) : null;
  const roundedLoad = (load) => escapeHtml(formatWeight(Math.round(load * 10) / 10));
  const bodyweightExercise = /^(Fondos|Dominadas)\b/.test(name);
  let detail = "Registra el peso y las repeticiones de una serie.";
  if (latest) {
    const date = formatHistoryDate(latest.date);
    if (!Number.isFinite(Number(latest.weight)) || Number(latest.weight) <= 0) {
      detail = `${date} · Añade un peso mayor que 0 kg para estimarlo.`;
    } else if (estimate === null) {
      detail = `${date} · Completa el último registro con 1–15 repeticiones de una serie.`;
    } else {
      detail = `${date} · ${formatWeight(latest.weight)} kg × ${latest.reps} rep.`;
    }
  }
  return `
    <div class="one-rep-max" aria-label="1RM estimado de ${escapeHtml(name)}">
      <div class="one-rep-max__head">
        <span>1RM estimado</span>
        <strong>${estimate === null ? "—" : `≈ ${roundedLoad(estimate)} <small>kg</small>`}</strong>
      </div>
      <p>${escapeHtml(detail)}</p>
      ${estimate === null ? "" : `
        <div class="one-rep-max__loads" aria-label="Porcentajes aproximados del 1RM">
          <div><span>70 %</span><strong>≈ ${roundedLoad(estimate * 0.7)} kg</strong></div>
          <div><span>80 %</span><strong>≈ ${roundedLoad(estimate * 0.8)} kg</strong></div>
        </div>
      `}
      ${estimate !== null && Number(latest.reps) > 10 ? `<p class="one-rep-max__notice">Menor precisión con más de 10 repeticiones.</p>` : ""}
      ${bodyweightExercise ? `<p class="one-rep-max__notice">Solo válido si los kg anotados son el peso corporal + lastre, sin asistencia.</p>` : ""}
      <details class="one-rep-max__help">
        <summary>Cómo se calcula</summary>
        <p>Máximo aproximado para una repetición. Fórmula de Epley: peso × (1 + repeticiones / 30). Con 1 repetición se usa el peso registrado. Se calcula con el último registro por fecha y con las repeticiones de una sola serie cercana al fallo; si te quedaban repeticiones, puede subestimar tu máximo. En mancuernas, el resultado es por mancuerna si anotas el peso de una sola.</p>
      </details>
    </div>
  `;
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
            <strong class="history-weight">${escapeHtml(formatWeight(entry.weight))} kg</strong>
            <label class="history-reps">
              <span>REP.</span>
              <input
                type="number"
                min="1"
                max="999"
                inputmode="numeric"
                value="${entry.reps || ""}"
                placeholder="Rep."
                data-history-reps
                data-history-key="${escapeHtml(key)}"
                data-history-date="${entry.date}"
                aria-label="Repeticiones del registro de ${escapeHtml(formatWeight(entry.weight))} kg"
              />
            </label>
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
  const rawReps = String(state.reps[key] || "").trim();
  const reps = Number(rawReps);
  if (rawReps && (!Number.isInteger(reps) || reps < 1 || reps > 999)) {
    window.alert("Las repeticiones deben ser un número entero entre 1 y 999.");
    return;
  }

  const date = localDateKey();
  const history = Array.isArray(state.history[key]) ? [...state.history[key]] : [];
  const todayIndex = history.findIndex((entry) => entry.date === date);
  const mark = { date, weight: Math.round(weight * 100) / 100, ...(rawReps ? { reps } : {}) };

  if (todayIndex >= 0) history[todayIndex] = mark;
  else history.push(mark);

  history.sort((a, b) => a.date.localeCompare(b.date));
  state.history[key] = history;
  state.weights[key] = String(mark.weight);
  if (rawReps) state.reps[key] = String(reps);
  else delete state.reps[key];
  saveState();
  renderRoutine(key);
}

function updateHistoryReps(key, date, rawValue) {
  const normalized = String(rawValue || "").trim();
  const reps = Number(normalized);
  if (normalized && (!Number.isInteger(reps) || reps < 1 || reps > 999)) {
    window.alert("Las repeticiones deben ser un número entero entre 1 y 999.");
    renderRoutine(key);
    return;
  }

  const history = Array.isArray(state.history[key]) ? [...state.history[key]] : [];
  const entry = history.find((mark) => mark.date === date);
  if (!entry) return;
  if (normalized) entry.reps = reps;
  else delete entry.reps;
  state.history[key] = history;

  const latest = history[history.length - 1];
  if (latest?.reps) state.reps[key] = String(latest.reps);
  else delete state.reps[key];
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
    if (remaining[remaining.length - 1].reps) state.reps[key] = String(remaining[remaining.length - 1].reps);
    else delete state.reps[key];
  } else {
    delete state.history[key];
    delete state.weights[key];
    delete state.reps[key];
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
        ${section.items.map((item) => {
          const variants = section.title === "Bloque principal" ? exerciseVariants(item) : [item];
          const groupKey = itemKey(routine, section, item[0]);
          const selected = Number.isInteger(state.activeVariants[groupKey])
            ? Math.max(0, Math.min(variants.length - 1, state.activeVariants[groupKey])) : 0;
          const cards = variants.map(([name, dose, image, cue], index) => {
          const tracksWeight = section.title === "Bloque principal";
          const key = tracksWeight ? itemKey(routine, section, name) : "";
          const value = tracksWeight ? state.weights[key] || "" : "";
          const repsValue = tracksWeight ? state.reps[key] || "" : "";
          const history = tracksWeight && Array.isArray(state.history[key]) ? state.history[key] : [];
          return `
            <article class="exercise-card${image.endsWith("-generado.jpg") ? " exercise-card--illustrated" : ""}"${variants.length > 1 ? ` data-variant-index="${index}"${index !== selected ? ' inert aria-hidden="true"' : ""}` : ""}>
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
                    <label class="reps-field">
                      <input type="number" min="1" max="999" inputmode="numeric" autocomplete="off" enterkeyhint="done" data-reps-key="${escapeHtml(key)}" value="${escapeHtml(repsValue)}" aria-label="Repeticiones realizadas en ${escapeHtml(name)}" placeholder="Rep." />
                      <span>REP.</span>
                    </label>
                    <button class="record-weight" type="button" data-record-key="${escapeHtml(key)}" aria-label="Registrar peso de ${escapeHtml(name)}">Registrar</button>
                  </div>
                  ${renderOneRepMax(history, name)}
                  ${renderHistory(history, key, openHistoryKey)}
                ` : ""}
              </div>
            </article>
          `;
          }).join("");
          if (variants.length === 1) return cards;
          return `
            <div class="exercise-slot" data-variant-group="${escapeHtml(groupKey)}" data-active-index="${selected}">
              <div class="variant-nav">
                <button type="button" data-variant-step="-1" aria-label="Variante anterior de ${escapeHtml(item[0])}"${selected === 0 ? " disabled" : ""}>‹</button>
                <p><span>Desliza para cambiar</span><strong data-variant-status aria-live="polite" aria-atomic="true">${selected + 1} / ${variants.length}</strong></p>
                <button type="button" data-variant-step="1" aria-label="Variante siguiente de ${escapeHtml(item[0])}"${selected === variants.length - 1 ? " disabled" : ""}>›</button>
              </div>
              <div class="exercise-variants" role="group" aria-roledescription="carrusel" aria-label="Alternativas de ${escapeHtml(item[0])}" tabindex="0">${cards}</div>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `).join("");

  content.querySelectorAll("[data-variant-group]").forEach((group) => {
    const track = group.querySelector(".exercise-variants");
    track.scrollLeft = Number(group.dataset.activeIndex) * track.clientWidth;
  });
  updateProgress();
}

function updateVariantSelection(track) {
  if (!track.isConnected || !track.clientWidth) return;
  const group = track.closest("[data-variant-group]");
  const cards = [...track.children];
  const index = Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
  group.dataset.activeIndex = String(index);
  cards.forEach((card, cardIndex) => {
    card.inert = cardIndex !== index;
    if (cardIndex !== index) card.setAttribute("aria-hidden", "true");
    else card.removeAttribute("aria-hidden");
  });
  group.querySelector("[data-variant-status]").textContent = `${index + 1} / ${cards.length}`;
  group.querySelector('[data-variant-step="-1"]').disabled = index === 0;
  group.querySelector('[data-variant-step="1"]').disabled = index === cards.length - 1;
  if (state.activeVariants[group.dataset.variantGroup] !== index) {
    state.activeVariants[group.dataset.variantGroup] = index;
    saveState();
  }
}

function moveVariant(group, step) {
  const track = group.querySelector(".exercise-variants");
  const index = Math.max(0, Math.min(track.children.length - 1, Number(group.dataset.activeIndex) + step));
  track.scrollTo({ left: index * track.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

// Native scrolling preserves vertical page gestures and supports touch swipes.
// A debounce also covers browsers without the scrollend event.
const variantScrollTimers = new WeakMap();
content.addEventListener("scroll", (event) => {
  const track = event.target;
  if (!track.matches?.(".exercise-variants")) return;
  window.clearTimeout(variantScrollTimers.get(track));
  variantScrollTimers.set(track, window.setTimeout(() => updateVariantSelection(track), 140));
}, true);
content.addEventListener("scrollend", (event) => {
  if (!event.target.matches?.(".exercise-variants")) return;
  window.clearTimeout(variantScrollTimers.get(event.target));
  updateVariantSelection(event.target);
}, true);

if ("ResizeObserver" in window) {
  // The initial observer callback must not cancel an in-progress arrow swipe.
  let previousWidth = content.clientWidth;
  new ResizeObserver(() => {
    const width = content.clientWidth;
    if (width === previousWidth) return;
    previousWidth = width;
    content.querySelectorAll("[data-variant-group]").forEach((group) => {
      const track = group.querySelector(".exercise-variants");
      track.scrollLeft = Number(group.dataset.activeIndex) * track.clientWidth;
    });
  }).observe(content);
}

function updateProgress() {
  const routine = routines.find((entry) => entry.id === state.activeDay) || routines[0];
  const slots = routine.sections
    .filter((section) => section.title === "Bloque principal")
    .flatMap((section) => section.items.map((item) => exerciseVariants(item).map(([name]) => itemKey(routine, section, name))));
  const filled = slots.filter((keys) => keys.some((key) => String(state.weights[key] || "").trim())).length;
  const percent = slots.length ? Math.round((filled / slots.length) * 100) : 0;
  document.querySelector("#progressValue").textContent = `${filled}/${slots.length}`;
  document.querySelector("#progressBar").style.width = `${percent}%`;
  const weekly = weeklyLoadSummary();
  document.querySelector("#weeklyLoadValue").textContent = `${formatWeight(weekly.total)} kg`;
  document.querySelector("#weeklyLoadDetail").textContent = weekly.records
    ? `${weekly.records} ${weekly.records === 1 ? "registro" : "registros"} · peso × rep.`
    : "Sin registros esta semana";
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

metricCards.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-metric-add]");
  if (addButton) {
    addMetricEntry(addButton.dataset.metricAdd);
    return;
  }
  const deleteButton = event.target.closest("[data-metric-delete]");
  if (deleteButton) deleteMetricEntry(deleteButton.dataset.metricDelete, deleteButton.dataset.metricDeleteDate);
});

metricCards.addEventListener("change", (event) => {
  const newValueInput = event.target.closest("[data-metric-new-value]");
  if (newValueInput) {
    const metric = newValueInput.dataset.metricNewValue;
    const date = metricCards.querySelector(`[data-metric-new-date="${metric}"]`)?.value;
    saveMetricWhileTyping(metric, date, newValueInput.value);
    renderMetricCards(metric);
    return;
  }
  const dateInput = event.target.closest("[data-metric-date]");
  if (dateInput) {
    updateMetricDate(dateInput.dataset.metricDate, dateInput.dataset.originalDate, dateInput.value);
    return;
  }
  const valueInput = event.target.closest("[data-metric-value]");
  if (valueInput) updateMetricValue(valueInput.dataset.metricValue, valueInput.dataset.metricDateKey, valueInput.value);
});

metricCards.addEventListener("input", (event) => {
  const input = event.target.closest("[data-metric-new-value]");
  if (!input) return;
  const metric = input.dataset.metricNewValue;
  const date = metricCards.querySelector(`[data-metric-new-date="${metric}"]`)?.value;
  saveMetricWhileTyping(metric, date, input.value);
});

content.addEventListener("input", (event) => {
  const weightInput = event.target.closest("[data-weight-key]");
  if (weightInput) state.weights[weightInput.dataset.weightKey] = weightInput.value;
  const repsInput = event.target.closest("[data-reps-key]");
  if (repsInput) {
    if (repsInput.value) state.reps[repsInput.dataset.repsKey] = repsInput.value;
    else delete state.reps[repsInput.dataset.repsKey];
  }
  if (!weightInput && !repsInput) return;
  saveState();
  updateProgress();
});

content.addEventListener("keydown", (event) => {
  if (event.target.matches(".exercise-variants") && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    moveVariant(event.target.closest("[data-variant-group]"), event.key === "ArrowRight" ? 1 : -1);
    return;
  }
  const input = event.target.closest("[data-weight-key], [data-reps-key]");
  if (!input || event.key !== "Enter") return;
  event.preventDefault();
  registerWeight(input.dataset.weightKey || input.dataset.repsKey);
});

content.addEventListener("change", (event) => {
  const repsInput = event.target.closest("[data-history-reps]");
  if (repsInput) {
    updateHistoryReps(repsInput.dataset.historyKey, repsInput.dataset.historyDate, repsInput.value);
    return;
  }
  const dateInput = event.target.closest("[data-history-date]");
  if (!dateInput) return;
  updateHistoryDate(dateInput.dataset.historyKey, dateInput.dataset.originalDate, dateInput.value);
});

content.addEventListener("click", (event) => {
  const variantButton = event.target.closest("[data-variant-step]");
  if (variantButton) {
    moveVariant(variantButton.closest("[data-variant-group]"), Number(variantButton.dataset.variantStep));
    return;
  }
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
function syncExternalGymState() {
  try {
    const incoming = JSON.parse(managerStorage.getItem(STORAGE_KEY));
    if (!incoming || Number(incoming._savedAt || 0) <= Number(state._savedAt || 0)) return;
    Object.assign(state, normalizeState(incoming));
    const snapshot = stateSnapshot();
    durableWriteQueue = window.managerDisk ? managerDisk.queue : durableWriteQueue.catch(() => undefined).then(() => writeIndexedState(snapshot));
    durableWriteQueue.catch(() => undefined);
    setSaveStatus("Guardado en este dispositivo", "saved");
    renderTabs();
    renderMetricCards();
    renderRoutine();
  } catch { /* Keep the current state if the external copy cannot be read. */ }
}
window.addEventListener("storage", (event) => { if (event.key === STORAGE_KEY) syncExternalGymState(); });
window.addEventListener("focus", syncExternalGymState);
window.addEventListener("pagehide", () => {
  syncExternalGymState();
  try {
    managerStorage.setItem(STORAGE_KEY, JSON.stringify(stateSnapshot()));
  } catch {
    // La escritura principal ya se intentó al modificar cada dato.
  }
});

document.addEventListener("pointerdown", requestPersistentStorage, { once: true, capture: true });
document.querySelector("#downloadBackup").addEventListener("click", downloadBackupFile);
document.querySelector("#restoreBackup").addEventListener("change", (event) => {
  restoreBackupFile(event.target.files?.[0]);
  event.target.value = "";
});

function renderGymDisk() {
  Object.assign(state, normalizeState(JSON.parse(managerStorage.getItem(STORAGE_KEY))));
  removeNonMainWeightData(false);
  renderTabs(); renderMetricCards(); renderRoutine(); updateConnection(); loadBackupStatus();
  if (typeof managerDiskControls === "function") {
    document.querySelector("#gymDiskControls").innerHTML = managerDiskControls(); bindManagerDiskEvents();
  }
}
window.managerDiskReload = renderGymDisk;
if (typeof managerDiskBoot === "function") void managerDiskBoot(renderGymDisk);
else {
  renderGymDisk();
  void hydrateDurableState();
}

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  let reloadingForUpdate = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloadingForUpdate) return;
    reloadingForUpdate = true;
    window.location.reload();
  });

  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./service-worker.js?v=20", { updateViaCache: "none" });
      await registration.update();
    } catch {
      // La app continúa funcionando online aunque el navegador no permita instalarla.
    }
  });
}
