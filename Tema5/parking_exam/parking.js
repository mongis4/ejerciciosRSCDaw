import { PLAZAS, TIPOS } from "./datos.js";

const parking = document.getElementById("parking");

// TODO 1: vacía el parking y crea un <div> por plaza con las clases "plaza" y su tipo.
// Cada una recuerda su tipo y su número (1-9) con dataset.
// Una plaza libre muestra "número · icono".
export function pintarPlazas() {
  // Escribe aquí tu código

  for (let i = 0; i < PLAZAS.length; i++) {
    const divPlaza = document.createElement("div");
    divPlaza.classList.add("plaza", PLAZAS[i]);
    divPlaza.dataset.tipo = PLAZAS[i];
    divPlaza.dataset.numero = i + 1;
    parking.appendChild(divPlaza);
  }
}

// TODO 2: aparca un vehículo: clase "ocupada", muestra el icono del vehículo
// y recuerda el segundo en el que entró.
export function ocupar(plaza, segundo) {
  // Escribe aquí tu código
  if (plaza < 1 || plaza > 9) return;
  if (isNaN(segundo) || segundo <= 0) return;
  const plazasParking = document.querySelectorAll("div");
  for (let i = 0; i < plazasParking.length; i++) {
    if (plaza === i) {
      const tipoVehiculo = plazasParking[i + 1].dataset.tipo;
      plazasParking[i + 1].classList.add("ocupada");
      plazasParking[i + 1].textContent = TIPOS[tipoVehiculo].icono;
      plazasParking[i + 1].dataset.entrada = segundo / 1000;
    }
  }
}

// TODO 3: libera la plaza, la deja como al principio y devuelve el importe:
// tarifa * segundos aparcado (ojo: el tiempo va hacia atrás; mínimo 1 segundo).
export function liberar(plaza, segundo) {
  // Escribe aquí tu código
  if (plaza < 1 || plaza > 9) return;
  let importe = 0;
  const plazasParking = document.querySelectorAll("div");
  for (let i = 0; i < plazasParking.length; i++) {
    if (plaza === i) {
      if (plazasParking[i + 1].classList.contains("ocupada")) {
        plazasParking[i + 1].classList.remove("ocupada");
        plazasParking[i + 1].textContent = "";
        plazasParking[i + 1].dataset.entrada = 0;
        const tipoVehiculo = plazasParking[i + 1].dataset.tipo;
        const tarifa = TIPOS[tipoVehiculo].tarifa;
        importe =
          tarifa * (Date.now() / 1000) - plazasParking[i + 1].dataset.entrada;
      }
    }
  }
  return importe;
}

// TODO 4: UN solo listener (delegación) para el click derecho. Solo en plazas
// ocupadas llama a alCobrar(plaza). No debe salir el menú del navegador en ninguna plaza.
export function escucharCobro(alCobrar) {
  // Escribe aquí tu código
  parking.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    if (!event.target.classList.contains("ocupada")) return;
    alCobrar();
  });
}
