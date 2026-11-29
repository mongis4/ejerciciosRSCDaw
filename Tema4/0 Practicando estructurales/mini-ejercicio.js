const pedido = [
  { producto: "Café", precio: 1.5, cantidad: 2 },
  { producto: "Croissant", precio: 1.8, cantidad: 1 },
  { producto: "Zumo", precio: 2.25, cantidad: 1 },
];

// TODO 1: función flecha subtotal(pedido) → suma de precio * cantidad (usa reduce)
function subtotal(pedido) {
  return pedido.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
}

// TODO 2: objeto "descuentos" con 3 estrategias (funciones que reciben el total y devuelven el total final):
//   ninguno    → el mismo total
//   estudiante → 20 % de descuento
//   cupon      → resta 2 €, pero nunca puede quedar por debajo de 0
const descuentos = {
  ninguno: (total) => total,
  estudiante: (total) => total * 0.8,
  cupon: (total) => Math.max(total - 2, 0),
};
// TODO 3: clase Caja
//   constructor(estrategia)
//   setEstrategia(estrategia)
//   cobrar(pedido) → aplica la estrategia al subtotal y devuelve un NUMBER con 2 decimales

class Caja {
  constructor(estrategia) {
    this.estrategia = estrategia;
  }
  setEstrategia(estrategia) {
    this.estrategia = estrategia;
  }
  cobrar(pedido) {
    const total = this.estrategia(subtotal(pedido));
    return Number(total.toFixed(2));
  }
}

// ---- Pruebas ----
const caja = new Caja(descuentos.ninguno);
console.log(caja.cobrar(pedido)); // 7.05
caja.setEstrategia(descuentos.estudiante);
console.log(caja.cobrar(pedido)); // 5.64
caja.setEstrategia(descuentos.cupon);
console.log(caja.cobrar(pedido)); // 5.05
console.log(caja.cobrar([{ producto: "Agua", precio: 1, cantidad: 1 }])); // 0
