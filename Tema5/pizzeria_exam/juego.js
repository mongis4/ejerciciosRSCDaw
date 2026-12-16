import { crearPedido, vaciarPedidos, eliminarPedido, pedidoSeleccionado, numeroPedidos } from "./pedidos.js";
import { vaciarPizza, ingredientesEnPizza } from "./pizza.js";
import { iniciar, parar } from "./temporizador.js";
import * as ranking from "./ranking.js";
import { PEDIDOS } from "./datos.js";

const $ = (id) => document.getElementById(id);

let jugador = "";
let puntos = 0;
let servidas = 0;
let vidas = 3;
let jugando = false;
let idPedidos; // setInterval que genera pedidos nuevos
let idMensaje; // setTimeout que borra el mensaje

// COMPLETAS
export function ponerJugador(nick) {
  jugador = nick;
  $("jugador").textContent = nick;
}
function pintarMarcador() {
  $("puntos").textContent = puntos;
  $("servidas").textContent = servidas;
  $("vidas").textContent = vidas;
}
function mensajeTemporal(texto) {
  clearTimeout(idMensaje);
  $("mensaje").textContent = texto;
  idMensaje = setTimeout(() => ($("mensaje").textContent = ""), 1500);
}
function generarPedido() {
  if (numeroPedidos() >= 4) return;
  const receta = PEDIDOS[Math.floor(Math.random() * PEDIDOS.length)];
  crearPedido(receta, perderVida);
}

// TODO 13: deja todo como al principio y arranca la partida.
//  - para lo pendiente de la partida anterior (el intervalo de pedidos y el mensaje)
//  - puntos, servidas y vidas a su valor inicial (0, 0, 3); jugando = true
//  - vacía la pizza y los pedidos, borra el mensaje y repinta el marcador
//  - genera un pedido ya, y otro nuevo cada 6 segundos (guarda el id en idPedidos)
//  - cuenta atrás de 90 s: cada segundo escribe los segundos en #tiempo; al agotarse, terminar
export function nuevaPartida() {
  // Escribe aquí tu código
}

// TODO 14: servir la pizza al pedido seleccionado.
//  - si no se está jugando, no hagas nada
//  - si no hay pedido seleccionado: mensajeTemporal("Elige un pedido") y sal
//  - la pizza es correcta si tiene EXACTAMENTE los ingredientes del pedido, sin importar
//    el orden (dataset.ingredientes es un texto "queso,tomate": ¿cómo lo conviertes en array?)
//  - correcta: +10 puntos por ingrediente, una servida más, elimina el pedido, vacía la pizza
//    y mensajeTemporal("¡Servida!")
//  - incorrecta: -5 puntos (nunca por debajo de 0) y mensajeTemporal("Pizza incorrecta")
//  - repinta el marcador
export function servir() {
  // Escribe aquí tu código
}

// TODO 15: un pedido caducó. Si no se está jugando, no hagas nada.
// Resta una vida, repinta el marcador y, si no quedan, terminar().
function perderVida() {
  // Escribe aquí tu código
}

// TODO 16: fin de partida (puede llamarse dos veces seguidas, ¡que solo cuente una!).
//  - jugando = false, para la cuenta atrás y el intervalo de pedidos, quita los pedidos
//  - anota la partida en el ranking, repíntalo
//  - escribe en #finTexto "X pizzas servidas · Y puntos" y abre #dlgFin como modal
function terminar() {
  // Escribe aquí tu código
}
