export class ConTaquilla {
  constructor(extra) {
    this.extra = extra;
    this.descripcion = "taquilla";
    this.cuota = 5;
  }
  getCuota() {
    return this.extra.getCuota() + this.cuota;
  }

  getDescripcion() {
    return this.extra.getDescripcion() + " " + this.descripcion;
  }
}
