const CLAVE = "pizzeriaRanking";
const lista = document.getElementById("ranking");

export function cargar() {
  return JSON.parse(localStorage.getItem(CLAVE)) || [];
}

// TODO 10: añade {nick, puntos}, ordena de mayor a menor y guarda solo los 5 mejores.
export function anotar(nick, puntos) {
  // Escribe aquí tu código
}

// TODO 11: pinta un <li> "nick - puntos" por entrada, sin repetir al repintar.
// Si no hay entradas, un único <li> con "Sin partidas".
export function pintar() {
  // Escribe aquí tu código
}

export function borrar() {
  localStorage.removeItem(CLAVE);
  pintar();
}
