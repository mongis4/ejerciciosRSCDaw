const CLAVE = "memoryRanking";
const lista = document.getElementById("ranking");

// TODO 7: devuelve el array guardado, o un array vacío si no hay nada.
export function cargar() {
  // Escribe aquí tu código
  const guardado = localStorage.getItem(CLAVE);
  return guardado ? JSON.parse(guardado) : [];
}

// TODO 8: añade {nick, puntos}, ordena de mayor a menor y guarda solo los 5 mejores.
export function anotar(nick, puntos) {
  // Escribe aquí tu código
  const entradas = cargar();
  entradas.push({ nick: nick, puntos: puntos });
  const ordenadas = [...entradas].sort((a, b) => b.puntos - a.puntos);
  const soloCinco = [...ordenadas].slice(0, 5);
  localStorage.setItem(CLAVE, JSON.stringify(soloCinco));
}

// TODO 9: pinta un <li> "nick - puntos" por cada entrada (sin repetir al repintar).
export function pintar() {
  // Escribe aquí tu código
  lista.textContent = "";

  const entradas = cargar();
  if (entradas.length > 0) {
    entradas.forEach((e) => {
      const li = document.createElement("li");
      li.textContent = `${e.nick} - ${e.puntos}`;
      lista.appendChild(li);
    });
  } else {
    const noExisten = document.createElement("li");
    noExisten.textContent = "No existen entradas";
    lista.appendChild(noExisten);
  }
}

export function borrar() {
  localStorage.removeItem(CLAVE);
  pintar();
}
