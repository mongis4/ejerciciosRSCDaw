let segundos = 0;
let idReloj = null; // null = reloj parado
let avisarCambio; // guardo las funciones para usarlas al reanudar
let avisarFin;

// TODO 7: cuenta atrás. Cada segundo llama a alCambiar(segundos); al llegar
// a 0 se para y llama a alAgotar(). Nunca dos cuentas atrás a la vez.

function arrancar() {
  idReloj = setInterval(() => {
    segundos--;
    avisarCambio(segundos);
    if (segundos === 0) {
      parar();
      avisarFin();
    }
  }, 1000);
}

export function iniciar(total, alCambiar, alAgotar) {
  // Escribe aquí tu código
  parar(); // así nunca hay dos relojes a la vez
  segundos = total;
  avisarCambio = alCambiar;
  avisarFin = alAgotar;
  avisarCambio(segundos);
  arrancar();
}

// TODO 8: parar() detiene el reloj. alternarPausa() pausa o reanuda SIN perder
// los segundos que quedaban, y devuelve true si ha quedado en pausa.
export function parar() {
  // Escribe aquí tu código
  clearInterval(idReloj);
  idReloj = null;
}

export function alternarPausa() {
  // Escribe aquí tu código
  if (idReloj === null) {
    arrancar(); // estaba en pausa: sigo donde iba
    return false;
  }
  parar(); // estaba en marcha: pauso
  return true;
}

export function restantes() {
  return segundos;
}
