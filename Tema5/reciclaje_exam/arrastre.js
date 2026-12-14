import { reciclar } from "./juego.js";

const bandeja = document.getElementById("bandeja");
const contenedores = document.querySelectorAll(".contenedor");

let arrastrado = null; // residuo que se está arrastrando

// TODO 4: cuando empiece a arrastrarse un residuo, guárdalo en "arrastrado".
// Cuando termine (suelte donde suelte), vuelve a null.
export function eventoInicioFin() {
  // Escribe aquí tu código
  bandeja.addEventListener("dragstart", (event) => {
    if (!event.target.matches(".residuo")) return;
    arrastrado = event.target;
  });
  bandeja.addEventListener("dragend", (event) => {
    if (!event.target.matches(".residuo")) return;
    arrastrado = null;
  });
}

// TODO 5: en cada contenedor, permite soltar. (Por defecto el navegador no deja.)
// Mientras haya algo encima, ponle la clase "encima"; al salir, quítala.
export function eventoEncima() {
  // Escribe aquí tu código
  contenedores.forEach((contenedor) => {
    contenedor.addEventListener("dragover", (event) => {
      event.preventDefault(); // permite soltar aquí
      contenedor.classList.add("encima");
    });
    contenedor.addEventListener("dragleave", () => {
      contenedor.classList.remove("encima");
    });
  });
}

// TODO 6: al soltar en un contenedor, llama a reciclar(residuo, tipoDelContenedor)
// y quita la clase "encima".
export function eventoSoltar() {
  // Escribe aquí tu código
  contenedores.forEach((contenedor) => {
    contenedor.addEventListener("drop", (event) => {
      event.preventDefault();
      contenedor.classList.remove("encima");
      reciclar(arrastrado, contenedor.dataset.tipo);
    });
  });
}
