import { EstadoReproductor } from "./EstadoReproductor.js";
import { EstadoSonando } from "./EstadoSonando.js";

export class EstadoParado extends EstadoReproductor {
  constructor() {
    super("PARADO");
  }

  play(reproductor) {
    reproductor.reproducciones++;
    reproductor.cambiarEstado(new EstadoSonando());
    return { ok: true, mensaje: "Empieza la canción" };
  }
}
