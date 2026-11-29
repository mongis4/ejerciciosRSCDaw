import { CLAVE_STORAGE } from "./constantes.js";

function guardarTareas(tareas) {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(tareas));
}

function cargarTareas() {
  return JSON.parse(localStorage.getItem(CLAVE_STORAGE)) ?? [];
}

function borrarTareas() {
  localStorage.removeItem(CLAVE_STORAGE);
}

export { guardarTareas, cargarTareas, borrarTareas };
