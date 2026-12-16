import { TIPOS } from "./datos.js";

const cola = document.getElementById("cola");

// TODO 5: añade a la cola un vehículo de tipo aleatorio (elemento arrastrable,
// clase "vehiculo", con id único y su tipo en dataset).
// Si ya hay 5 no añade nada y devuelve false; si lo añade, devuelve true.
export function llegaVehiculo() {
  // Escribe aquí tu código
  const vehiculosEnCola = cola.querySelectorAll("div").length;
  if (vehiculosEnCola >= 5) return false;
  const tipos = Object.keys(TIPOS);
  const tipoAleatorio = tipos[Math.floor(Math.random() * tipos.length)];
  const letras = ["a", "g", "s", "@"];
  const aleaLetras = Math.max(Math.floor(Math.random() * 5), 0);
  const idUnico = Math.random() * 48534;
  const tipo = TIPOS[tipoAleatorio];
  const nuevoVehiculo = document.createElement("div");
  nuevoVehiculo.dataset.id = idUnico + letras[aleaLetras];
  nuevoVehiculo.dataset.tipo = tipoAleatorio;
  nuevoVehiculo.textContent = tipo.icono;
  nuevoVehiculo.draggable = true;
  nuevoVehiculo.classList.add("vehiculo");
  cola.appendChild(nuevoVehiculo);
  return true;
}

export function primero() {
  return cola.firstElementChild;
}

export function vaciarCola() {
  cola.textContent = "";
}
