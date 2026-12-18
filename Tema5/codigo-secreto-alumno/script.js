"use strict";

// CODIGO SECRETO - ARCHIVO QUE DEBE COMPLETAR EL ALUMNADO
// Se permite crear funciones auxiliares y variables adicionales.
// No modificar index.html ni styles.css.

const COLORES = ["rojo", "azul", "verde", "amarillo", "morado", "naranja"];
const TIEMPO_INICIAL = 90;
const MAX_INTENTOS = 8;
const PENALIZACION = 5;
const STORAGE_KEY = "codigo-secreto-estadisticas-v1";

// Estado compartido. Mantener estos nombres para las pruebas.
let codigoSecreto = [];
let seleccionActual = [null, null, null, null];
let posicionSeleccionada = null;
let intentosRestantes = MAX_INTENTOS;
let tiempoRestante = TIEMPO_INICIAL;
let temporizador = null;
let partidaActiva = false;

/** Devuelve un array de 4 colores diferentes tomados de COLORES.
 *  El parametro random es una funcion que devuelve un numero en [0,1).
 *  Usar random() y no Math.random() directamente para permitir pruebas reproducibles.
 */
function generarCodigo(random = Math.random) {
  // TODO 1
  const disponibles = [...COLORES];
  const codigo = [];
  for (let i = 0; i < 4; i++) {
    const pos = Math.floor(random() * disponibles.length);
    const color = disponibles[pos];
    codigo.push(color);
    disponibles.splice(pos, 1);
  }
  return codigo;
}

/** Compara dos arrays de cuatro colores diferentes.
 *  Devuelve { correctos: numero, descolocados: numero }.
 *  correctos: mismo color y misma posicion.
 *  descolocados: color presente en el secreto, pero en otra posicion.
 *  No modificar los arrays recibidos.
 */
function comprobarCombinacion(secreto, intento) {
  // TODO 2
  let correctos = 0;
  let descolocados = 0;
  for (let s = 0; s < secreto.length; s++) {
    for (let i = 0; i < intento.length; i++) {
      if (s === i && secreto[s] === intento[i]) {
        correctos++;
      } else if (secreto[s] === intento[i]) {
        descolocados++;
      }
    }
  }
  return { correctos: correctos, descolocados: descolocados };
}

// En Node se exportan solo las funciones puras. No ejecutar codigo del DOM en Node.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { COLORES, generarCodigo, comprobarCombinacion };
}

if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const slots = [...document.querySelectorAll(".slot")];
  const palette = [...document.querySelectorAll(".color-choice")];

  function leerEstadisticas() {
    const texto = localStorage.getItem(STORAGE_KEY);

    // Primera vez: no hay nada guardado
    if (texto === null) {
      return { jugadas: 0, ganadas: 0 };
    }

    // Convertir el texto guardado otra vez en objeto
    return JSON.parse(texto);
  }

  /** Actualiza el panel de estadisticas con los datos guardados. */
  function pintarEstadisticas() {
    // TODO 3
    const datos = leerEstadisticas();

    document.getElementById("stats-played").textContent = datos.jugadas;
    document.getElementById("stats-won").textContent = datos.ganadas;
  }

  /** Registra exactamente una partida finalizada y, si procede, una victoria.
   *  resultado: 'victoria', 'tiempo' o 'intentos'.
   */
  function actualizarEstadisticas(resultado) {
    // TODO 4
    const datos = leerEstadisticas();

    datos.jugadas++;
    if (resultado === "victoria") {
      datos.ganadas++;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
    pintarEstadisticas();
  }

  /** Muestra tiempoRestante como mm:ss y actualiza la barra #time-progress. */
  function mostrarTiempo() {
    // TODO 5
    const minutos = Math.floor(tiempoRestante / 60);
    const segundos = tiempoRestante - minutos * 60;

    const mm = String(minutos).padStart(2, "0");
    const ss = String(segundos).padStart(2, "0");

    const formateado = `${mm}:${ss}`;
    const tiempo = document.getElementById("time-display");
    tiempo.textContent = formateado;

    const porcentaje = (tiempoRestante / TIEMPO_INICIAL) * 100;
    document.getElementById("time-progress").style.width = porcentaje + "%";
  }

  /** Muestra intentosRestantes y el numero de intentos realizados. */
  function mostrarIntentos() {
    // TODO 6
    const realizados = MAX_INTENTOS - intentosRestantes;

    const textoRestantes = `${intentosRestantes} / ${MAX_INTENTOS}`;
    const textoRealizados = `${realizados} / ${MAX_INTENTOS}`;

    const attemptsDisplay = document.getElementById("attempts-display");
    attemptsDisplay.textContent = textoRestantes;

    const historyCount = document.getElementById("history-count");
    historyCount.textContent = textoRealizados;
  }

  /** Devuelve true si las cuatro posiciones tienen colores distintos y validos. */
  function combinacionValida() {
    // TODO 7
    for (let i = 0; i < 4; i++) {
      if (!COLORES.includes(seleccionActual[i])) {
        return false;
      }
    }

    for (let i = 0; i < seleccionActual.length; i++) {
      for (let x = i + 1; x < seleccionActual.length; x++) {
        if (seleccionActual[i] === seleccionActual[x]) {
          return false;
        }
      }
    }
    return true;
  }

  /** Refleja seleccionActual y posicionSeleccionada en .slot.
   *  Activa #check-button solo cuando la partida este activa y la combinacion sea valida.
   *  Actualiza el texto de #selection-help.
   */
  function actualizarSeleccion() {
    // TODO 8
    const valida = combinacionValida();

    // 1. Pintar cada slot
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const color = seleccionActual[i];

      // ¿Es la posición elegida?
      if (i === posicionSeleccionada) {
        slot.classList.add("selected");
      } else {
        slot.classList.remove("selected");
      }

      // ¿Tiene color?
      if (color !== null) {
        slot.classList.add("filled");
        slot.dataset.value = color;
      } else {
        slot.classList.remove("filled");
        delete slot.dataset.value;
      }

      // Bloqueado si no hay partida
      slot.disabled = !partidaActiva;
    }

    // 2. Botón Comprobar
    document.getElementById("check-button").disabled = !(
      partidaActiva && valida
    );

    // 3. Texto de ayuda
    const ayuda = document.getElementById("selection-help");
    if (!partidaActiva) {
      ayuda.textContent = "Pulsa «Iniciar partida» para comenzar.";
    } else if (posicionSeleccionada === null) {
      ayuda.textContent = "Selecciona una posición.";
    } else if (!valida) {
      ayuda.textContent =
        "Completa las cuatro posiciones con colores distintos.";
    } else {
      ayuda.textContent = "Combinación lista. Pulsa «Comprobar código».";
    }
  }

  /** Marca la posicion que el jugador quiere modificar (indices 0 a 3). */
  function seleccionarPosicion(posicion) {
    // TODO 9
    if (!partidaActiva) return;
    posicionSeleccionada = posicion;
    actualizarSeleccion();
  }

  /** Asigna el color a la posicion seleccionada cuando la partida esta activa. */
  function seleccionarColor(color) {
    // TODO 10
    if (!partidaActiva || posicionSeleccionada === null) return;
    seleccionActual[posicionSeleccionada] = color;
    actualizarSeleccion();
  }

  /** Inserta una fila .history-row dentro de #history.
   *  Cada fila incluye cuatro .code-dot[data-color] y cuatro .feedback-dot.
   *  Para las pistas usar las clases .exact y .misplaced.
   */
  function registrarIntento(intento, pistas) {
    // TODO 11
    const historial = document.getElementById("history");

    // 1. Quitar el mensaje "Aún no hay intentos" si existe
    const mensajeVacio = historial.querySelector(".empty-history");
    if (mensajeVacio) {
      mensajeVacio.remove();
    }

    // 2. Crear la fila
    const fila = document.createElement("div");
    fila.classList.add("history-row");

    // 3. Crear los 4 círculos de colores
    const zonaColores = document.createElement("div");
    zonaColores.classList.add("row-code");

    for (let i = 0; i < intento.length; i++) {
      const circulo = document.createElement("span");
      circulo.classList.add("code-dot");
      circulo.dataset.color = intento[i];
      zonaColores.appendChild(circulo);
    }

    // 4. Crear los 4 puntos de pistas
    const zonaPistas = document.createElement("div");
    zonaPistas.classList.add("feedback");

    for (let i = 0; i < 4; i++) {
      const punto = document.createElement("span");
      punto.classList.add("feedback-dot");

      if (i < pistas.correctos) {
        punto.classList.add("exact");
      } else if (i < pistas.correctos + pistas.descolocados) {
        punto.classList.add("misplaced");
      }

      zonaPistas.appendChild(punto);
    }

    // 5. Montar la fila y ponerla la primera
    fila.appendChild(zonaColores);
    fila.appendChild(zonaPistas);
    historial.prepend(fila);
  }

  /** Comprueba una seleccion valida, descuenta un intento, registra las pistas,
   *  aplica la penalizacion por fallo y decide si la partida termina.
   */
  function comprobarIntento() {
    // TODO 12
    // 1. Si no se puede comprobar, no hacer nada
    if (!partidaActiva) return;
    if (!combinacionValida()) return;

    // 2. Guardar una copia del intento antes de vaciar la selección
    const intento = [...seleccionActual];

    // 3. Gastar un intento y calcular las pistas
    intentosRestantes--;
    const pistas = comprobarCombinacion(codigoSecreto, intento);

    // 4. Mostrar el resultado en pantalla
    registrarIntento(intento, pistas);
    mostrarIntentos();

    // 5. ¿Ha ganado? (se mira ANTES de la penalización)
    if (pistas.correctos === 4) {
      finalizarPartida("victoria");
      return;
    }

    // 6. Ha fallado: restar 5 segundos sin bajar de 0
    tiempoRestante = tiempoRestante - PENALIZACION;
    if (tiempoRestante < 0) {
      tiempoRestante = 0;
    }
    mostrarTiempo();

    // 7. ¿Se acabó el tiempo o los intentos?
    if (tiempoRestante === 0) {
      finalizarPartida("tiempo");
      return;
    }
    if (intentosRestantes === 0) {
      finalizarPartida("intentos");
      return;
    }

    // 8. Si la partida sigue, vaciar la selección para el siguiente intento
    seleccionActual = [null, null, null, null];
    posicionSeleccionada = null;
    actualizarSeleccion();
  }

  /** Detiene el intervalo activo y deja temporizador a null. */
  function detenerTemporizador() {
    // TODO 13
    clearInterval(temporizador);
    temporizador = null;
  }

  /** Inicia una cuenta atras de un segundo por paso, sin acumular intervalos. */
  function iniciarTemporizador() {
    // TODO 14
    clearInterval(temporizador);
    temporizador = setInterval(() => {
      tiempoRestante--;
      mostrarTiempo();

      if (tiempoRestante <= 0) {
        finalizarPartida("tiempo");
      }
    }, 1000);
  }

  /** Detiene el juego, deshabilita controles y abre #result-modal.
   *  resultado: 'victoria', 'tiempo' o 'intentos'.
   */
  function finalizarPartida(resultado) {
    // TODO 15
    // 1. Si ya estaba terminada, no hacer nada
    if (!partidaActiva) return;
    // 2. Apagar la partida
    partidaActiva = false;
    detenerTemporizador();

    // 3. Bloquear los controles
    slots.forEach((slot) => {
      slot.disabled = true;
    });
    palette.forEach((boton) => {
      boton.disabled = true;
    });
    document.getElementById("check-button").disabled = true;

    // 4. Guardar la partida en las estadísticas
    actualizarEstadisticas(resultado);

    // 5. Cambiar el estado visible
    document.getElementById("status-badge").textContent = "FINALIZADA";

    // 6. Título y mensaje según el resultado
    const titulo = document.getElementById("result-title");
    const mensaje = document.getElementById("result-message");

    if (resultado === "victoria") {
      titulo.textContent = "¡Has ganado!";
      mensaje.textContent = "Has descifrado el código secreto.";
    } else if (resultado === "tiempo") {
      titulo.textContent = "Tiempo agotado";
      mensaje.textContent = "Se ha acabado el tiempo.";
    } else {
      titulo.textContent = "Sin intentos";
      mensaje.textContent = "Has gastado todos los intentos.";
    }

    // 7. Mostrar el código secreto
    const zonaCodigo = document.getElementById("reveal-code");
    zonaCodigo.textContent = "";

    for (let i = 0; i < codigoSecreto.length; i++) {
      const circulo = document.createElement("span");
      circulo.classList.add("code-dot");
      circulo.dataset.color = codigoSecreto[i];
      zonaCodigo.appendChild(circulo);
    }

    // 8. Abrir el modal
    document.getElementById("result-modal").hidden = false;
  }

  /** Reinicia tablero, historial, intentos y tiempo; genera codigo e inicia reloj. */
  function iniciarPartida() {
    // TODO 16
    // 1. Parar cualquier reloj anterior
    detenerTemporizador();

    // 2. Restaurar el estado
    codigoSecreto = generarCodigo();
    seleccionActual = [null, null, null, null];
    posicionSeleccionada = null;
    intentosRestantes = MAX_INTENTOS;
    tiempoRestante = TIEMPO_INICIAL;
    partidaActiva = true;

    // 3. Restaurar el historial con su mensaje inicial
    document.getElementById("history").innerHTML =
      '<div class="empty-history"><div class="empty-icon">◎</div><strong>Aún no hay intentos</strong><p>Tus combinaciones y pistas aparecerán aquí.</p></div>';

    // 4. Activar los controles
    slots.forEach((slot) => {
      slot.disabled = false;
    });
    palette.forEach((boton) => {
      boton.disabled = false;
    });

    // 5. Ocultar el modal del resultado anterior
    document.getElementById("result-modal").hidden = true;

    // 6. Estado visible
    const badge = document.getElementById("status-badge");
    badge.textContent = "EN CURSO";
    badge.classList.add("active");

    // 7. Pintar el estado inicial
    mostrarTiempo();
    mostrarIntentos();
    actualizarSeleccion();

    // 8. Arrancar el reloj (siempre al final)
    iniciarTemporizador();
  }

  // Los escuchadores ya estan conectados: no hace falta modificar el HTML.
  slots.forEach((slot) =>
    slot.addEventListener("click", () =>
      seleccionarPosicion(Number(slot.dataset.position)),
    ),
  );
  palette.forEach((color) =>
    color.addEventListener("click", () =>
      seleccionarColor(color.dataset.color),
    ),
  );
  $("check-button").addEventListener("click", comprobarIntento);
  $("start-button").addEventListener("click", iniciarPartida);
  $("play-again-button").addEventListener("click", iniciarPartida);

  // La interfaz comienza en estado de espera. Inicializar aqui lo necesario.
  pintarEstadisticas();
  // TODO: llamar a las funciones de visualizacion inicial que se necesiten.
  mostrarTiempo();
  mostrarIntentos();
}
