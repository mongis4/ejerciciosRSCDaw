//OBSERVER
class Almacen {
  constructor() {
    this.stock = new Map(); // producto → unidades
    // TODO: lo que necesites para el patrón
    this.lista = [];
  }

  // TODO: los métodos que necesite el patrón (decide tú los nombres)

  suscribir(aviso) {
    this.lista.push(aviso);
  }

  notificar(datos) {
    this.lista.forEach((aviso) => aviso(datos));
  }

  vender(producto, cantidad) {
    // TODO:
    //  - si no hay unidades suficientes → Error("Stock insuficiente")
    if (this.stock.get(producto) < cantidad)
      throw new Error("Stock insuficiente");
    //  - restar la cantidad del stock
    const stockProducto = this.stock.get(producto);
    this.stock.set(producto, stockProducto - cantidad);
    //  - si quedan MENOS de 3, avisar a todos con un objeto { producto, quedan }
    if (this.stock.get(producto) < 3) {
      this.notificar({ producto: producto, quedan: this.stock.get(producto) });
    }
  }
}

// ---- Avisos (ya hechos, NO se tocan) ----
const panel = (datos) =>
  console.log(`PANEL: quedan ${datos.quedan} de ${datos.producto}`);
const email = (datos) =>
  console.log(`EMAIL al proveedor: reponer ${datos.producto}`);
const sms = (datos) => console.log(`SMS: ¡${datos.producto} casi agotado!`);

// ---- Pruebas ----
const almacen = new Almacen();
almacen.stock.set("teclado", 5);

// TODO: haz que panel y email se enteren de los avisos
almacen.suscribir(panel);
almacen.suscribir(email);

almacen.vender("teclado", 1); // (no sale nada: quedan 4)
almacen.vender("teclado", 2); // PANEL: quedan 2 de teclado
// EMAIL al proveedor: reponer teclado

// TODO: añade también el sms (sin tocar la clase Almacen)
almacen.suscribir(sms);

almacen.vender("teclado", 1); // PANEL: quedan 1 de teclado
// EMAIL al proveedor: reponer teclado
// SMS: ¡teclado casi agotado!

try {
  almacen.vender("teclado", 5);
} catch (e) {
  console.log(e.message); // Stock insuficiente
}
