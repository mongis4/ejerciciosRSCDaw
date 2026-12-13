export class EstadoReproductor {
  constructor(nombre) {
    this.nombre = nombre;
  }

  play() {
    return { ok: false, mensaje: `No se puede play en estado ${this.nombre}` };
  }
  pausa() {
    return {
      ok: false,
      mensaje: `No se puede hacer pausa en estado ${this.nombre}`,
    };
  }
  stop() {
    return {
      ok: false,
      mensaje: `No se puede hacer stop en estado ${this.nombre}`,
    };
  }
}
