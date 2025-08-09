// ========== Configuración ==========
const RAPIDAPI_KEY = "ab5d0bceecmshcd4d84ee61a2a74p1f2aa1jsn400679d91eb0";
const RAPIDAPI_HOST = "melted-polar-ice-cap.p.rapidapi.com";
const API_URL = "https://melted-polar-ice-cap.p.rapidapi.com/api/arctic-api";

// ========== Utilidades ==========
function showStatus(message, type = "info") {
  const el = document.getElementById("status");
  el.className = `alert alert-${type}`;
  el.textContent = message;
  el.classList.remove("d-none");
}

function hideStatus() {
  const el = document.getElementById("status");
  el.classList.add("d-none");
}

function renderCard(data, index) {
  const { year, extent } = data;

  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-lg-4";

  col.innerHTML = `
    <div class="card card-iss h-100">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">Septiembre ${year}</h5>
        <p class="card-text mb-2">Extensión promedio del hielo marino:</p>
        <div class="kv mb-3">
          <div class="item">
            <span class="key">Área</span>
            <span class="value">${extent} millones km²</span>
          </div>
        </div>
        <span class="text-muted mt-auto small">Fuente: Observaciones satelitales</span>
      </div>
    </div>
  `;

  return col;
}

// ========== Fetch ==========
async function fetchIceData() {
  const res = await fetch(API_URL, {
    method: "GET",
    headers: {
      "X-RapidAPI-Key": RAPIDAPI_KEY,
      "X-RapidAPI-Host": RAPIDAPI_HOST
    }
  });

  if (!res.ok) {
    throw new Error(`Error HTTP ${res.status}`);
  }

  return res.json();
}

// ========== Inicio ==========
document.addEventListener("DOMContentLoaded", () => {
  const cardsRow = document.getElementById("cardsRow");
  const btnSample = document.getElementById("btnSample");
  const btnClear = document.getElementById("btnClear");

  const todayEl = document.getElementById("today");
  if (todayEl) {
    const d = new Date();
    todayEl.textContent = d.toLocaleDateString();
  }

  btnSample.addEventListener("click", async () => {
    btnSample.disabled = true;
    btnSample.textContent = "Cargando datos…";
    showStatus("Consultando datos del Ártico…", "info");

    try {
      const data = await fetchIceData();
      const items = Array.isArray(data) ? data.slice(0, 5) : [];

      cardsRow.innerHTML = "";
      items.forEach((item, idx) => {
        const card = renderCard(item, idx);
        cardsRow.appendChild(card);
      });

      hideStatus();
    } catch (err) {
      console.error(err);
      showStatus(`Error al obtener datos: ${err.message}`, "danger");
    }

    btnSample.disabled = false;
    btnSample.textContent = "Tomar 5 lecturas";
  });

  btnClear.addEventListener("click", () => {
    cardsRow.innerHTML = "";
    hideStatus();
  });
});
