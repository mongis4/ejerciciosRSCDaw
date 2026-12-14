import { nuevaPartida } from "./juego.js";
import { eventoSeleccion, eventoAyuda, eventoDescartar } from "./raton.js";
import { eventoInicioFin, eventoEncima, eventoSoltar } from "./arrastre.js";
import { eventoTeclas } from "./teclado.js";

document.getElementById("btnNueva").addEventListener("click", nuevaPartida);

eventoSeleccion();
eventoAyuda();
eventoDescartar();
eventoInicioFin();
eventoEncima();
eventoSoltar();
eventoTeclas();

nuevaPartida();
