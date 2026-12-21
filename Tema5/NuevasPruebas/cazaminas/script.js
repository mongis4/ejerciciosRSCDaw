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
  const tablero = [];

  for (let f = 0; f < filas; f++) {
    const fila = [];
    for (let c = 0; c < columnas; c++) {
      fila.push({ mina: false, vecinas: 0, estado: "oculta" });
    }
    tablero.push(fila);
  }
  return tablero;
}

/** Cuenta las minas de las casillas contiguas a (f, c), hasta 8.
 *  No cuenta la propia casilla ni sale del tablero.
 */
function contarVecinas(tablero, f, c) {
  // TODO 2
  let totalMinas = 0;

  for (let movFila = -1; movFila <= 1; movFila++) {
    for (let movColumna = -1; movColumna <= 1; movColumna++) {
      if (movFila === 0 && movColumna === 0) continue;
      const filaVecina = f + movFila;
      const columnaVecina = c + movColumna;

      if (movFila === 0 && movColumna === 0) continue; //misma casilla que la elegida
      if (
        //si se sale del trablero
        filaVecina < 0 ||
        filaVecina >= tablero.length ||
        columnaVecina < 0 ||
        columnaVecina >= tablero[0].length
      ) {
        continue;
      }
      const casilla = tablero[filaVecina][columnaVecina];
      if (casilla.mina === true) {
        totalMinas++;
      }
    }
  }
  return totalMinas;
}

/** Devuelve un tablero NUEVO con `cantidad` minas en casillas distintas,
 *  nunca en (filaSegura, colSegura), y con `vecinas` calculado en todas las casillas.
 *  random() devuelve un numero en [0,1). No modifica el original.
 */
function colocarMinas(
  tablero,
  cantidad,
  filaSegura,
  colSegura,
  random = Math.random,
) {
  // TODO 3
  const copiaTablero = copiarTablero(tablero);
  let copiaCantidad = cantidad;
  const casillaSegura = copiaTablero[filaSegura][colSegura];
  while (copiaCantidad !== 0) {
    const fila = Math.floor(tablero.length * Math.random());
    const col = Math.floor(tablero[0].length * Math.random());

    const casilla = copiaTablero[fila][col];
    if (casilla !== casillaSegura && casilla.mina !== true) {
      casilla.mina = true;
      copiaCantidad--;
    }
  }
  for (let f = 0; f < copiaTablero.length; f++) {
    for (let c = 0; c < copiaTablero[0].length; c++) {
      copiaTablero[f][c].vecinas = contarVecinas(copiaTablero, f, c);
    }
  }

  return copiaTablero;
}

// Funcion auxiliar: abre las vecinas de (f, c) y repite con las que tengan 0 minas alrededor.
function abrirEnCascada(tablero, f, c) {
  for (let df = -1; df <= 1; df++) {
    for (let dc = -1; dc <= 1; dc++) {
      const nf = f + df;
      const nc = c + dc;
      if (nf < 0 || nf >= tablero.length) continue;
      if (nc < 0 || nc >= tablero[0].length) continue;

      const vecina = tablero[nf][nc];
      if (vecina.estado === "oculta") {
        vecina.estado = "abierta";
        if (vecina.vecinas === 0) {
          abrirEnCascada(tablero, nf, nc);
        }
      }
    }
  }
}

/** Abre la casilla (f, c). Devuelve { tablero: NUEVO, explotado: boolean }.
 *  Ver apartado 4.4 del enunciado. No modifica el original.
 */
function revelarCasilla(tablero, f, c) {
  // TODO 4
  const copiaTablero = copiarTablero(tablero);
  const celda = copiaTablero[f][c];

  if (celda.estado !== "oculta") {
    return { tablero: copiaTablero, explotado: false };
  }
  celda.estado = "abierta";
  if (celda.mina) {
    return { tablero: copiaTablero, explotado: true };
  }
  if (celda.vecinas === 0) {
    abrirEnCascada(nuevo, f, c);
  }

  return { tablero: copiaTablero, explotado: false };
}

/** true si todas las casillas sin mina estan abiertas. */
function comprobarVictoria(tablero) {
  // TODO 5
  for (let f = 0; f < tablero.length; f++) {
    for (let c = 0; c < tablero[0].length; c++) {
      const celda = tablero[f][c];
      if (!celda.mina && celda.estado === "oculta") {
        return false;
      }
    }
  }
  return true;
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
    contenedor.textContent = "";
    const columnas = tablero[0].length;
    contenedor.style.gridTemplateColumns = `repeat(${columnas}, 1fr)`;

    for (let f = 0; f < tablero.length; f++) {
      for (let c = 0; c < tablero[0].length; c++) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.classList.add("celda");
        boton.dataset.fila = f;
        boton.dataset.columna = c;
        contenedor.appendChild(boton);
      }
    }
  }

  /** Refleja `tablero` en los botones .celda. Ver apartado 4.7. */
  function pintarTablero() {
    // TODO 7
    const botones = document.querySelectorAll(".celda");
    const columnas = tablero[0].length;

    for (let f = 0; f < tablero.length; f++) {
      for (let c = 0; c < columnas; c++) {
        const celda = tablero[f][c];
        /* const boton = botones.find(
          (b) =>
            Number(b.dataset.fila) === f && Number(b.dataset.columna) === c,
        ); */
        const boton = botones[f * columnas + c];

        boton.className = "celda";
        boton.textContent = "";
        delete boton.dataset.vecinas;

        if (celda.estado === "abierta") {
          boton.classList.add("abierta");
          if (celda.mina) {
            boton.classList.add("mina");
            boton.textContent = "\u2738";
          } else if (celda.vecinas > 0) {
            boton.textContent = celda.vecinas;
            boton.dataset.vecinas = celda.vecinas;
          }
        } else if (celda.estado === "marcada") {
          boton.classList.add("marcada");
          boton.textContent = "\u2691";
        } else if (fase === "fin" && celda.mina) {
          boton.classList.add("mina");
          boton.textContent = "\u2738";
        }
      }
    }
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
    const boton = evento.target.closest(".celda");
    if (boton === null) return;

    abrirCasilla(Number(boton.dataset.fila), Number(boton.dataset.columna));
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
    construirTablero();
  }

  // Los escuchadores ya estan conectados: no hace falta modificar el HTML.
  selectNivel.addEventListener("change", cambiarNivel);
  document
    .getElementById("reiniciar-button")
    .addEventListener("click", nuevaPartida);
  contenedor.addEventListener("click", manejarClic);
  contenedor.addEventListener("contextmenu", manejarClicDerecho);
  document.addEventListener("keydown", manejarTecla);

  // La interfaz comienza sin tablero. Inicializar aqui lo necesario.
  // TODO: llamar a las funciones de visualizacion inicial que se necesiten.

  tablero = crearTablero(8, 8);
  tablero = colocarMinas(crearTablero(8, 8), 10, 0, 0);
  construirTablero();
  pintarTablero();
  const r = revelarCasilla(tablero, 3, 3);
  tablero = r.tablero;
  pintarTablero();
}
