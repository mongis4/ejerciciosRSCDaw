/* import { Employment } from "./Employee.js";
import { Departament } from "./Departament.js";

//const empleadoUno = new Employment("Ana", 12000, "Junior");
const empleadoDos = new Employment("Matias", 16000, "Junior");
const empleadoTres = new Employment("Ana", 34000, "Mid-level");
const empleadoCuatro = new Employment("Silvia", 124000, "Boss");
const empleadoCinco = new Employment("Rebeca", 18000, "Junior");

const empleadoContabilidad = new Employment("Teo", 74000, "Mid-level");

const departamentoProg = new Departament("Prog");
//departamentoProg.add(empleadoUno);
departamentoProg.add(empleadoDos);
departamentoProg.add(empleadoTres);
departamentoProg.add(empleadoCuatro);
departamentoProg.add(empleadoCinco);

const departamentoConta = new Departament("Conta");
departamentoConta.add(empleadoContabilidad);

console.log(departamentoProg.show());
console.log(
  `El salario del departamento Programacion es: ${departamentoProg.getSalary()}`,
);
console.log(
  `Total empleados del departamento Programacion es: ${departamentoProg.getTotalEmployments()}`,
);

const arrayEmpleadosJunior = departamentoProg.getTotalByPosition("Junior");
arrayEmpleadosJunior.forEach((e) => {
  console.log(e.show());
}); */

import { Employee } from "./Employee.js";
import { Department } from "./Department.js";

// ---------- Empleados ----------
const matias = new Employee("Matias", 16000, "Junior");
const ana = new Employee("Ana", 34000, "Mid-level");
const silvia = new Employee("Silvia", 124000, "Boss");
const rebeca = new Employee("Rebeca", 18000, "Junior");
const teo = new Employee("Teo", 74000, "Mid-level");
const lucia = new Employee("Lucia", 22000, "Junior");

// ---------- Árbol ----------
// Direccion
// ├── Silvia
// ├── Prog
// │   ├── Matias, Ana
// │   └── Backend → Rebeca
// └── Conta → Teo, Lucia
const direccion = new Department("Direccion");
const prog = new Department("Prog");
const backend = new Department("Backend");
const conta = new Department("Conta");

direccion.add(silvia);
direccion.add(prog);
direccion.add(conta);

prog.add(matias);
prog.add(ana);
prog.add(backend);

backend.add(rebeca);

conta.add(teo);
conta.add(lucia);

console.log(direccion.show());
console.log("\nSalario total Direccion:", direccion.getSalary()); // 288000
console.log("Salario total Prog:", prog.getSalary()); // 68000
console.log("Empleados Direccion:", direccion.getTotalEmployees()); // 6
console.log("Empleados Prog:", prog.getTotalEmployees()); // 3

console.log("\nJuniors en toda la empresa:");
direccion.getByPosition("Junior").forEach((e) => console.log(e.show(2)));

// ---------- Mover ----------
console.log("\n--- Muevo Backend de Prog a Conta ---");
prog.moveTo(backend, conta);
console.log(direccion.show());
console.log("Empleados Prog:", prog.getTotalEmployees()); // 2
console.log("Empleados Conta:", conta.getTotalEmployees()); // 3
console.log("Salario Conta:", conta.getSalary()); // 114000

console.log("\n--- Casos de error ---");
try {
  new Employee("Leo", "20000", "Junior");
} catch (e) {
  console.log("✔", e.message);
}
try {
  new Employee("Eva", 12000, "Junior");
} catch (e) {
  console.log("✔", e.message);
}
try {
  // Un departamento dentro de sí mismo → ciclo
  direccion.add(direccion);
} catch (e) {
  console.log("✔", e.message);
}
try {
  // Direccion dentro de Conta (que está dentro de Direccion) → ciclo
  conta.add(direccion);
} catch (e) {
  console.log("✔", e.message);
}
console.log("Mover algo que no está en el origen:", prog.moveTo(teo, conta)); // false
console.log("¿Direccion contiene a Rebeca?", direccion.contains(rebeca)); // true
