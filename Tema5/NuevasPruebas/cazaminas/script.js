"use strict";

// CAZAMINAS - ARCHIVO QUE DEBE COMPLETAR EL ALUMNADO
// Se permite crear funciones auxiliares y variables adicionales.
// No modificar index.html ni styles.css.

const NIVELES = {
  facil: { filas: 6, columnas: 6, minas: 5 },
  medio: { filas: 8, columnas: 8, minas: 10 },
  dificil: { filas: 10, columnas: 10, minas: 20 },
};

// Estado compartido. Mantener estos nombres para las pruebas.
let tablero = [];
let nivel = "medio";
let fase = "espera"; // "espera" | "jugando" | "fin"
let segundos = 0;
let cronometro = null;

/** Copia profunda del tablero: devuelve una matriz nueva con celdas nuevas. */
function copiarTablero(tablero) {
  return tablero.map((fila) => fila.map((celda) => ({ ...celda })));
}

/** Devuelve una matriz filas x columnas de celdas
 *  { mina: false, vecinas: 0, estado: "oculta" }. Cada celda es un objeto distinto.
 */
function crearTablero(filas, columnas) {
  // TODO 1
}

/** Cuenta las minas de las casillas contiguas a (f, c), hasta 8.
 *  No cuenta la propia casilla ni sale del tablero.
 */
function contarVecinas(tablero, f, c) {
  // TODO 2
}

/** Devuelve un tablero NUEVO con `cantidad` minas en casillas distintas,
 *  nunca en (filaSegura, colSegura), y con `vecinas` calculado en todas las casillas.
 *  random() devuelve un numero en [0,1). No modifica el original.
 */
function colocarMinas(tablero, cantidad, filaSegura, colSegura, random = Math.random) {
  // TODO 3
}


/** Abre la casilla (f, c). Devuelve { tablero: NUEVO, explotado: boolean }.
 *  Ver apartado 4.4 del enunciado. No modifica el original.
 */
function revelarCasilla(tablero, f, c) {
  // TODO 4
}

/** true si todas las casillas sin mina estan abiertas. */
function comprobarVictoria(tablero) {
  // TODO 5
}

// En Node se exportan solo las funciones puras. No ejecutar codigo del DOM en Node.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    NIVELES,
    copiarTablero,
    crearTablero,
    contarVecinas,
    colocarMinas,
    revelarCasilla,
    comprobarVictoria,
  };
}

if (typeof document !== "undefined") {
  const selectNivel = document.getElementById("nivel-select");
  const contenedor = document.getElementById("tablero");

  /** Detiene el cronometro. */
  function detenerCronometro() {
    clearInterval(cronometro);
    cronometro = null;
  }

  /** Crea en #tablero un boton .celda por casilla del estado, por filas. */
  function construirTablero() {
    // TODO 6
  }

  /** Refleja `tablero` en los botones .celda. Ver apartado 4.7. */
  function pintarTablero() {
    // TODO 7
  }

  /** Actualiza #minas-display y #tiempo-display. */
  function mostrarMarcador() {
    // TODO 8
  }

  /** Cuenta segundos (uno por segundo) sin acumular intervalos. */
  function iniciarCronometro() {
    // TODO 9
  }

  /** Marca o desmarca la casilla (f, c) si la partida no ha terminado. */
  function alternarBandera(f, c) {
    // TODO 10
  }

  /** Abre la casilla (f, c) y decide si la partida continua o termina. */
  function abrirCasilla(f, c) {
    // TODO 11
  }

  /** Evento click sobre #tablero (delegacion de eventos). */
  function manejarClic(evento) {
    // TODO 12
  }

  /** Evento contextmenu sobre #tablero. */
  function manejarClicDerecho(evento) {
    // TODO 13
  }

  /** Evento keydown del documento. */
  function manejarTecla(evento) {
    // TODO 14
  }

  /** Evento change de #nivel-select. */
  function cambiarNivel() {
    // TODO 15
  }

  /** Termina la partida. resultado: "victoria" o "derrota". */
  function finalizarPartida(resultado) {
    // TODO 16
  }

  /** Reinicia el estado y la interfaz con el nivel actual. */
  function nuevaPartida() {
    // TODO 17
  }

  // Los escuchadores ya estan conectados: no hace falta modificar el HTML.
  selectNivel.addEventListener("change", cambiarNivel);
  document.getElementById("reiniciar-button").addEventListener("click", nuevaPartida);
  contenedor.addEventListener("click", manejarClic);
  contenedor.addEventListener("contextmenu", manejarClicDerecho);
  document.addEventListener("keydown", manejarTecla);

  // La interfaz comienza sin tablero. Inicializar aqui lo necesario.
  // TODO: llamar a las funciones de visualizacion inicial que se necesiten.
}
