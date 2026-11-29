import { DOMFacade } from "./ui/domFacade.js";
import { TaskFactory } from "./patterns/TaskFactory.js";
import { GestorTareas } from "./GestorTareas.js";

const titulo = document.getElementById("titulo");
const descripcion = document.getElementById("descripcion");
const prioridad = document.getElementById("prioridad");
const completada = document.getElementById("completada");
const formulario = document.getElementById("formTarea");
const mensaje = document.getElementById("mensajeVacio");
const cuerpoTabla = document.getElementById("cuerpoTabla");

const gestorTareas = new GestorTareas();
const taskFactory = new TaskFactory();

// Al abrir la página, pintar lo que haya guardado
DOMFacade.renderTasks(gestorTareas.getTareas(), cuerpoTabla, mensaje);

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const tarea = taskFactory.createTask(
    gestorTareas.getNextId(),
    titulo.value,
    descripcion.value,
    prioridad.value,
    completada.checked,
  );

  gestorTareas.addTarea(tarea); // aquí dentro ya se guarda
  DOMFacade.renderTasks(gestorTareas.getTareas(), cuerpoTabla, mensaje);
  formulario.reset();
});

DOMFacade.deleteTaskById(gestorTareas, cuerpoTabla, mensaje);
