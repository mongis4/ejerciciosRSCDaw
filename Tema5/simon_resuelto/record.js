// Récord en localStorage. Se entera del final de la partida por el CustomEvent.
const CLAVE = "simonRecord";

function cargar() {
  return Number(localStorage.getItem(CLAVE)) || 0;
}

export function pintarRecord() {
  document.getElementById("record").textContent = cargar();
}

export function escucharFin() {
  document.addEventListener("simon:fin", (event) => {
    if (event.detail.ronda > cargar()) {
      localStorage.setItem(CLAVE, event.detail.ronda);
    }
    pintarRecord();
  });
}
