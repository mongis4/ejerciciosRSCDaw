import { Parking } from "./parking.js";
import { tarifas } from "./tarifas.js";
import { Barrera } from "./Barrera.js";
import { Entrada } from "./entrada.js";
import { Salida } from "./salida.js";

const parking = Parking.getInstance();
const barrera = new Barrera();
const d = (hora) => new Date(`2026-12-01T${hora}`); // atajo para crear fechas

console.log(parking === Parking.getInstance()); // true

barrera.ejecutar(new Entrada(parking, "1234ABC", tarifas.normal, d("10:00")));
barrera.ejecutar(
  new Entrada(parking, "5678DEF", tarifas.residente, d("10:15")),
);
console.log("Plazas libres:", parking.libres); // Plazas libres: 0

try {
  barrera.ejecutar(new Entrada(parking, "9999XYZ", tarifas.normal, d("10:20")));
} catch (e) {
  console.log(e.message); // Parking completo
}
try {
  barrera.ejecutar(new Entrada(parking, "1234ABC", tarifas.normal, d("10:30")));
} catch (e) {
  console.log(e.message); // 1234ABC ya está dentro
}

console.log(barrera.ejecutar(new Salida(parking, "1234ABC", d("11:30"))));
// { matricula: '1234ABC', minutos: 90, importe: 4 }
console.log(barrera.ejecutar(new Salida(parking, "5678DEF", d("12:00"))));
// { matricula: '5678DEF', minutos: 105, importe: 1 }
try {
  barrera.ejecutar(new Salida(parking, "0000AAA", d("12:00")));
} catch (e) {
  console.log(e.message); // 0000AAA no está dentro
}

barrera.ejecutar(new Entrada(parking, "9999XYZ", tarifas.nocturna, d("22:00")));
console.log(
  barrera.ejecutar(
    new Salida(parking, "9999XYZ", new Date("2026-12-02T06:00")),
  ),
);
// { matricula: '9999XYZ', minutos: 480, importe: 8 }

console.log("Recaudación:", parking.recaudacion, "€"); // Recaudación: 13 €
console.log(parking.ticketsJSON());
// [{"matricula":"1234ABC","minutos":90,"importe":4},{"matricula":"5678DEF","minutos":105,"importe":1},{"matricula":"9999XYZ","minutos":480,"importe":8}]

barrera.deshacer(); // anula la salida de 9999XYZ → vuelve a estar dentro
console.log("Libres:", parking.libres, "· Recaudación:", parking.recaudacion); // Libres: 1 · Recaudación: 5
barrera.deshacer(); // anula su entrada
console.log("Libres:", parking.libres); // Libres: 2

barrera.deshacer();
barrera.deshacer();
barrera.deshacer();
barrera.deshacer();
barrera.deshacer(); // Nada que deshacer
console.log("Libres:", parking.libres, "· Recaudación:", parking.recaudacion); // Libres: 2 · Recaudación: 0
