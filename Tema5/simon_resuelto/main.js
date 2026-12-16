// Conecta los eventos con las funciones. No hay lógica de juego aquí.
import { empezar, pulsar, perder, estaAceptando } from "./simon.js";
import { padDe } from "./ui.js";
import { escucharFin, pintarRecord } from "./record.js";

const TECLAS = { 1: "verde", 2: "rojo", 3: "amarillo", 4: "azul" };

// Delegación: un solo listener para los 4 botones
document.getElementById("tablero").addEventListener("click", (event) => {
  const pad = event.target.closest(".pad");
  if (pad) pulsar(pad.dataset.color);
});

// NUEVO 4: keydown + event.repeat. Si dejas una tecla pulsada, el navegador
// repite keydown sin parar. event.repeat es true en esas repeticiones.
document.addEventListener("keydown", (event) => {
  if (event.repeat) return;
  const color = TECLAS[event.key];
  if (!color) return;
  padDe(color).classList.add("pulsado");
  pulsar(color);
});

// keyup: al SOLTAR la tecla se quita el efecto de "hundido".
document.addEventListener("keyup", (event) => {
  const color = TECLAS[event.key];
  if (color) padDe(color).classList.remove("pulsado");
});

// NUEVO 5: visibilitychange. Salta cuando cambias de pestaña o minimizas.
// document.hidden vale true si la pestaña no se ve.
document.addEventListener("visibilitychange", () => {
  if (document.hidden && estaAceptando()) perder("Saliste de la pestaña");
});

document.getElementById("btnEmpezar").addEventListener("click", empezar);
escucharFin();
pintarRecord();
