import { reciclar, nuevaPartida } from "./juego.js";
import { seleccionado } from "./raton.js";

// TODO 7: un listener de teclado en todo el documento:
//  - "1", "2", "3": recicla el residuo seleccionado en papel, envases o vidrio
//  - "Escape": quita la selección
//  - "n" o "N": nueva partida
export function eventoTeclas() {
  // Escribe aquí tu código
  const tipos = { 1: "papel", 2: "envases", 3: "vidrio" };

  document.addEventListener("keydown", (event) => {
    const elegido = seleccionado();

    if (tipos[event.key]) {
      reciclar(elegido, tipos[event.key]); // teclas 1, 2 o 3
    }
    if (event.key === "Escape" && elegido) {
      elegido.classList.remove("seleccionado");
    }
    if (event.key === "n" || event.key === "N") {
      nuevaPartida();
    }
  });
}
