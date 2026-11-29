export class TaskGroup {
  constructor(name) {
    this.name = name;
    this.children = [];
  }
  add(component) {
    // TODO: añadir un componente válido
    if (typeof component.getEstimatedHours !== "function") {
      throw new Error("El componente no es válido");
    }
    this.children.push(component);
  }
  remove(component) {
    // TODO: eliminarlo y devolver true; si no existe, devolver false
    const indiceElemento = this.children.indexOf(component);
    if (indiceElemento != -1) {
      this.children.splice(indiceElemento, 1);
      return true;
    }
    return false;
  }
  getName() {
    return this.name;
  }
  getEstimatedHours() {
    // TODO: sumar recursivamente las horas de los hijos
    return this.children.reduce((acc, x) => acc + x.getEstimatedHours(), 0);
  }
  getCompletedHours() {
    // TODO: sumar recursivamente las horas completadas
    return this.children.reduce((acc, x) => acc + x.getCompletedHours(), 0);
  }
  getProgress() {
    // TODO: calcular porcentaje ponderado por horas
    // Si el grupo está vacío, devolver 0
    const duracionTotal = this.getEstimatedHours();
    if (duracionTotal === 0) return 0;
    const horasCompletadas = this.getCompletedHours();
    return (horasCompletadas / duracionTotal) * 100;
  }
  show(indent = 0) {
    // TODO: devolver una cadena con el nombre del grupo y
    // el resultado de show(indent + 2) de cada hijo

    /* const lineaGrupo = " ".repeat(indent) + this.name;
    const lineasHijos = this.children.map((hijo) => hijo.show(indent + 2));
    return [lineaGrupo, ...lineasHijos].join("\n"); */

    const lineas = [];
    lineas.push(" ".repeat(indent) + this.name); // la línea del grupo

    this.children.forEach((hijo) => {
      lineas.push(hijo.show(indent + 2));
    });

    return lineas.join("\n");
  }
}
