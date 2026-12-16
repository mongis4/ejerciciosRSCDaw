import { INGREDIENTES } from "./datos.js";

const estante = document.getElementById("estante");
const pizza = document.getElementById("pizza");
const ayuda = document.getElementById("ayuda");

let arrastrado = null; // ingrediente que se está arrastrando

// COMPLETAS
export function pintarEstante() {
  INGREDIENTES.forEach((i) => {
    const s = document.createElement("span");
    s.className = "ingrediente";
    s.textContent = i.icono;
    s.draggable = true;
    s.dataset.nombre = i.nombre;
    estante.appendChild(s);
  });
}
export function vaciarPizza() {
  pizza.innerHTML = "";
}

// TODO 4: devuelve un array con los nombres de los ingredientes que hay en la pizza
// (cada ingrediente puesto es un <span class="topping"> con su data-nombre).
export function ingredientesEnPizza() {
  // Escribe aquí tu código
  const ingredientes = pizza.querySelectorAll(".topping");
  const lista = [...ingredientes].map((i) => i.dataset.nombre);
  return lista;
}

// TODO 5: cuando empiece a arrastrarse un .ingrediente, guárdalo en "arrastrado".
// Cuando termine el arrastre, vuelve a null. Listener en el estante.
export function eventoArrastre() {
  // Escribe aquí tu código
  estante.addEventListener("dragstart", (event) => {
    if (!event.target.matches(".ingrediente")) return;
    arrastrado = event.target;
  });
  estante.addEventListener("dragover", (event) => {
    arrastrado = null;
  });
}

// TODO 6: la pizza admite soltar.
//  - dragover: permite soltar y ponle la clase "encima"
//  - dragleave: quítala
//  - drop: quita la clase; si hay "arrastrado" y ese ingrediente NO está ya en la pizza
//    (usa ingredientesEnPizza), añade un <span class="topping"> con su mismo
//    texto y su mismo data-nombre
export function eventoSoltar() {
  // Escribe aquí tu código
  
}

// TODO 7: click derecho sobre un .topping lo quita, sin que salga el menú del navegador.
export function eventoQuitar() {
  // Escribe aquí tu código
}

// TODO 8: al pasar el ratón por un .ingrediente, escribe su nombre en #ayuda.
// Al salir del estante entero, vacíala. (Piensa qué evento usar en cada caso.)
export function eventoAyuda() {
  // Escribe aquí tu código
}
