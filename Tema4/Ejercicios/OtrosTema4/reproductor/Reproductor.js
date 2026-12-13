import { EstadoParado } from "./EstadoParado.js";
import { EstadoSonando } from "./EstadoSonando.js";
import { EstadoPausado } from "./EstadoPausado.js";

class Reproductor {
  constructor() {
    this.estado = new EstadoParado();
    this.reproducciones = 0;
  }

  cambiarEstado(nuevoEstado) {
    this.estado = nuevoEstado;
  }
  play(estado) {
    return this.estado.play(this);
  }
  pausa(estado) {
    return this.estado.pausa(this);
  }
  stop(estado) {
    return this.estado.stop(this);
  }
}

const r = new Reproductor();
console.log(r.pausa()); // { ok: false, mensaje: "No se puede pausar en estado PARADO" }
console.log(r.play()); // { ok: true, mensaje: "Empieza la canción" }
console.log(r.play()); // { ok: false, mensaje: "No se puede play en estado SONANDO" }
console.log(r.pausa()); // { ok: true, mensaje: "Pausado" }
console.log(r.play()); // { ok: true, mensaje: "Continúa la canción" }
console.log(r.stop()); // { ok: true, mensaje: "Parado" }
console.log(r.play()); // { ok: true, mensaje: "Empieza la canción" }
console.log(r.estado.nombre, r.reproducciones); // SONANDO 2
