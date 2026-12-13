const array = ["B-09", "B-12", "B-04"];

function idMaximo(array) {
  let maxId = 0;
  array.forEach((v) => {
    const partesId = v.split("-");
    if (Number.parseInt(partesId[1]) > maxId) {
      maxId = partesId[1];
    }
  });
  return maxId;
}

console.log(idMaximo(array));

const productos = new Map([
  ["P1", { nombre: "Teclado", precio: 30, stock: 10 }],
  ["P2", { nombre: "Ratón", precio: 15, stock: 0 }],
  ["P3", { nombre: "Monitor", precio: 200, stock: 5 }],
]);

const monitor = [...productos.values()].find((p) => p.precio > 25);
// → { nombre: "Monitor", precio: 200, stock: 5 }

console.log(monitor);
