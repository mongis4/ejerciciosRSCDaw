// Reglas del juego.
import { esperar, encender, padDe, mostrarEstado, mostrarRonda } from "./ui.js";

const COLORES = ["verde", "rojo", "amarillo", "azul"];

let secuencia = []; // ["rojo", "azul", ...]
let posicion = 0; // por cuál del turno del jugador va
let aceptando = false; // ¿puede pulsar el jugador ahora?
let jugando = false;

export function estaAceptando() {
  return aceptando;
}

export async function empezar() {
  if (jugando) return; // no arrancar dos partidas a la vez
  secuencia = [];
  jugando = true;
  mostrarRonda(0);
  await siguienteRonda();
}

// async: dentro puedo usar await, y la función "se detiene" en cada await
// sin bloquear la página.
async function siguienteRonda() {
  aceptando = false;
  secuencia.push(COLORES[Math.floor(Math.random() * COLORES.length)]);
  mostrarEstado("Mira la secuencia...");
  await esperar(600);

  for (const color of secuencia) {
    await encender(padDe(color)); // espera a que acabe la animación
    await esperar(200);
  }

  posicion = 0;
  aceptando = true;
  mostrarEstado("Tu turno");
}

export async function pulsar(color) {
  if (!aceptando) return; // ignora pulsaciones mientras se muestra la secuencia
  encender(padDe(color)); // sin await: el feedback no debe bloquear nada

  if (color !== secuencia[posicion]) {
    perder("Fallaste");
    return;
  }
  posicion++;

  if (posicion === secuencia.length) {
    // secuencia completa
    aceptando = false;
    mostrarRonda(secuencia.length);
    mostrarEstado("¡Bien!");
    await esperar(800);
    if (jugando) await siguienteRonda();
  }
}

export function perder(motivo) {
  if (!jugando) return;
  jugando = false;
  aceptando = false;
  const ronda = secuencia.length - 1; // la última no llegó a superarse
  mostrarEstado(`${motivo}. Rondas superadas: ${ronda}`);

  // NUEVO 3: CustomEvent. simon.js avisa de que terminó la partida SIN conocer
  // a quien le interesa. Cualquier módulo puede escuchar "simon:fin".
  // Los datos viajan en "detail".
  document.dispatchEvent(new CustomEvent("simon:fin", { detail: { ronda } }));
}
