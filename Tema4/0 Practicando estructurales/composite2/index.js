import { Caja } from "./caja.js";
import { Producto } from "./producto.js";

const pequena = new Caja("Caja pequeña")
  .add(new Producto("Taza", 0.3, true)) // true = frágil
  .add(new Producto("Cucharas", 0.2)); // si no se indica, NO es frágil

const grande = new Caja("Caja grande")
  .add(new Producto("Libro", 1.2))
  .add(pequena)
  .add(new Producto("Lámpara", 2, true));

console.log(grande.mostrar());
// Caja grande/
//   - Libro (1.2 kg)
//   Caja pequeña/
//     - Taza (0.3 kg) ⚠ frágil
//     - Cucharas (0.2 kg)
//   - Lámpara (2 kg) ⚠ frágil

console.log(grande.getPeso()); // 4.7
console.log(pequena.getPeso()); // 1
console.log(grande.contar()); // 4
console.log(grande.getFragiles()); // [ 'Taza', 'Lámpara' ]
