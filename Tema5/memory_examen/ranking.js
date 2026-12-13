const CLAVE = "memoryRanking";
const lista = document.getElementById("ranking");

// TODO 7: devuelve el array guardado, o un array vacío si no hay nada.
export function cargar() {
  // Escribe aquí tu código
}

// TODO 8: añade {nick, puntos}, ordena de mayor a menor y guarda solo los 5 mejores.
export function anotar(nick, puntos) {
  // Escribe aquí tu código
}

// TODO 9: pinta un <li> "nick - puntos" por cada entrada (sin repetir al repintar).
export function pintar() {
  // Escribe aquí tu código
}

export function borrar() {
  localStorage.removeItem(CLAVE);
  pintar();
}
