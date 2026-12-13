// Solo pinta cosas en pantalla. No sabe nada de las reglas del juego.
export const contenedor = document.getElementById("idContenedorPalabras");
export const inputBarra = document.getElementById("idInput");
export const dialogResultados = document.getElementById("miDialog");

const contador = document.getElementById("idContador");
const acertadas = document.getElementById("idAcertadas");
const falladas = document.getElementById("idFalladas");
const vidas = document.getElementById("idVidas");
const userInfo = document.getElementById("idUserInfo");
const imgClick = document.getElementById("idImgClick");
const pResultados = document.getElementById("pResultadosDialog");

export function pintarMarcador(estado) {
  contador.textContent = estado.puntos;
  acertadas.textContent = estado.aciertos;
  falladas.textContent = estado.fallos;
  vidas.textContent = estado.vidas;
}

export function pintarUsuario(nombre) {
  userInfo.textContent = nombre;
}

export function mostrarResultados(mejor, ultima) {
  pResultados.textContent = `BestScore: ${mejor} - Última puntuación: ${ultima}`;
  dialogResultados.showModal();
}

export function visualizarClick() {
  imgClick.classList.remove("clickOculto");
  imgClick.classList.add("click");
  setTimeout(() => imgClick.classList.add("clickOculto"), 300);
}
