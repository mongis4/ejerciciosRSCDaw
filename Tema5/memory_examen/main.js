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

// TODO 11: deja TODO como al principio (variables, textos, tablero nuevo,
// temporizador de 60 s). Ojo: puede quedar algo pendiente de la partida anterior.
function nuevaPartida() {
  // Escribe aquí tu código
  primera = null;
  bloqueado = false;
  parejas = 0;
  document.getElementById("parejas").textContent = 0;
  fallos = 0;
  document.getElementById("fallos").textContent = 0;
  racha = 0;
  clearTimeout(idEspera);
  pintarTablero(barajar());
  iniciar(
    60,
    (s) => (document.getElementById("tiempo").textContent = s),
    () => terminar(false), // tiempo agotado = perdido
  );
}

// TODO 12: lógica del turno.
//  - ignora el click si está bloqueado, o la carta ya está acertada o destapada
//  - si es la primera, guárdala y espera la segunda
//  - si coinciden: clase "acertada" a las dos, suma pareja. Con 8 parejas se gana
//  - si no: suma fallo, bloquea y tápalas pasado 1 segundo
//  - 3 fallos SEGUIDOS restan 5 segundos (un acierto reinicia la racha)
function jugar(carta) {
  // Escribe aquí tu código
  if (
    !bloqueado &&
    primera !== carta &&
    !carta.classList.contains("acertada")
  ) {
    destapar(carta);
    if (primera === null) {
      primera = carta;
    } else {
      if (primera.dataset.simbolo === carta.dataset.simbolo) {
        carta.classList.add("acertada");
        primera.classList.add("acertada");
        primera = null;
        parejas++;
        document.getElementById("parejas").textContent = parejas;
        racha = 0;
        if (parejas === 8) {
          terminar(true);
        }
      } else {
        bloqueado = true;
        fallos++;
        racha++;
        document.getElementById("fallos").textContent = fallos;

        idEspera = setTimeout(() => {
          tapar(primera);
          tapar(carta);
          primera = null;
          bloqueado = false;
        }, 1000);

        if (racha === 3) {
          racha = 0;
          const quedan = penalizar(5);
          document.getElementById("tiempo").textContent = quedan;
          if (quedan === 0) {
            terminar(false);
          }
        }
      }
    }
  }
}

// TODO 13: para el tiempo, impide seguir jugando, calcula los puntos
// (segundos*10 + parejas*50 - fallos*5, nunca negativos), anótalos,
// repinta el ranking y muestra dlgFin con "Has ganado" o "Tiempo agotado".
function terminar(ganado) {
  // Escribe aquí tu código
  parar();
  const puntos = Math.max(restantes() * 10 + parejas * 50 - fallos * 5, 0);
  ranking.anotar(jugador, puntos);
  ranking.pintar();
  if (ganado && restantes() > 0) {
    document.getElementById("finTitulo").textContent = "Has ganado!";
  } else {
    document.getElementById("finTitulo").textContent = "Tiempo agotado!";
  }
  document.getElementById("finTexto").textContent = `Puntos totales: ${puntos}`;
  bloqueado = true;
  dlgFin.showModal();
}

// TODO 14: conecta todo: pinta el ranking, escucha el tablero, los dos botones
// (#btnOtra y #btnBorrar) y pide el registro. La partida empieza DESPUÉS de registrarse.
// Escribe aquí tu código

escucharTablero(jugar);
document.getElementById("btnOtra").addEventListener("click", () => {
  document.getElementById("dlgFin").close();
  nuevaPartida();
});
document.getElementById("btnBorrar").addEventListener("click", ranking.borrar);
ranking.pintar();
pedirRegistro((nick) => {
  jugador = nick;
  document.getElementById("jugador").textContent = `${jugador}`;
  nuevaPartida();
});
