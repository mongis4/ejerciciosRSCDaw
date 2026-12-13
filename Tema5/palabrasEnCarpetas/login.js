// Registro y login.
import { cargarDatos, guardarDatos } from "./persistencia.js";
import { pintarUsuario } from "./ui.js";

const dialogLogin = document.getElementById("dialogLogin");
const formLogin = document.getElementById("formLogin");
const titulo = document.getElementById("idTitulo");
const btnEmpezar = document.getElementById("btnEmpezar");
const inputUsuario = document.getElementById("idUsuario");
const inputPassword = document.getElementById("idContrasena");

export function iniciarLogin(alEntrar) {
  if (cargarDatos()) {
    titulo.textContent = "Inicia sesión";
    btnEmpezar.textContent = "Entrar";
  }

  formLogin.addEventListener("submit", (event) => {
    event.preventDefault();
    const usuario = inputUsuario.value;
    const password = inputPassword.value;
    const datos = cargarDatos();

    if (!datos) {
      guardarDatos(usuario, password);
    } else if (usuario !== datos.usuario || password !== datos.password) {
      inputPassword.setCustomValidity("Usuario o contraseña incorrectos");
      inputPassword.reportValidity();
      return;
    }

    pintarUsuario(usuario);
    dialogLogin.close();
    alEntrar();
  });

  formLogin.addEventListener("input", () => {
    inputPassword.setCustomValidity("");
  });
  dialogLogin.addEventListener("cancel", (event) => event.preventDefault());

  formLogin.reset();
  dialogLogin.showModal();
}
