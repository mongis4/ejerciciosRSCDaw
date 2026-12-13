import {
  barajar,
  pintarTablero,
  escucharTablero,
  destapar,
  tapar,
} from "./tablero.js";
import { iniciar, parar, penalizar, restantes } from "./temporizador.js";
import * as ranking from "./ranking.js";
import { pedirRegistro } from "./registro.js";

const $ = (id) => document.getElementById(id);
const dlgFin = $("dlgFin");

let jugador = "";
let primera = null; // primera carta destapada del turno
let bloqueado = false;
let parejas = 0;
let fallos = 0;
let racha = 0; // fallos seguidos
let idEspera; // setTimeout que vuelve a tapar

pintarTablero();

// TODO 11: deja TODO como al principio (variables, textos, tablero nuevo,
// temporizador de 60 s). Ojo: puede quedar algo pendiente de la partida anterior.
function nuevaPartida() {
  // Escribe aquí tu código
}

// TODO 12: lógica del turno.
//  - ignora el click si está bloqueado, o la carta ya está acertada o destapada
//  - si es la primera, guárdala y espera la segunda
//  - si coinciden: clase "acertada" a las dos, suma pareja. Con 8 parejas se gana
//  - si no: suma fallo, bloquea y tápalas pasado 1 segundo
//  - 3 fallos SEGUIDOS restan 5 segundos (un acierto reinicia la racha)
function jugar(carta) {
  // Escribe aquí tu código
}

// TODO 13: para el tiempo, impide seguir jugando, calcula los puntos
// (segundos*10 + parejas*50 - fallos*5, nunca negativos), anótalos,
// repinta el ranking y muestra dlgFin con "Has ganado" o "Tiempo agotado".
function terminar(ganado) {
  // Escribe aquí tu código
}

// TODO 14: conecta todo: pinta el ranking, escucha el tablero, los dos botones
// (#btnOtra y #btnBorrar) y pide el registro. La partida empieza DESPUÉS de registrarse.
// Escribe aquí tu código
