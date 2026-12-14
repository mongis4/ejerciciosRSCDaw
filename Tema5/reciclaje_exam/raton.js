import { descartar } from "./juego.js";

const bandeja = document.getElementById("bandeja");
const ayuda = document.getElementById("ayuda");

// Los residuos se crean y se borran: pon los listeners en la BANDEJA (delegación).

export function seleccionado() {
  return bandeja.querySelector(".seleccionado");
}

// TODO 1: al hacer click en un residuo, selecciónalo (clase "seleccionado").
// Solo puede haber uno. Si haces click en el ya seleccionado, se deselecciona.
export function eventoSeleccion() {
  // Escribe aquí tu código

  bandeja.addEventListener("click", (event) => {
    if (!event.target.matches(".residuo")) return;

    const anterior = seleccionado();

    if (anterior && anterior !== event.target) {
      anterior.classList.remove("seleccionado");
    }
    event.target.classList.toggle("seleccionado");
  });
}

// TODO 2: al pasar el ratón por encima de un residuo, escribe su nombre en #ayuda.
// Al salir, bórralo. (Pista: mouseover y mouseout; mouseenter aquí no sirve.)
export function eventoAyuda() {
  // Escribe aquí tu código
  bandeja.addEventListener("mouseover", (event) => {
    if (event.target.matches(".residuo")) {
      const nombre = event.target.dataset.nombre;
      ayuda.textContent = nombre;
    }
  });
  bandeja.addEventListener("mouseout", (event) => {
    if (event.target.matches(".residuo")) {
      ayuda.textContent = "";
    }
  });
}

// TODO 3: click derecho sobre un residuo lo descarta (función descartar),
// sin que aparezca el menú del navegador.
export function eventoDescartar() {
  // Escribe aquí tu código
  bandeja.addEventListener("contextmenu", (event) => {
    if (!event.target.matches(".residuo")) return; // solo residuos
    event.preventDefault(); // sin menú
    descartar(event.target); // lo quita y resta puntos
  });
}
