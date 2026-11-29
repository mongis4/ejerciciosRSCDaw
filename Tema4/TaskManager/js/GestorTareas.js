import { guardarTareas, cargarTareas } from "./StorageService.js";

export class GestorTareas {
  static instance = null;
  constructor() {
    if (GestorTareas.instance === null) {
      GestorTareas.instance = this;
      this.tareas = new Map();
      cargarTareas().forEach((t) => this.tareas.set(t.id, t));
    }
    return GestorTareas.instance;
  }

  getTareas() {
    return Array.from(this.tareas.values());
  }

  addTarea(tarea) {
    this.tareas.set(tarea.id, tarea);
    guardarTareas(this.getTareas());
  }

  removeTarea(id) {
    this.tareas.delete(id);
    guardarTareas(this.getTareas());
  }

  getNextId() {
    const tareas = this.getTareas();
    let maximo = 0;
    tareas.forEach((t) => {
      if (t.id > maximo) {
        maximo = t.id;
      }
    });
    return maximo + 1;
  }
}
