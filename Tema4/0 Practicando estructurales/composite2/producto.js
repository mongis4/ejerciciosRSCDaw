export class Producto {
  constructor(nombre, peso, fragil = false) {
    this.nombre = nombre;
    this.peso = peso;
    this.fragil = fragil;
    //"Taza", 0.3, true
  }

  getPeso() {
    return this.peso;
  }
  contar() {
    return 1;
  }
  getFragiles() {
    return this.fragil ? [this.nombre] : [];
  }

  mostrar(indent = 0) {
    const esFragil = this.fragil ? " ⚠ frágil" : "";
    return `${" ".repeat(indent)}- ${this.nombre} (${this.peso} kg) ${esFragil}`;
  }
}
