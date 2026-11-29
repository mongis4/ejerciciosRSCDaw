export class Task {
  constructor(id, titulo, descripcion, prioridad, completada, fechaCreacion) {
    if (titulo.trim().length === 0) throw new Error("El título es obligatorio");
    this.id = id;
    this.titulo = titulo;
    this.prioridad = prioridad;
    this.descripcion = descripcion;
    this.completada = completada;
    this.fechaCreacion = fechaCreacion;
  }

  getId() {
    return this.id;
  }

  getTitulo() {
    return this.titulo;
  }
  getDescripcion() {
    return this.descripcion;
  }
  getPrioridad() {
    return this.prioridad;
  }
  getCompletada() {
    return this.completada;
  }
  getFechaCreacion() {
    return this.fechaCreacion;
  }
}
