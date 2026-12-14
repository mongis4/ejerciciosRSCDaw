import { SIMBOLOS } from "./datos.js";

const tablero = document.getElementById("tablero");

// TODO 1: devuelve un array NUEVO con cada símbolo dos veces y en orden aleatorio.
export function barajar() {
  // Escribe aquí tu código
  const simbolosDesordenados = [];
  const agregados = new Map();
  const tamano = SIMBOLOS.length;

  while (simbolosDesordenados.length !== tamano * 2) {
    let aleatorio = Number.parseInt(Math.floor(Math.random() * tamano));

    if (!agregados.has(aleatorio)) {
      agregados.set(aleatorio, 1);
      simbolosDesordenados.push(SIMBOLOS[aleatorio]);
    } else {
      let veces = agregados.get(aleatorio);
      if (veces <= 1) {
        agregados.set(aleatorio, 2);
        simbolosDesordenados.push(SIMBOLOS[aleatorio]);
      }
    }
  }
  return simbolosDesordenados;
}

// TODO 2: vacía el tablero y crea un <button type="button" class="carta"> por símbolo.
// La carta empieza mostrando "?" y debe recordar su símbolo (piensa en dataset).
export function pintarTablero(simbolos) {
  // Escribe aquí tu código
  tablero.innerHTML = "";
  simbolos.forEach((s) => {
    const boton = document.createElement("button");
    boton.textContent = "?";
    boton.dataset.simbolo = s;
    boton.type = "button";
    boton.classList.add("carta");
    tablero.appendChild(boton);
  });
}

// TODO 3: UN solo listener en el tablero (delegación). Cuando se pulse una carta,
// llama a alPulsar(carta). Los clicks en los huecos se ignoran.
export function escucharTablero(alPulsar) {
  // Escribe aquí tu código
  tablero.addEventListener("click", (event) => {
    const carta = event.target;
    if (event.target.matches("button.carta")) {
      alPulsar(carta);
    }
  });
}

// COMPLETAS
export function destapar(carta) {
  carta.textContent = carta.dataset.simbolo;
}
export function tapar(carta) {
  carta.textContent = "?";
}
