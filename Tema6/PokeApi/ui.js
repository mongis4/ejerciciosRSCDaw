const panelBotones = document.getElementById("bloque-pokemon");
const divAtaque = document.getElementById("ataque");
const divContenedor = document.getElementById("contenedor");
const divProgressBar = document.getElementById("progress-bar");
const divBloqueEquipo = document.getElementById("bloque-equipo");
const divHistorico = document.getElementById("bloque-historico");
const tableHistorico = document.getElementById("historico");
const divImport = document.getElementById("bloque-import");

export function escucharBotones() {
  document.addEventListener("click", (event) => {
    if (!event.target.closest("button")) return;
    const valorBoton = event.target.dataset.target;

    switch (valorBoton) {
      case "battle":
        panelBotones.classList.remove("oculto");
        divAtaque.classList.remove("oculto");
        divContenedor.classList.remove("oculto");
        divProgressBar.classList.remove("oculto");
        divBloqueEquipo.classList.add("oculto");
        divHistorico.classList.add("oculto");
        tableHistorico.classList.add("oculto");
        divImport.classList.add("oculto");
        break;
      case "team":
        panelBotones.classList.add("oculto");
        divAtaque.classList.add("oculto");
        divContenedor.classList.add("oculto");
        divProgressBar.classList.add("oculto");
        divBloqueEquipo.classList.remove("oculto");
        divHistorico.classList.add("oculto");
        tableHistorico.classList.add("oculto");
        divImport.classList.add("oculto");
        break;
      case "historic":
        panelBotones.classList.add("oculto");
        divAtaque.classList.add("oculto");
        divContenedor.classList.add("oculto");
        divProgressBar.classList.add("oculto");
        divBloqueEquipo.classList.add("oculto");
        divHistorico.classList.remove("oculto");
        tableHistorico.classList.remove("oculto");
        divImport.classList.add("oculto");
        break;
      case "import":
        panelBotones.classList.add("oculto");
        divAtaque.classList.add("oculto");
        divContenedor.classList.add("oculto");
        divProgressBar.classList.add("oculto");
        divBloqueEquipo.classList.add("oculto");
        divHistorico.classList.add("oculto");
        tableHistorico.classList.add("oculto");
        divImport.classList.remove("oculto");
        break;
    }
  });
}
