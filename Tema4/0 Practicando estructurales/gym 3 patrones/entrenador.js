export class ConEntrenador {
  constructor(extra) {
    this.descripcion = "entrenador";
    this.extra = extra;
    this.cuota = 20;
  }
  getCuota() {
    return this.extra.getCuota() + this.cuota;
  }
  getDescripcion() {
    return this.extra.getDescripcion() + " " + this.descripcion;
  }
}
