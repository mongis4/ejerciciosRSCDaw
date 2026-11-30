export class Caja {
  constructor(descripcion) {
    this.descripcion = descripcion;
    this.children = [];
  }

  add(producto) {
    this.children.push(producto);
    return this;
  }
  getPeso() {
    return this.children.reduce((acc, child) => acc + child.getPeso(), 0.5);
  }
  contar() {
    return this.children.reduce((acc, child) => acc + child.contar(), 0);
  }
  getFragiles() {
    return this.children.flatMap((child) => child.getFragiles());
  }

  mostrar(indent = 0) {
    const lines = [" ".repeat(indent) + this.descripcion + "/"];
    this.children.forEach((child) => lines.push(child.mostrar(indent + 2)));
    return lines.join("\n");
  }
}
