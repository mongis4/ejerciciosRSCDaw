export class Activity {
  constructor(name, estimatedMinutes, type) {
    if (estimatedMinutes <= 0)
      throw new Error("Los minutos deben ser positivos");
    this.name = name;
    this.estimatedMinutes = estimatedMinutes;
    this.type = type; // "lectura", "ejercicio" o "examen"
    this.completed = false;
  }
  getName() {
    return this.name;
  }
  getEstimatedMinutes() {
    return this.estimatedMinutes;
  }
  getCompletedMinutes() {
    return this.completed ? this.estimatedMinutes : 0;
  }
  getProgress() {
    return this.completed ? 100 : 0;
  }
  complete() {
    this.completed = true;
  }
  show(indent = 0) {
    const mark = this.completed ? "x" : " ";
    return `${" ".repeat(indent)}[${mark}] ${this.name} - ${this.type} (${this.estimatedMinutes} min) Completado: ${this.completed}`;
  }
}
