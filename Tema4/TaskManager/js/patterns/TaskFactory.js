import { Task } from "../models/task.js";

export class TaskFactory {
  constructor() {}

  createTask(id, titulo, descripcion, prioridad, completada) {
    const tarea = new Task(
      id,
      titulo,
      descripcion,
      prioridad,
      completada,
      new Date(),
    );
    /* this.idSiguiente++; */
    return tarea;
  }
}
