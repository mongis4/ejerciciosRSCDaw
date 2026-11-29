// HOJA del Composite: un empleado no tiene hijos.
export class Employee {
  constructor(name, salary, position) {
    // Number.isFinite no convierte: "20000", NaN, undefined o null → false
    if (!Number.isFinite(salary) || salary < 15000) {
      throw new Error("El salario debe ser un número mayor o igual a 15000");
    }
    this.name = name;
    this.salary = salary;
    this.position = position;
  }

  getName() {
    return this.name;
  }

  getPosition() {
    return this.position;
  }

  // ===== Interfaz común (los mismos métodos que Department) =====

  getSalary() {
    return this.salary;
  }

  // Un empleado se cuenta a sí mismo
  getTotalEmployees() {
    return 1;
  }

  // Siempre devuelve un array: [this] si coincide, [] si no
  getByPosition(position) {
    return this.position === position ? [this] : [];
  }

  // Un empleado solo "se contiene" a sí mismo
  contains(component) {
    return this === component;
  }

  show(indent = 0) {
    return `${" ".repeat(indent)}${this.name} - Salario: ${this.salary} - Cargo: ${this.position}`;
  }
}
