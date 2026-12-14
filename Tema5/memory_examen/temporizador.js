let id;
let segundos;

// TODO 4: cuenta atrás.
//  - empieza en "total" y llama a alCambiar(segundos) al empezar y cada segundo
//  - al llegar a 0 se para y llama a alAgotar()
//  - nunca puede haber dos cuentas atrás a la vez

export function iniciar(total, alCambiar, alAgotar) {
  // Escribe aquí tu código
  parar();
  segundos = total;
  alCambiar(segundos);
  id = setInterval(() => {
    segundos--;
    alCambiar(segundos);
    if (segundos === 0) {
      parar();
      alAgotar();
    }
  }, 1000);
}

// TODO 5
export function parar() {
  // Escribe aquí tu código
  clearInterval(id);
}

// TODO 6: resta n segundos (sin bajar de 0) y devuelve los que quedan.
export function penalizar(n) {
  // Escribe aquí tu código
  segundos = segundos - n;

  segundos = Math.max(segundos, 0);
  return segundos;
}

export function restantes() {
  return segundos;
}
