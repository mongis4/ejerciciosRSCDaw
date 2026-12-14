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
    colores.forEach((c) => {
      if (c.classList.contains("activo")) {
        c.classList.remove("activo");
      }
    });
    event.target.classList.add("activo");
    console.log(event.target);
  });
}

// TODO 2: al APRETAR el botón izquierdo (event.button === 0) sobre una celda,
// píntala y empieza a pintar. Al soltar en cualquier sitio, deja de pintar.
//  quién: lienzo y document | eventos: mousedown, mouseup
export function eventoApretar() {
  // Escribe aquí tu código
}

// TODO 3: al pasar por encima de una celda, escribe "fila,columna" en #coordenada.
// Si además se está pintando, píntala.
//  quién: lienzo | evento: mouseover
export function eventoPasar() {
  // Escribe aquí tu código
}

// TODO 4: al salir del lienzo entero, pon "-" en #coordenada.
//  quién: lienzo | evento: mouseleave
export function eventoSalir() {
  // Escribe aquí tu código
}

// TODO 5: click derecho en una celda la borra, sin menú del navegador.
export function eventoBorrar() {
  // Escribe aquí tu código
}

// TODO 6: teclas 1-4 pulsan el color correspondiente; "l" limpia.
//  quién: document | evento: keydown | pista: los botones tienen el método click()
export function eventoTeclas() {
  // Escribe aquí tu código
}

// TODO 7: conecta los tres botones: limpiar (pidiendo confirm()), guardar y cargar.
export function eventoBotones() {
  // Escribe aquí tu código
}
