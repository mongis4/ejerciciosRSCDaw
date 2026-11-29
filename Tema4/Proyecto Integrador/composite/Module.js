export class Module {
  constructor(name, teacher) {
    this.name = name;
    this.teacher = teacher;
    this.children = [];
  }
  add(component) {
    // TODO: añadir un componente válido
    if (typeof component.getEstimatedMinutes !== "function") {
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
  getTeacher() {
    return this.teacher;
  }
  getEstimatedMinutes() {
    // TODO: sumar recursivamente las horas de los hijos
    return this.children.reduce((acc, x) => acc + x.getEstimatedMinutes(), 0);
  }
  getCompletedMinutes() {
    // TODO: sumar recursivamente las horas completadas
    return this.children.reduce((acc, x) => acc + x.getCompletedMinutes(), 0);
  }
  getProgress() {
    // TODO: calcular porcentaje ponderado por horas
    // Si el grupo está vacío, devolver 0
    const duracionTotal = this.getEstimatedMinutes();
    if (duracionTotal === 0) return 0;
    const horasCompletadas = this.getCompletedMinutes();
    return (horasCompletadas / duracionTotal) * 100;
  }
  show(indent = 0) {
    const lineas = [];
    lineas.push(" ".repeat(indent) + this.name + " " + this.teacher); // la línea del grupo

    this.children.forEach((hijo) => {
      lineas.push(hijo.show(indent + 2));
    });

    return lineas.join("\n");
  }
}
