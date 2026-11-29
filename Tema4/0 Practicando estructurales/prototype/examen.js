class Examen {
  constructor(asignatura, duracion, preguntas, grupo = null) {
    this.asignatura = asignatura;
    this.duracion = duracion;
    this.preguntas = preguntas; // array de strings
    this.grupo = grupo; // si no se pasa, vale null
  }
  resumen() {
    const grupo = this.grupo ? `grupo ${this.grupo}` : "sin grupo";
    return `${this.asignatura} (${grupo}) · ${this.duracion} min · ${this.preguntas.length} preguntas`;
  }
  nuevaVersion() {
    // [...this.preguntas] → array NUEVO; si no, la copia y el original compartirían el mismo
    return new Examen(
      this.asignatura,
      this.duracion,
      [...this.preguntas],
      this.grupo,
    );
  }
}

class Plantillas {
  constructor() {
    this.examenes = new Map(); // nombre → examen base
  }
  registrar(nombre, examen) {
    this.examenes.set(nombre, examen);
  }
  crear(nombre) {
    if (!this.examenes.has(nombre)) {
      throw new Error(`No existe la plantilla ${nombre}`);
    }
    return this.examenes.get(nombre).nuevaVersion(); // nunca el original: siempre una copia
  }
}

// ---- Pruebas ----
const base = new Examen("DWEC", 90, [
  "¿Qué es un closure?",
  "Diferencia entre let y var",
]);
const plantillas = new Plantillas();
plantillas.registrar("dwec", base);

const grupoA = plantillas.crear("dwec");
grupoA.grupo = "A";
grupoA.preguntas.push("¿Qué hace map?");

const grupoB = plantillas.crear("dwec");
grupoB.grupo = "B";
grupoB.duracion = 60;

console.log(base.resumen()); // DWEC (sin grupo) · 90 min · 2 preguntas   ← ¡sigue con 2!
console.log(grupoA.resumen()); // DWEC (grupo A) · 90 min · 3 preguntas
console.log(grupoB.resumen()); // DWEC (grupo B) · 60 min · 2 preguntas

try {
  plantillas.crear("php");
} catch (e) {
  console.log(e.message); // No existe la plantilla php
}
