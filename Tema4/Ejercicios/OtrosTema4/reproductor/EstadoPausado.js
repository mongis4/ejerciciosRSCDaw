import { EstadoParado } from "./EstadoParado.js";
import { EstadoSonando } from "./EstadoSonando.js";
import { EstadoReproductor } from "./EstadoReproductor.js";

export class EstadoPausado extends EstadoReproductor {
  constructor() {
    super("PAUSADO");
  }

  play(reproductor) {
    reproductor.cambiarEstado(new EstadoSonando());
    return { ok: true, mensaje: "Continúa la canción" };
  }

  stop(reproductor) {
    reproductor.cambiarEstado(new EstadoParado());
    return { ok: true, mensaje: "Parado" };
  }
}
