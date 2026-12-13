// Punto de entrada: solo conecta las piezas.
import { iniciarLogin } from "./login.js";
import { empezarJuego, comprobarPalabra } from "./juego.js";
import { inputBarra, dialogResultados } from "./ui.js";
import { restablecer } from "./persistencia.js";

inputBarra.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    comprobarPalabra(inputBarra.value);
    inputBarra.value = "";
  }
});

document.getElementById("btnReiniciar").addEventListener("click", () => {
  dialogResultados.close();
  empezarJuego();
});

document.getElementById("btnSalir").addEventListener("click", () => {
  restablecer();
  location.reload();
});

dialogResultados.addEventListener("cancel", (event) => event.preventDefault());

iniciarLogin(empezarJuego);
