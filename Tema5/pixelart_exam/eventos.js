import {
  elegirColor,
  pintar,
  borrar,
  limpiar,
  guardar,
  cargar,
} from "./pizarra.js";

const lienzo = document.getElementById("lienzo");
const paleta = document.getElementById("paleta");
let pintando = false;

// TODO 1: al pulsar un color de la paleta, elígelo y márcalo con la clase "activo" (solo uno).
//  quién: paleta | evento: click | dato: dataset.color
export function eventoPaleta() {
  // Escribe aquí tu código
  const colores = paleta.querySelectorAll("button");

  paleta.addEventListener("click", (event) => {
    if (!event.target.matches("button")) return;
    colores.forEach((c) => {
      if (c.classList.contains("activo")) {
        c.classList.remove("activo");
      }
    });
    event.target.classList.add("activo");
    elegirColor(event.target.dataset.color);
  });
}

// TODO 2: al APRETAR el botón izquierdo (event.button === 0) sobre una celda,
// píntala y empieza a pintar. Al soltar en cualquier sitio, deja de pintar.
//  quién: lienzo y document | eventos: mousedown, mouseup
export function eventoApretar() {
  // Escribe aquí tu código

  lienzo.addEventListener("mousedown", (event) => {
    if (event.button !== 0 || !event.target.matches(".celda")) return;
    pintando = true;
    pintar(event.target);
  });
  document.addEventListener("mouseup", (event) => {
    pintando = false;
  });
}

// TODO 3: al pasar por encima de una celda, escribe "fila,columna" en #coordenada.
// Si además se está pintando, píntala.
//  quién: lienzo | evento: mouseover
export function eventoPasar() {
  // Escribe aquí tu código
  lienzo.addEventListener("mouseover", (event) => {
    const fila = event.target.dataset.fila;
    const columna = event.target.dataset.columna;
    if (event.target.classList.contains("celda")) {
      document.getElementById("coordenada").textContent = `${fila},${columna}`;
      if (pintando) pintar(event.target);
    }
  });
}

// TODO 4: al salir del lienzo entero, pon "-" en #coordenada.
//  quién: lienzo | evento: mouseleave
export function eventoSalir() {
  // Escribe aquí tu código
  lienzo.addEventListener("mouseleave", () => {
    document.getElementById("coordenada").textContent = "-";
  });
}

// TODO 5: click derecho en una celda la borra, sin menú del navegador.
export function eventoBorrar() {
  // Escribe aquí tu código
  lienzo.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    if (event.target.classList.contains("celda")) {
      borrar(event.target);
    }
  });
}

// TODO 6: teclas 1-4 pulsan el color correspondiente; "l" limpia.
//  quién: document | evento: keydown | pista: los botones tienen el método click()

/* export function eventoTeclas() {
  // Escribe aquí tu código
  const colores = paleta.querySelectorAll("button");
  document.addEventListener("keydown", (event) => {
    const key = event.key;
    if (key === "l") {
      limpiar();
    } else {
      colores.forEach((c) => {
        if (Number.parseInt(c.textContent) === Number.parseInt(key)) {
          elegirColor(c.dataset.color);
          c.click();
        }
      });
    }
  });
} */

export function eventoTeclas() {
  document.addEventListener("keydown", (event) => {
    const boton = paleta.children[Number(event.key) - 1];
    // si boton existe: pulsarlo
    if (boton) {
      boton.click();
    }
    // si event.key es "l": limpiar
    if (event.key === "l") {
      limpiar();
    }
  });
}

// TODO 7: conecta los tres botones: limpiar (pidiendo confirm()), guardar y cargar.
export function eventoBotones() {
  // Escribe aquí tu código
  document.getElementById("btnLimpiar").addEventListener("click", () => {
    const resultado = confirm("Seguro que deseas borrar el lienzo?");
    if (resultado) limpiar();
  });
  document.getElementById("btnGuardar").addEventListener("click", guardar);
  document.getElementById("btnCargar").addEventListener("click", cargar);
}
