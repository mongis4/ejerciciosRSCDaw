export class CuotaBasica {
  constructor() {
    this.descripcion = "Básica";
    this.cuota = 30;
  }
  getCuota() {
    return this.cuota;
  }
  getDescripcion() {
    return this.descripcion;
  }
}
