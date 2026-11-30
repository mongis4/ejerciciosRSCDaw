export class DescuentoEstudiante {
  constructor(extra) {
    this.descripcion = "(-20 % estudiante)";
    this.extra = extra;
    this.descuento = 20;
  }
  getCuota() {
    return (
      this.extra.getCuota() - (this.extra.getCuota() * this.descuento) / 100
    );
  }
  getDescripcion() {
    return this.extra.getDescripcion() + " " + this.descripcion;
  }
}
