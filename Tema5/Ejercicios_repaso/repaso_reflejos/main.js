const caja = document.getElementById("caja");
const mensaje = document.getElementById("mensaje");
const CLAVE = "reflejosTop";

let idEspera; // el setTimeout que pone la caja en verde
let inicio = 0; // la hora (en ms) a la que se puso en verde

// ---------- COMPLETAS: no hay que tocarlas ----------
// El color de la caja depende de su data-estado: "quieto", "espera" o "ya"
function cambiarEstado(estado, texto) {
  caja.dataset.estado = estado;
  mensaje.textContent = texto;
}

function cargar() {
  return JSON.parse(localStorage.getItem(CLAVE)) || [];
}

function pintarTop() {
  const lista = document.getElementById("top");
  lista.innerHTML = "";
  cargar().forEach((ms) => {
    const li = document.createElement("li");
    li.textContent = `${ms} ms`;
    lista.appendChild(li);
  });
}

// ---------- TODO 1 ----------
// Empieza una ronda:
//  - cancela cualquier espera pendiente (por si pulsan Empezar dos veces)
//  - estado "espera" con el mensaje "Espera al verde..."
//  - pasado un tiempo ALEATORIO entre 1000 y 3000 ms: estado "ya" con el mensaje "¡YA!"
//    y apunta en "inicio" la hora actual (Date.now() da los milisegundos de ahora)
function empezarRonda() {
  // Escribe aquí tu código
  clearTimeout(idEspera);
  cambiarEstado("espera", "Espera al verde...");
  const tiempo = Number.parseInt(Math.floor(Math.random() * 2000) + 1000);
  idEspera = setTimeout(() => {
    cambiarEstado("ya", "¡YA!");
    inicio = Date.now();
  }, tiempo);
}

// ---------- TODO 2 ----------
// El jugador pulsa la caja. Según caja.dataset.estado:
//  - "quieto": no pasa nada
//  - "espera": se ha adelantado. Cancela la espera pendiente (si no, la caja se
//    pondría verde después) y estado "quieto" con "Demasiado pronto. Pulsa Empezar"
//  - "ya": calcula los milisegundos que han pasado desde "inicio", estado "quieto"
//    con el mensaje "X ms", y guarda ese tiempo con guardarTiempo(...)
function pulsar() {
  // Escribe aquí tu código
  let estado = caja.dataset.estado;
  if (estado === "quieto") return;
  if (estado === "espera") {
    clearTimeout(idEspera);
    cambiarEstado("quieto", "Demasiado pronto. Pulsa Empezar");
  }
  if (estado === "ya") {
    const tiempoActual = Date.now();
    const resto = tiempoActual - inicio;
    cambiarEstado("quieto", `${resto} ms`);
    guardarTiempo(resto);
  }
}

// ---------- TODO 3 ----------
// Guarda un tiempo: carga los guardados, añade el nuevo, ordénalos de MENOR a
// MAYOR (el mejor tiempo es el más bajo), quédate solo con los 3 primeros,
// guárdalos en localStorage y repinta la lista con pintarTop().
function guardarTiempo(ms) {
  // Escribe aquí tu código
  const tiempos = cargar();
  tiempos.push(ms);
  const ordenados = [...tiempos].sort((a, b) => a - b);
  const soloTres = [...ordenados].slice(0, 3);
  localStorage.setItem(CLAVE, JSON.stringify(soloTres));
  pintarTop();
}

// ---------- COMPLETO ----------
document.getElementById("btnEmpezar").addEventListener("click", empezarRonda);
caja.addEventListener("click", pulsar);
document.addEventListener("keydown", (event) => {
  if (event.code === "Space" && !event.repeat) {
    event.preventDefault(); // que el espacio no haga scroll ni pulse el botón
    pulsar();
  }
});
pintarTop();
