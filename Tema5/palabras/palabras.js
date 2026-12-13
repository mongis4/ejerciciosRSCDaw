import { cargarDatos, guardarDatos, restablecer } from "./persistencia.js";
import {
  cargarBestScore,
  cargarLastScore,
  guardarBestScore,
  guardarLastScore,
} from "./persistenciaScore.js";

const contenedor = document.getElementById("idContenedorPalabras");
const inputBarra = document.getElementById("idInput");
const contador = document.getElementById("idContador");
const acertadas = document.getElementById("idAcertadas");
const falladas = document.getElementById("idFalladas");
const imgClick = document.getElementById("idImgClick");
const idVidas = document.getElementById("idVidas");
const idUserInfo = document.getElementById("idUserInfo");

const dialogResultados = document.getElementById("miDialog");
const pResultadosDialog = document.getElementById("pResultadosDialog");

const dialogLogin = document.getElementById("dialogLogin");
const btnEmpezar = document.getElementById("btnEmpezar");
const btnSalir = document.getElementById("btnSalir");
const btnReiniciar = document.getElementById("btnReiniciar");

const inputContrasena = document.getElementById("idContrasena");
inputContrasena.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    comenzarPartida();
  }
});

btnSalir.addEventListener("click", cerrarSesion);

btnEmpezar.addEventListener("click", comenzarPartida);

btnReiniciar.addEventListener("click", () => {
  dialogResultados.close();
  pararJuego();
  empezarJuego();
});

let fallos = 0;
let aciertos = 0;
let velocidad = 5;
let vidas = 3;

dialogLogin.showModal();

function pararJuego() {
  acertadas.textContent = aciertos;
  falladas.textContent = fallos;
  contador.textContent = 0;
  velocidad = 5;
  vidas = 3;
  const elementos = contenedor.querySelectorAll("p");
  elementos.forEach((e) => {
    clearInterval(Number(e.dataset.intervalo));
    e.remove();
  });
}

function comenzarPartida() {
  const user = document.getElementById("idUsuario").value;
  const password = document.getElementById("idContrasena").value;
  const datos = cargarDatos();

  if (datos === null) {
    guardarDatos(user, password); // registro
  } else if (user !== datos.usuario || password !== datos.password) {
    document.getElementById("idMensajeLogin").textContent =
      "Error de credenciales";
    return; // no entra
  }

  idUserInfo.textContent = user;
  dialogLogin.close();
  empezarJuego();
}

function cerrarSesion() {
  location.reload();
}

function empezarJuego() {
  actualizarVidas();

  setInterval(function () {
    const palabra = crearPalabra();
    const elemento = document.createElement("p");
    elemento.textContent = palabra;
    elemento.style.position = "absolute";

    elemento.addEventListener("click", () => {
      visualizarClick(imgClick);
      elemento.dataset.doble = "true";
      inputBarra.focus();
    });

    const anchoPantalla = contenedor.clientWidth;
    const w = Math.random() * (anchoPantalla - elemento.offsetWidth);
    elemento.style.left = `${w}px`;
    elemento.style.top = `0px`;

    const id = setInterval(() => moverPalabra(elemento, velocidad), 100);
    elemento.dataset.intervalo = id;

    velocidad += 1;

    contenedor.appendChild(elemento);
  }, 3000);

  function visualizarClick(elemento) {
    elemento.classList.remove("clickOculto");
    elemento.classList.add("click");

    setTimeout(() => {
      elemento.classList.add("clickOculto");
    }, 300);
  }

  function actualizarVidas() {
    idVidas.textContent = vidas;
  }

  function comprobarVidas() {
    if (vidas <= 0) {
      const resultado = Number.parseInt(contador.textContent);
      const mejorResultado = cargarBestScore();
      if (resultado > mejorResultado) {
        guardarBestScore(resultado);
      }
      guardarLastScore(resultado);

      pResultadosDialog.textContent = `BestScore: ${cargarBestScore()} - Última puntuacion: ${cargarLastScore()}`;
      dialogResultados.showModal();
    }
  }

  function moverPalabra(elemento, velocidad) {
    const top = elemento.style.top;
    const pos = Number.parseInt(top.substring(0, top.length - 2)) + velocidad;
    if (pos >= inputBarra.offsetTop) {
      elemento.remove();
      clearInterval(Number(elemento.dataset.intervalo));
      if (vidas >= 1) {
        vidas--;
        actualizarVidas();
      }
      comprobarVidas();
    }
    elemento.style.top = `${pos}px`;
  }

  function eliminarPalabra(elemento) {
    clearInterval(Number(elemento.dataset.intervalo));
    elemento.remove();
  }

  function contadorFallosOaciertos(resultado) {
    if (resultado) {
      const aciertos = Number.parseInt(acertadas.textContent);
      acertadas.textContent = aciertos + 1;
    } else {
      const fallos = Number.parseInt(falladas.textContent);
      falladas.textContent = fallos + 1;
    }
  }

  function actualizarContador() {
    const siguiente = Number.parseInt(contador.textContent) + 1;
    contador.textContent = siguiente;
  }

  inputBarra.addEventListener("keydown", (event) => {
    const tecla = event.key;
    const palabra = inputBarra.value;
    let acierto = false;
    if (tecla === "Enter") {
      const palabras = contenedor.querySelectorAll("p");
      palabras.forEach((p) => {
        if (p.textContent === palabra) {
          if (p.dataset.doble) {
            actualizarContador();
          }
          actualizarContador();
          eliminarPalabra(p);
          acierto = true;
        }
      });
      contadorFallosOaciertos(acierto);
      inputBarra.value = "";
    }
  });

  function crearPalabra() {
    const palabras = [
      "casa",
      "perro",
      "árbol",
      "cielo",
      "libro",
      "mesa",
      "sol",
      "agua",
      "flor",
      "camino",
    ];

    const aleatorio = Number.parseInt(Math.random() * 10);
    return palabras[aleatorio];
  }
}
