//COMMAND

class Carrito {
  constructor() {
    this.productos = [];
  }
  mostrar() {
    console.log(`🛒 [${this.productos.join(", ")}]`);
  }
}

// ===== COMANDO 1: añadir =====
class AnadirCommand {
  constructor(carrito, articulo) {
    this.carrito = carrito;
    this.articulo = articulo;
  }
  ejecutar() {
    this.carrito.productos.push(this.articulo); // lo mete al final
    return true;
  }
  deshacer() {
    this.carrito.productos.pop(); // lo saca del final
  }
  descripcion() {
    return `añadir ${this.articulo}`;
  }
}

// ===== COMANDO 2: quitar =====
class QuitarCommand {
  constructor(carrito, articulo) {
    this.carrito = carrito;
    this.articulo = articulo;
    this.posicion = -1; // aún no sabemos dónde está
  }
  ejecutar() {
    this.posicion = this.carrito.productos.indexOf(this.articulo); // 1º apunto DÓNDE estaba
    if (this.posicion === -1) return false; // no estaba → no hago nada
    this.carrito.productos.splice(this.posicion, 1); // 2º lo quito
    return true;
  }
  deshacer() {
    this.carrito.productos.splice(this.posicion, 0, this.articulo); // lo vuelvo a meter EN SU SITIO
  }
  descripcion() {
    return `quitar ${this.articulo}`;
  }
}

// ===== INVOCADOR: ejecuta y guarda para deshacer =====
class HistorialCarrito {
  #hechos = [];

  ejecutar(comando) {
    const hecho = comando.ejecutar();
    if (hecho) this.#hechos.push(comando); // solo se guarda si de verdad hizo algo
  }
  deshacer() {
    const comando = this.#hechos.pop(); // saca el ÚLTIMO
    if (!comando) {
      console.log("Nada que deshacer");
      return;
    }
    comando.deshacer();
  }
  mostrar() {
    console.log(
      `Historial: ${this.#hechos.map((c) => c.descripcion()).join(", ")}`,
    );
  }
}

// ===== PRUEBAS =====
const carrito = new Carrito();
const historial = new HistorialCarrito();

historial.ejecutar(new AnadirCommand(carrito, "pan"));
historial.ejecutar(new AnadirCommand(carrito, "leche"));
historial.ejecutar(new AnadirCommand(carrito, "huevos"));
carrito.mostrar(); // [pan, leche, huevos]

historial.ejecutar(new QuitarCommand(carrito, "leche"));
carrito.mostrar(); // [pan, huevos]
historial.mostrar();

historial.ejecutar(new QuitarCommand(carrito, "chocolate"));
carrito.mostrar(); // [pan, huevos] (no cambia)

historial.deshacer();
carrito.mostrar(); // [pan, leche, huevos]
historial.deshacer();
carrito.mostrar(); // [pan, leche]
historial.deshacer();
carrito.mostrar(); // [pan]
historial.deshacer();
carrito.mostrar(); // []
historial.deshacer(); // Nada que deshacer
