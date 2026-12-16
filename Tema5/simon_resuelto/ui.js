// UI: solo toca la pantalla. No sabe nada de las reglas.

// NUEVO 1: esperar. setTimeout con callbacks se vuelve ilegible si encadenas
// muchos pasos. Una Promise que se cumple pasados "ms" permite escribir
// "await esperar(500)" y que el código se lea de arriba abajo.
export function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function padDe(color) {
  return document.querySelector(`.pad[data-color="${color}"]`);
}

// NUEVO 2: animationend. Enciende el pad con una animación CSS y devuelve una
// Promise que se cumple CUANDO TERMINA la animación (no a un tiempo fijo).
// {once: true} borra el listener después de ejecutarse una vez, así no se acumulan.
export function encender(pad) {
  return new Promise((resolve) => {
    pad.addEventListener(
      "animationend",
      () => {
        pad.classList.remove("encendido"); // permite volver a encenderlo
        resolve();
      },
      { once: true },
    );
    pad.classList.add("encendido");
  });
}

export function mostrarEstado(texto) {
  document.getElementById("estado").textContent = texto;
}
export function mostrarRonda(n) {
  document.getElementById("ronda").textContent = n;
}
