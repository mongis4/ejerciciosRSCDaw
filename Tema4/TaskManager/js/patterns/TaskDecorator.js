export class TaskDecorator {
  constructor(task) {
    if (!task) throw new Error("Se necesita un producto para decorar");
    this.task = task;
  }
  getId() {
    return this.task.id;
  }

  getTitulo() {
    return this.task.titulo;
  }
  getDescripcion() {
    return this.task.descripcion;
  }
  getPrioridad() {
    return this.task.prioridad;
  }
  getCompletada() {
    return this.task.completada;
  }
  getFechaCreacion() {
    return this.task.fechaCreacion;
  }

  getUrgente() {
    return "Urgente";
  }
}
