export class Barrera {
  constructor() {
    this.operaciones = [];
  }

  ejecutar(operacion) {}
  deshacer() {
    if (this.operaciones.length <= 0) throw new Error("Nada que deshacer");
    const ultima = this.operaciones.pop();
    return ultima;
  }
}
