import { pintarPlazas, ocupar, liberar, escucharCobro } from "./parking.js";
import { llegaVehiculo, primero, vaciarCola } from "./cola.js";
import { activarArrastre } from "./arrastre.js";
import { iniciar, parar, alternarPausa, restantes } from "./temporizador.js";
import * as ranking from "./ranking.js";
import { pedirRegistro } from "./registro.js";

// Declara aquí el estado de la partida

// TODO 11: nuevaPartida(): reinicia TODO (vidas, caja, textos, cola, plazas,
// reloj de 90 s). Cada 3 segundos de JUEGO llega un vehículo; si la cola
// está llena, pierdes una vida.

// TODO 12: aparcar(vehiculo, plaza): si el tipo coincide, ocupa la plaza y quita
// el vehículo de la cola. Si no, pierdes una vida y el vehículo sigue esperando.

// TODO 13: terminar(): se acaba con 0 s o 0 vidas. Para el reloj, bloquea el juego,
// anota en el ranking y muestra dlgFin ("Turno completado" o "Despedido").

// TODO 14: teclado y conexión final.
//  - teclas 1-9: aparcan el PRIMER vehículo de la cola en esa plaza (si está libre)
//  - tecla P: pausa/reanuda y lo indica en #aviso; en pausa no se puede jugar
//  - las teclas no hacen nada antes de registrarse ni después de terminar
//  - conecta arrastre, cobro, botones y registro

pintarPlazas();
ocupar(1, Date.now());

/* setTimeout(() => {
  let totalCash = liberar(1, Date.now());
  console.log(totalCash);
  document.getElementById("caja").textContent = totalCash;
}, 2000); */

escucharCobro();
llegaVehiculo();
llegaVehiculo();
activarArrastre();

activarArrastre((vehiculo, plaza) => console.log(vehiculo, plaza));
