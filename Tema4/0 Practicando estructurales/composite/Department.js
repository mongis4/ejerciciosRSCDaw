// COMPUESTO del Composite: puede contener empleados y otros departamentos.
// Un subdepartamento es simplemente un Department metido dentro de otro.
export class Department {
  constructor(name) {
    this.name = name;
    this.children = [];
  }

  getName() {
    return this.name;
  }

  add(component) {
    // Válido = tiene la interfaz común (empleados Y departamentos tienen getSalary)
    if (!component || typeof component.getSalary !== "function") {
      throw new Error("El componente no es válido");
    }
    // Evitar ciclos: no puedo meter dentro de mí algo que me contiene a mí
    if (component.contains(this)) {
      throw new Error(
        `No se puede añadir "${component.getName()}" dentro de "${this.name}": crearía un ciclo`,
      );
    }
    if (this.children.includes(component)) {
      throw new Error(`"${component.getName()}" ya está en "${this.name}"`);
    }
    this.children.push(component);
  }

  remove(component) {
    const index = this.children.indexOf(component);
    if (index !== -1) {
      this.children.splice(index, 1);
      return true;
    }
    return false;
  }

  // Mueve un hijo directo de este departamento a otro departamento
  moveTo(component, destination) {
    if (!this.children.includes(component)) {
      return false; // no estaba aquí: no muevo nada
    }
    if (destination === this) {
      return true; // ya está donde tiene que estar
    }
    // 1º añadir: si add lanza error (ciclo, inválido...), no se ha quitado nada
    destination.add(component);
    // 2º quitar del origen
    this.remove(component);
    return true;
  }

  // ===== Interfaz común: cada método delega en los hijos =====

  getSalary() {
    return this.children.reduce((acc, child) => acc + child.getSalary(), 0);
  }

  getTotalEmployees() {
    return this.children.reduce(
      (acc, child) => acc + child.getTotalEmployees(),
      0,
    );
  }

  getByPosition(position) {
    // Cada hijo devuelve un array; flatMap los junta en uno solo
    return this.children.flatMap((child) => child.getByPosition(position));
  }

  contains(component) {
    return (
      this === component ||
      this.children.some((child) => child.contains(component))
    );
  }

  show(indent = 0) {
    const lines = [" ".repeat(indent) + this.name];
    this.children.forEach((child) => lines.push(child.show(indent + 2)));
    return lines.join("\n");
  }
}
