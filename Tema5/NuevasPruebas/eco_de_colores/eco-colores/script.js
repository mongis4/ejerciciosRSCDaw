"use strict";

// ECO DE COLORES - ARCHIVO QUE DEBE COMPLETAR EL ALUMNADO
// Se permite crear funciones auxiliares y variables adicionales.
// No modificar index.html ni styles.css.

const COLORES = ["rojo", "azul", "verde", "amarillo"];
const VIDAS_INICIALES = 3;
const RONDAS_VICTORIA = 5;
const PASO_MS = 700; // tiempo entre dos colores de la secuencia
const LUZ_MS = 350; // tiempo que un pad permanece iluminado
const MAX_RANKING = 3;
const STORAGE_KEY = "eco-colores-ranking-v1";
const REGEX_ALIAS = /^[A-Za-z][A-Za-z0-9_]{2,11}$/;

// Estado compartido. Mantener estos nombres para las pruebas.
let secuencia = [];
let entradaJugador = [];
let ronda = 0;
let vidas = VIDAS_INICIALES;
let puntos = 0;
let jugador = "";
let fase = "espera"; // "espera" | "mostrando" | "jugando" | "fin"
let temporizadores = []; // ids de los setTimeout de la secuencia en curso

/** Devuelve un array NUEVO igual a `secuencia` con un color mas al final.
 *  El color sale de COLORES usando random() (devuelve un numero en [0,1)).
 *  Se pueden repetir colores. No modifica el array recibido.
 *  Ejemplo: ampliarSecuencia(["azul"], () => 0) -> ["azul", "rojo"]
 */
function ampliarSecuencia(secuencia, random = Math.random) {
  // TODO 1
  let arrayNuevo = [...secuencia];
  const pos = Math.floor(random() * COLORES.length);
  arrayNuevo.push(COLORES[pos]);
  return arrayNuevo;
}

/** Compara lo que lleva pulsado el jugador con la secuencia.
 *  Devuelve una de estas tres cadenas:
 *   "error"    -> alguna pulsacion no coincide (o hay mas pulsaciones que colores).
 *   "completa" -> todas coinciden y hay tantas pulsaciones como colores.
 *   "parcial"  -> todas coinciden pero todavia faltan pulsaciones (incluye entrada vacia).
 *  No modifica los arrays.
 */
function evaluarEntrada(secuencia, entrada) {
  // TODO 2
  if (entrada.length > secuencia.length) return "error";
  for (let i = 0; i < entrada.length; i++) {
    if (secuencia[i] !== entrada[i]) {
      return "error";
    }
  }

  if (secuencia.length !== entrada.length) {
    return "parcial";
  }

  return "completa";
}

/** Puntos que se ganan al superar una ronda.
 *  ronda * 10 + vidas * 5, y +20 de bonus si no se ha perdido ninguna vida
 *  (vidas === VIDAS_INICIALES).
 *  Ejemplo: calcularPuntos(2, 3) -> 55 ; calcularPuntos(2, 2) -> 30
 */
function calcularPuntos(ronda, vidas) {
  // TODO 3
  const bonus = vidas === VIDAS_INICIALES ? 20 : 0;
  const puntos = ronda * 10 + vidas * 5 + bonus;
  return puntos;
}

/** true si el alias (sin espacios sobrantes en los extremos) cumple REGEX_ALIAS:
 *  empieza por letra, solo letras/numeros/guion bajo, de 3 a 12 caracteres.
 *  Si no recibe una cadena devuelve false.
 */
function aliasValido(texto) {
  // TODO 4
  if (typeof texto !== "string") return false;
  const valido = REGEX_ALIAS.test(texto.trim());
  return valido;
}

/** Devuelve un array NUEVO con el ranking actualizado.
 *  ranking: array de { nombre, puntos }, ya ordenado de mayor a menor.
 *  - Si puntos <= 0 no se anade nada (se devuelve una copia del ranking).
 *  - Se anade { nombre, puntos }, se ordena de mayor a menor puntos y se
 *    conservan como maximo MAX_RANKING entradas.
 *  - En caso de empate queda por delante la entrada que ya estaba.
 *  No modifica el array recibido.
 */
function mejorarRanking(ranking, nombre, puntos) {
  // TODO 5
  if (puntos <= 0) return [...ranking];
  const copiaRanking = [...ranking];
  copiaRanking.push({ nombre: nombre, puntos: puntos });
  copiaRanking.sort((a, b) => b.puntos - a.puntos);
  return copiaRanking.slice(0, MAX_RANKING);
}

// En Node se exportan solo las funciones puras. No ejecutar codigo del DOM en Node.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    COLORES,
    ampliarSecuencia,
    evaluarEntrada,
    calcularPuntos,
    aliasValido,
    mejorarRanking,
  };
}

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const pads = [...document.querySelectorAll(".pad")];
  const formulario = $("alias-form");
  const inputAlias = $("alias-input");

  /** Cancela los setTimeout pendientes de la secuencia (ya hecha). */
  function cancelarSecuencia() {
    temporizadores.forEach((id) => clearTimeout(id));
    temporizadores = [];
  }

  /** Valida el alias escrito en #alias-input. Devuelve true/false.
   *  - Clase "valid" en el input si es valido; clase "invalid" si no lo es
   *    Y el campo no esta vacio (vacio no es ni valid ni invalid).
   *  - Escribe en #alias-help un texto distinto para: vacio, valido e invalido.
   *  - Termina llamando a actualizarControles().
   */
  function validarAlias() {
    // TODO 6
    const valido = aliasValido(inputAlias.value);
    const alias = inputAlias.value.trim();
    if (alias.length <= 0) {
      inputAlias.classList.remove("invalid");
      inputAlias.classList.remove("valid");
      document.getElementById("alias-help").textContent = "vacio";
      actualizarControles();
      return false;
    }
    if (!valido) {
      inputAlias.classList.remove("valid");
      inputAlias.classList.add("invalid");
      document.getElementById("alias-help").textContent = "invalido";
      actualizarControles();
      return false;
    }
    inputAlias.classList.remove("invalid");
    inputAlias.classList.add("valid");
    document.getElementById("alias-help").textContent = "valido";
    actualizarControles();
    return true;
  }

  /** Refleja la variable `fase` en la interfaz.
   *  - .pad: disabled salvo cuando fase === "jugando".
   *  - #alias-input: disabled mientras fase sea "mostrando" o "jugando".
   *  - #start-button: disabled si hay partida en curso (mostrando/jugando)
   *    o si el alias escrito no es valido.
   *  - #status-badge: texto EN ESPERA / MIRA / TU TURNO / FINALIZADA segun
   *    la fase, y clase "active" solo en "jugando".
   */
  function actualizarControles() {
    // TODO 7

    let spanFase = document.getElementById("status-badge");
    const btnStart = document.getElementById("start-button");
    const esValido = aliasValido(inputAlias.value);
    const enPartida = fase === "mostrando" || fase === "jugando";

    if (fase === "jugando") {
      pads.forEach((p) => {
        p.disabled = false;
      });
    } else {
      pads.forEach((p) => {
        p.disabled = true;
      });
    }

    if (enPartida) {
      inputAlias.disabled = true;
    } else {
      inputAlias.disabled = false;
    }

    if (enPartida || !esValido) {
      btnStart.disabled = true;
    } else {
      btnStart.disabled = false;
    }

    if (fase === "jugando") {
      spanFase.classList.add("active");
    } else {
      spanFase.classList.remove("active");
    }

    let estado = "";
    switch (fase) {
      case "espera":
        estado = "EN ESPERA";
        break;
      case "mostrando":
        estado = "MIRA";
        break;
      case "jugando":
        estado = "TU TURNO";
        break;
      case "fin":
        estado = "FINALIZADA";
    }
    spanFase.textContent = estado;
  }

  /** Pinta el marcador a partir del estado.
   *  - #round-display: "ronda / RONDAS_VICTORIA" (ej. "2 / 5").
   *  - #lives-display: un corazon lleno (\u2665) por vida y uno vacio (\u2661)
   *    por cada vida perdida (siempre VIDAS_INICIALES corazones en total).
   *  - #score-display: los puntos.
   *  - #progress-bar: style.width = porcentaje de pulsaciones hechas sobre la
   *    longitud de la secuencia (0 % si la secuencia esta vacia).
   */
  function mostrarMarcador() {
    // TODO 8
    const spanRondas = document.getElementById("round-display");
    const textoRonda = `${ronda} / ${RONDAS_VICTORIA}`;
    spanRondas.textContent = textoRonda;

    const divCorazones = document.getElementById("lives-display");
    let contarVidas = vidas;
    let textoCorazones = "";
    for (let i = 0; i < VIDAS_INICIALES; i++) {
      if (contarVidas > 0) {
        textoCorazones += "\u2665";
      } else {
        textoCorazones += "\u2661";
      }
      contarVidas--;
    }
    divCorazones.textContent = textoCorazones;

    const strongScore = document.getElementById("score-display");
    strongScore.textContent = puntos;

    const divProgressBar = document.getElementById("progress-bar");
    let porcentajeBarra = 0;
    if (secuencia.length > 0) {
      porcentajeBarra = Math.round(
        (entradaJugador.length * 100) / secuencia.length,
      );
    }
    divProgressBar.style.width = `${porcentajeBarra}%`;
  }

  /** Ilumina el pad de ese color: le pone la clase "lit" y se la quita
   *  pasados LUZ_MS milisegundos. Si no existe ese pad, no hace nada.
   */
  function iluminar(color) {
    // TODO 9
    const pad = pads.find((p) => p.dataset.color === color);
    if (!pad) return;

    pad.classList.add("lit");
    setTimeout(() => {
      pad.classList.remove("lit");
    }, LUZ_MS);
  }

  /** Enseña la secuencia al jugador.
   *  1. Cancela cualquier secuencia anterior, pone fase = "mostrando" y
   *     vacia entradaJugador.
   *  2. Llama a actualizarControles() y mostrarMarcador().
   *  3. #message = "Memoriza la secuencia...".
   *  4. Ilumina cada color con setTimeout: el color i en (i + 1) * PASO_MS.
   *     Guarda cada id en `temporizadores` para poder cancelarlos.
   *  5. Un ultimo setTimeout, en (secuencia.length + 1) * PASO_MS, pone
   *     fase = "jugando", llama a actualizarControles() y escribe
   *     #message = "Tu turno: repite la secuencia.".
   */
  function mostrarSecuencia() {
    // TODO 10
    cancelarSecuencia();
    fase = "mostrando";
    entradaJugador = [];

    actualizarControles();
    mostrarMarcador();

    document.getElementById("message").textContent = "Memoriza la secuencia...";

    secuencia.forEach((color, i) => {
      const id = setTimeout(() => iluminar(color), (i + 1) * PASO_MS);
      temporizadores.push(id);
    });
    const idFinal = setTimeout(
      () => {
        fase = "jugando";
        actualizarControles();
        document.getElementById("message").textContent =
          "Tu turno: repite la secuencia.";
      },
      (secuencia.length + 1) * PASO_MS,
    );
    temporizadores.push(idFinal);
  }

  /** Pasa a la ronda siguiente: ronda + 1, secuencia con un color mas
   *  (usa ampliarSecuencia) y la muestra (mostrarSecuencia).
   */
  function siguienteRonda() {
    // TODO 11
    ronda++;
    secuencia = ampliarSecuencia(secuencia);
    mostrarSecuencia();
  }

  /** El jugador pulsa un color (con raton o teclado).
   *  - Si fase !== "jugando", no hace nada.
   *  - Anade el color a entradaJugador e ilumina el pad.
   *  - Evalua con evaluarEntrada(secuencia, entradaJugador):
   *    "parcial"  -> solo repinta el marcador.
   *    "error"    -> pierde una vida. Si vidas llega a 0: finalizarPartida("derrota").
   *                  Si no, vuelve a mostrar la MISMA secuencia (mostrarSecuencia).
   *    "completa" -> suma calcularPuntos(ronda, vidas) a puntos y repinta el
   *                  marcador. Si ronda === RONDAS_VICTORIA: finalizarPartida("victoria");
   *                  si no, siguienteRonda().
   */
  function pulsarPad(color) {
    // TODO 12
    if (fase !== "jugando") return;
    entradaJugador.push(color);
    iluminar(color);
    const resultado = evaluarEntrada(secuencia, entradaJugador);
    switch (resultado) {
      case "parcial":
        mostrarMarcador();
        break;
      case "error":
        vidas--;
        if (vidas === 0) {
          mostrarMarcador();
          finalizarPartida("derrota");
        } else {
          mostrarSecuencia();
        }
        break;
      case "completa":
        puntos += calcularPuntos(ronda, vidas);
        mostrarMarcador();
        ronda === RONDAS_VICTORIA
          ? finalizarPartida("victoria")
          : siguienteRonda();
    }
  }

  /** Evento keydown del documento. Las teclas "1" a "4" equivalen a pulsar
   *  COLORES[0] a COLORES[3]. Cualquier otra tecla no hace nada.
   *  Si el foco esta en #alias-input (evento.target) no hace nada, para poder
   *  escribir numeros en el alias.
   */
  function manejarTecla(evento) {
    // TODO 13
    if (evento.target === inputAlias) return;
    const tecla = Number.parseInt(evento.key);
    let color = "";
    switch (tecla) {
      case 1:
        color = COLORES[0];
        break;
      case 2:
        color = COLORES[1];
        break;
      case 3:
        color = COLORES[2];
        break;
      case 4:
        color = COLORES[3];
        break;
      default:
        return;
    }
    pulsarPad(color);
  }

  /** Lee de localStorage (clave STORAGE_KEY) el ranking guardado como JSON.
   *  Devuelve un array. Si no hay nada guardado, devuelve [].
   */
  function leerRanking() {
    // TODO 14
    const rankingTexto = localStorage.getItem(STORAGE_KEY);
    return rankingTexto ? JSON.parse(rankingTexto) : [];
  }

  /** Anade la puntuacion al ranking (usa mejorarRanking) y lo guarda en
   *  localStorage con la clave STORAGE_KEY, en formato JSON.
   */
  function guardarRanking(nombre, puntos) {
    // TODO 15
    const ranking = mejorarRanking(leerRanking(), nombre, puntos);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ranking));
  }

  /** Pinta el ranking dentro de #ranking-list (un <ol>).
   *  - Antes de pintar, lo vacia.
   *  - Sin datos: un unico <li class="empty"> con "Aun no hay puntuaciones".
   *  - Con datos: un <li class="ranking-row"> por entrada, con dos <span>:
   *    .name (el nombre) y .points (los puntos). Mejor puntuacion arriba.
   */
  function pintarRanking() {
    // TODO 16
    const olRanking = document.getElementById("ranking-list");
    olRanking.innerHTML = "";
    const rankingActual = leerRanking();

    if (rankingActual.length === 0) {
      const liVacio = document.createElement("li");
      liVacio.textContent = "Aun no hay puntuaciones";
      liVacio.classList.add("empty");
      olRanking.appendChild(liVacio);
    } else {
      rankingActual.forEach((entrada) => {
        const fila = document.createElement("li");
        fila.classList.add("ranking-row");
        const nombre = document.createElement("span");
        nombre.classList.add("name");
        nombre.textContent = entrada.nombre;
        const pts = document.createElement("span");
        pts.classList.add("points");
        pts.textContent = entrada.puntos;
        fila.appendChild(nombre);
        fila.appendChild(pts);
        olRanking.appendChild(fila);
      });
    }
  }

  /** Termina la partida. resultado: "victoria" o "derrota".
   *  - Si fase ya es "fin", no hace nada (no contar dos veces).
   *  - fase = "fin", cancela la secuencia pendiente.
   *  - Guarda la puntuacion (guardarRanking(jugador, puntos)), repinta el
   *    ranking y actualiza los controles.
   *  - Rellena #result-title y #result-message segun el resultado, escribe
   *    "N puntos" en #result-score y abre #result-modal (hidden = false).
   */
  function finalizarPartida(resultado) {
    // TODO 17
    if (fase === "fin") return;
    fase = "fin";
    cancelarSecuencia();
    guardarRanking(jugador, puntos);
    pintarRanking();
    actualizarControles();

    if (resultado === "victoria") {
      document.getElementById("result-title").textContent =
        "Memoria de elefante";
      document.getElementById("result-message").textContent =
        "Has completado todas las rondas.";
    } else {
      document.getElementById("result-title").textContent = "Sin vidas";
      document.getElementById("result-message").textContent =
        "Has llegado hasta la ronda " + ronda + ".";
    }
    document.getElementById("result-score").textContent = `${puntos} puntos`;
    document.getElementById("result-modal").hidden = false;
  }

  /** Evento submit del formulario (y clic en "Jugar otra vez").
   *  - Evita el comportamiento por defecto del evento (que recargaria la pagina).
   *  - Si el alias no es valido (validarAlias), no hace nada mas.
   *  - Cancela cualquier secuencia pendiente, guarda en `jugador` el alias sin
   *    espacios extremos y reinicia: secuencia y entradaJugador vacias,
   *    ronda 0, vidas VIDAS_INICIALES, puntos 0.
   *  - Cierra #result-modal (hidden = true) y llama a siguienteRonda().
   */
  function iniciarPartida(evento) {
    // TODO 18
    evento.preventDefault();
    if (!validarAlias()) return;
    cancelarSecuencia();
    jugador = inputAlias.value.trim();
    secuencia = [];
    entradaJugador = [];
    ronda = 0;
    vidas = VIDAS_INICIALES;
    puntos = 0;
    document.getElementById("result-modal").hidden = true;
    siguienteRonda();
  }

  // Los escuchadores ya estan conectados: no hace falta modificar el HTML.
  inputAlias.addEventListener("input", validarAlias);
  formulario.addEventListener("submit", iniciarPartida);
  $("play-again-button").addEventListener("click", iniciarPartida);
  pads.forEach((pad) =>
    pad.addEventListener("click", () => pulsarPad(pad.dataset.color)),
  );
  document.addEventListener("keydown", manejarTecla);

  // La interfaz comienza en estado de espera. Inicializar aqui lo necesario.
  pintarRanking();
  // TODO: llamar a las funciones de visualizacion inicial que se necesiten.
  validarAlias();
  mostrarMarcador();
}
