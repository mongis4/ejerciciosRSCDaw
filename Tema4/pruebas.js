const articulos = new Map([
  ["P1", { nombre: "Teclado", precio: 30, stock: 10 }],
  ["P2", { nombre: "Ratón", precio: 15, stock: 0 }],
  ["P3", { nombre: "Monitor", precio: 200, stock: 5 }],
]);

const array = [...articulos.values()];

const totalStock = array.reduce((acc, p) => acc + p.stock, 0);

console.log(totalStock);

const objetoMayorPrecio = [...articulos.values()].reduce((max, p) => (p.precio > max.precio ? p : max));
console.log(objetoMayorPrecio);
