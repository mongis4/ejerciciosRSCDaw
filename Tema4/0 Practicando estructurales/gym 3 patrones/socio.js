export class Socio {
  constructor(nombre, extra) {
    this.nombre = nombre;
    this.extra = extra;
  }

  getCuota() {
    return this.extra.getCuota();
  }

  resumen() {
    return `${this.nombre} ${this.extra.getDescripcion()} ${this.getCuota()} €`;
  }

  recibir(clase) {
    console.log(`📩 ${this.nombre}: nueva clase de ${clase}`);
  }
}
