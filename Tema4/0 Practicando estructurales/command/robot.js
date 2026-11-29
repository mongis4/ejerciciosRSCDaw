class Robot {
  #direcciones = ["N", "E", "S", "O"];

  constructor() {
    this.x = 0;
    this.y = 0;
    this.dir = 0; // posición en #direcciones: 0 = N
  }
  avanzar(pasos) {
    const d = this.#direcciones[this.dir];
    if (d === "N") this.y += pasos;
    if (d === "S") this.y -= pasos;
    if (d === "E") this.x += pasos;
    if (d === "O") this.x -= pasos;
  }
  girarDerecha() {
    this.dir = (this.dir + 1) % 4;
  }
  girarIzquierda() {
    this.dir = (this.dir + 3) % 4;
  }
  estado() {
    return `📍 (${this.x}, ${this.y}) mirando al ${this.#direcciones[this.dir]}`;
  }
}

// TODO: las órdenes (una clase por cada una)

class Avanzar {
  constructor(robot, pasos) {
    // guarda robot y pasos en this (igual que guardabas carrito y articulo)
    this.robot = robot;
    this.pasos = pasos;
    if (this.pasos <= 0) throw new Error("Los pasos deben ser mayores que 0");
  }

  ejecutar() {
    this.robot.avanzar(this.pasos);
  }
  deshacer() {
    this.robot.avanzar(-this.pasos);
  }
}

class GirarDerecha {
  constructor(robot) {
    this.robot = robot;
  }
  ejecutar() {
    this.robot.girarDerecha();
  }
  deshacer() {
    this.robot.girarIzquierda();
  }
}

class GirarIzquierda {
  constructor(robot) {
    this.robot = robot;
  }
  ejecutar() {
    this.robot.girarIzquierda();
  }
  deshacer() {
    this.robot.girarDerecha();
  }
}

// TODO: el programa (añadir, mostrar, ejecutar, deshacer)

class Programa {
  #pendientes = []; // órdenes añadidas que AÚN no se han hecho
  #hechos = []; // órdenes ya ejecutadas (para deshacer)

  anadir(orden) {
    // solo la guarda en #pendientes: el robot NO se mueve
    this.#pendientes.push(orden);
  }

  ejecutar() {
    // recorre #pendientes en orden: ejecuta cada orden y pásala a #hechos
    this.#pendientes.forEach((o) => {
      o.ejecutar();
      this.#hechos.push(o);
    });
    // al final, deja #pendientes vacío
    this.#pendientes = [];
  }

  deshacer() {
    // igual que en el carrito: pop() de #hechos y deshacer()
    const comando = this.#hechos.pop(); // saca el ÚLTIMO
    if (!comando) {
      console.log("Nada que deshacer");
      return;
    }
    comando.deshacer();
  }
}

// TODO: pruebas que den la salida de abajo

const mirobot = new Robot();
let orden = new Avanzar(mirobot, 5);

const programa = new Programa();
programa.anadir(orden);
orden = new GirarDerecha(mirobot);
programa.anadir(orden);

programa.ejecutar();
console.log(mirobot.estado());

orden = new Avanzar(mirobot, 3);
programa.anadir(orden);
programa.ejecutar();
console.log(mirobot.estado());

orden = new GirarIzquierda(mirobot);
programa.anadir(orden);
programa.ejecutar();
console.log(mirobot.estado());
