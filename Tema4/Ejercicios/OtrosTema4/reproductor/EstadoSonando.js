import { EstadoReproductor } from "./EstadoReproductor.js";
import { EstadoParado } from "./EstadoParado.js";
import { EstadoPausado } from "./EstadoPausado.js";

export class EstadoSonando extends EstadoReproductor {
  constructor() {
    super("SONANDO");
  }

  pausa(reproductor) {
    reproductor.cambiarEstado(new EstadoPausado());
    return { ok: true, mensaje: "Pausado" };
  }
  stop(reproductor) {
    reproductor.cambiarEstado(new EstadoParado());
    return { ok: true, mensaje: "Parado" };
    a;
  }
}
