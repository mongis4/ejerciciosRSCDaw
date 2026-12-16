// Los pedidos son tickets que caducan: cada uno tiene su propio temporizador.
const contenedor = document.getElementById("pedidos");
let contador = 0;

// TODO 1: crea un <div class="pedido"> y añádelo al contenedor.
//  - dataset.ingredientes = los ingredientes unidos por comas ("queso,tomate")
//  - dataset.paciencia = 20
//  - dentro, el texto: "#numero queso, tomate · 20s", con el 20 en un <span class="paciencia">
//    (contador++ te da el número del pedido)
//  - cada segundo resta 1 a la paciencia y actualiza el <span>. Guarda el id del
//    setInterval en dataset.intervalo
//  - al llegar a 0: elimina el pedido (TODO 2) y llama a alExpirar()
export function crearPedido(ingredientes, alExpirar) {
  // Escribe aquí tu código
  contador++;
  const div = document.createElement("div");
  div.className = "pedido";
  div.dataset.ingredientes = ingredientes.join(",");
  div.dataset.paciencia = 20;
  div.innerHTML = `<b>#${contador}</b> ${ingredientes.join(", ")} · <span class="paciencia">20</span>s`;

  // 3. cada segundo: restar 1 y escribirlo en el span
  div.dataset.intervalo = setInterval(() => {
    const quedan = Number(div.dataset.paciencia) - 1; // dataset es texto: Number()
    div.dataset.paciencia = quedan;
    div.querySelector(".paciencia").textContent = quedan;

    // 4. si llega a 0: quitar el pedido y avisar
    if (quedan === 0) {
      eliminarPedido(div);
      alExpirar();
    }
  }, 1000);

  contenedor.appendChild(div);
}

// TODO 2: para el temporizador de ese pedido y quítalo de la página.
export function eliminarPedido(pedido) {
  // Escribe aquí tu código
  clearInterval(Number(pedido.dataset.intervalo));
  pedido.remove();
}

// TODO 3: al hacer click en un pedido, selecciónalo (clase "seleccionado").
// Solo puede haber uno; si pulsas el ya seleccionado, se deselecciona.
// Un solo listener en el contenedor (los pedidos se crean y se borran).
export function eventoSeleccion() {
  // Escribe aquí tu código
  contenedor.addEventListener("click", (event) => {
    const pedido = event.target.closest(".pedido");
    if (!pedido) return;

    const anterior = pedidoSeleccionado();
    if (anterior && anterior !== pedido) {
      anterior.classList.remove("seleccionado");
    }
    pedido.classList.toggle("seleccionado");
  });
}

// COMPLETAS
export function pedidoSeleccionado() {
  return contenedor.querySelector(".seleccionado");
}
export function numeroPedidos() {
  return contenedor.children.length;
}
export function vaciarPedidos() {
  contenedor.querySelectorAll(".pedido").forEach(eliminarPedido);
}
