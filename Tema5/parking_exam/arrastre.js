// TODO 6: drag & drop de la cola a las plazas, con delegación.
//  - al empezar a arrastrar, guarda el id del vehículo en dataTransfer
//  - solo se puede soltar en plazas libres
//  - la plaza tiene la clase "encima" mientras el vehículo está sobre ella
//  - al soltar, llama a alSoltar(vehiculo, plaza)
export function activarArrastre(alSoltar) {
  const cola = document.getElementById("cola");
  const parking = document.getElementById("parking");

  function esPlazaLibre(elemento) {
    return (
      elemento.classList.contains("plaza") &&
      !elemento.classList.contains("ocupada")
    );
  }

  // 1. Empiezo a arrastrar: apunto el id del vehículo
  let arrastrado = null; // vehículo que llevo "en la mano"
  cola.addEventListener("dragstart", (event) => {
    arrastrado = event.target;
  });

  // 2. Paso por encima: permito soltar
  parking.addEventListener("dragover", (event) => {
    if (!esPlazaLibre(event.target)) return;
    event.preventDefault();
    event.target.classList.add("encima");
  });

  // 3. Salgo de la plaza: quito el borde azul
  parking.addEventListener("dragleave", (event) => {
    event.target.classList.remove("encima");
  });

  // 4. Suelto: busco el vehículo por su id y aviso
  parking.addEventListener("drop", (event) => {
    if (!esPlazaLibre(event.target)) return;
    event.preventDefault();
    event.target.classList.remove("encima");

    alSoltar(arrastrado, event.target);
  });
}
