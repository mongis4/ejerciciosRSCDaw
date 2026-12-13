// Reglas de la partida: estado, temporizadores y palabras.
import {
  contenedor,
  inputBarra,
  pintarMarcador,
  mostrarResultados,
  visualizarClick,
} from "./ui.js";
import {
  cargarBestScore,
  guardarBestScore,
  guardarLastScore,
} from "./persistenciaScore.js";

const PALABRAS = [
  "casa",
  "perro",
  "árbol",
  "cielo",
  "libro",
  "mesa",
  "sol",
  "agua",
  "flor",
  "camino",
];

let estado;
let velocidad;
let idCreador;

export function empezarJuego() {
  pararJuego(); // por si había una partida anterior
  estado = { puntos: 0, aciertos: 0, fallos: 0, vidas: 3 };
  velocidad = 5;
  inputBarra.value = "";
  pintarMarcador(estado);
  idCreador = setInterval(crearPalabra, 3000);
}

export function pararJuego() {
  clearInterval(idCreador);
  contenedor.querySelectorAll("p").forEach(eliminarPalabra);
}

export function comprobarPalabra(texto) {
  const coincidencias = [...contenedor.querySelectorAll("p")].filter(
    (p) => p.textContent === texto,
  );

  coincidencias.forEach((p) => {
    estado.puntos += p.dataset.doble ? 2 : 1;
    eliminarPalabra(p);
  });

  if (coincidencias.length > 0) {
    estado.aciertos++;
  } else {
    estado.fallos++;
  }
  pintarMarcador(estado);
}

function crearPalabra() {
  const elemento = document.createElement("p");
  elemento.textContent = PALABRAS[Math.floor(Math.random() * PALABRAS.length)];
  elemento.style.position = "absolute";
  elemento.style.top = "0px";

  elemento.addEventListener("click", () => {
    visualizarClick();
    elemento.dataset.doble = "true";
    inputBarra.focus();
  });

  // Primero al DOM: antes de eso su ancho es 0
  contenedor.appendChild(elemento);
  const hueco = contenedor.clientWidth - elemento.offsetWidth;
  elemento.style.left = `${Math.random() * hueco}px`;

  elemento.dataset.intervalo = setInterval(() => moverPalabra(elemento), 100);
  velocidad++;
}

function moverPalabra(elemento) {
  const pos = Number.parseInt(elemento.style.top) + velocidad;
  elemento.style.top = `${pos}px`;

  if (pos >= inputBarra.offsetTop) {
    eliminarPalabra(elemento);
    perderVida();
  }
}

function eliminarPalabra(elemento) {
  clearInterval(Number(elemento.dataset.intervalo));
  elemento.remove();
}

function perderVida() {
  estado.vidas--;
  pintarMarcador(estado);
  if (estado.vidas <= 0) terminarPartida();
}

function terminarPartida() {
  pararJuego();
  if (estado.puntos > cargarBestScore()) {
    guardarBestScore(estado.puntos);
  }
  guardarLastScore(estado.puntos);
  mostrarResultados(cargarBestScore(), estado.puntos);
}
