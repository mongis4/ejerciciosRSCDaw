import { Activity } from "./Activity.js";
import { Module } from "./Module.js";
import { Course } from "./Course.js";

import { LegacyActivityAPI } from "../adapter/LegacyActivityAPI.js";
import { LegacyActivityAdapter } from "../adapter/LegacyActivityAdapter.js";

import { CourseService } from "../proxy/CourseService.js";
import { CourseServiceProxy } from "../proxy/CourseServiceProxy.js";

const curso = new Course("2ºDAW");

const modulo1 = new Module("Fundamentos", "Rafa");
const leerTema = new Activity("Leer tema 1", 30, "lectura");
leerTema.complete();
modulo1.add(leerTema);
modulo1.add(new Activity("Ejercicios de variables", 45, "ejercicio"));

const modulo2 = new Module("DWES", "Alex");
modulo2.add(new Activity("Examen de funciones", 60, "examen"));

curso.add(modulo1);
curso.add(modulo2);

console.log(curso.show());
console.log(`Duración: ${curso.getEstimatedMinutes()} min`);
console.log(`Progreso: ${curso.getProgress().toFixed(2)} %`);

console.log();

/* Mostrar la parte de adapter */
const legacyActivityAdapter = new LegacyActivityAdapter(
  new LegacyActivityAPI(),
);

const arrayObjetosLeagacyAdaptados = legacyActivityAdapter.getActivities("DIW");

arrayObjetosLeagacyAdaptados.forEach((o) => {
  console.log(o.show());
});

/* roles */

const userTeacher = {
  username: "rafa",
  role: "teacher",
};

const userOne = {
  username: "lucia",
  role: "student",
};

const teacherTwo = {
  username: "marta",
  role: "teacher",
};

const userAdmin = {
  username: "admin",
  role: "admin",
};

function probar(descripcion, accion) {
  try {
    accion();
    console.log(`✅ ${descripcion}`);
  } catch (error) {
    console.log(`❌ ${descripcion} → ${error.message}`);
  }
}

const courseService = new CourseService();
courseService.addCourse("course-01", curso);

const proxyAlumna = new CourseServiceProxy(courseService, userOne);
const proxyRafa = new CourseServiceProxy(courseService, userTeacher);
const proxyMarta = new CourseServiceProxy(courseService, teacherTwo);
const proxyAdmin = new CourseServiceProxy(courseService, userAdmin);

console.log("\n--- PRUEBAS DEL PROXY ---");
probar("Alumna consulta curso NO publicado (debe fallar)", () =>
  proxyAlumna.getCourse("course-01"),
);
probar("Profesor consulta el curso", () => proxyRafa.getCourse("course-01"));
probar("Profesor consulta otra vez (debe usar caché)", () =>
  proxyRafa.getCourse("course-01"),
);
probar("Profesora sin asignaturas publica (debe fallar)", () =>
  proxyMarta.publishCourse("course-01"),
);
probar("Alumna intenta publicar (debe fallar)", () =>
  proxyAlumna.publishCourse("course-01"),
);
probar("Profesor que da asignatura publica", () =>
  proxyRafa.publishCourse("course-01"),
);
probar("Alumna consulta curso YA publicado", () =>
  proxyAlumna.getCourse("course-01"),
);
probar("Consultar curso inexistente (debe fallar)", () =>
  proxyAdmin.getCourse("course-99"),
);
