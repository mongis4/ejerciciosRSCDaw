import { eventoSeleccion } from "./pedidos.js";
import { pintarEstante, vaciarPizza, eventoArrastre, eventoSoltar, eventoQuitar, eventoAyuda } from "./pizza.js";
import { nuevaPartida, servir, ponerJugador } from "./juego.js";
import * as ranking from "./ranking.js";
import { pedirRegistro } from "./registro.js";

const $ = (id) => document.getElementById(id);

// COMPLETO
pintarEstante();
ranking.pintar();

// TODO 17: conecta todo (cada listener UNA sola vez).
//  a) las cinco funciones de eventos importadas (selección, arrastre, soltar, quitar, ayuda)
//  b) teclado en document: Enter sirve la pizza (evita que Enter pulse además un botón
//     enfocado: preventDefault) y Escape vacía la pizza. Ignora las teclas que vengan de
//     dentro de un diálogo (event.target.closest("dialog"))
//  c) botones: #btnServir, #btnVaciar, #btnBorrar (borrar ranking), #btnOtra (cierra #dlgFin
//     y nueva partida) y #btnReiniciar (pide confirm() antes de empezar de nuevo)
//  d) pedir el registro: al entrar, ponerJugador(nick) y empezar la partida
// Escribe aquí tu código
