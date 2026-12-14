// COMPLETO: no hay que tocarlo. Tú solo escribes los eventos.
const lienzo = document.getElementById("lienzo");
let color = "#222222";

for (let i = 0; i < 144; i++) {
  const c = document.createElement("div");
  c.className = "celda";
  c.dataset.fila = Math.floor(i / 12) + 1;
  c.dataset.columna = (i % 12) + 1;
  lienzo.appendChild(c);
}

export function elegirColor(nuevo) {
  color = nuevo;
  document.getElementById("muestra").style.background = color;
}
export function pintar(celda) { celda.style.background = color; }
export function borrar(celda) { celda.style.background = ""; }
export function limpiar() { lienzo.querySelectorAll(".celda").forEach(borrar); }
export function guardar() {
  const colores = [...lienzo.children].map((c) => c.style.background);
  localStorage.setItem("pixelart", JSON.stringify(colores));
  document.getElementById("mensaje").textContent = "Guardado";
}
export function cargar() {
  const colores = JSON.parse(localStorage.getItem("pixelart")) || [];
  colores.forEach((c, i) => (lienzo.children[i].style.background = c));
}
elegirColor(color);
